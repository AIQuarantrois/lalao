"""Planches de contact de l'audit : python3 tools/audit/sheet.py <dossier>"""
import sys,os
from PIL import Image,ImageDraw
d=sys.argv[1]
for fk in ['phone','tablet','desktop']:
    fs=sorted(f for f in os.listdir(f'{d}/{fk}') if f.endswith('.png'))
    if not fs: continue
    ims=[Image.open(f'{d}/{fk}/{f}').convert('RGB') for f in fs]
    h=420 if fk=='phone' else 300; th=[i.resize((int(i.width*h/i.height),h)) for i in ims]
    cols=6 if fk=='phone' else 4; cw=max(t.width for t in th)+8; rows=(len(th)+cols-1)//cols
    sheet=Image.new('RGB',(cols*cw,rows*(h+24)),(30,30,30)); dr=ImageDraw.Draw(sheet)
    for k,(t,f) in enumerate(zip(th,fs)):
        x=(k%cols)*cw+4; y=(k//cols)*(h+24); sheet.paste(t,(x,y+20)); dr.text((x,y+4),f[:-4],fill=(255,255,255))
    sheet.save(f'{d}/sheet-{fk}.png')
