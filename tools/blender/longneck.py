"""Build the editable longneck study using Blender in background mode."""
import sys
from math import cos, sin, pi, sqrt, radians
from pathlib import Path

import bpy
import bmesh
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

ROOT = Path(__file__).resolve().parents[2]
ART = ROOT / 'art' / 'longneck'
DRAFT = '--draft' in sys.argv
OUT = Path('/tmp/longneck-study') if DRAFT else ART
if not DRAFT and (OUT/'longneck.blend').exists() and '--replace' not in sys.argv:
    raise FileExistsError('Back up any edits first, then pass --replace to rebuild the study.')
OUT.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version = 0
scene = bpy.context.scene
scene.name = '01 | Character studio'


def collection(name, parent):
    c = bpy.data.collections.new(name)
    parent.children.link(c)
    return c


character = collection('Longneck | Sculpture', scene.collection)
studio = collection('Studio | Lighting and cameras', scene.collection)


def link(name, data, target=character):
    obj = bpy.data.objects.new(name, data)
    target.objects.link(obj)
    return obj


def activate(obj):
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj


def rgb(code):
    v = np.array(list(bytes.fromhex(code)), dtype=float) / 255
    return np.where(v < .04045, v/12.92, ((v+.055)/1.055)**2.4)


def material(name, code, rough=.66, painted=False):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*rgb(code), 1)
    if bpy.app.version < (5, 0, 0):
        m.use_nodes = True
    nodes, connect = m.node_tree.nodes, m.node_tree.links.new
    bsdf = nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = m.diffuse_color
    bsdf.inputs['Roughness'].default_value = rough
    bsdf.inputs['Specular IOR Level'].default_value = .23
    if painted:
        attr = nodes.new('ShaderNodeVertexColor')
        attr.layer_name = 'Pigment'
        attr.location = (-320, 300)
        connect(attr.outputs['Color'], bsdf.inputs['Base Color'])
    return m


def mesh(name, verts, faces, mat=None, smooth=True):
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts, [], faces)
    data.update()
    obj = link(name, data)
    if mat:
        data.materials.append(mat)
    if smooth:
        data.polygons.foreach_set('use_smooth', np.ones(len(faces), dtype=bool))
    return obj


def ellipsoid(name, location, scale, mat=None, rotation=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=20, location=location)
    obj = bpy.context.object
    obj.name = obj.data.name = name
    obj.scale = scale
    obj.rotation_euler = rotation
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    character.objects.link(obj)
    if mat:
        obj.data.materials.append(mat)
    bpy.ops.object.shade_smooth()
    return obj


def spline(points, steps):
    p = np.array([points[0], *points, points[-1]], dtype=float)
    for i in range(len(points)-1):
        a,b,c,d = p[i:i+4]
        for t in np.arange(steps)/steps:
            yield b + .5*t*((c-a) + t*((2*a-5*b+4*c-d) + t*(3*b-3*c+d-a)))
    yield p[-2]


def loft(name, rings, adjust=None):
    """Sample rings specified by ventral Y/Z, dorsal Y/Z and transverse radius."""
    n = 64
    vertices, faces = [], []
    for j, (y0,z0,y1,z1,width) in enumerate(spline(rings, 5)):
        for i in range(n):
            a = 2*pi*i/n
            t = .5-.5*cos(a)
            x,y,z = width*sin(a), y0+(y1-y0)*t, z0+(z1-z0)*t
            vertices.append(adjust(x,y,z,a) if adjust else (x,y,z))
            if j:
                m,k = (j-1)*n+i, (j-1)*n+(i+1)%n
                faces.append((m,m+n,k+n,k))
    faces.extend([list(range(n)), list(reversed(range(j*n,(j+1)*n)))])
    obj = mesh(name,vertices,faces)
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    bm.to_mesh(obj.data)
    bm.free()
    return obj


def curve(name, points, mat, radius=.012, taper=.15):
    data = bpy.data.curves.new(name,'CURVE')
    data.dimensions = '3D'
    data.bevel_depth, data.bevel_resolution = radius, 3
    data.resolution_u = 2
    data.use_fill_caps = True
    line = data.splines.new('POLY')
    line.points.add(len(points)-1)
    for i,(point,v) in enumerate(zip(line.points,points)):
        point.co = (*v,1)
        point.radius = taper+(1-taper)*sin(pi*i/(len(points)-1))**.42
    data.materials.append(mat)
    return link(name,data)


