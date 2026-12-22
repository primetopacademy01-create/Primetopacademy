import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from figures import *
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES';s.cycles.samples=4;s.cycles.use_denoising=False;s.cycles.max_bounces=1;s.cycles.transparent_max_bounces=9
s.world=b.data.worlds.new('Sky');s.world.use_nodes=True;s.world.node_tree.nodes['Background'].inputs[0].default_value=(.07,.094,.13,1)
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
def light(pos,aim,energy,size,color=(1,.91,.81),height=None):
 data=b.data.lights.new('Light','AREA');o=b.data.objects.new('Lamp',data);b.context.collection.objects.link(o);o.location=pos
 data.energy=energy;data.size=size;data.color=color
 if height:data.shape='RECTANGLE';data.size_y=height
 o.rotation_euler=(Vector(aim)-Vector(pos)).to_track_quat('-Z','Y').to_euler()
 return o
b.ops.object.camera_add();cam=b.context.object;s.camera=cam
def render(name,pos,aim,lens,w,h,quality=4):
 cam.location=pos;cam.rotation_euler=(Vector(aim)-Vector(pos)).to_track_quat('-Z','Y').to_euler();cam.data.lens=lens;s.render.resolution_x=w;s.render.resolution_y=h;s.cycles.samples=quality;s.render.filepath='/tmp/'+name+'.png';b.ops.render.render(write_still=True)
if os.getenv('LECTURE'):
 s.render.film_transparent=True
 character(-.23,0,1,0,'short02','male_casualsuit01',(.081,.18,.29),'lecture',0,29,.108,.72)
 light((-1,-1.6,2.25),(0,0,1.5),70,1.7)
 light((1.2,-.4,1.6),(0,0,1.5),32,1,(.6,.78,1))
 light((.7,.6,2.44),(0,0,1.5),85,1)
 render('teacher',(.03,-3.4,1.59),(.03,0,1.58),81,1820,1064,16)
 sys.exit()
R=random.Random(7)
def color(c):return tuple((i/255)**2.2 for i in bytes.fromhex(c))+(1,)
@lru_cache(None)
def material(c):
 a=b.data.materials.new(c);a.use_nodes=True;nodes=a.node_tree.nodes;link=a.node_tree.links.new
 bs=nodes.get('Principled BSDF');bs.inputs['Roughness'].default_value=.69;bs.inputs['Specular IOR Level'].default_value=.065
 if ':' in c:
  hue,amount=c.split(':');bs.inputs['Base Color'].default_value=(0,0,0,1);bs.inputs['Emission Color'].default_value=color(hue);mul=nodes.new('ShaderNodeMath');mul.operation='MULTIPLY';mul.inputs[1].default_value=float(amount);link(nodes.new('ShaderNodeLightPath').outputs[0],mul.inputs[0]);link(mul.outputs[0],bs.inputs['Emission Strength']);a.cycles.emission_sampling='NONE'
 elif '/' in c:
  c1,c2=c.split('/');tex=nodes.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=4;tex.inputs['Detail'].default_value=4
  scale=nodes.new('ShaderNodeVectorMath');scale.operation='MULTIPLY';scale.inputs[1].default_value=(1,18,2)
  uv=nodes.new('ShaderNodeTexCoord');link(uv.outputs['Generated'],scale.inputs[0]);link(scale.outputs[0],tex.inputs[0])
  mix=nodes.new('ShaderNodeMixRGB');mix.inputs[1].default_value=color(c1);mix.inputs[2].default_value=color(c2);link(tex.outputs[0],mix.inputs[0]);link(mix.outputs[0],bs.inputs[0])
 else:bs.inputs[0].default_value=color(c)
 return a
def obj(mesh,position,c):
 o=b.data.objects.new('part',mesh);b.context.collection.objects.link(o);o.location=position
 if not mesh.materials:mesh.materials.append(material(c))
 return o
@lru_cache(None)
def cube(w,d,h,c,r):
 v=[(i*w/2,j*d/2,k*h/2) for i in [-1,1] for j in [-1,1] for k in [-1,1]]
 f=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
 mesh=b.data.meshes.new('box');mesh.from_pydata(v,[],f)
 if r:
  import bmesh
  bm=bmesh.new();bm.from_mesh(mesh);bmesh.ops.bevel(bm,geom=list(bm.edges),offset=min(r,w*.45,d*.45,h*.45),segments=3,affect='EDGES');bm.to_mesh(mesh);bm.free()
 return mesh
