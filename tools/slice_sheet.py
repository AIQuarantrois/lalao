#!/usr/bin/env python3
"""Découpe une planche d'illustrations sur fond uni (magenta ou rose, détecté automatiquement) en sprites WebP transparents.

Usage :
  python tools/slice_sheet.py assets-src/perso-lemy-1.png --out img/perso/lemy1 --names idle,cheer,oops,wave,sleep,avatar
Options : --max 512 (taille max du plus grand côté), --quality 86, --keep-transparent (fond déjà transparent)
"""
import argparse, json, os, sys
import numpy as np
from PIL import Image, ImageFilter

def parse_bg(txt):
    t = txt.lstrip("#")
    return np.array([int(t[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float32)

def estimate_bg(rgb):
    """Couleur de fond = médiane des pixels du bord (les générateurs d'images ne respectent pas toujours #FF00FF exactement)."""
    edge = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]]).astype(np.float32)
    return np.median(edge, axis=0)

def _shift_or(m):
    o = m.copy()
    o[1:] |= m[:-1]; o[:-1] |= m[1:]; o[:, 1:] |= m[:, :-1]; o[:, :-1] |= m[:, 1:]
    return o

def background_region(bglike, block=4):
    """Zone de fond reliée au bord de l'image (les teintes roses à l'intérieur d'un personnage ne sont PAS retirées)."""
    h, w = bglike.shape
    hh, ww = h // block, w // block
    small = bglike[:hh * block, :ww * block].reshape(hh, block, ww, block).all(axis=(1, 3))
    reg = np.zeros_like(small)
    reg[0, :] = small[0, :]; reg[-1, :] = small[-1, :]; reg[:, 0] = small[:, 0]; reg[:, -1] = small[:, -1]
    while True:
        new = _shift_or(reg) & small
        if (new == reg).all(): break
        reg = new
    full = np.zeros((h, w), dtype=bool)
    full[:hh * block, :ww * block] = np.repeat(np.repeat(reg, block, axis=0), block, axis=1)
    border = np.zeros_like(full)
    border[0, :] = border[-1, :] = border[:, 0] = border[:, -1] = True
    full |= border & bglike
    for _ in range(block * 3):  # comble la frange laissée par la réduction
        full = _shift_or(full) & bglike
    return full

def big_components(mask, min_area):
    """Masque des composantes connexes (4-voisinage) d'au moins min_area pixels."""
    h, w = mask.shape
    seen = np.zeros_like(mask)
    keep = np.zeros_like(mask)
    for y0, x0 in zip(*np.nonzero(mask)):
        if seen[y0, x0]:
            continue
        stack, comp = [(y0, x0)], []
        seen[y0, x0] = True
        while stack:
            y, x = stack.pop(); comp.append((y, x))
            for yy, xx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                if 0 <= yy < h and 0 <= xx < w and mask[yy, xx] and not seen[yy, xx]:
                    seen[yy, xx] = True; stack.append((yy, xx))
        if len(comp) >= min_area:
            ys, xs = zip(*comp); keep[list(ys), list(xs)] = True
    # petite marge pour absorber la frange de la poche
    for _ in range(2):
        keep = _shift_or(keep) & (mask | keep)
    return keep

def key_background(rgb, bg, lo=45.0, hi=120.0):
    """Alpha progressif sur les bords du fond, retrait de la teinte du fond (despill)."""
    a = rgb.astype(np.float32)
    d = np.sqrt(((a - bg) ** 2).sum(axis=2))
    region = background_region(d < hi)
    soft = np.clip((d - lo) / (hi - lo), 0.0, 1.0)
    # poches de fond enfermées (entre la queue et le corps, par exemple) : retirées si la couleur est très proche du fond
    pocket = (d < lo) & ~region
    if 0 < pocket.sum() < 600000:
        region = region | big_components(pocket, 12)
    alpha = np.where(region, soft, 1.0)
    out = a.copy()
    m = region & (alpha > 0) & (alpha < 1)
    if m.any():
        al = alpha[m][:, None]
        out[m] = np.clip((a[m] - (1 - al) * bg) / np.maximum(al, 1e-3), 0, 255)
    return out.astype(np.uint8), (alpha * 255).astype(np.uint8)

def components(mask, min_area):
    """Composantes connexes (8-voisinage) d'un masque booléen, par remplissage itératif."""
    h, w = mask.shape
    lab = np.zeros((h, w), dtype=np.int32)
    boxes, n = [], 0
    ys, xs = np.nonzero(mask)
    for y0, x0 in zip(ys, xs):
        if lab[y0, x0]:
            continue
        n += 1
        stack = [(y0, x0)]
        lab[y0, x0] = n
        x1 = x2 = x0; y1 = y2 = y0; area = 0
        while stack:
            y, x = stack.pop()
            area += 1
            x1 = min(x1, x); x2 = max(x2, x); y1 = min(y1, y); y2 = max(y2, y)
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    yy, xx = y + dy, x + dx
                    if 0 <= yy < h and 0 <= xx < w and mask[yy, xx] and not lab[yy, xx]:
                        lab[yy, xx] = n
                        stack.append((yy, xx))
        if area >= min_area:
            boxes.append([x1, y1, x2 + 1, y2 + 1])
    return boxes