def apply_modifier(obj, kind, **settings):
    activate(obj)
    modifier = obj.modifiers.new(kind,kind)
    for key, value in settings.items():
        setattr(modifier,key,value)
    bpy.ops.object.modifier_apply(modifier=modifier.name)


def pigments(obj, colors):
    attr = obj.data.color_attributes.new(name='Pigment', type='FLOAT_COLOR', domain='POINT')
    rgba = np.column_stack((np.clip(colors,0,1),np.ones(len(colors))))
    attr.data.foreach_set('color',rgba.astype(np.float32).ravel())
    obj.data.color_attributes.active_color = attr


# Units follow the side elevation of reference.png at 100 pixels per unit,
# with the ground at row 712 and the origin under the middle of the rib cage.
def step(a, b, x):
    t = np.clip((x-a)/(b-a),0,1)
    return t*t*(3-2*t)


def gaussian(x):
    return np.exp(-np.square(x))


def tail_bend(y):
    return 1.24*step(1.46,3.23,y)


def body_shape(x,y,z,a):
    ridge = .045 * max(0, -cos(a))**28 * (.5+.5*cos(28*y)) * step(2.3,3,z)
    return x+tail_bend(y),y,z+ridge


body = loft('Body | Neck to tail', [
    [-1.74,5.44,-.84,5.44,.357],
    [-1.717,5.12,-.78,5.12,.481],
    [-1.705,4.88,-.806,4.88,.456],
    [-1.641,4.62,-.846,4.62,.392],
    [-1.617,4.34,-.902,4.34,.337],
    [-1.668,4.01,-.954,4.01,.344],
    [-1.739,3.61,-.935,3.61,.375],
    [-1.783,3.17,-.856,3.27,.451],
    [-1.762,2.763,-.661,3.104,.526],
    [-1.677,2.407,-.418,3.061,.622],
    [-1.512,2.04,-.15,3.059,.79],
    [-1.393,1.711,.198,3.023,.933],
    [-1.181,1.452,.496,2.944,1.012],
    [-.833,1.272,.814,2.783,1.007],
    [-.427,1.142,1.087,2.521,.919],
    [-.043,1.084,1.347,2.227,.799],
    [.369,1.123,1.617,1.964,.652],
    [.802,1.227,1.866,1.754,.488],
    [1.298,1.19,2.108,1.621,.34],
    [1.79,1.131,2.349,1.577,.24],
    [2.202,1.159,2.551,1.599,.172],
    [2.598,1.285,2.755,1.673,.123],
    [2.872,1.502,2.906,1.797,.081],
    [2.972,1.72,2.97,1.8,.045],
    [2.982,1.765,2.982,1.785,.012],
], body_shape)


def head_shape(x,y,z,a):
    # Widen the muzzle near its corners and raise the smiling cheek line.
    y -= .073*sin(a)**2 * (cos(a)+.4)*gaussian((z-5.03)/.33)
    x *= 1-.236*max(cos(a),0)*gaussian((z-5.10)/.32)
    y -= .058*max(cos(a),0)**5*gaussian((z-5.162)/.194)
    z += .066*gaussian((cos(a)-.26)/.42)*gaussian((z-4.958)/.17)
    return x,y,z


loft('Head | Crown, cheek, jaw', [
    [-1.58,6.047,-1.478,6.047,.082],
    [-1.797,5.998,-1.26,5.998,.279],
    [-1.972,5.898,-1.084,5.898,.439],
    [-2.063,5.764,-.957,5.764,.517],
    [-2.116,5.585,-.858,5.585,.567],
    [-2.163,5.462,-.818,5.462,.598],
    [-2.283,5.403,-.799,5.403,.626],
    [-2.447,5.344,-.792,5.344,.66],
    [-2.539,5.236,-.782,5.236,.684],
    [-2.547,5.072,-.789,5.072,.679],
    [-2.489,4.943,-.846,4.943,.627],
    [-2.382,4.856,-1.05,4.856,.534],
    [-2.278,4.772,-1.426,4.772,.39],
    [-2.107,4.698,-1.705,4.698,.244],
    [-1.99,4.69,-1.87,4.69,.063],
], head_shape)

