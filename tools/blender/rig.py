"""Build the animation study from the editable character, keeping the sculpt untouched."""
from math import acos, atan2, cos, degrees, hypot, sin, pi, radians
from pathlib import Path
import sys

import bpy
import numpy as np
from mathutils import Matrix, Vector, Euler

folder = Path(bpy.data.filepath).parent
target = folder / 'animated.blend'
if target.exists() and '--replace' not in sys.argv:
    raise FileExistsError('Back up your rig before using --replace')
scene = bpy.context.scene
scene.render.fps = 24
scene.frame_start = 0
bpy.context.preferences.filepaths.save_version = 0
bpy.context.preferences.filepaths.file_preview_type = 'NONE'
cast = bpy.data.collections['Longneck | Sculpture']
body = bpy.data.objects['Skin | Continuous sculpt']
parts = list(cast.objects)
arm = bpy.data.armatures.new('Longneck')
rig = bpy.data.objects.new('Longneck', arm)
cast.objects.link(rig)
arm.display_type = 'OCTAHEDRAL'
rig.show_in_front = True


def select(obj):
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj


select(rig)
bpy.ops.object.mode_set(mode='EDIT')


def joint(name, start, end, parent=None):
    b = arm.edit_bones.new(name)
    b.head, b.tail = start, end
    if parent:
        b.parent = arm.edit_bones[parent]
    return name


joint('Root', (0,0,0), (0,0,.8))
joint('Chest', (0,0,1.83), (0,-1.18,2.72), 'Root')
joint('Neck', (0,-1.18,2.72), (0,-1.31,3.78), 'Chest')
joint('Throat', (0,-1.31,3.78), (0,-1.26,4.83), 'Neck')
joint('Head', (0,-1.26,4.83), (0,-2.29,5.16), 'Throat')
joint('Lip',(0,-2.45,4.82),(0,-2.45,4.98),'Head')
for side, label in [(1,'Left'),(-1,'Right')]:
    cornea = Vector((.375*side,-1.917,5.545))
    pivot = cornea - .127*Vector((.701*side,-.7131,0))
    joint(label+'Gaze',pivot,cornea,'Head')
    for k in range(3):
        x = (.31+.066*k)*side
        joint(label+'Lid'+str(k), (x,-1.952,5.416), (x,-1.952,5.69), 'Head')
        joint(label+'LowerLid'+str(k), (x,-1.952,5.30), (x,-1.952,5.407), 'Head')
    joint(label+'Cheek',(.465*side,-2.02,5.02),(.465*side,-2.02,5.22),'Head')
    joint(label+'Brow', (.375*side,-1.917,5.744), (.375*side,-1.917,5.95), 'Head')
tail = [(0,.89,2.03), (0,1.65,1.54), (.49,2.23,1.36), (.99,2.67,1.47), (1.19,2.973,1.76)]
for i in range(4):
    joint('Tail'+str(i), tail[i],tail[i+1], 'Root' if i==0 else 'Tail'+str(i-1))
legs = []
for side in (-1,1):
    for rear in (False, True):
        x = (.634 if rear else .557)*side
        y = .826 + side*.043 if rear else -.702 - side*.046
        label = ('Left' if side==1 else 'Right') + ('Hind' if rear else 'Fore')
        knee = (x,y+(-.13 if rear else .074),1.055)
        joint(label+'Upper',(x,y-.05,1.966),knee,'Root')
        joint(label+'Lower',knee,(x,y,.362),label+'Upper')
        joint(label+'Foot',(x,y,.362),(x,y-.431,.103),label+'Lower')
        legs.append((label,x,y))
bpy.ops.object.mode_set(mode='OBJECT')


def smooth(a,b,v):
    s = np.clip((v-a)/(b-a),0,1)
    return s*s*(3-2*s)


def mouth_weights(coords):
    # Follow the same polar arc as the sculpted smile. Blend the lip and
    # corners along that arc so the painted crease stays on the muzzle.
    x,y,z = coords.T
    a = np.arctan2(abs(x),-1.658-y)/.942
    arc = np.minimum(1,a)**2.38
    mask = smooth(4.48+.24*arc,4.86+.21*arc,z)*smooth(5.4,5.145,z)*smooth(1.66,1.01,a)*smooth(-1.6,-1.965,y)
    return {'LeftCheek':mask*arc*(x>0),'RightCheek':mask*arc*(x<0),
            'Lip':mask*(1-arc)*smooth(5.19,4.965,z)}


