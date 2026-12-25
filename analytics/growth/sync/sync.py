"""Tagesabgleich Nami: Rohdaten -> videos.csv, verlauf.csv, tageswerte.csv, follower_verlauf.csv, bindung.csv
Aufruf: python3 sync.py <Rohdaten-Ordner> "<JJJJ-MM-TT HH:MM>"
Regeln: leere neue Werte ueberschreiben nie etwas; jede Messung kommt als eigene Zeile in verlauf.csv (id+stand eindeutig)."""
import csv,sys,os,re,shutil,datetime as dt
G='/mnt/project-files/analytics/growth/'
raw,STAND=sys.argv[1].rstrip('/')+'/',sys.argv[2]
def rd(p): return list(csv.DictReader(open(p,encoding='utf-8'))) if os.path.exists(p) else []
def wr(p,rows,cols):
    with open(p,'w',newline='',encoding='utf-8') as f:
        w=csv.DictWriter(f,cols,extrasaction='ignore',lineterminator='\n');w.writeheader();w.writerows(rows)
def lines(n): return [l.rstrip('\n') for l in open(raw+n,encoding='utf-8') if l.strip()] if os.path.exists(raw+n) else []
def de(s): return s.replace('.','').replace(',','.').replace('+','').strip()
V=rd(G+'videos.csv');COL=list(V[0]);by={r['id']:r for r in V}
bak=G+'videos_vor_'+STAND.replace(' ','_').replace(':','')+'.csv'
if not os.path.exists(bak): shutil.copy(G+'videos.csv',bak)
touched=set();curves={}
def put(i,**k):
    if i not in by:
        f,p=i.split('-',1);src=next((r for r in V if r['folge']==f),None)
        if not src: print('NEUE FOLGE, bitte zuerst in videos.csv anlegen:',i);return
        r=dict.fromkeys(COL,'');r.update({c:src[c] for c in('folge','titel','format','dauer_s')});r.update(id=i,plattform=p,im_schnitt='ja');V.append(r);by[i]=r
    r=by[i]
    for c,v in k.items():
        if v not in('',None,'-','‑‑','--'): r[c]=str(v)
    r['stand']=STAND;touched.add(i)
# YouTube
yid={}
for l in lines('yt_liste.txt'):
    f,i,k,ctr=l.split();yid[i]=f;put(f+'-YouTube',kommentare=k,ctr_pct='' if ctr=='-' else de(ctr))
for l in lines('yt.txt'):
    x=l.split('|');f=yid[x[0]];m,s=x[1].split(':');avg=''
    if x[7]: a,b=x[7].split(':');avg=int(a)*60+int(b)
    i=f+'-YouTube'
    put(i,aufrufe=de(x[2]),wiedergabe_h=de(x[3]),neue_abos=de(x[4]),reichweite=de(x[5]) if x[5]!='0' else '',avg_wiedergabe_s=avg,likes=de(x[9]),shares=de(x[10]),bleiben_pct=de(x[11]))
    if not by[i]['dauer_s']: by[i]['dauer_s']=str(int(m)*60+int(s))
    by[i]['_new']=1
    if x[15]: curves[i]=[int(v) for v in x[15].split()]
# TikTok (Datei nach Datum, Zuordnung ueber tt_ids.txt: "F24 <id>")
tid=dict(l.split()[::-1] for l in lines('tt_ids.txt'))
for l in lines('tt.txt'):
    x=l.split('|');i=tid[x[0]]+'-TikTok'
    put(i,aufrufe=x[3],likes=x[4],kommentare=x[5],shares=x[6],saves=x[7],avg_wiedergabe_s=x[8],ganz_gesehen_pct=round(float(x[9])*100,1),wiedergabe_h=round(int(x[10])/3600,1),neue_abos=x[11])
    if not by[i]['dauer_s']: by[i]['dauer_s']=str(round(int(x[2])/1000))
    if x[15].strip(): curves[i]=[int(v) for v in x[15].split()]
    by[i]['_tt']=round(int(x[2])/1000)
for l in lines('tt_reichweite.txt'):
    k,v=l.split();put(tid[k]+'-TikTok',reichweite=v)
# Meta: I = Facebook, i = Instagram; F15a/F15b = zwei Posts derselben Folge -> Summe
def hrs(s):
    m={k:int(v) for v,k in re.findall(r'(\d+)([dhms])',s)};return round(m.get('d',0)*24+m.get('h',0)+m.get('m',0)/60+m.get('s',0)/3600,2)
