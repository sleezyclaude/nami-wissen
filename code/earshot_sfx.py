"""Earshot-Geraeusche fuer die Nami-Mischung (engine/mix.py).
Benutzung: in source/folge/sfx.py einer Folge als ERSTE Zeile
    exec(open('/mnt/project-files/studio/sound/earshot_sfx.py').read())
Danach klingen crunch, thud, slam, eat, hech ... nach echten Aufnahmen statt nach Rauschen, gleich laut wie vorher.
mix.py dazu mit dem Python von Earshot starten (~/earshot-venv/bin/python), siehe skills/earshot/NAMI.md.
es('step/powder',seed=2) holt jedes andere Geraeusch aus dem Katalog (48 kHz, mono). Alte Folgen nicht umstellen.
Lautstaerke (Maurice 1.1.2027: nicht lauter, nur begleiten): begleiten() laeuft automatisch in mix.py und regelt nur herunter."""
import os,hashlib
_ESC='/tmp/es'; os.makedirs(_ESC,exist_ok=True); _SYN={k:globals()[k] for k in ('crunch','thud','slam','tick')}
def es(sid,seed=0,**kw):
    f=f"{_ESC}/{hashlib.md5(repr((sid,seed,sorted(kw.items()))).encode()).hexdigest()}.wav"
    if not os.path.exists(f):
        from earshot import api
        api.make(sid.replace('/',' '),sound=sid,seed=seed,out=f,**kw)
    x,r=sf.read(f); assert r==R,(f,r); x=x.mean(1) if x.ndim>1 else x
    i=int(np.argmax(np.abs(x)>.02*np.abs(x).max())); return x[max(0,i-48):]
def _laut(x):  # lautestes 60-ms-Fenster im Hoerbereich kleiner Lautsprecher (120 Hz bis 9 kHz)
    y=np.pad(hp(lp(x,9000),120),(0,2880)); return np.sqrt(np.convolve(y**2,np.ones(2880)/2880,'same').max())+1e-9
def wie(x,ref): return x*_laut(ref)/_laut(x)          # x so laut wie ref
def kurz(x,d,aus=.06):                                 # auf d Sekunden kuerzen, weich aus
    x=x[:int(d*R)].copy(); k=min(len(x),int(aus*R)); x[-k:]*=np.linspace(1,0,k)**2; return x
_es_n=[0]
def _take(ids,n):                                      # reihum andere Takes, nie zweimal derselbe hintereinander
    _es_n[0]+=1; return es(ids,_es_n[0]%n)
def crunch(d=.24): return wie(kurz(_take('step/powder',4),max(d,.2)),_SYN['crunch'](d))
def thud(): return wie(kurz(_take('thump/door',3),.35),_SYN['thud']())
def slam(): return wie(es('car_door/slam'),_SYN['slam']())
def knall_fern(seed=0): return wie(kurz(es("explosion/far",seed%2),2.2,.8),_SYN["thud"]())  # Take 2 klingt nicht nach Knall
def ausloeser(): return wie(es('camera/shutter'),_SYN['tick']())
def keuchen(a,b,g=.2,p=0):                             # jemand ausser Atem, durchgehend von a bis b
    x=es('breath/pant',0); x=np.tile(x,int((b-a)*R/len(x))+1); x=kurz(x,b-a,.15); x[:2400]*=np.linspace(0,1,2400)
    put(foley,a,wie(x,bp(rng.standard_normal(R),500,2200)*.5),g,p)
def biss(t0,g=.3):                                     # knuspriges Leckerli
    for o,s in ((0,0),(.3,1)): put(foley,t0+o,wie(kurz(es('apple/bite',s),.28),_SYN['crunch'](.13)),g)
ABSTAND=19.7; EINZEL=-9.0                            # dB unter der Stimme: alle Geraeusche zusammen / lautester Einzelmoment (100 ms)
def begleiten(fx,foley,dq,stimme):
    """regelt Geraeusche herunter, nie herauf: erst zu laute Einzelmomente, dann die ganze Spur"""
    from scipy.ndimage import maximum_filter1d,gaussian_filter1d
    w=int(.1*R); lv=lambda x:np.sqrt(np.convolve(hp(lp(x,9000),120)**2,np.ones(w)/w,'same').clip(1e-14))
    v=10**(lu(stimme)/20); s=(fx*dq[:,None]*.55+foley*.36).mean(1); grenze=v*10**(EINZEL/20)
    g=np.minimum(1,grenze/maximum_filter1d(lv(s),w)); g=-maximum_filter1d(-g,w); g=np.minimum(1,gaussian_filter1d(g,w/4)); fx=fx*g[:,None]; foley=foley*g[:,None]
    s=(fx*dq[:,None]*.55+foley*.36).mean(1); d=lu(s)-(lu(stimme)-ABSTAND); k=10**(-max(0,d)/20)
    print('Begleiten: lautester Moment %.1f dB zur Stimme, Bremse max %.1f dB, Spur %.1f dB'%(20*np.log10(lv(s).max()/v),20*np.log10(g.min()),20*np.log10(k)))
    return fx*k,foley*k
