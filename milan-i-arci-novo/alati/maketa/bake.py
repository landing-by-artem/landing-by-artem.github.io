import bpy,json,os,sys
D=os.path.dirname(os.path.abspath(__file__));Q=float(sys.argv[1]) if len(sys.argv)>1 else 1
bpy.ops.wm.open_mainfile(filepath=D+'/hlad.blend');S=bpy.context.scene;T=json.load(open(D+'/tacke.json'))
S.render.engine='CYCLES';S.cycles.device='CPU';S.cycles.use_denoising=False;S.cycles.max_bounces=3;S.cycles.diffuse_bounces=2
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background']
O=bpy.data.objects
# zemlja: samo gornje strane pločica idu u lightmapu, ostalo u ugao (vrednost upisuje spakuj.py)
g=O['zemlja'].data;uv=g.uv_layers[0].data
for p in g.polygons:
    if p.normal.z<-.5 and p.center.z>.03:p.flip()
g.update()
for p in g.polygons:
    c=p.center;zem=(c.x+5)**2+(c.y+1.6)**2<1.44
    if p.normal.z<.9 or c.z<.03 or (zem and c.z<.08):
        for l in p.loop_indices:uv[l].uv=(.004,.004)
# prozirna krošnja za meku senku neba
m=bpy.data.materials.new('kr');m.use_nodes=True;n=m.node_tree;tr=n.nodes.new('ShaderNodeBsdfTransparent');tr.inputs[0].default_value=(.62,.62,.62,1);n.links.new(tr.outputs[0],n.nodes['Material Output'].inputs[0])
K=[]
for x,y,z,r in T['krosnja']:
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=r*.9,location=(x,y,z));o=bpy.context.object;o.data.materials.append(m);K.append(o)
def bake(o,size,samples,name):
    im=bpy.data.images.new(name,size,size,float_buffer=True);im.colorspace_settings.name='Non-Color'
    for sl in o.material_slots:
        nt=sl.material.node_tree;nd=nt.nodes.get('BK') or nt.nodes.new('ShaderNodeTexImage');nd.name='BK';nd.image=im;nt.nodes.active=nd
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;S.cycles.samples=samples
    bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=4)
    im.filepath_raw=f'{D}/{name}.exr';im.file_format='OPEN_EXR';im.save();print('OK',name,flush=True)
O['sijalice'].hide_render=True
bg.inputs[0].default_value=(1,1,1,1);bg.inputs[1].default_value=1
if 'zemlja' in sys.argv or 'lampe' not in sys.argv:bake(O['zemlja'],1024,int(160*Q),'z_nebo')
if 'lampe' not in sys.argv:bake(O['kuca'],2048,int(96*Q),'k_nebo')
bg.inputs[1].default_value=0
for o in K:o.hide_render=True
def pl(p,e,r=.06):
    l=bpy.data.lights.new('l','POINT');l.energy=e;l.shadow_soft_size=r;o=bpy.data.objects.new('l',l);o.location=p;S.collection.objects.link(o)
for p in T['sijalice']:pl(p,13)
for p in((7.0,-3.6,3.55),(-7.9,1.5,3.55)):pl(p,130,.15)
pl((-3.575,2.1,2.5),40,.08)
def ar(x,z,w,h,e):  # svetlo iz prozora
    l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size=w;l.size_y=h;l.energy=e;o=bpy.data.objects.new('a',l);o.location=(x,2.38,z);o.rotation_euler=(1.2,0,0);S.collection.objects.link(o)
for x in(-4.6,-2.55,2.35,4.45):ar(x,2.1,.9,2,70)
ar(-.3,1.7,1.3,2.6,150)
if 'zemlja' in sys.argv or 'lampe' not in sys.argv:bake(O['zemlja'],1024,int(256*Q),'z_lampe')
if 'izvoz' not in sys.argv:bake(O['kuca'],1024,int(80*Q),'k_lampe')
for o in list(bpy.data.objects):
    if o.type!='MESH' or o in K:bpy.data.objects.remove(o)
for me in O:
    me.data.materials.clear()
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=D+'/hlad_raw.glb',export_vertex_color='ACTIVE',export_all_vertex_colors=True,export_materials='EXPORT',export_yup=True,use_selection=True,export_apply=False)