def bind_skin():
    # Partition the mesh into overlapping regions with normalized weights.
    coords = np.empty((len(body.data.vertices),3),dtype=np.float32)
    body.data.vertices.foreach_get('co',coords.ravel())
    x,y,z = coords.T
    weights = {}
    core = np.ones_like(x)
    for name,cx,cy in legs:
        limb = smooth(2.42,1.33,z)*smooth(.632,.325,np.hypot(x-cx,y-cy))
        # The sign of x/y is ambiguous under the belly. Only fully rigid
        # soles are below the body's lowest point.
        limb = np.maximum(limb, smooth(.988,.71,z)*(x*cx>0)*(y*cy>0))
        core -= limb
        lower = smooth(1.366,.776,z)
        foot = smooth(.579,.233,z)
        weights[name+'Upper'] = limb*(1-lower)
        weights[name+'Lower'] = limb*(lower-foot)
        weights[name+'Foot'] = limb*foot
    tail_weight = smooth(.806,1.429,y)*core
    core -= tail_weight
    for i,(a,b) in enumerate([(1.429,1.94),(1.94,2.47),(2.47,2.844)]):
        tip = smooth(a,b,y)*tail_weight
        weights['Tail'+str(i)] = tail_weight-tip
        tail_weight = tip
    weights['Tail3'] = tail_weight
    chest = (1-smooth(-1.09,.891,y))*smooth(1.12,2.33,z)*core
    weights['Root'] = core - chest
    neck = smooth(2.36,3.32,z)*chest
    throat = smooth(3.32,4.196,z)*neck
    head = smooth(4.19,4.818,z+.36*smooth(-1.49,-1.9,y))*throat
    weights.update(Chest=chest-neck, Neck=neck-throat, Throat=throat-head, Head=head)
    for name,amount in mouth_weights(coords).items():
        weights[name] = amount*head
        weights['Head'] = weights['Head']-weights[name]
    # Quantize cumulative weights so their sum is exactly one at each vertex.
    cumulative = np.zeros_like(x)
    for name,w in weights.items():
        q = np.rint(255*(cumulative+w))-np.rint(255*cumulative)
        cumulative += w
        group = body.vertex_groups.new(name=name)
        idx = np.flatnonzero(q>0)
        idx = idx[np.argsort(q[idx])]
        for batch in np.split(idx, np.flatnonzero(np.diff(q[idx]))+1):
            if len(batch):
                group.add(batch.tolist(),float(q[batch[0]])/255,'REPLACE')
    assert np.allclose(cumulative,1)


def bind_cheeks(obj):
    coords = np.array([tuple(v.co) for v in obj.data.vertices])
    rest = np.ones(len(coords))
    for name,w in mouth_weights(coords).items():
        rest -= w
        group = obj.vertex_groups.new(name=name)
        for i in np.flatnonzero(w>0):
            group.add([int(i)],w[i],'REPLACE')
    group = obj.vertex_groups.new(name='Head')
    for i in np.flatnonzero(rest>0):
        group.add([int(i)],rest[i],'REPLACE')


def lid_weights(obj,label,samples):
    # Two corner controls spread the rim as it drops. The third pulls the
    # surface back along the corneal arc. Four influences including the head.
    groups = [obj.vertex_groups.new(name=label+'Lid'+str(k)) for k in range(3)]
    groups.append(obj.vertex_groups.new(name='Head'))
    for i,(u,s,t) in enumerate(samples):
        w = s*t
        weights = (.3*w*(1-u),.3*w*(1+u),.4*w*t,1-.6*w-.4*w*t)
        for group,value in zip(groups,weights):
            if value>0:
                group.add([i],value,'REPLACE')


def eyelid(label,side,lower=False):
    # Start with a narrow strip under the upper rim. Rows unfold across
    # the actual eye mesh, leaving the iris and sclera undistorted.
    center = Vector((.375*side,-1.917,5.545))
    normal = Vector((.701*side,-.7131,0))
    tangent = Vector((.7131*side,.701,0))
    vertices, faces, weights = [],[],[]
    for j in range(17):
        t=j/16
        for i in range(57):
            a=.001+(pi-.002)*i/56
            u,s=cos(a),sin(a)
            v = (-1.034+.052*t if lower else 1.053-.089*t)*s
            x = .192*u*(1-.147*v)
            z = .199*v+.006*u+.061*u*u
            d = .042-.92*x*x-.89*(z+.022)**2-.064*(z+.022)+.026+.047*max(0,1-u*u-v*v)
            vertices.append(center+tangent*x+normal*d+Vector((0,0,z)))
            weights.append((u,s,t))
            if j and i:
                k = j*57+i
                face = (k-58,k-1,k,k-57)
                faces.append(face if (side<0)!=lower else face[::-1])
    if lower:
        label += 'Lower'
    data = bpy.data.meshes.new(label+' lid')
    data.from_pydata(vertices,[],faces)
    obj = bpy.data.objects.new(label+' | Lid',data)
    cast.objects.link(obj)
    data.materials.append(bpy.data.materials['Honey | Eyelids'])
    for face in data.polygons:
        face.use_smooth = True
    lid_weights(obj,label,weights)
    parts.append(obj)