M={}
for l in lines('meta.txt'):
    p,rest=l.split(' ',1);x=rest.split('|');i=x[0].rstrip('ab')+('-Facebook' if p=='I' else '-Instagram');M.setdefault(i,[]).append(x)
for i,xs in M.items():
    s=lambda n:sum(int(x[n]) for x in xs if x[n]!='-');fb=i.endswith('Facebook');h=[hrs(x[10]) for x in xs]
    put(i,aufrufe=s(1),reichweite=s(3) if fb else s(2),likes=s(5),kommentare=s(6),shares=s(7),saves=s(8),neue_abos=s(9),wiedergabe_h=round(sum(h),2),avg_wiedergabe_s=round(sum(int(x[11])*int(x[1]) for x in xs)/max(1,s(1))))
V.sort(key=lambda r:(['YouTube','TikTok','Instagram','Facebook'].index(r['plattform']),r['folge']))
assert len({r['id'] for r in V})==len(V)
wr(G+'videos.csv',V,COL)
# Verlauf: nur anhaengen
VC=['id','folge','plattform','stand','aufrufe','reichweite','likes','kommentare','shares','saves','neue_abos','avg_wiedergabe_s','wiedergabe_h','bleiben_pct','ganz_gesehen_pct']
H=rd(G+'verlauf.csv');seen={(r['id'],r['stand']) for r in H}
if not H:
    for f in sorted(x for x in os.listdir(G) if x.startswith('videos_vor_')):
        for r in rd(G+f):
            if r.get('stand') and (r['id'],r['stand']) not in seen and r['stand']!=STAND: seen.add((r['id'],r['stand']));H.append(r)
H=[r for r in H if not(r['stand']==STAND and r['id'] in touched)]+[by[i] for i in touched]
H.sort(key=lambda r:(r['id'],r['stand']));wr(G+'verlauf.csv',H,VC)
# Tageswerte: ein Datensatz je Plattform+Tag
TC=['id','plattform','datum','aufrufe','reichweite','interaktionen','likes','kommentare','shares','follower','neue_follower']
T={r['id']:r for r in rd(G+'tageswerte.csv')}
for l in lines('tage.txt'):
    p,m,s,v=l.split('|');d=dt.date.fromisoformat(s)
    for n,x in enumerate(v.split()):
        day=(d+dt.timedelta(n)).isoformat()
        if day<'2026-11-28': continue
        r=T.setdefault(p+'-'+day,dict(dict.fromkeys(TC,''),id=p+'-'+day,plattform=p,datum=day));r[m]=x
for r in T.values():
    if r['plattform']=='TikTok' and r['likes']!='': r['interaktionen']=str(sum(int(r[c] or 0) for c in('likes','kommentare','shares')))
wr(G+'tageswerte.csv',sorted(T.values(),key=lambda r:(r['datum'],r['plattform'])),TC)
F={(r['plattform'],r['stand']):r for r in rd(G+'follower_verlauf.csv')}
for r in rd(raw+'follower.csv'): F.setdefault((r['plattform'],r['stand']),r)
wr(G+'follower_verlauf.csv',sorted(F.values(),key=lambda r:(r['plattform'],r['stand'])),['plattform','stand','follower'])
# Bindung: aktuelle Kurve je Video; Knick = groesster relativer Verlust in 2 s zwischen Sek. 8 und 90 % der Laenge
B={r['id']:r for r in rd(G+'bindung.csv')}
for i,c in curves.items():
    n=len(c)-1;best=(0,0)
    for s in range(8,max(9,int(n*.9)-1)):
        if c[s]>0: best=max(best,((c[s]-c[s+2])/c[s],s))
    s=best[1];r=by[i]
    B[i]=dict(id=i,folge=r['folge'],titel=r['titel'],plattform=r['plattform'],laenge_s=n,nach_3s=c[3],nach_10s=c[10],mitte_pct=c[n//2],ende_pct=c[-1],knick_s=s,knick_von=c[s],knick_auf=c[s+2],kurve=' '.join(map(str,c)),stand=STAND)
wr(G+'bindung.csv',sorted(B.values(),key=lambda r:r['id']),['id','folge','titel','plattform','laenge_s','nach_3s','nach_10s','mitte_pct','ende_pct','knick_s','knick_von','knick_auf','kurve','stand'])
print('videos',len(V),'aktualisiert',len(touched),'verlauf',len(H),'tage',len(T),'bindung',len(B))