feet = []
for side in (-1,1):
    ellipsoid('Brow arch', (.338*side,-1.803,5.703), (.237,.292,.313), rotation=(.17,0,-side*.22))
    ellipsoid('Cheek',(.406*side,-1.728,5.15),(.289,.421,.351))
    for hind in (False,True):
        cx = side*(.634 if hind else .557)
        cy = .826 if hind else -.702
        cy += side*(.043 if hind else -.046)
        feet.append((cx,cy))
        def limb(x,y,z,a):
            # Opposing bends of wrist and hock. Narrow, shallow skin folds.
            knee = -.13 if hind else .074
            bend = knee*gaussian((z-1.055)/.33)
            dy = bend + step(1.26,2.28,z)*(-.145 if hind else -.074)
            crease = sum(.015*gaussian((z-h+.038*cos(a))/.024) for h in (.398,.463,1.022,1.09))
            return (
                cx+x*(1.065 if hind else 1)-side*step(1.42,2.52,z)*.138,
                cy+y+dy+crease*max(0,cos(a)),
                z-(.21*step(1.02,2.52,z) if hind else 0),
            )
        loft('Haunch' if hind else 'Shoulder', [
            [-.019,2.52,.024,2.52,.037],
            [-.30,2.36,.316,2.36,.301],
            [-.424,2.122,.448,2.122,.393],
            [-.433,1.91,.464,1.91,.426],
            [-.368,1.605,.424,1.605,.373],
            [-.312,1.303,.358,1.303,.316],
            [-.279,1.097,.336,1.097,.305],
            [-.275,.916,.33,.916,.293],
            [-.283,.642,.307,.642,.296],
            [-.31,.444,.321,.444,.325],
            [-.387,.31,.344,.31,.358],
            [-.447,.174,.349,.174,.413],
            [-.427,.067,.328,.067,.375],
            [-.367,.021,.265,.021,.31],
            [-.24,.014,.164,.014,.221],
        ],limb)
        for toe in (-1,0,1):
            ellipsoid('Toe pad',(cx+toe*.224,cy-.322+.066*abs(toe),.144),(.144,.179,.149))

# Fuse intersecting construction forms once. All visible skin is one watertight
# mesh, with the eye caps, mouth line and nails independently selectable.
activate(body)
for part in character.objects:
    part.select_set(True)
bpy.ops.object.join()
body.name = 'Skin | Continuous sculpt'
body.data.name = 'Skin'
body.data.remesh_voxel_size = .024 if DRAFT else .017
body.data.use_remesh_preserve_volume = True
bpy.ops.object.voxel_remesh()
apply_modifier(body,'SMOOTH',iterations=13 if DRAFT else 24,factor=.88)
body.data.polygons.foreach_set('use_smooth',np.ones(len(body.data.polygons),dtype=bool))


def read_coords(obj):
    v = np.empty(3*len(obj.data.vertices),dtype=np.float32)
    obj.data.vertices.foreach_get('co', v)
    return v.reshape((-1,3))


def surface_tree():
    bpy.context.view_layer.update()
    return BVHTree.FromObject(body,bpy.context.evaluated_depsgraph_get())


tree = surface_tree()


def surface(origin, direction, offset=0):
    hit, normal, _, _ = tree.ray_cast(Vector(origin),Vector(direction).normalized())
    if hit is None:
        raise ValueError(f'No surface at {origin} along {direction}')
    return hit + offset*normal


def smile(t, offset=0):
    a = t*.942
    z = 4.858+.27*abs(t)**2.55+.019*gaussian(t/.155)
    direction = Vector((sin(a),-cos(a),0))
    return surface(Vector((0,-1.658,z))+direction*1.47,-direction,offset)


def eye_frame(side):
    center = Vector((.375*side,-1.917,5.545))
    forward = Vector((.701*side,-.7131,0))
    tangent = Vector((.7131*side,.701,0))
    return center, forward, tangent


def socket_depth(u,v):
    return .042 - .92*u*u - .89*v*v - .064*v


