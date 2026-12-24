"""Glasno: odeća kao baloni. Obris -> dva sloja tkanine zašivena po ivici i šavovima -> pritisak (Blender cloth) -> Cycles.
python3 alati/odeca/odeca.py <izlaz> [vrsta ...]   (pip install bpy shapely scipy pillow)"""
import bpy,sys,os,math,random,numpy as np
from shapely.geometry import Polygon,LineString,Point
from shapely.ops import unary_union
from shapely import contains_xy
from scipy.spatial import Delaunay,cKDTree
from PIL import Image,ImageDraw,ImageFont,ImageFilter
OVDE=os.path.dirname(os.path.abspath(__file__))
FONT=os.path.join(OVDE,'print.ttf')
KOR=1.9   # razmak temena u jedinicama crteža 200x200
def glat(P,r=4):
    P=P.buffer(1.2).buffer(-1.2);c=list(P.exterior.coords)[:-1]
    for _ in range(3): c=[q for i in range(len(c)) for q in ((c[i-1][0]*.25+c[i][0]*.75,c[i-1][1]*.25+c[i][1]*.75),(c[i][0]*.75+c[(i+1)%len(c)][0]*.25,c[i][1]*.75+c[(i+1)%len(c)][1]*.25))]
    return Polygon(c).buffer(0)
RUCKA=[(74,88)]+[(100-26*math.cos(a),50-32*math.sin(a)) for a in np.linspace(0,math.pi,16)]+[(126,88)]
def R(*t): return Polygon(t)
def sve(*p): return unary_union(p)
RUK_L=[(62,34),(30,50),(4,142),(2,166),(34,172),(40,154),(56,96)]
def ogl(t): return [(200-x,y) for x,y in t]
TELO=[(80,28),(60,35),(48,60),(48,120),(46,184),(154,184),(152,120),(152,60),(140,35),(120,28),(111,37),(100,40),(89,37)]
DUGO=sve(R(*TELO),R(*RUK_L),R(*ogl(RUK_L)))
def sim(L): return L+[[(200-x,y) for x,y in l] for l in L]
# vrsta: obrisi delova (obris, šavovi, z pomak, pritisak)
def vrste(v):
    if v=='tee': return [(glat(sve(R(*TELO),R((62,34),(32,46),(2,88),(36,114),(54,92)),R(*ogl([(62,34),(32,46),(2,88),(36,114),(54,92)])))),sim([[(62,28),(54,60),(54,104)],[(9,80),(43,107)]])+[[(40,175),(160,175)],[(76,30),(86,43),(100,47),(114,43),(124,30)]],0,1)]
    if v=='long': return [(glat(DUGO),sim([[(62,28),(54,62),(56,106)],[(0,152),(42,160)]])+[[(40,172),(160,172)],[(76,30),(86,43),(100,47),(114,43),(124,30)]],0,1)]
    if v=='bomber': return [(glat(DUGO),sim([[(62,28),(54,62),(56,106)],[(0,148),(44,156)]])+[[(40,166),(160,166)],[(100,28),(100,184)]],0,1),(glat(R((78,24),(100,32),(122,24),(126,38),(100,48),(74,38)),3),[],9,.6)]
    if v=='hoodie': return [(glat(DUGO),sim([[(62,28),(54,62),(56,106)],[(0,150),(42,158)]])+[[(40,170),(160,170)]],0,1),
        (glat(Polygon([(100+31*math.cos(a)*(1 if math.sin(a)<0 else 1.02),30+30*math.sin(a)*(1.08 if math.sin(a)<0 else .72)) for a in np.linspace(0,6.283,40)][:-1])),[],-2,1),
        (Polygon([(100+18*math.cos(a),33+19*math.sin(a)) for a in np.linspace(0,6.283,40)][:-1]),[],17,.3),
        (glat(R((74,122),(126,122),(140,150),(138,166),(62,166),(60,150))),[],22,.7),
        (LineString([(88,56),(87,70),(89,88)]).buffer(2.4),[],25,.5),(LineString([(112,56),(113,70),(110,84)]).buffer(2.4),[],25,.5)]
    if v=='pants': return [(glat(R((52,14),(148,14),(156,60),(166,188),(112,188),(101,80),(99,80),(88,188),(34,188),(44,60))),[[(40,27),(160,27)],[(100,27),(100,84)],[(30,176),(94,176)],[(106,176),(170,176)]],0,1)]+[(glat(R((a,96),(a+24,96),(a+25,126),(a-1,126)),4),[],10,.8) for a in (38,137)]
    if v=='cap': return [(glat(Polygon([(100+58*math.cos(a),120-(74 if math.sin(a)>0 else 14)*math.sin(a)) for a in np.linspace(0,6.283,60)][:-1])),[[(100,40),(100,140)],[(100,46),(74,70),(64,140)],[(100,46),(126,70),(136,140)]],0,1),
        (glat(Polygon([(100+62*math.cos(a),110+17*math.sin(a)) for a in np.linspace(math.pi,0,24)]+[(100+68*math.cos(a),114+42*math.sin(a)) for a in np.linspace(0,math.pi,24)])),[],24,.55),(Point(100,46).buffer(7),[],6,.6)]
    if v=='bag': return [(glat(R((48,74),(152,74),(160,186),(40,186)),6),[[(44,86),(156,86)]],0,1),(LineString(RUCKA).buffer(6.5),[],7,.9),(LineString(RUCKA).buffer(6.5),[],-9,.9)]
    if v=='socks':
        S=R((40,18),(74,18),(75,112),(104,136),(112,156),(100,172),(84,172),(48,152),(38,130))
        return [(glat(S,7),[[(34,38),(80,38)],[(34,54),(80,54)],[(36,128),(70,106)],[(84,176),(108,142)]],0,1),(glat(Polygon([(x+68,y+6) for x,y in S.exterior.coords]),7),[[(102,44),(148,44)],[(102,60),(148,60)],[(104,134),(138,112)],[(152,182),(176,148)]],7,1)]