bind_skin()
for label,side in [('Left',1),('Right',-1)]:
    eyelid(label,side)
    eyelid(label,side,True)
for obj in parts:
    if obj!=body:
        select(obj)
        if obj.type=='CURVE':
            bpy.ops.object.convert(target='MESH')
        obj.data.transform(obj.matrix_world)
        obj.matrix_world = Matrix.Identity(4)
        label,_,feature = obj.name.partition(' | ')
        bone = 'Head'
        if label.startswith('Foot '):
            bone = legs[int(label[-1])-1][0]+'Foot'
        elif feature=='Eye':
            # Let the painted iris glide on the cornea, leaving the rim
            # attached to the socket. Each radial ring contains 128 samples.
            gaze = obj.vertex_groups.new(name=label+'Gaze')
            head = obj.vertex_groups.new(name='Head')
            gaze.add([0],1,'REPLACE')
            for ring in range(48):
                weight = smooth(1,.46,(ring+1)/48)
                indices = list(range(1+ring*128,1+(ring+1)*128))
                gaze.add(indices,weight,'REPLACE')
                head.add(indices,1-weight,'REPLACE')
        elif feature=='Lash':
            side = 1 if label=='Left' else -1
            center = Vector((.375*side,-1.917,5.545))
            tangent = Vector((.7131*side,.701,0))
            samples=[]
            for v in obj.data.vertices:
                delta=v.co-center
                u=max(-1,min(1,delta.dot(tangent)/(.192*(1-.147*delta.z/.199))))
                s=max(0,min(1,(delta.z-.006*u-.061*u*u)/.199))
                samples.append((u,s,1))
                v.co += Vector((.701*side,-.7131,0))*.014
            lid_weights(obj,label,samples)
        elif obj.name=='Smile' or feature=='Dimple' or feature.startswith('Freckle'):
            bind_cheeks(obj)
        elif feature=='Brow':
            bone = label+'Brow'
        if not obj.vertex_groups:
            obj.vertex_groups.new(name=bone).add(list(range(len(obj.data.vertices))),1.0,'REPLACE')
    obj.parent = rig
    obj.modifiers.new('Skeleton','ARMATURE').object = rig


# Express rotations in rest-space axes so curved bone chains share a bend plane.
def pose(name,frame,rotation=(0,0,0),offset=None):
    bone = rig.pose.bones[name]
    axes = bone.bone.matrix_local.to_quaternion()
    q = Euler(tuple(radians(a) for a in rotation)).to_quaternion()
    bone.rotation_quaternion = axes.inverted() @ q @ axes
    bone.keyframe_insert(data_path='rotation_quaternion',frame=frame,group=name)
    if offset is not None:
        bone.location = axes.inverted() @ Vector(offset)
        bone.keyframe_insert(data_path='location',frame=frame,group=name)


def gait(frame, phase, drop):
    # One stride covers 1.12 units in 40 frames. 25 frames of support and
    # 15 of swing, with matching horizontal velocity at heel strike and lift.
    for i,(name,x,y) in enumerate(legs):
        stride = (phase+[0,.25,.5,.75][i])%1
        t = min(1,stride/.375)
        lift = sin(t*pi)**2
        reach = 1.12*(.3125+stride-t*t*(3-2*t))
        # In the sagittal plane, solve the triangle from shoulder to ankle.
        # The hind hock bends opposite the foreleg. All angles below are
        # changes from the sculpt's rest orientation.
        knee = -.13 if i%2 else .074
        upper,lower = hypot(.05+knee,.911),hypot(knee,.693)
        dy,dz = .05+reach,1.604-drop-.154*lift
        distance=hypot(dy,dz)
        assert abs(upper-lower) < distance <= upper+lower
        angle = atan2(dy,dz)
        bend = acos((upper**2+distance**2-lower**2)/(2*upper*distance))*(1 if knee>0 else -1)
        thigh = angle+bend
        shin = atan2(dy-upper*sin(thigh),dz-upper*cos(thigh))
        a = degrees(thigh-atan2(.05+knee,.911))
        b = degrees(shin-atan2(-knee,.693))
        roll = 11*lift*cos(pi*t)
        pose(name+'Upper',frame,(a,0,0))
        pose(name+'Lower',frame,(b-a,0,0))
        pose(name+'Foot',frame,(roll-b,0,0))