def sculpt_details():
    data = body.data
    vertices = read_coords(body)
    normals = np.empty_like(vertices)
    data.vertices.foreach_get('normal',normals.ravel())
    x,y,z = vertices.T
    ax = abs(x)
    delta = np.zeros_like(x)
    # A recessed mouth between the rounded upper lip and lower jaw.
    area = (z>4.74)&(z<5.28)&(y<-1.54)
    distance = np.ones(area.sum())
    for t in np.linspace(-1,1,186):
        point = np.array(smile(t))
        distance = np.minimum(distance,np.sum((vertices[area]-point)**2,axis=1))
    distance = np.sqrt(distance)
    delta[area] += -.036*gaussian(distance/.028)+.015*gaussian((distance-.079)/.048)
    for side in (-1,1):
        center = np.array(surface((side*.192,-3,5.244),(0,1,0)))
        d = np.linalg.norm((vertices-center)*[1.12,.74,1],axis=1)
        delta += -.044*gaussian(d/.043) + .013*gaussian((d-.069)/.022)
    for cx,cy in feet:
        front = gaussian((x-cx)/.218)*step(.03,-.285,y-cy)
        for h in [.405,.462,1.03,1.096]:
            delta -= .013*front*gaussian((z-h+.34*(x-cx)**2)/.017)
    for h in (4.46,4.54,4.62):
        delta -= .012*gaussian((z-h-.92*x*x)/.017)*step(-1.35,-1.59,y)
    vertices += normals*delta[:,None]
    # Smooth the eye beds into spherical sections before fitting the corneas.
    for side in (-1,1):
        c,f,t = eye_frame(side)
        u = (x-c.x)*t.x + (y-c.y)*t.y
        v = z-c.z
        depth = (x-c.x)*f.x + (y-c.y)*f.y
        radius = np.sqrt((u/.196)**2+(v/.218)**2)
        weight = step(1.73,1.11,radius)*step(-.24,-.12,depth)
        target = socket_depth(u,v)+.021*gaussian((radius-1.13)/.185)
        vertices += (weight*(target-depth))[:,None]*np.array(f)[None,:]
    vertices[:,2] = np.maximum(vertices[:,2]-.022,0)
    data.vertices.foreach_set('co',vertices.ravel())
    data.update()


sculpt_details()
tree = surface_tree()


