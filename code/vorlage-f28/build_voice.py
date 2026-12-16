import json,subprocess,numpy as np,soundfile as sf,parselmouth,sys
TEMPO=1.12
# targeted pauses (after atempo, seconds) at raw-gap start times (approx)
MARK={2.02:0.25,3.58:0.50,6.92:0.30,7.64:0.45,8.84:0.40,10.52:0.30,13.01:0.45,17.31:0.55,18.08:0.30,18.92:0.35,22.92:0.45,23.73:0.35,25.9:0.45,26.69:0.35,27.57:0.30,29.43:0.35,31.44:0.50,33.81:0.60}
y,sr=sf.read('voice/takeA.wav')
s=parselmouth.Sound(y,sr); it=s.to_intensity(time_step=0.005,minimum_pitch=100); db=it.values[0]; t=it.xs(); m=db<db.max()-35
g=[];i=0
while i<len(m):
    if m[i]:
        j=i
        while j<len(m) and m[j]: j+=1
        a,b=t[i],t[min(j,len(t)-1)]
        if b-a>=0.06 and a>0.2 and b<t[-1]-0.2: g.append((a,b))
        i=j
    else: i+=1
def target(a,b):
    for k,p in MARK.items():
        if abs(a-k)<0.12: return p*TEMPO
    return min(b-a,0.35*TEMPO) if (b-a)>0.35*TEMPO else None
out=[];pos=0;edits=[]  # edits: (raw_pos, delta_seconds)
for a,b in g:
    want=target(a,b)
    if want is None or abs(want-(b-a))<0.01: continue
    mid=int((a+b)/2*sr)
    if want<b-a:
        rm=int(((b-a)-want)*sr); s0=mid-rm//2; out.append(y[pos:s0]); pos=s0+rm; edits.append((s0/sr,(s0+rm)/sr,-rm/sr))
    else:
        add=int((want-(b-a))*sr); out.append(y[pos:mid]); out.append(np.zeros(add)); pos=mid; edits.append((mid/sr,mid/sr,add/sr))
out.append(y[pos:]); z=np.concatenate(out)
lead=np.zeros(int(0.10*sr))  # small lead-in
sf.write('/tmp/v.wav',np.concatenate([lead,z]),sr)
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/tmp/v.wav','-filter:a',f'atempo={TEMPO}','-ar','48000','voice.wav'],check=True)
def mapt(r):
    d=0
    for a,b,dl in edits:
        if r>=b: d+=dl
        elif r>a: d+=-(r-a)  # inside removed region
    return (r+d+0.10)/TEMPO
W=[]
for ln in open('voice/wordsA.txt',encoding='utf8'):
    w,a,b=ln.split(); W.append({'w':w,'s':round(mapt(float(a)),3),'e':round(mapt(float(b)),3)})
json.dump(W,open('words_new.json','w'),ensure_ascii=False,indent=0)
print('dur',sf.info('voice.wav').duration)
for x in W: print(x['w'],x['s'],x['e'])