def mreza(P,savovi,rnd):
    b=[];L=P.exterior;n=int(L.length/KOR)
    for i in range(n): q=L.interpolate(i/n,normalized=True);b.append((q.x,q.y))
    s=[]
    for t in savovi:
        l=LineString(t).intersection(P.buffer(-.6))
        for g in (l.geoms if hasattr(l,'geoms') else [l]):
            if g.is_empty or g.length<3: continue
            m=max(2,int(g.length/KOR))
            for i in range(m+1): q=g.interpolate(i/m,normalized=True);s.append((q.x,q.y))
    x0,y0,x1,y1=P.bounds;u=[]
    for i,y in enumerate(np.arange(y0,y1,KOR*.866)):
        for x in np.arange(x0+(i%2)*KOR/2,x1,KOR): u.append((x+rnd.uniform(-.25,.25)*KOR,y+rnd.uniform(-.25,.25)*KOR))
    u=np.array(u);u=u[contains_xy(P.buffer(-KOR*.6),u[:,0],u[:,1])]
    fix=np.array(b+s);d,_=cKDTree(fix).query(u);u=u[d>KOR*.6]
    V=np.vstack([fix,u]);nf=len(fix)
    T=Delaunay(V).simplices;c=V[T].mean(1);T=T[contains_xy(P,c[:,0],c[:,1])]
    a=(V[T[:,1]]-V[T[:,0]]);bb=(V[T[:,2]]-V[T[:,0]]);kr=a[:,0]*bb[:,1]-a[:,1]*bb[:,0];T=T[abs(kr)>1e-3];kr=kr[abs(kr)>1e-3];T[kr>0]=T[kr>0][:,::-1]
    return V,T,nf