def color_skin():
    xyz = read_coords(body)
    x,y,z = xyz.T
    u = abs(x-tail_bend(y))
    neck = step(2.44,3.21,z)
    head = step(4.56,4.81,z)
    color = np.tile(rgb('966F40'), (len(x),1))

    def tint(code, value):
        color[:] += (rgb(code)-color)*np.clip(value[:,None],0,1)

    # Lighter chest, throat and warm cream mask, with a fine irregular edge.
    edge = .013*np.sin(22*y+11*z)+.007*np.cos(38*x-7*y)
    tint('B18B5A', .48*gaussian((u-.5)/.33))
    belly_top = np.interp(y, [-2,-1.45,-.86,.14,.95,1.7,2.3,2.64,3],
                          [2.7,2.21,1.65,1.52,1.55,1.36,1.28,1.40,1.78])
    belly = step(belly_top+.03,belly_top-.035,z+edge)*step(.94,.79,u)
    belly *= step(.84,1.19,z)
    bib = step(.39,.31,u+edge)*step(-1.16,-1.387,y)*step(1.52,2.3,z)
    bib *= step(4.98,4.825,z)
    bib *= step(.372,.304,u+edge+.036*np.cos(z*4.7))
    belly *= step(.92,.81,u+edge+.082*(z-1.85))
    belly *= 1-step(.234,.439,u)*gaussian((abs(y)-.728)/.51)
    belly *= 1-step(.39,.745,y)*step(.27,.49,u)
    belly *= 1-step(.20,.51,u)*step(-.98,-1.51,y)
    tint('F8D596',np.maximum(bib,belly)*.97)
    mask = step(-1.67,-1.95,y)*step(5.318,5.239,z+.077*gaussian(x/.22)+edge)*head
    mask *= step(.629,.544,u+edge+.19*(z-5.12))
    tint('F5D08E',mask)
    tint('D58054',.38*gaussian((z-5.143)/.127)*gaussian((y+1.826)/.215)*step(.39,.62,u))
    tint('754A2B',.46*head*step(5.29,5.39,z))
    tint('E3B569',.65*head*gaussian((z-5.66)/.26)*gaussian((u-.336)/.219)*step(-1.73,-2,y))

    # Saddle width follows the changing radius of the spine through the tail.
    width = np.interp(y,[-1.2,-.74,-.35,.17,.66,1.25,1.89,2.43,3.05],
                      [.24,.36,.53,.73,.745,.534,.258,.13,.06])
    wave = .064*np.sin(14.7*y+3*u)+.017*np.sin(25*y-2*u)
    saddle = step(width+.028,width-.035,u+wave*np.minimum(width*2,1)+edge)
    saddle *= step(-.91,-.722,y)*step(np.interp(y,[-1,-.65,0,1,1.7,2.4,3],[2.83,2.81,2.5,2.15,1.55,1.34,1.6]),3.1,z) ** .14
    tail = step(1.07,1.66,y)*step(1.339,1.508,z)*step(width+.048,width-.02,u+edge)
    stripe = step(.218,.16,u+.045*np.cos(17*z)+edge)*step(-1.28,-1.02,y)*neck
    cap = head*step(5.74,5.83,z+.38*(y+1.845)+edge+.06*gaussian(x/.19))
    tint('53321F',np.maximum.reduce([saddle,stripe,cap,tail])*.96)
    # A broken dorsal ridge and soft amber skin beside the markings.
    spine = gaussian(u/.065)*np.maximum(saddle,tail)*(.55+.45*np.sin(y*24))
    tint('362114',.62*spine)
    tint('54311A',.51*gaussian((u-width-wave-edge)/.016)*saddle)
    tint('9B643D',.38*step(.88,1,u)*gaussian((z-2.33)/.34))
    tint('82512F',.19*step(.48,.04,z))
    tint('80502D',.24*gaussian((z-4.61)/.122)*step(-1.34,-1.7,y))
    tint('734322',.19*gaussian((z-4.62)/.156)*step(-1.33,-1.68,y))
    tint('B47536',.12*gaussian((z-2.14)/.51)*step(.666,1,u))
    for cx,cy in feet:
        join = gaussian((x-cx)/.32)*gaussian((y-(cy+.33))/.09)*gaussian((z-1.53)/.32)
        tint('87522F',.42*join)
        for h in [.405,.462,1.03,1.096]:
            line = gaussian((z-h+.023+.34*(x-cx)**2)/.019)
            tint('854F28',.42*line*gaussian((x-cx)/.177)*step(cy-.065,cy-.24,y))
    wash = np.sin(19*x+7*y)*np.sin(14*y+16*z)+.68*np.sin(28*z-17*y)*np.sin(33*x+17*z)
    color *= 1 + .024*wash[:,None]
    pigments(body, color)


