"""Génère les clips manquants (Piper, mêmes voix et réglages que les clips existants).
Usage : python generer.py manque.json <dossier_modeles>   (manque.json vient de liste.js ; besoin de piper-tts et ffmpeg)"""
import json,wave,subprocess,hashlib,sys,os,tempfile
from piper import PiperVoice, SynthesisConfig
V={'fr':'fr_FR-siwis-medium','en':'en_US-ljspeech-medium'}
# prononciation des prénoms en anglais : la clé reste le texte exact du jeu
DIRE={'en':{'Lémy':'Lemmy','Caméo':'Cameo','Fosy':'Fossy','Kely':'Kelly','Zébo':'Zebo'},'fr':{}}
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../audio')
AF='silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,loudnorm=I=-18:TP=-2,apad=pad_dur=0.15'
d=json.load(open(sys.argv[1])); idx=json.load(open(O+'/index.json')); n=0
with tempfile.TemporaryDirectory() as tmp:
    for l in V:
        v=PiperVoice.load(f'{sys.argv[2]}/{V[l]}.onnx',config_path=f'{sys.argv[2]}/{V[l]}.onnx.json')
        for t in d[l]['manque']:
            dit=t
            for a,b in DIRE[l].items(): dit=dit.replace(a,b)
            if dit[-1].isalpha(): dit+='.'
            h=hashlib.md5(t.encode()).hexdigest()[:10]; raw=f'{tmp}/x.wav'; f=f'{l}/p_{h}.mp3'
            with wave.open(raw,'wb') as w: v.synthesize_wav(dit,w,SynthesisConfig(length_scale=1.45,noise_scale=0.4,noise_w_scale=0.6))
            subprocess.run(['ffmpeg','-y','-loglevel','error','-i',raw,'-af',AF,'-ac','1','-ar','22050','-codec:a','libmp3lame','-b:a','48k',f'{O}/{f}'],check=True)
            idx[l][t]=f; n+=1
json.dump(idx,open(O+'/index.json','w'),ensure_ascii=False,separators=(',',':'))
print(n,'clips')
