"""Svi proizvodi i boje za Glasno: python3 alati/odeca/sve.py [px uzoraka [id ...]]  -> radovi/gromko/odeca/<id>-<boja>.webp, duks-00..15.webp"""
import sys,time;sys.path.insert(0,'alati/odeca')
from odeca import *
px=int(sys.argv[1]) if len(sys.argv)>1 else 900;uz=int(sys.argv[2]) if len(sys.argv)>2 else 40;samo=sys.argv[3:]
L,Ro,C,La,B,Ko,M,N='#C6FF00','#FF2E88','#1B1B1D','#B9A6FF','#FAFAFA','#2B3BFF','#8A9A3B','#FF6A13'
FILM=[1,4,6,8,10,12,14,16,18,20,22,24,27,30,36,46]
IZ='radovi/gromko/odeca';os.makedirs(IZ,exist_ok=True);T='/tmp/tx';os.makedirs(T,exist_ok=True)
P=[('hoodie','hoodie',[L,Ro,C,La],('GLASNIJE',100,104,15)),('tee','tee',[B,Ko,Ro],('BUKA',100,96,21)),('cargo','pants',[M,C,Ko],None),('sweat','long',[La,L,B],('EHO',100,98,28)),('bomber','bomber',[Ro,N,C],None),('cap','cap',[C,L,Ro],('G',100,92,42)),('bag','bag',[B,L],('GLASNO',100,138,18.5)),('socks','socks',[Ro,Ko,L],None)]
def lum(h): n=int(h[1:],16);return ((n>>16)*299+(n>>8&255)*587+(n&255)*114)/1000
def tamno(h,k): return '#%02x%02x%02x'%tuple(int(int(h[i:i+2],16)*k) for i in (1,3,5))
def obuci(id,v,boja,pr,O):
    ink='#0C0C0E' if lum(boja)>150 else '#FFFFFF';k2=tamno(boja,.18)
    def cr(im,d,k):
        q=lambda *a:[x*k for x in a]
        if v=='bomber': d.rectangle(q(0,168,200,200),fill='#141416');d.polygon(q(-5,150,46,159,46,180,-5,180),fill='#141416');d.polygon(q(205,150,154,159,154,180,205,180),fill='#141416');d.line(q(100,28,100,168),fill='#e9e9ee',width=int(2.6*k))
        if v=='pants': d.rectangle(q(0,0,200,26),fill='#141416' if lum(boja)>60 else '#3a3a40')
        if v=='socks':
            s='#0C0C0E' if lum(boja)>150 else '#FFFFFF'
            for y in (22,42): d.rectangle(q(0,y,90,y+9),fill=s);d.rectangle(q(90,y+6,200,y+15),fill=s)
        if pr: tekst(d,k,*pr,ink)
    n=f'{T}/{id}{boja[1:]}';slika(n+'a.png',boja,cr);slika(n+'z.png',boja,lambda im,d,k:v=='bomber' and cr(im,d,k));slika(n+'t.png',k2,lambda *a:None);slika(n+'s.png','#141416',lambda *a:None);slika(n+'b.png','#FFFFFF' if lum(boja)<235 else '#0c0c0e',lambda *a:None)
    m={c:materijal(c,n+c+'.png',.33 if c!='s' else .45) for c in 'aztsb'};m['c']=materijal('c',n+'z.png')
    uloge={'hoodie':'aztcbb','bomber':'as','cap':'acs','pants':'acc','bag':'acc','socks':'aa'}.get(v,'a')
    if v=='hoodie': uloge='actcbb'
    for i,o in enumerate(O): o.data.materials.clear();o.data.materials.append(m[uloge[i]]);o.data.materials.append(m['z'] if uloge[i]=='a' else m[uloge[i]])
def snimi(S,ime,q=86):
    S.render.filepath='/tmp/o.png';bpy.ops.render.render(write_still=True);Image.open('/tmp/o.png').save(f'{IZ}/{ime}.webp',quality=q,method=6,alpha_quality=90)
for id,v,boje,pr in P:
    if samo and id not in samo: continue
    t=time.time();S=scena(px,uz);rnd=random.Random(3);O=[]
    for i,(p,s,z,pp) in enumerate(vrste(v)): o=objekat(f'd{i}',p,s,z,rnd);tkanina(o,pp);O.append(o)
    if v in('cap','bag','socks','pants'): S.camera.location.y=-5.0 if v!='cap' else -4.4
    if v=='cap': S.camera.location.z=.02
    film=v=='hoodie' and not samo or 'film' in samo
    if film: obuci(id,v,L,pr,O)
    for f in range(1,47):
        S.frame_set(f)
        if film and f in FILM: snimi(S,f'duks-{FILM.index(f):02d}',82)
    if 'film' in samo: continue
    for i,b in enumerate(boje): obuci(id,v,b,pr,O);snimi(S,f'{id}-{i}')
    print(id,round(time.time()-t),flush=True)