color_skin()
skin = material('Honey | Watercolor skin','C48E55',painted=True)
body.data.materials.clear()
body.data.materials.append(skin)
nodes, connect = skin.node_tree.nodes, skin.node_tree.links.new
noise = nodes.new('ShaderNodeTexNoise')
noise.location = (-600,-100)
noise.inputs['Scale'].default_value = 138
noise.inputs['Detail'].default_value = 4
noise.inputs['Roughness'].default_value = .745
bump = nodes.new('ShaderNodeBump')
bump.location = (-265,-130)
bump.inputs['Strength'].default_value = .156
bump.inputs['Distance'].default_value = .018
connect(noise.outputs['Fac'],bump.inputs['Height'])
surface_shader = nodes.get('Principled BSDF')
connect(bump.outputs['Normal'],surface_shader.inputs['Normal'])
wash = nodes.new('ShaderNodeTexNoise')
wash.location = (-850, 215)
wash.inputs['Scale'].default_value = 53
wash.inputs['Detail'].default_value = 5
wash.inputs['Roughness'].default_value = .74
texture = nodes.new('ShaderNodeMixRGB')
texture.location = (-292,450)
texture.blend_type = 'OVERLAY'
texture.inputs[0].default_value = .65
attr = next(n for n in nodes if n.type=='VERTEX_COLOR')
attr.location = (-846,526)
connect(attr.outputs['Color'],texture.inputs[1])
connect(wash.outputs['Fac'],texture.inputs[2])
# A fine, warm contour, strongest at grazing angles.
edge = nodes.new('ShaderNodeLayerWeight')
edge.location = (-750,805)
edge.inputs['Blend'].default_value = .36
outline = nodes.new('ShaderNodeValToRGB')
outline.location = (-505,819)
outline.color_ramp.elements[0].position = .405
outline.color_ramp.elements[1].position = .77
connect(edge.outputs['Facing'],outline.inputs[0])
rim = nodes.new('ShaderNodeMixRGB')
rim.location = (-40,610)
rim.inputs[2].default_value = (*rgb('311D0F'),1)
connect(outline.outputs[0],rim.inputs[0])
connect(texture.outputs[0],rim.inputs[1])
connect(rim.outputs[0],surface_shader.inputs['Base Color'])
ink = material('Burnt umber | Smile','502D1A')
brow = material('Sienna | Brows','6B3E20')
crease = material('Cinnamon | Creases','A97245')
nail = material('Warm ivory | Nails','F9E1B1',.39)
nostril = material('Nostrils','492715')
eye_paint = material('Hazel | Iris and sclera','F9EFD6',.32,True)
for idx, (cx,cy) in enumerate(feet):
    for i in (-1,0,1):
        ellipsoid(f'Foot {idx+1} | Nail {i+2}',(cx+i*.217,cy-.453+.066*abs(i),.096),
                  (.102,.099,.111),nail,(.11,0,.48*i))
curve('Smile', [smile(t,.003) for t in np.linspace(-1,1,117)],ink,.017,.71)


def make_eye(side, label):
    # Orthogonal local coordinates let the sclera and both tapered lids
    # follow the brow bone, including at the far edge of the face.
    center, forward, tangent = eye_frame(side)
    up = Vector((0,0,1))

    def point(u,v,lift=0):
        px = .192*u*(1-.147*v)
        pz = .199*v+.006*u+.061*u*u
        origin = center+tangent*px+up*pz
        if u*u+v*v>1.23:
            return surface(origin+forward*.65,-forward,lift)
        depth = socket_depth(px,pz+.022)+.016+.047*max(0,1-u*u-v*v)
        return origin+forward*(depth+lift)

    verts, colors, faces = [],[],[]
    def add_point(u,v):
        verts.append(point(u,v))
        ix = (u+.278)/.732
        iz = (v+.279)/.856
        r = sqrt(ix*ix+iz*iz)
        c = rgb('FFF7E6')*(1-.25*max(v,0)**3)
        if r<1:
            a = np.arctan2(iz,ix)
            c = rgb('C98328')*(1.04-.68*iz+.119*sin(49*a)+.062*cos(82*a))
            if r>.887:
                c = rgb('412311')
            if r<.703:
                c = rgb('21110C')
        for du,dv,radius in [(-.294-side*.137,.126,.156),(-.256+side*.219,-.437,.048)]:
            distance = sqrt((u-du)**2+(v-dv)**2)
            if distance < radius:
                c = rgb('FFFFFA')
        colors.append(c)
    add_point(0,0)
    segments = 128
    for j in range(1,49):
        for i in range(segments):
            a = i*2*pi/segments
            add_point(cos(a)*j/48,sin(a)*j/48)
            k = 1+(j-1)*segments+i
            n = 1+(j-1)*segments+(i+1)%segments
            f = (0,k,n) if j==1 else (k-segments,k,n,n-segments)
            faces.append(f if side>0 else tuple(reversed(f)))
    eye = mesh(label+' | Eye',verts,faces,eye_paint)
    pigments(eye,colors)
    def arc(start, stop, scale, offset=0):
        return [point(scale*cos(a),scale*sin(a),offset) for a in np.linspace(start,stop,57)]
    curve(label+' | Upper eyelid',arc(-.03,pi+.05,1.036,-.004),skin_lid,.049)
    curve(label+' | Lash',arc(-.13,pi+.06,.981,.003),ink,.018,.4)
    curve(label+' | Lower eyelid',arc(pi,2*pi,.991,.002),brow,.010,.3)
    curve(label+' | Brow', [point(t,1.38+.296*(1-t*t)-.413*t*t+.014*t,-.007)
                           for t in np.linspace(-1,1.21,37)],brow,.026,.08)