def objekat(ime,P,savovi,z,rnd):
    V,T,nf=mreza(P,savovi,rnd);N=len(V);f=lambda p,h:((p[0]-100)/100,h,-(p[1]-100)/100)
    vs=[f(p,-z/100) for p in V[:nf]]+[f(p,-z/100-.006) for p in V[nf:]]+[f(p,-z/100+.006) for p in V[nf:]]
    zad=lambda i:i if i<nf else i+N-nf
    fc=[tuple(int(i) for i in t) for t in T]+[tuple(int(zad(i)) for i in t[::-1]) for t in T if not all(i<nf for i in t)]
    me=bpy.data.meshes.new(ime);me.from_pydata(vs,[],fc);me.update();o=bpy.data.objects.new(ime,me);bpy.context.collection.objects.link(o)
    uv=me.uv_layers.new(name='uv');nT=len(T)
    XY=np.vstack([V,V[nf:]])
    for p in me.polygons:
        p.use_smooth=True;p.material_index=0 if p.index<nT else 1
        for li in p.loop_indices: x,y=XY[me.loops[li].vertex_index];uv.data[li].uv=(x/200,1-y/200)
    return o
def tkanina(o,pr):
    m=o.modifiers.new('c','CLOTH');s=m.settings;s.quality=6;s.mass=.12;s.tension_stiffness=22;s.compression_stiffness=22;s.shear_stiffness=8;s.bending_stiffness=.05
    s.tension_damping=8;s.compression_damping=8;s.shear_damping=8;s.air_damping=4;s.effector_weights.gravity=0;s.use_pressure=True;s.uniform_pressure_force=0;s.shrink_min=-.09
    m.collision_settings.use_collision=False
    s.uniform_pressure_force=0;s.keyframe_insert('uniform_pressure_force',frame=1);s.uniform_pressure_force=2.6*pr;s.keyframe_insert('uniform_pressure_force',frame=26)
    m.point_cache.frame_start=1;m.point_cache.frame_end=60;return m
def slika(put,boja,crtaj):
    W=2048;im=Image.new('RGB',(W,W),boja);d=ImageDraw.Draw(im);k=W/200
    crtaj(im,d,k);im.save(put)
def tekst(d,k,t,x,y,s,c):
    f=ImageFont.truetype(FONT,int(s*k));b=d.textbbox((0,0),t,font=f);d.text((x*k-(b[0]+b[2])/2,y*k-(b[1]+b[3])/2),t,font=f,fill=c)
def materijal(ime,tex,rough=.33):
    m=bpy.data.materials.new(ime);m.use_nodes=True;n=m.node_tree.nodes;b=n['Principled BSDF'];t=n.new('ShaderNodeTexImage');t.image=bpy.data.images.load(tex,check_existing=False);m.node_tree.links.new(t.outputs[0],b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=rough;b.inputs['Coat Weight'].default_value=.35;b.inputs['Coat Roughness'].default_value=.12;b.inputs['Sheen Weight'].default_value=.12
    return m
def scena(px,uz):
    bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;S.render.engine='CYCLES';S.cycles.samples=uz;S.cycles.use_denoising=True;S.cycles.max_bounces=5;S.render.film_transparent=True
    S.render.resolution_x=S.render.resolution_y=px;S.view_settings.view_transform='Standard';S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA';S.render.threads_mode='AUTO'
    S.frame_start=1;S.frame_end=60
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.38
    def svet(l,sz,e,c=(1,1,1),r=None):
        d=bpy.data.lights.new('l','AREA');d.energy=e;d.size=sz;d.color=c;o=bpy.data.objects.new('l',d);o.location=l;bpy.context.collection.objects.link(o)
        from mathutils import Vector
        o.rotation_euler=(-Vector(l)).to_track_quat('-Z','Y').to_euler()
    svet((-2.4,-3,3),1.6,125);svet((3.2,-1.6,.8),.9,46);svet((.5,-1.2,-3),2,10);svet((0,2.5,2.5),2,60)
    c=bpy.data.cameras.new('c');c.type='PERSP';c.lens=85;k=bpy.data.objects.new('c',c);k.location=(0,-5.6,.12);k.rotation_euler=(math.radians(88.8),0,0);bpy.context.collection.objects.link(k);S.camera=k
    return S
