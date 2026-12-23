# Maketa kafića Hlad. Pokretanje: python3 kafic.py [bake] -> hlad.glb + lightmape
import bpy,math,random,sys,json,os
from mathutils import Vector,Matrix
D=os.path.dirname(os.path.abspath(__file__));random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene;C=bpy.context.collection
def srgb(h):
    h=h.lstrip('#');return tuple((c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4) for c in (int(h[i:i+2],16)/255 for i in(0,2,4)))
M={}
def mat(h):
    if h not in M:
        m=bpy.data.materials.new(h);m.use_nodes=True
        b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*srgb(h),1);b.inputs['Roughness'].default_value=.9;m['hex']=h;M[h]=m
    return M[h]
GR={'zemlja':[], 'kuca':[], 'staklo':[], 'sijalice':[]}
def reg(o,h,g='kuca',smooth=False):
    o.data.materials.clear();o.data.materials.append(mat(h));GR[g].append(o)
    if smooth:
        for p in o.data.polygons:p.use_smooth=True
    return o
def bevel(o,w,s=1):
    m=o.modifiers.new('b','BEVEL');m.width=w;m.segments=s;m.limit_method='ANGLE';return o
def box(x,y,z,sx,sy,sz,h,g='kuca',b=.02,rz=0,rx=0,ry=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z),rotation=(rx,ry,rz));o=bpy.context.object;o.scale=(sx,sy,sz);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if b:bevel(o,b)
    return reg(o,h,g)
def cyl(x,y,z,r,d,h,g='kuca',v=16,r2=None,rx=0,ry=0,b=0,sm=True):
    bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r if r2 is None else r2,depth=d,location=(x,y,z),rotation=(rx,ry,0));o=bpy.context.object
    if b:bevel(o,b)
    if sm:
        for p in o.data.polygons:p.use_smooth=len(p.vertices)==4
    return reg(o,h,g)
def ball(x,y,z,r,h,g='kuca',s=(1,1,1),sub=2):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub,radius=r,location=(x,y,z));o=bpy.context.object;o.scale=s;return reg(o,h,g,True)
def tor(x,y,z,R,r,h,g='kuca',rx=0,ry=0,rz=0,a=24,b=6):
    bpy.ops.mesh.primitive_torus_add(location=(x,y,z),rotation=(rx,ry,rz),major_radius=R,minor_radius=r,major_segments=a,minor_segments=b);return reg(bpy.context.object,h,g,True)