skin_lid = material('Honey | Eyelids','B0834F')
for side, label in ((1,'Left'),(-1,'Right')):
    make_eye(side,label)
    p = surface((side*.192,-3,5.225),(0,1,0),.006)
    ellipsoid(label+' | Nostril',p,(.033,.033,.049),nostril,(.32,side*.61,side*.24))
    end = smile(side)
    curve(label+' | Dimple', [surface((2*side,end.y+t,end.z+.011-.027*(t/.092)**2),(-side,0,0),-.001)
                               for t in np.linspace(-.041,.076,17)], ink,.011)
    for i,(py,pz,r) in enumerate([(-1.911,5.131,.018),(-1.868,5.177,.014),(-1.799,5.144,.02)]):
        p = surface((side*2,py,pz),(-side,0,0),-.005)
        ellipsoid(label+f' | Freckle {i+1}',p,(r,r,r),crease)


def setup_stage(s):
    s.render.engine = 'CYCLES'
    s.cycles.device = 'CPU'
    s.cycles.samples = 5 if DRAFT else 22
    s.cycles.max_bounces = 4
    s.cycles.use_denoising = True
    s.render.image_settings.file_format = 'PNG'
    s.render.resolution_percentage = 48 if DRAFT else 100
    s.render.film_transparent = False
    s.world = bpy.data.worlds.new('Warm skylight')
    s.world.color = (.39,.445,.56)
    s.view_settings.view_transform = 'AgX'
    s.view_settings.look = 'AgX - Medium High Contrast'


def camera(name,location,target,scale,group):
    data = bpy.data.cameras.new(name)
    data.type = 'ORTHO'
    data.ortho_scale = scale
    obj = link(name,data,group)
    obj.location = location
    obj.rotation_euler = (Vector(target)-Vector(location)).to_track_quat('-Z','Y').to_euler()
    return obj


def lamp(name,location,target,power,size,color,group):
    data = bpy.data.lights.new(name,'AREA')
    data.energy = power
    data.shape = 'DISK'
    data.size = size
    data.color = color
    obj = link(name,data,group)
    obj.location = location
    obj.rotation_euler = (Vector(target)-Vector(location)).to_track_quat('-Z','Y').to_euler()
    return obj


def floor(group):
    ground = mesh('Warm paper',[(-200,-200,-.006),(200,-200,-.006),(200,200,-.006),(-200,200,-.006)],
                  [(0,1,2,3)],material('Linen','E9E2CC',.93))
    group.objects.link(ground)
    character.objects.unlink(ground)
    base = ground.data.materials[0].node_tree.nodes.get('Principled BSDF')
    base.inputs['Emission Color'].default_value = (1.17,1.092,.961,1)
    mat = ground.data.materials[0]
    path = mat.node_tree.nodes.new('ShaderNodeLightPath')
    path.location = (-350,-440)
    mat.node_tree.links.new(path.outputs['Is Camera Ray'],base.inputs['Emission Strength'])


def render(s, name, w, h):
    s.render.resolution_x, s.render.resolution_y = w,h
    s.render.filepath = str(OUT/(name+'.png'))
    if '--skip-render' not in sys.argv:
        bpy.ops.render.render(write_still=True,scene=s.name)


setup_stage(scene)
floor(studio)
lamp('Key | Softbox',(4,-6,10),(0,-1,3),940,4.4,(1,.927,.842),studio)
lamp('Fill | Sky',(-5,-4,6),(0,-1,3),230,5,(.79,.88,1),studio)
lamp('Rim | Sun',(-1,5,9),(0,0,3),1650,4,(1,.81,.53),studio)
hero = camera('Three quarter',(10,-12,5.28),(0,-.25,2.96),7.16,studio)
portrait = camera('Expression',(5,-9.25,5.99),(0,-1.58,5.29),2.72,studio)
scene.camera = hero
render(scene,'sculpt',1620,1620)
scene.camera = portrait
render(scene,'expression',1600,1200)
scene.camera = hero