def box(x,y,z,w,d,h,c,r=0):
 return obj(cube(w,d,h,c,r),(x,y,z),c)
@lru_cache(None)
def cylmesh(rad,len_,c):
 import bmesh
 bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=True,segments=32,radius1=rad,radius2=rad,depth=len_)
 mesh=b.data.meshes.new('tube');bm.to_mesh(mesh);bm.free();return mesh
def line(p,q,r,c):
 v=Vector(q)-Vector(p);o=obj(cylmesh(r,v.length,c),Vector(p)+v*.5,c);o.rotation_euler=v.to_track_quat('Z','Y').to_euler();return o
navy='142639';oak='ab6531/e1a260';dark='121b22';gold='ffc37b:4';white='fdf8e4'
font=b.data.fonts.load('/usr/share/fonts/truetype/artifacts/caveat/Caveat_700Bold.ttf')
sans=b.data.fonts.load('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf')
def text(x,y,z,t,size,c,font=font):
 curve=b.data.curves.new(t,'FONT');curve.body=t;curve.align_x='CENTER';curve.align_y='CENTER';curve.font=font;curve.size=size
 o=obj(curve,(x,y,z),c);o.rotation_euler.x=m.pi/2;return o
# lecture screen and projection surface
box(0,7.22,2,10,.2,4.4,'263745')
for i in range(-54,55):
 box(i*.086,7.09,1.88,.062,.07,3.76,'89512c/ae7549' if abs(i)>27 else '364959')