def tube(pts,r,h,g='kuca',res=3,rad=None,smooth=True):
    cu=bpy.data.curves.new('c','CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=res-1;cu.use_fill_caps=True
    sp=cu.splines.new('POLY');sp.points.add(len(pts)-1)
    for i,p in enumerate(pts):
        sp.points[i].co=(*p,1)
        if rad:sp.points[i].radius=rad[i]
    o=bpy.data.objects.new('t',cu);C.objects.link(o);bpy.context.view_layer.objects.active=o
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.ops.object.convert(target='MESH');o=bpy.context.object
    return reg(o,h,g,smooth)
def poly(pts,y,d,h,g='kuca',b=.02):  # profil u ravni XZ, istisnut po Y
    me=bpy.data.meshes.new('p');n=len(pts)
    v=[(x,y,z) for x,z in pts]+[(x,y+d,z) for x,z in pts]
    f=[list(range(n)),list(range(2*n-1,n-1,-1))]+[[i,i+n,(i+1)%n+n,(i+1)%n] for i in range(n)]
    me.from_pydata(v,[],f);o=bpy.data.objects.new('p',me);C.objects.link(o)
    bpy.context.view_layer.objects.active=o;bpy.ops.object.select_all(action='DESELECT');o.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT')
    if b:bevel(o,b)
    return reg(o,h,g)

ZUTA='#F2BE45';ZUTA2='#EDB62A';BELA='#FBF6E6';PLAVA='#2A45B8';PL2='#1E3390';CRV='#D9432F';CREP='#B4573F';SIVA='#B9B3A2';KAL='#E9DDBB';DRVO='#8A5A36';ZEL='#3F7D4E';TAM='#23262F'
# ---- osnova: disk kao sunčanik
cyl(0,0,-.42,10,.8,PLAVA,'kuca',96,b=.06)
cyl(0,0,-.03,9.62,.1,KAL,'zemlja',96)
# kaldrma u lepezi
r=.55
row=0
while r<9.3:
    n=max(5,int(2*math.pi*r/ .86));w=.62
    for i in range(n):
        a0=(i+.5*(row%2))/n*2*math.pi;gap=.05/r
        rr0,rr1=r,min(r+w-.05,9.45);da=2*math.pi/n-gap
        x=(rr0+rr1)/2*math.cos(a0);y=(rr0+rr1)/2*math.sin(a0)
        if y>2.7 and abs(x)<6.7 : continue
        seg=3;pts=[]
        for k in range(seg+1):pts.append((rr0,a0-da/2+da*k/seg))
        for k in range(seg,-1,-1):pts.append((rr1,a0-da/2+da*k/seg))
        z=.05+random.uniform(-.008,.012);m=len(pts)
        top=[(q*math.cos(a),q*math.sin(a),z) for q,a in pts];ins=[]
        cx=sum(t[0] for t in top)/m;cy=sum(t[1] for t in top)/m
        ins=[(cx+(t[0]-cx)*.93,cy+(t[1]-cy)*.93,z) for t in top];bot=[(t[0],t[1],.01) for t in top]
        me=bpy.data.meshes.new('k');me.from_pydata(ins+bot,[],[list(range(m))]+[[i2,i2+m,(i2+1)%m+m,(i2+1)%m] for i2 in range(m)])
        o=bpy.data.objects.new('k',me);C.objects.link(o)
        reg(o,random.choice(['#EFE3C2','#E8DAB4','#F3E9CC','#E3D3A9','#ECDFBE']),'zemlja')
    r+=w;row+=1
# časovi po obodu
for h in range(24):
    a=math.radians(-90-(h-13)*15);R=9.78
    big=h%6==0 or h%3==0
    o=box(R*math.cos(a),R*math.sin(a),.0,.34 if big else .2,.09 if big else .05,.08,ZUTA if big else BELA,b=0,rz=a)
# ---- kuća
x0,x1,y0,y1,H=-6.2,5.6,2.6,6.9,4.3
box((x0+x1)/2,(y0+y1)/2,H/2,x1-x0,y1-y0,H,ZUTA,b=.03)
box((x0+x1)/2,(y0+y1)/2-.0,.35,x1-x0+.16,y1-y0+.16,.7,'#D9CFB4',b=.03)
for z,e,t in((H-.1,.22,.16),(H+.06,.4,.14),(3.75,.1,.08)):box((x0+x1)/2,(y0+y1)/2,z,x1-x0+2*e,y1-y0+2*e,t,BELA,b=.03)
# krov
rz=H+.12;rh=2.35;ov=.55;ym=(y0+y1)/2
poly_pts=[]
def roof():
    me=bpy.data.meshes.new('r');X0,X1=x0-ov,x1+ov;Y0,Y1=y0-ov,y1+ov
    v=[(X0,Y0,rz),(X1,Y0,rz),(X1,Y1,rz),(X0,Y1,rz),(X0+1.5,ym,rz+rh),(X1-1.5,ym,rz+rh)]
    me.from_pydata(v,[],[(0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4),(3,2,1,0)]);o=bpy.data.objects.new('r',me);C.objects.link(o);reg(o,CREP)
roof()
# redovi crepa
N=11
for side in(-1,1):
    for i in range(N):
        t=(i+.5)/N;yy=(y0-ov if side<0 else y1+ov);y=yy+(ym-yy)*t;z=rz+rh*t;L0=x0-ov+1.5*t;L1=x1+ov-1.5*t
        an=math.atan2(rh,abs(ym-yy))
        box((L0+L1)/2,y,z+.04,L1-L0,math.hypot(rh,ym-yy)/N*1.02,.1,random.choice([CREP,'#A84E38','#BF6147','#B0523B']),b=.02,rx=(an+.17)*(-side) if side>0 else an+.17)
tube([(x0-ov+1.5,ym,rz+rh+.08),(x1+ov-1.5,ym,rz+rh+.08)],.13,'#9C4632')
for sx in(-1,1):
    bx=(x0-ov) if sx<0 else x1+ov
    for yy in(y0-ov,y1+ov):tube([(bx,yy,rz+.05),(bx-sx*1.5,ym,rz+rh+.06)],.09,'#9C4632')
# dimnjaci
for x,s in((-3.9,1),(3.4,.8)):
    box(x,ym+.7,rz+rh+.15,.6*s,.6*s,1.5*s,BELA);box(x,ym+.7,rz+rh+.15+.8*s,.76*s,.76*s,.14,CREP)
# barokni zabat
cx=-.3;gw=2.15
prof=[(-gw,0),(gw,0),(gw,.35),(gw-.25,.5)]
for k in range(9):
    a=math.pi*k/8/2;prof.append((gw-.25-.75*math.sin(a),.5+.75*(1-math.cos(a))))
prof+= [(gw-1.0,1.45)]
for k in range(13):
    a=math.pi*k/12;prof.append((1.0*math.cos(a),1.5+.72*math.sin(a)))
prof+= [(-gw+1.0,1.45)]
for k in range(8,-1,-1):
    a=math.pi*k/8/2;prof.append((-(gw-.25-.75*math.sin(a)),.5+.75*(1-math.cos(a))))
prof+=[(-gw+.25,.5),(-gw,.35)]
poly([(cx+x,H+.02+z) for x,z in prof],y0-.42,.5,BELA)
poly([(cx+x*.9,H+.1+z*.93) for x,z in prof],y0-.47,.2,ZUTA)
cyl(cx,y0-.5,H+1.62,.34,.12,BELA,v=28,rx=math.pi/2);cyl(cx,y0-.55,H+1.62,.27,.1,PLAVA,v=28,rx=math.pi/2)
# natpis
f=bpy.data.fonts.load(D+'/any.ttf')
cu=bpy.data.curves.new('n','FONT');cu.body='HLAD';cu.font=f;cu.size=.92;cu.extrude=.05;cu.align_x='CENTER';cu.resolution_u=3
o=bpy.data.objects.new('n',cu);C.objects.link(o);o.location=(cx,y0-.55,H+.34);o.rotation_euler=(math.pi/2,0,0)
bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.convert(target='MESH');reg(bpy.context.object,PL2)
# prozori i vrata
def arch(w,h,r=.18):
    p=[(-w/2,0),(w/2,0),(w/2,h-r)]
    for k in range(1,9):
        a=math.pi*k/9;p.append((w/2*math.cos(a),h-r+r*math.sin(a)))
    p.append((-w/2,h-r));return p
def prozor(x,z,w,h,door=False,sides=(-1,1)):
    A=arch(w+.36,h+.18,.24);poly([(x+a,z-.0+b) for a,b in A],y0-.12,.16,BELA)
    A=arch(w,h,.2);poly([(x+a,z+b) for a,b in A],y0-.15,.05,TAM,b=0)
    A=arch(w-.16,h-.1,.18);poly([(x+a,z+.05+b) for a,b in A],y0-.175,.03,'#27356E','staklo',b=0)
    fr=PLAVA
    box(x,y0-.19,z+h/2,.09,.07,h-.05,fr,b=.01)
    for s in(-1,1):box(x+s*(w/2-.05),y0-.19,z+h/2-.1,.1,.07,h-.2,fr,b=.01)
    box(x,y0-.19,z+h*.7,w,.07,.09,fr,b=.01);box(x,y0-.19,z+.05,w,.07,.1,fr,b=.01)
    if door:
        for s in(-1,1):
            box(x+s*w/4,y0-.18,z+.45,w/2-.12,.05,.75,fr,b=.02);box(x+s*w/4,y0-.215,z+.45,w/2-.34,.03,.5,PL2,b=.01)
            ball(x+s*.1,y0-.27,z+1.05,.045,ZUTA)
    else:
        box(x,y0-.28,z-.04,w+.5,.36,.1,BELA)
        for s in sides:  # kapci
            kx=x+s*(w/2+.42);box(kx,y0-.13,z+h*.47,.5,.08,h*.92,PLAVA,b=.015)
            for k in range(9):box(kx,y0-.185,z+.2+k*(h*.84-.2)/8,.38,.03,.07,PL2,b=0,rx=.5)
prozor(-4.6,1.05,1.05,2.3,sides=(-1,))
prozor(cx,.12,1.5,3.05,True)
prozor(2.35,1.05,1.05,2.3,sides=(-1,))
# veliki izlog levo i desno od vrata -> jedan levi prozor vise
prozor(-2.55,1.05,1.05,2.3,sides=(1,))
prozor(4.45,1.05,1.05,2.3,sides=(1,))
for lx in(-3.575,):
    box(lx,y0-.1,2.75,.12,.1,.3,PL2);tube([(lx,y0-.12,2.8),(lx,y0-.34,2.95),(lx,y0-.4,2.8)],.025,PL2);cyl(lx,y0-.4,2.72,.17,.16,PL2,v=12,r2=.05);ball(lx,y0-.4,2.62,.08,'#FFE9A8','sijalice',sub=2)
# stepenik
box(cx,y0-.55,.09,2.3,.95,.18,'#D9CFB4',b=.03);
# pilastri
for x in(x0+.18,-1.55-.0,.95,x1-.18):box(x,y0-.08,2.35,.3,.14,3.1,BELA,b=.02)
# tenda, prugasta
def tenda(xa,xb,z,d,drop):
    n=int(round((xb-xa)/.36));w=(xb-xa)/n;an=math.atan2(drop,d);L=math.hypot(d,drop)
    for i in range(n):
        c=PLAVA if i%2==0 else BELA;x=xa+(i+.5)*w
        box(x,y0-.12-d/2,z-drop/2,w,L,.05,c,b=0,rx=an)
        cyl(x,y0-.12-d,z-drop-.0,w/2,.045,c,v=16,rx=math.pi/2,sm=False)
    tube([(xa,y0-.12-d,z-drop+.01),(xb,y0-.12-d,z-drop+.01)],.035,BELA)
    for x in(xa+.05,xb-.05):tube([(x,y0-.1,z-1.0),(x,y0-.12-d+.05,z-drop)],.025,PL2)
tenda(1.35,5.45,3.72,1.75,.75)
# sandučići sa cvećem ispod levih prozora
def cvet(x,y,z,n=16,w=1.0,cs=(CRV,'#F08A7A',BELA)):
    box(x,y,z,w,.3,.26,PL2,b=.02)
    for i in range(n):
        a,b=random.uniform(-w/2+.08,w/2-.08),random.uniform(-.14,.12);h=random.uniform(.17,.34)
        ball(x+a,y+b,z+h*.75,random.uniform(.08,.12),ZEL if i%3 else '#4F9160',sub=1)
        if i%2:ball(x+a+.03,y+b-.05,z+h+.02,.055,random.choice(cs),sub=1)
cvet(-4.6,y0-.34,1.14);cvet(-2.55,y0-.34,1.14)
# mačka na prozoru desno
def macka(x,y,z,c='#E08A3A'):
    ball(x,y,z+.12,.17,c,s=(1.5,.9,.8));ball(x-.27,y-.03,z+.2,.105,c)
    for s in(-1,1):cyl(x-.29,y-.03+s*.055,z+.31,.04,.09,c,v=6,r2=0)
    tube([(x+.22,y,z+.07),(x+.36,y-.08,z+.06),(x+.34,y-.17,z+.06),(x+.15,y-.19,z+.06)],.035,c)
macka(2.45,y0-.3,1.06)
# ---- drvo bođoš
T=Vector((-5.0,-1.6,0))
def P(*a):return tuple(T+Vector(a))
KORA='#9A9080'
tube([P(0,0,-.05),P(.05,.02,.5),P(.12,.05,1.6),P(.05,.1,2.8),P(.2,.1,3.8)],.42,KORA,res=5,rad=[1.35,1,.82,.72,.62])
for q in range(6):
    a=q/6*6.283;tube([P(.3*math.cos(a),.3*math.sin(a),.35),P(.62*math.cos(a),.62*math.sin(a),.06),P(.9*math.cos(a),.9*math.sin(a),.0)],.13,KORA,rad=[1,.8,.2])
BR=[((.2,.1,3.4),(1.3,-.3,4.8),(2.6,-.6,5.9),(3.4,-.6,6.6)),((.1,.1,3.2),(-.9,.3,4.7),(-1.7,.5,6.0),(-2.0,.5,6.8)),((.2,.1,3.6),(.5,1.2,5.0),(.9,2.0,6.2),(1.1,2.3,7.0)),((.2,.1,3.6),(.3,-.9,5.1),(.2,-1.9,6.3),(.2,-2.3,7.0)),((.2,.1,3.7),(.4,.2,5.4),(.5,.2,7.0),(.6,.1,8.0))]
for b in BR:tube([P(*p) for p in b],.24,KORA,res=3,rad=[1,.7,.42,.15])
tor(T.x,T.y,.1,1.25,.09,SIVA,a=40)
cyl(T.x,T.y,.04,1.2,.1,'#7A6248','zemlja',v=36,sm=False)
KR=[(3.0,-.6,6.9,1.9),(-1.9,.5,6.9,1.8),(1.0,2.0,7.2,1.8),(.2,-2.2,7.2,1.75),(.6,.1,8.3,2.1),(1.7,.9,8.0,1.6),(-.8,-1.0,8.0,1.6),(1.9,-1.8,7.4,1.4),(-.9,1.9,7.5,1.3),(3.9,.5,6.6,1.15)]
krosnja=[[T.x+a,T.y+b,c,r] for a,b,c,r in KR]
# ---- stolovi i stolice
def stolica(x,y,rot,c):
    k=len(GR['kuca']);cyl(0,0,.47,.21,.05,c,v=18,b=.0)
    for sx in(-1,1):
        tube([(sx*.15,-.14,.46),(sx*.19,-.19,.05)],.021,c,res=2);tube([(sx*.15,.14,.46),(sx*.18,.2,.05)],.021,c,res=2)
    pts=[]
    for i in range(13):
        a=math.pi*i/12;pts.append((.2*math.cos(a),.17+.07*math.sin(a),.48+.46*min(1,1.25*math.sin(a))))
    tube(pts,.023,c,res=2);pts=[]
    for i in range(9):
        a=math.pi*i/8;pts.append((.11*math.cos(a),.18+.05*math.sin(a),.48+.31*min(1,1.25*math.sin(a))))
    tube(pts,.017,c,res=2);tor(0,0,.27,.165,.012,c,a=18,b=4)
    R=Matrix.Translation((x,y,.05))@Matrix.Rotation(rot,4,'Z')
    for o in GR['kuca'][k:]:o.matrix_world=R@o.matrix_world
def solja(x,y,z,c=BELA):
    cyl(x,y,z+.012,.095,.018,c,v=18);cyl(x,y,z+.06,.04,.08,c,v=16,r2=.058);cyl(x,y,z+.096,.05,.008,'#6B3E22',v=14);tor(x+.065,y,z+.06,.026,.009,c,rx=math.pi/2,a=12,b=4)
def casa(x,y,z,c):
    cyl(x,y,z+.09,.038,.18,c,v=14,r2=.048);tube([(x,y,z+.12),(x+.03,y,z+.27)],.007,CRV,res=2)
def sto(x,y,ch,c,st):
    cyl(x,y,.07,.27,.05,PL2,v=20,b=.01);cyl(x,y,.42,.035,.68,PL2,v=10);cyl(x,y,.79,.44,.05,BELA,v=32,b=.012)
    for a in ch:
        a=math.radians(a);stolica(x+.72*math.cos(a),y+.72*math.sin(a),a-math.pi/2,c)
    z=.815
    for i,s in enumerate(st):
        a=math.radians(ch[i%len(ch)]+ (25 if i>=len(ch) else 0));px,py=x+.24*math.cos(a),y+.24*math.sin(a)
        if s=='k':solja(px,py,z)
        elif s=='l':casa(px,py,z,ZUTA)
        elif s=='v':casa(px,py,z,'#B9385A')
        elif s=='d':
            cyl(px,py,z+.012,.13,.02,BELA,v=20);ball(px,py,z+.04,.075,'#D8923E',s=(1.2,.8,.6),sub=1);ball(px+.05,py+.05,z+.035,.04,CRV,sub=1)
sto(-1.6,-1.0,(200,340,90),'#B07A48','kkd');sto(1.6,-.2,(180,20),PLAVA,'lk');sto(4.2,-1.3,(150,275,30),'#B07A48','dkl')
sto(-1.9,-4.4,(170,10),PLAVA,'kd');sto(1.7,-3.6,(120,240,0),'#B07A48','llk');sto(4.6,-4.6,(200,60),PLAVA,'kk');sto(-4.6,-5.0,(80,200),'#B07A48','vk')
# ---- saksije, tabla, fenjer, bicikl
def saksija(x,y,r=.34,c=BELA,k=1):
    cyl(x,y,.32,r*.8,.55,c,v=20,r2=r,b=.01);ball(x,y,.95*k,r*1.35,ZEL,sub=3);ball(x+.1,y-.12,1.05*k,r*.9,'#4F9160',sub=2)
saksija(-1.75,1.62);saksija(1.12,1.62);saksija(7.4,-.6,.4,PLAVA);saksija(7.2,1.0,.32,ZUTA)
for s in(-1,1):box(2.95,1.1+s*.17,.55,.62,.04,1.0,DRVO,b=.01,rx=s*-.2 if False else s*.2);
box(2.95,1.1-.2,.58,.5,.03,.78,TAM,b=0,rx=-.2 if False else -.2)
for k,w in enumerate((.34,.24,.3,.2)):box(2.95-.03*k,1.1-.235+.03*(1.5-k)*-.0-(.0),.8-k*.14,w,.012,.03,BELA,b=0,rx=-.2)
def fenjer(x,y):
    cyl(x,y,.2,.17,.4,PL2,v=12,r2=.09);cyl(x,y,1.9,.05,3.4,PL2,v=10);tor(x,y,3.55,.1,.03,PL2,a=14)
    cyl(x,y,3.85,.12,.42,'#FFE9A8','sijalice',v=6,r2=.2,sm=False);cyl(x,y,4.14,.27,.2,PL2,v=6,r2=.03,sm=False);ball(x,y,4.3,.05,PL2)
fenjer(7.0,-3.6);fenjer(-7.9,1.5)
def bicikl(x,y,rot):
    k=len(GR['kuca'])
    for wx in(-.52,.52):
        tor(wx,0,.34,.31,.022,TAM,rx=math.pi/2,a=28);tor(wx,0,.34,.285,.01,SIVA,rx=math.pi/2,a=28,b=4)
        for i in range(6):
            a=i*math.pi/6;tube([(wx+.29*math.cos(a),0,.34+.29*math.sin(a)),(wx-.29*math.cos(a),0,.34-.29*math.sin(a))],.004,SIVA,res=1)
    c=CRV
    for a,b in(((-.52,0,.34),(-.05,0,.3)),((-.05,0,.3),(-.2,0,.8)),((-.52,0,.34),(-.17,0,.68)),((-.05,0,.3),(.4,0,.68)),((-.12,0,.55),(.38,0,.78)),((.52,0,.34),(.36,0,.95))):tube([a,b],.022,c,res=2)
    ball(-.22,0,.84,.09,DRVO,s=(1.6,.9,.5),sub=1);tube([(.24,-.26,.98),(.36,-.18,1.0),(.37,0,.96),(.36,.18,1.0),(.24,.26,.98)],.017,TAM,res=2)
    box(.6,0,.86,.26,.34,.22,'#C99A5B',b=.02);ball(.6,.06,1.0,.1,'#4F9160',sub=1);ball(.55,-.08,1.0,.07,CRV,sub=1);ball(.66,-.04,1.0,.06,ZUTA,sub=1)
    tor(-.05,0,.3,.08,.012,SIVA,rx=math.pi/2,a=14,b=4)
    R=Matrix.Translation((x,y,.05))@Matrix.Rotation(rot,4,'Z')@Matrix.Rotation(.09,4,'X')
    for o in GR['kuca'][k:]:o.matrix_world=R@o.matrix_world
bicikl(6.35,2.0,math.radians(-62))
# golubovi
for x,y,a in((.2,-6.6,.3),(.8,-7.0,2),(-.7,-7.2,1.1)):
    ball(x,y,.17,.11,'#8D95A8',s=(1.4,.9,.9),sub=1);ball(x+.12*math.cos(a),y+.12*math.sin(a),.28,.055,'#5E6780',sub=1)
# lampice: kuća -> drvo -> fenjer
def niz(a,b,sag,n):
    a,b=Vector(a),Vector(b);pts=[]
    for i in range(n*2+1):
        t=i/(n*2);p=a.lerp(b,t);p.z-=sag*4*t*(1-t);pts.append(tuple(p))
    tube(pts,.012,TAM,res=1)
    for i in range(1,n*2,2):
        p=pts[i];cyl(p[0],p[1],p[2]-.05,.025,.06,TAM,v=6);ball(p[0],p[1],p[2]-.13,.07,'#FFE2A0','sijalice',sub=1);LB.append((p[0],p[1],p[2]-.13))
LB=[]
niz((x1-.1,y0-.3,4.0),(7.0,-3.6,3.7),.5,7);niz((7.0,-3.6,3.7),(-4.7,-1.7,3.6),.55,13);niz((-4.7,-1.7,3.6),(-3.6,y0-.3,4.0),.45,5);niz((cx+1.2,y0-.4,4.2),(1.2,-2.6,2.95),.25,5)
# ---- spajanje po grupama
def join(n):
    obs=GR[n]
    for o in obs:
        bpy.context.view_layer.objects.active=o;bpy.ops.object.select_all(action='DESELECT');o.select_set(True)
        for m in list(o.modifiers):bpy.ops.object.modifier_apply(modifier=m.name)
        a=o.data.color_attributes.new('Col','FLOAT_COLOR','CORNER');c=(*srgb(o.data.materials[0]['hex']),1)
        j=random.uniform(.97,1.03) if n=='kuca' else 1
        for d in a.data:d.color=(c[0]*j,c[1]*j,c[2]*j,1)
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs:o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0];bpy.ops.object.join();o=bpy.context.object;o.name=n;bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    while o.data.uv_layers:o.data.uv_layers.remove(o.data.uv_layers[0])
    o.data.uv_layers.new(name='UV');return o
O={n:join(n) for n in GR}
for n,o in O.items():print(n,len(o.data.polygons),sum(len(p.vertices)-2 for p in o.data.polygons))
g=O['zemlja'].data
for l in g.loops:
    v=g.vertices[l.vertex_index].co;g.uv_layers[0].data[l.index].uv=(.5+v.x/20,.5+v.y/20)
k=O['kuca'];bpy.ops.object.select_all(action='DESELECT');k.select_set(True);bpy.context.view_layer.objects.active=k
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=math.radians(66),island_margin=.0012,area_weight=.0,scale_to_bounds=False);bpy.ops.object.mode_set(mode='OBJECT')
json.dump({'krosnja':krosnja,'sijalice':LB},open(D+'/tacke.json','w'))
bpy.ops.wm.save_as_mainfile(filepath=D+'/hlad.blend')