sheet = bpy.data.scenes.new('02 | Turnaround')
setup_stage(sheet)
sheet_studio = collection('Turnaround | Instances', sheet.collection)
floor(sheet_studio)
for name,angle,x in [('Front',0,-7.04),('Profile',90,-2.84),('Three quarter',40,2.48),('Back',180,7.24)]:
    instance = link(name,None,sheet_studio)
    instance.instance_type = 'COLLECTION'
    instance.instance_collection = character
    instance.rotation_euler.z = -radians(angle)
    # The drawing switches the tail pose for the rear silhouette.
    if name == 'Back':
        instance.scale.x = -1
    instance.location.x = x
sheet.camera = camera('Turnaround',(0,-20,4.22),(0,0,3),17.9,sheet_studio)
lamp('Softbox',(2,-7,10),(0,0,3),2150,10,(1,.94,.873),sheet_studio)
lamp('Sky',(-8,-1,8),(0,0,2),735,7,(.82,.93,1),sheet_studio)
lamp('Rim',(-2,5,10),(0,0,3),1780,9,(1,.82,.6),sheet_studio)
render(sheet,'turnaround',3360,1460)


def pack_guides():
    guides = collection('Guides | Enable to compare in orthographic view',scene.collection)
    guides.hide_render = True
    sheet_image = bpy.data.images.load(str(ART/'reference.png'))
    sheet_image.name = 'Reference | Four elevations'
    sheet_image.pack()
    source = bpy.data.images.load(str(ROOT/'src/assets/pie-pequeno/characters.jpg'))
    source.name = 'Source | Original cast'
    source.pack()
    source.use_fake_user = True
    for name, column, azimuth in [('Front',226,0),('Profile',675,90),('Back',1665,180)]:
        obj = link('Guide | '+name,None,guides)
        obj.empty_display_type = 'IMAGE'
        obj.data = sheet_image
        obj.empty_display_size = 19.2
        obj.empty_image_offset = (-column/1920,-107/819)
        obj.empty_image_depth = 'BACK'
        obj.show_empty_image_perspective = False
        obj.show_empty_image_only_axis_aligned = True
        obj.empty_image_side = 'FRONT'
        obj.color[3] = .62
        obj.rotation_euler = (pi/2,0,radians(azimuth))
        obj.hide_select = True
    bpy.context.view_layer.layer_collection.children[guides.name].hide_viewport = True
    for screen in bpy.data.screens:
        for area in screen.areas:
            space = area.spaces.active
            if area.type == 'IMAGE_EDITOR':
                space.image = sheet_image
            elif area.type == 'VIEW_3D':
                space.region_3d.view_distance = 9.3
                space.region_3d.view_location = (0,0,2.96)
                space.region_3d.view_rotation = hero.rotation_euler.to_quaternion()
                space.region_3d.view_perspective = 'ORTHO'
                space.overlay.show_overlays = False
                if screen.name == 'Layout':
                    space.shading.type = 'MATERIAL'


def export_study():
    # Keep the full-resolution editable master intact. Only the GLB copy
    # gets a simplified mesh and a portable vertex-color material.
    white = material('Vertex paint','FFFFFF')
    for obj in character.objects:
        if obj.type == 'MESH' and obj.data.color_attributes.get('Pigment'):
            obj.data.materials[0] = white
    apply_modifier(body,'DECIMATE',ratio=min(.8, 25000/len(body.data.polygons)))
    activate(body)
    for obj in character.objects:
        obj.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=str(OUT/'longneck.glb'), export_format='GLB', use_selection=True,
        export_vertex_color='ACTIVE', export_animations=False, export_apply=True,
        export_cameras=False, export_lights=False, export_yup=True,
    )


pack_guides()
activate(body)
scene.render.resolution_x = scene.render.resolution_y = 1620
scene.render.filepath = '//sculpt.png'
sheet.render.filepath = '//turnaround.png'
bpy.context.preferences.filepaths.file_preview_type = 'NONE'
print('Skin vertices:',len(body.data.vertices),'Height:',body.dimensions.z)
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'longneck.blend'), compress=True)
export_study()
