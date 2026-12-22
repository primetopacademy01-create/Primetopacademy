import bpy as b,numpy as np,json,math as m,os,random
from mathutils import Vector,Matrix,Quaternion
from functools import lru_cache
from pathlib import Path
assets=Path(os.environ.get('MH_DATA','/tmp/human/package/public/data'))
@lru_cache(None)
def data(name):
 f=assets/('models/human_full_size.json' if name=='body' else 'proxies/'+name+'/'+name.split('/')[-1]+'.json')
 return json.load(open(f))
@lru_cache(None)
def geom(name):
 d=data(name)
 verts=np.array(data('body')['vertices']).reshape(-1,3)
 if name!='body':
  verts=(verts[d['ref_vIdxs']]*np.array(d['weights'])[:,:,None]).sum(axis=1)+d['offsets']
 fs,us=[],[]
 f=d['faces'];i=0
 while i<len(f):
  n=3+(f[i]&1)
  if name!='body' or f[i+n+1]==0:
   fs.append(f[i+1:i+1+n]);us.extend(f[i+n+2:i+2*n+2])
  i+=n*2+2
 return verts,fs,np.array(d['uvs'][0],dtype=np.float32).reshape(-1,2)[us],np.array(d['skinIndices']).reshape(-1,4),np.array(d['skinWeights']).reshape(-1,4)
@lru_cache(None)
def surface(name,color,tex):
 d=data(name);a=b.data.materials.new(name);a.use_nodes=True
 nodes=a.node_tree.nodes;wire=a.node_tree.links.new;bs=nodes.get('Principled BSDF')
 bs.inputs['Roughness'].default_value=.66
 bs.inputs['Specular IOR Level'].default_value=.23
 bs.inputs['Base Color'].default_value=(*color,1)
 if tex:
  if name=='body':
   root=assets/'skins'/tex
   path=root/json.load(open(root/(tex+'.json')))['mapDiffuse']
  else:path=assets/'proxies'/name/('textures/brown_eye.png' if 'eyes/' in name else d['materials'][0]['mapDiffuse'])
  if path.exists():
   img=nodes.new('ShaderNodeTexImage');img.image=b.data.images.load(str(path),check_existing=True)
   mix=nodes.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[0].default_value=1;mix.inputs[2].default_value=(*color,1)
   wire(img.outputs[0],mix.inputs[1]);wire(mix.outputs[0],bs.inputs['Base Color'])
   if 'hair/' in name or 'eyebrows/' in name:
    wire(img.outputs[1],bs.inputs['Alpha'])
 return a
bones=data('body')['bones']
@lru_cache(None)
def pivot(i):
 p=bones[i]['parent']
 return Vector(bones[i]['pos'])+(pivot(p) if p>=0 else Vector())
def turn(axis,deg):return Matrix.Rotation(m.radians(deg),3,axis)
def character(x,y,h,angle,style,suit,shirt,mode='seat',lean=5,gaze=0,scale=.1,shade=.67):
 # Rotate a weighted skeleton in bind space. Local +Z points forward.
 transforms=[]
 for i,bone in enumerate(bones):
  parent=bone['parent'];mat=transforms[parent] if parent>=0 else Matrix.Identity(4)
  if i in [10,12,22,24,72,74,120,122]:
   side=1 if '.L' in bone['name'] else -1
   dest=None
   if i in [10,12] and mode=='seat':dest=(side*.09,-.05,1)
   if i in [22,24] and mode=='seat':dest=(0,-1,.11)
   if i in [72,74]:
    dest=(side*.24,-1,.55) if mode=='seat' else (side*.2,-1,.17)
    if mode=='lecture' and side==1:dest=(1,-.24,.17)
    if mode=='help' and side==1:dest=(.2,-1,.62)
   if i in [120,122]:
    dest=(-side*.42,.04,1) if mode=='seat' else (-side*.48,-.48,1)
    if mode=='lecture' and side==1:dest=(1,.76,.31)
    if mode=='help' and side==1:dest=(.17,-1,.54)
   if dest:
    direction=mat.to_3x3()@(pivot({10:22,12:24,22:42,24:44,72:120,74:122,120:146,122:148}[i])-pivot(i))
    rot=direction.rotation_difference(Vector(dest)).to_matrix()
    if i in (120,122):rot=Quaternion(Vector(dest),m.radians(side*50)).to_matrix()@rot
    point=mat@pivot(i);mat=Matrix.Translation(point)@rot.to_4x4()@Matrix.Translation(-point)@mat
  if i in [8,40]:
   rot=turn('X',lean) if i==8 else turn('Y',gaze)@turn('X',(-lean-7 if mode=='seat' else 14 if mode=='help' else -1))
   mat=mat@Matrix.Translation(pivot(i))@rot.to_4x4()@Matrix.Translation(-pivot(i))
  transforms.append(mat)
 matrices=np.array(transforms)
 def part(name,color,tex=True):
  v,f,uv,idx,wt=geom(name)
  if len(idx)!=len(v):idx=np.full((len(v),1),103);wt=np.ones((len(v),1))
  mapped=np.einsum('nab,nb->na',np.einsum('nk,nkab->nab',wt,matrices[idx]),np.column_stack([v,np.ones(len(v))]))[:,:3]
  if name=="body" and "male_casualsuit0" in suit:
   mask=(v[:,1]<5.20)&(np.abs(v[:,0])<3.74);mapped[mask,2]=.85+(mapped[mask,2]-.85)*.83;mapped[mask,0]*=.97
  verts=np.column_stack((mapped[:,0],.91-mapped[:,2],mapped[:,1]))*scale
  if name=="body" and suit.startswith("male_casual"):
   sel=v[:,1]>5.13;sel|=np.abs(v[:,0])>4.29;sel|=v[:,1]<-7.1
   flags=np.array([any(sel[j] for j in face) for face in f]);uv=uv[np.repeat(flags,[len(face) for face in f])];f=[face for face,keep in zip(f,flags) if keep]
  mesh=b.data.meshes.new(name);mesh.from_pydata(verts.tolist(),[],f);mesh.update()
  mesh.uv_layers.new().data.foreach_set('uv',uv.ravel())
  mesh.polygons.foreach_set('use_smooth',np.ones(len(f),dtype=bool))
  o=b.data.objects.new(name,mesh);b.context.collection.objects.link(o);o.location=(x,y,h);o.rotation_euler.z=m.radians(angle)
  mesh.materials.append(surface(name,color,tex))
  return o
 part('body',(shade,shade*.75,shade*.58),'middleage_asian_male' if mode=='lecture' else 'young_asian_male')
 part('eyes/Low-Poly',(1,1,1));part('hair/'+style,(.18,.125,.095))
 if mode!='seat':
  part('eyebrows/Eyebrows_01',(.22,.14,.1))
 if mode=='lecture':part('hair/Full_beard',(.16,.11,.09))
 part('clothes/'+suit,shirt,False)