def merge_boxes(boxes):
    changed = True
    while changed:
        changed = False
        for i in range(len(boxes)):
            for j in range(i + 1, len(boxes)):
                a, b = boxes[i], boxes[j]
                if a[0] < b[2] and b[0] < a[2] and a[1] < b[3] and b[1] < a[3]:
                    boxes[i] = [min(a[0], b[0]), min(a[1], b[1]), max(a[2], b[2]), max(a[3], b[3])]
                    del boxes[j]; changed = True; break
            if changed: break
    return boxes

def reading_order(boxes):
    if not boxes: return boxes
    hs = sorted(b[3] - b[1] for b in boxes)
    tol = hs[len(hs) // 2] * 0.5
    rows = []
    for b in sorted(boxes, key=lambda b: (b[1] + b[3]) / 2):
        cy = (b[1] + b[3]) / 2
        for r in rows:
            if abs(r["cy"] - cy) <= tol:
                r["items"].append(b); r["cy"] = sum((i[1] + i[3]) / 2 for i in r["items"]) / len(r["items"]); break
        else:
            rows.append({"cy": cy, "items": [b]})
    out = []
    for r in sorted(rows, key=lambda r: r["cy"]):
        out += sorted(r["items"], key=lambda b: b[0])
    return out

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("sheet"); ap.add_argument("--out", required=True)
    ap.add_argument("--names", default=""); ap.add_argument("--max", type=int, default=512)
    ap.add_argument("--quality", type=int, default=86); ap.add_argument("--keep-transparent", action="store_true")
    ap.add_argument("--expect", type=int, default=0, help="nombre de dessins attendu")
    ap.add_argument("--grid", default="", help="CxR : découpe en cases égales (colonnes x lignes) au lieu de détecter les dessins")
    ap.add_argument("--bg", default="", help="couleur de fond #RRGGBB (sinon estimée sur les bords)")
    a = ap.parse_args()
    im = Image.open(a.sheet).convert("RGBA")
    W, H = im.size
    rgba = np.array(im)
    if a.keep_transparent:
        rgb, alpha = rgba[:, :, :3], rgba[:, :, 3]
    else:
        bg = parse_bg(a.bg) if a.bg else estimate_bg(rgba[:, :, :3])
        print(f"fond estimé : {tuple(int(v) for v in bg)}")
        rgb, alpha = key_background(rgba[:, :, :3], bg)
    # détection des dessins sur une version réduite et dilatée (relie queue/oreilles au corps)
    scale = max(1, max(W, H) // 400)
    small = Image.fromarray((alpha > 24).astype(np.uint8) * 255).resize((max(1, W // scale), max(1, H // scale)), Image.BILINEAR)
    ks = 3 if max(small.size) < 300 else 5
    small = small.filter(ImageFilter.MaxFilter(ks)).filter(ImageFilter.MaxFilter(ks))
    mask = np.array(small) > 40
    min_area = max(12, int(mask.size * 0.0015))
    boxes = merge_boxes(components(mask, min_area))
    boxes = reading_order([[b[0] * scale, b[1] * scale, min(W, b[2] * scale), min(H, b[3] * scale)] for b in boxes])
    if a.grid:
        cols, rows = (int(v) for v in a.grid.lower().split("x"))
        boxes = [[c * W // cols, r * H // rows, (c + 1) * W // cols, (r + 1) * H // rows] for r in range(rows) for c in range(cols)]
        for (x1, y1, x2, y2) in boxes:  # un dessin qui touche le bord d'une case est probablement coupé
            edge = [alpha[y1:y2, x1], alpha[y1:y2, x2 - 1], alpha[y1, x1:x2], alpha[y2 - 1, x1:x2]]
            if any((e > 100).any() for e in edge): print(f"ATTENTION : un dessin touche le bord de la case {x1},{y1}", file=sys.stderr)
    names = [n for n in a.names.split(",") if n]
    exp = a.expect or len(names)
    if exp and len(boxes) != exp:
        print(f"ATTENTION : {len(boxes)} dessins détectés, {exp} attendus. Vérifier l'image.", file=sys.stderr)
    os.makedirs(a.out, exist_ok=True)
    full = np.dstack([rgb, alpha])
    manifest = []
    for i, (x1, y1, x2, y2) in enumerate(boxes):
        crop = Image.fromarray(full[y1:y2, x1:x2], "RGBA")
        bb = crop.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
        if bb: crop = crop.crop(bb)
        pad = 4
        canvas = Image.new("RGBA", (crop.width + 2 * pad, crop.height + 2 * pad), (0, 0, 0, 0))
        canvas.paste(crop, (pad, pad))
        s = a.max / max(canvas.size)
        if s < 1: canvas = canvas.resize((round(canvas.width * s), round(canvas.height * s)), Image.LANCZOS)
        name = names[i] if i < len(names) else f"item{i+1:02d}"
        path = os.path.join(a.out, name + ".webp")
        canvas.save(path, "WEBP", quality=a.quality, method=6)
        manifest.append({"name": name, "file": os.path.basename(path), "w": canvas.width, "h": canvas.height, "bytes": os.path.getsize(path)})
    # img/manifest.json est lu par le jeu (sprites des compagnons) : ne jamais l'écraser avec une liste de découpe.
    name = "slice-last.json" if os.path.normpath(a.out) == "img" else "manifest.json"
    json.dump(manifest, open(os.path.join(a.out, name), "w"), indent=1)
    print(f"{len(manifest)} sprites, {sum(m['bytes'] for m in manifest)//1024} Ko au total -> {a.out}")

if __name__ == "__main__":
    main()
