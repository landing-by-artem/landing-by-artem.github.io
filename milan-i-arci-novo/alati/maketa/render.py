import bpy,sys,math,os
from mathutils import Vector
D=os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.open_mainfile(filepath=D+'/hlad.blend');S=bpy.context.scene
S.render.engine='CYCLES';S.cycles.samples=24;S.cycles.use_denoising=True;S.render.threads_mode='AUTO'
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.55,.68,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.7
s=bpy.data.lights.new('s','SUN');s.energy=4;s.angle=.01;s.color=(1,.9,.7);so=bpy.data.objects.new('s',s);S.collection.objects.link(so);so.rotation_euler=(math.radians(40),math.radians(-25),0)
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);S.collection.objects.link(co);S.camera=co
p=eval(sys.argv[1]);t=eval(sys.argv[2]);c.lens=float(sys.argv[3])
co.location=p;co.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler()
S.render.resolution_x,S.render.resolution_y=1200,800;S.view_settings.view_transform='Standard'
S.render.filepath=sys.argv[4];S.render.image_settings.file_format='JPEG';bpy.ops.render.render(write_still=True)