# Emotion poses are performed in beats. Each tuple records normalized time,
# smile, lid closure, brow height and angle, gaze pitch, head pitch, tilt and yaw.
# Negative smile amounts pull the corners down and raise the middle of the lip.
beats = {
    'Joy': [(.22,.96,.22,.045,4,-4,-7,9,12), (.51,.79,.34,.019,3,2,6,-7,-8),
            (.78,1,.13,.035,6,-3,-6,4,4)],
    'Listen': [(.24,.12,.04,.052,6,-7,-9,-12,10), (.62,-.18,.13,.018,9,-5,-4,-8,13),
               (.77,.27,.15,.01,3,-2,4,-4,9)],
    'Excited': [(.17,.9,.06,.06,2,-6,-11,4,-10),(.4,.69,.13,.035,-1,0,1,-7,12),
                (.68,1,.18,.052,4,-6,-8,3,16)],
    'Worry': [(.19,-.63,0,.062,13,6,-5,2,-4),(.42,-1,.13,.023,17,8,12,9,6),
              (.75,-.92,.18,.017,16,4,9,5,-6)],
    'Idea': [(.23,-.4,.32,-.01,-7,4,9,13,-6),(.39,-.18,.16,.024,5,-5,2,10,0),
             (.52,.74,0,.068,4,-8,-13,-6,8),(.77,1,.12,.043,2,-3,-4,0,6)],
    'Surprise': [(.13,-.68,0,.072,9,-6,-14,0,6),(.36,-.82,.01,.069,8,1,-8,8,12),
                 (.71,.29,.12,.04,4,0,-4,5,4)],
    'Caution': [(.21,-.56,.18,.014,5,7,10,-8,-13),(.54,-.71,.23,.004,-3,7,12,6,12),
                (.78,-.16,.13,.025,5,4,6,1,5)],
    'Hope': [(.23,-1,.36,.009,17,6,17,10,-6),(.45,-1,.49,.004,16,5,19,10,-6),
             (.64,-.14,.08,.042,9,-6,-1,4,2),(.81,.8,.09,.044,3,-6,-10,-4,10)],
    'Resolve': [(.18,-.19,.15,-.019,-12,0,5,3,-3),(.39,.04,.22,-.024,-13,-5,-7,1,9),
                (.62,.43,.15,-.01,-8,2,6,0,7),(.79,.72,.08,.013,-4,-3,-7,0,6)],
    'Wonder': [(.23,-.23,0,.065,8,-7,-12,-7,9),(.52,.12,0,.072,5,-9,-16,5,-6),
               (.76,.79,.08,.042,6,-5,-9,9,-9)],
    'Gratitude': [(.24,.52,.14,.025,7,-5,-6,-8,8),(.52,.83,.54,.003,8,2,12,-4,5),
                  (.79,.8,.15,.025,4,-4,-4,-8,7)],
    'Affection': [(.22,.64,.14,.029,7,0,-5,8,-9),(.43,.76,.21,.022,6,0,-1,-7,10),
                  (.65,1,.73,.009,4,-2,4,-10,7),(.8,.96,.22,.024,5,-3,-6,-8,4)],
}


def performance(name,t):
    neutral = (0,)*8
    if name not in beats:
        return neutral
    points = [(0,*neutral),*beats[name],(1,*neutral)]
    for start,end in zip(points,points[1:]):
        if t <= end[0]:
            f = smooth(start[0],end[0],t)
            return tuple(a+(b-a)*f for a,b in zip(start[1:],end[1:]))