box(0,6.96,1.98,4.54,.09,2.33,dark)
box(0,6.90,1.98,4.40,.05,2.20,'19515a:1.25')
for z in [3.19,.763]:box(0,6.95,z,4.79,.14,.102,'989587',.03)
box(0,6.92,3.31,.37,.17,.114,dark,.04);line((0,6.84,3.32),(0,6.78,3.32),.05,'263957')
# place flat video texture on the screen
mesh=b.data.meshes.new('video')
mesh.from_pydata([(-2.19,6.861,.88),(1.27,6.861,.88),(1.27,6.861,2.9028),(-2.19,6.861,2.9028)],[],[(0,1,2,3)])
mesh.uv_layers.new().data.foreach_set('uv',[0.,0.,1.,0.,1.,1.,0.,1.])
video=obj(mesh,(0,0,0),'000001')
a=video.data.materials[0];node=a.node_tree.nodes;wire=a.node_tree.links.new;img=node.new('ShaderNodeTexImage');img.image=b.data.images.load('/tmp/teacher.png');bs=node.get('Principled BSDF');wire(img.outputs[0],bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=1.3;wire(img.outputs[1],bs.inputs['Alpha'])
chalk='e7ffff:1.56';yellow='ffd978:1.6'
box(-1.874,6.83,2.864,.45,.015,.194,'e4311e:1.32',.006);text(-1.87,6.812,2.864,'• LIVE',.134,chalk,sans)
text(.94,6.834,2.7,'Pythagoras’ Theorem',.275,chalk)
text(1.15,6.833,1.30,'a² + b² = c²',.375,yellow)
def draw(points,c=chalk,r=.009):
 for (x,z),(X,Z) in zip(points,points[1:]):line((x,6.83,z),(X,6.83,Z),r,c)
draw([(.2,2.497),(1.68,2.49)],yellow,.005)
draw([(.79,1.62),(.79,2.32),(1.74,1.62),(.79,1.62)])
draw([(.79,1.72),(.89,1.72),(.89,1.62)],yellow,.006)
for x,z,t in [(.676,1.95,'a'),(1.25,1.535,'b'),(1.34,2.05,'c')]:text(x,6.827,z,t,.179,chalk)
# projector
line((0,4.72,3.16),(0,4.72,3.78),.025,dark)
box(0,4.72,3.19,.49,.36,.14,'aab3b1',.03);box(0,4.72,3.11,.45,.34,.02,navy)
for i in range(16):box(-.184+i*.015,4.537,3.18,.007,.012,.06,dark)
for i in range(3):box(.135+i*.022,4.536,3.2,.011,.01,.008,'7efbee:3')
line((-.1,4.89,3.17),(-.1,4.94,3.17),.062,'adf4ff:6')
# side walls, floor, ceiling
# illuminated dust within the projector frustum
def beam():
 mesh=b.data.meshes.new('light cone')
 mesh.from_pydata([(-.1,4.947,3.177),(-2.19,6.76,.884),(2.19,6.76,.884),(2.19,6.76,3.063),(-2.19,6.76,3.063)],[],[(1,2,0),(2,3,0),(3,4,0),(4,1,0),(4,3,2,1)])
 a=b.data.materials.new('projected light');a.use_nodes=True
 nodes=a.node_tree.nodes;nodes.remove(nodes.get('Principled BSDF'));vol=nodes.new('ShaderNodeVolumePrincipled');vol.inputs['Density'].default_value=0;vol.inputs['Emission Strength'].default_value=.064;vol.inputs['Emission Color'].default_value=(.31,.76,1,1)
 a.node_tree.links.new(vol.outputs[0],nodes.get('Material Output').inputs[1]);mesh.materials.append(a)
 o=b.data.objects.new('Projection',mesh);b.context.collection.objects.link(o)
beam()
box(0,3,3.85,10,15,.17,'102336')
for i in range(-14,15):box(i*.55,3.6,3.75,.018,12,.02,'0a1826')
for i in range(-4,9):box(0,i*.92,3.744,9.4,.023,.021,'0b1a24')
box(0,2,-.087,9.5,13,.14,'262828')
for i in range(-22,23):box(i*.216,2,-.016,.214,13,.025,'50301e/af7948')
for side in (-1,1):
 x=side*4.35
 box(x,3,.4,.2,12,.8,navy);box(x,3,3.52,.2,12,.5,navy);box(x,3,.118,.3,12,.188,'805030')
 box(side*3.84,3.69,3.649,.71,11,.205,'78472b');box(side*3.46,3.69,3.613,.041,11,.049,gold)
 box(side*2.88,6.85,2.68,.334,.34,.62,dark,.04)
 for z,r in ((2.8,.066),(2.566,.117)):line((side*2.88,6.69,z),(side*2.88,6.661,z),r,'263039')
 # warm ceiling fixtures
 for y in (1.8,4.3,6.55):
  line((side*2.64,y,3.71),(side*2.64,y,3.75),.12,dark);line((side*2.64,y,3.7),(side*2.64,y,3.715),.087,gold)
  light((side*2.65,y,3.64),(side*3.9,y,1),15,.45,(1,.60,.30))
box(4.37,3.2,2.06,.24,11,2.73,'18404b')
for i in range(8):
 y=i*1.18
 box(4.223,y,2.1,.05,.05,2.8,oak)
for y in (2,3.65,5.3):
 box(4.15,y,2,.096,1.02,1.4,oak);box(4.09,y,2,.038,.94,1.31,'dfc69a');box(4.06,y,2,.016,.825,1.19,'124953')
 for i in range(4):
  o=line((4.04,y,1.95),(4.03,y,1.95),.33-.063*i,'ce9e5e' if i%2==0 else navy)
# window mullions
box(-4.275,3.3,2.07,.046,10.82,2.53,'ffe6be:1.5')
for i in range(7):
 y=6.76-i*1.44
 box(-4.163,y,2.11,.21,.087,2.78,'503324')
 for j in range(13):
  o=box(-4.122,y-.72,3.28-j*.052,.093,1.404,.017,oak);o.rotation_euler.y=.36
for z in (.82,1.54,2.82,3.25):box(-4.145,3.42,z,.175,11,.063,'583524')
box(-4.1,3.42,.78,.42,10.7,.102,oak)
# shelves
for z in [.29,.78,1.27,1.76,2.25]:
 box(3.794,6.68,z,1.09,.47,.042,oak)
 for i in range(14):
  h=R.uniform(.2,.42)
  box(3.337+i*.061,6.7,z+.02+h/2,.057,R.uniform(.24,.31),h,R.choice(['693322','c49559','355157','b74727','23303c','aaaca1']))
for x in [3.206,4.26]:box(x,6.68,1.44,.075,.51,2.54,oak)
# main lights
light((-3.96,3.67,2.09),(2,3.67,1.06),252,6.36,(1,.76,.48),2.1)
light((0,6.68,2.1),(0,0,1.05),98,4.4,(.48,.84,1),2.1)
light((3.65,2.29,2.92),(.8,3,1.36),72,3.5,(.33,.66,1),1.5)
light((0,-1.1,2.83),(0,2,1),32,4,(.5,.69,1))
def desk(x,y,i):
 wood='ab6127/e6ad62';ink='213438'
 box(x,y,.747,1.12,.55,.056,wood,.012);box(x,y,.698,1.054,.483,.057,ink,.01)
 for a in [-1,1]:
  for e in [-1,1]:
   box(x+.496*a,y+e*.21,.345,.036,.036,.69,ink,.006)
   line((x+.227*a,y-.49+e*.19,.012),(x+.21*a,y-.49+e*.19,.45),.015,ink)
  line((x+.21*a,y-.673,.335),(x+.22*a,y-.763,.885),.016,ink)
 box(x,y-.49,.435,.51,.45,.051,'224f55',.025)
 box(x,y-.742,.786,.542,.052,.275,'264954',.026).rotation_euler.x=.126
 box(x,y-.785,.85,.186,.011,.027,'132e34',.005)
 for a in [-1,1]:
  box(x+.103*a,y-.035,.787,.204,.257,.018,white,.005).rotation_euler.y=a*-.022
  for l in range(12):box(x+.102*a,y-.14+l*.018,.798,.176,.0014,.001,'849eaa')
 line((x+.223,y-.14,.787),(x+.27,y-.016,.787),.005,'2a343e')
 for j in range(i%3):
  box(x-.39,y+.05,.795+j*.036,.214,.285,.03,['284254','a04c1f','b78f55'][(j+i)%3],.005).rotation_euler.z=R.uniform(-.23,.14)
 if i%4==1:
  line((x+.438,y+.088,.78),(x+.438,y+.088,.99),.036,'477f87')
  line((x+.438,y+.088,.99),(x+.438,y+.088,1.02),.026,dark)
outfits=[(.29,.415,.57),(.75,.58,.37),(.142,.218,.266),(.174,.33,.34),(.54,.51,.46),(.56,.26,.118),(.095,.16,.29)]
hairs=['short02','ponytail01','short04','short01','bob01','short03']
for j,y in enumerate([1.07,2.407,3.745,5.083]):
 for k,x in enumerate([-3.14,-1.997,-.85,.85,1.997,3.14]):
  i=j*6+k
  if j==0 and abs(x)>1.3:continue
  if j==1 and abs(x)>2.8:continue
  desk(x,y,i)
  if i in (9,17,0,6,19,21):continue
  hair=hairs[[2,0,1,0,1,2,4,2,5,4,1,5,3,1,0,4,0,2,1,1,2,5,1,3][i]]
  character(x,y-.493,.568,180+R.uniform(-6,6),hair,'male_casualsuit0'+str(R.choice([1,2,3])),outfits[(i*3+j)%7],'seat',R.uniform(3,13),x*7,.097+R.random()*.008,.62)
character(2.43,4.39,.928,-73,'ponytail01','male_casualsuit01',(.42,.165,.058),'help',24,11,.11,.68)
def frame(n):
 return [(0,-1.34,1.89),(0,7,2.695),25]
frames=[frame(0),[(0,1.87,1.61),(0,7,2.015),22],[(-.08,3.17,1.262),(0,7,1.84),20],[(.14,3.57,1.45),(.855,4.686,.779),23]]
# One continuous dolly, then a turn towards the seat. Interpolate in camera
# space to avoid steering through the desks or changing distance too quickly.
def tween(n):
 i=min(2,n//24);t=n/24-i
 if i==2:t=t*t*(3-2*t)
 a,d=frames[i],frames[i+1]
 pos=Vector(a[0]).lerp(Vector(d[0]),t)
 def rotation(k):return (Vector(k[1])-Vector(k[0])).to_track_quat('-Z','Y')
 aim=pos+rotation(a).slerp(rotation(d),t)@Vector((0,0,-1))
 return pos,aim,a[2]*(1-t)+d[2]*t
s.render.use_persistent_data=True
s.render.image_settings.compression=3
s.cycles.sample_clamp_indirect=1.5
if os.getenv("PORTRAIT"):
 cam.data.sensor_fit="HORIZONTAL";cam.data.shift_y=.105;cam.data.shift_x=.033
 render("portrait",frames[0][0],frames[0][1],39,1080,2240,9)
 sys.exit()
for n in [0,24,48,72]:
 w,q=(2560,10) if n==0 else (2048,9) if n%24==0 else (832,2)
 render('frames/'+str(n),*tween(n),w,w*5//8,q)