def expression(frame,name,turn,joy,acting):
    smile,squint,raise_brow,arch,look,_,tilt,yaw = acting
    pose('Lip',frame,offset=(0,0,-.069*min(0,smile)))
    # Quick closure, a short hold, then a slower reopening.
    blink = 0
    for at in {'Breathe':[68], 'Curious':[9,67], 'Greet':[12], 'Walk':[], 'Hope':[39], 'Idea':[26], 'Surprise':[31],
               'Gratitude':[38], 'Wonder':[58], 'Affection':[48]}.get(name,[12]):
        blink += smooth(at-2.5,at,frame)*smooth(at+4.5,at+1,frame)
    for label,side in [('Left',1),('Right',-1)]:
        focus = smooth(10,28,frame)*smooth(75,54,frame) if name=='Curious' else 0
        pitch = 6*focus-5*joy+look
        pose(label+'Gaze',frame,(.713*pitch,.701*side*pitch,-side*10*focus+4*joy+.41*yaw))
        normal = Vector((.701*side,-.7131,0))
        tangent = Vector((.7131*side,.701,0))
        closed = blink+(1-blink)*(squint+.205*joy+.065*turn*(1-side))
        for k in range(3):
            delta = (normal*.246+Vector((0,0,-.249))+tangent*((k*2-1)*.035))*closed/.6
            lower = (normal*.112+Vector((0,0,.149))-tangent*((k*2-1)*.021))*closed/.6
            if k==2:
                delta = -normal*(.137*closed**2/.4)
                lower = -normal*(.047*closed**2/.4)
            pose(label+'Lid'+str(k),frame,offset=delta)
            pose(label+'LowerLid'+str(k),frame,offset=lower)
        grin = max(smile,0)+joy
        pose(label+'Cheek',frame,offset=(side*(.03*grin-.019*turn),.044*grin,
                                        .073*grin-.045*turn+.172*min(0,smile)))
        lift = raise_brow+.0012*side*tilt+(.028+.023*side)*turn+.019*joy-.022*blink
        pose(label+'Brow',frame,(0,side*(arch-7*turn+4*joy),0),offset=(.009*side*joy,.009*joy,lift))


def animate(name,duration):
    action = bpy.data.actions.new(name)
    action.use_fake_user = True
    rig.animation_data_create().action = action
    walking = name=='Walk'
    for frame in range(duration+1):
        t = frame/duration
        phase = 2*pi*t
        breath = .5-.5*cos(phase)
        turn = smooth(.08,.38,t)*smooth(.92,.592,t) if name=='Curious' else 0
        joy = smooth(.025,.22,t)*smooth(.99,.724,t) if name=='Greet' else 0
        acting = performance(name,t)
        mood,_,_,_,_,pitch,tilt,yaw = acting
        nod = sin(phase*2-.44) if walking else 0
        hello = joy*(.46-.54*cos(2.17*phase))
        drop = .063+.012*cos(2*phase+.18) if walking else 0
        sway = sin(phase-.48) if walking else 0
        pose('Root',frame,offset=(0,0,-drop))
        pose('Chest',frame,(-1.12*breath,0,1.24*sway),(.04*sway,0,.019*breath))
        pose('Neck',frame,(1.27*breath-3.8*turn+1.53*nod+3.4*hello+.23*pitch,0,5*turn+.18*yaw))
        pose('Throat',frame,(-1.32*breath-4.3*turn+.18*pitch,2*turn,4*turn+.19*yaw))
        pose('Head',frame,(2.34*breath-3.5*turn-2.88*nod+9*hello-4*joy+.59*pitch,
                           tilt-13*turn+5*joy+1.36*sway,.63*yaw+8*turn+2*sin(phase)+7*joy))
        for i in range(4):
            lag = phase-i*.52
            wave = 4.8*sin(lag) if walking else 2.87*(sin(lag)+sin(i*.52))
            pose('Tail'+str(i),frame,(1.46*(cos(lag)-cos(i*.52))+1.9*(joy+mood),0,wave+.16*yaw))
        expression(frame,name,turn,joy,acting)
        if walking:
            gait(frame,t,drop)
        else:
            for label,_,_ in legs:
                for part in ('Upper','Lower','Foot'):
                    pose(label+part,frame)
    return action


for name in beats:
    animate(name,72)
animate('Walk',40)
animate('Greet',54)
animate('Curious',84)
animate('Breathe',96)
scene.frame_end = 96
scene.frame_set(0)
select(rig)
bpy.ops.wm.save_as_mainfile(filepath=str(target),compress=True)

# Reduce body geometry before skinning for export. Leave the master intact.
select(body)
decimate = body.modifiers.new('Preview mesh','DECIMATE')
decimate.ratio = min(.8,25000/len(body.data.polygons))
bpy.ops.object.modifier_move_to_index(modifier=decimate.name,index=0)
bpy.ops.object.modifier_apply(modifier=decimate.name)
bpy.ops.object.vertex_group_limit_total(group_select_mode='ALL',limit=4)
bpy.ops.object.vertex_group_normalize_all(lock_active=False)
white = bpy.data.materials.new('Vertex paint')
white.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=(1,1,1,1)
select(rig)
for obj in parts:
    if obj.data.color_attributes.get('Pigment'):
        obj.data.materials[0] = white
    obj.select_set(True)
bpy.ops.export_scene.gltf(
    filepath=str(folder/'animated.glb'),export_format='GLB',use_selection=True,
    export_vertex_color='ACTIVE',export_animations=True,export_animation_mode='ACTIONS',
    export_force_sampling=True, export_optimize_animation_keep_anim_armature=False, export_frame_range=False, export_yup=True,
)
