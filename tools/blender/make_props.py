# Blender 5.x headless prop generator.
# Run: blender -b -P tools/blender/make_props.py -- <out_dir>
# Produces low-poly, flat-shaded GLBs whose origin sits at bottom-center (1 unit = 1 m).
import sys, math, random
import bpy

out_dir = sys.argv[sys.argv.index("--") + 1]


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def mat(name, color, rough=0.85, emit=None, strength=0.0):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    if hasattr(m, "use_nodes"):
        try:
            m.use_nodes = True
        except Exception:
            pass
    p = m.node_tree.nodes.get("Principled BSDF")
    p.inputs["Base Color"].default_value = (*color, 1)
    p.inputs["Roughness"].default_value = rough
    if emit:
        p.inputs["Emission Color"].default_value = (*emit, 1)
        p.inputs["Emission Strength"].default_value = strength
    return m


def put(obj, m):
    obj.data.materials.clear()
    obj.data.materials.append(m)
    return obj


def cube(size, loc, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.scale = size
    return put(o, m)


def cyl(r, depth, loc, m, verts=8, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=depth, location=loc, rotation=rot)
    return put(bpy.context.active_object, m)


def cone(r, depth, loc, m, verts=8, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r, radius2=0, depth=depth, location=loc, rotation=rot)
    return put(bpy.context.active_object, m)


def export(name):
    bpy.ops.object.select_all(action="SELECT")
    bpy.context.view_layer.objects.active = bpy.context.selected_objects[0]
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    bpy.ops.object.join()
    o = bpy.context.active_object
    o.name = name
    bpy.ops.export_scene.gltf(filepath=f"{out_dir}/{name}.glb", export_format="GLB",
                              use_selection=True, export_yup=True)
    print("exported", name)


# --- Lantern post: the core "light = territory" object --------------------------
reset()
wood = mat("Wood_Dark", (0.16, 0.10, 0.06))
iron = mat("Iron", (0.05, 0.05, 0.06), rough=0.6)
glass = mat("Lantern_Glow", (1.0, 0.62, 0.25), rough=0.4, emit=(1.0, 0.55, 0.18), strength=6.0)

cube((0.22, 0.22, 3.2), (0, 0, 1.6), wood)                     # post
cube((0.5, 0.5, 0.25), (0, 0, 0.12), wood)                     # foot
cube((1.0, 0.12, 0.12), (0.4, 0, 3.0), wood)                   # arm
cube((0.08, 0.08, 0.5), (0.65, 0, 2.75), wood, rot=(0, math.radians(45), 0))  # brace
cyl(0.015, 0.25, (0.82, 0, 2.82), iron, verts=4)               # chain
cube((0.30, 0.30, 0.04), (0.82, 0, 2.68), iron)                # lantern top plate
cube((0.30, 0.30, 0.04), (0.82, 0, 2.30), iron)                # bottom plate
for dx in (-0.13, 0.13):
    for dy in (-0.13, 0.13):
        cube((0.035, 0.035, 0.38), (0.82 + dx, dy, 2.49), iron)  # frame bars
cube((0.22, 0.22, 0.34), (0.82, 0, 2.49), glass)               # glowing core
cone(0.22, 0.16, (0.82, 0, 2.78), iron, verts=4, rot=(0, 0, math.radians(45)))  # cap
export("lantern_post")

# --- Palisade segment: 4 m of sharpened stakes ----------------------------------
reset()
random.seed(7)
stake = mat("Wood_Stake", (0.22, 0.15, 0.09))
tip = mat("Wood_Tip", (0.30, 0.22, 0.14))
beam = mat("Wood_Beam", (0.14, 0.09, 0.05))
n = 9
for i in range(n):
    x = -2 + (i + 0.5) * 4 / n
    r = random.uniform(0.17, 0.21)
    h = random.uniform(2.5, 3.0)
    tilt = math.radians(random.uniform(-3, 3))
    cyl(r, h, (x, 0, h / 2), stake, verts=7, rot=(0, tilt, 0))
    cone(r, 0.45, (x + math.sin(tilt) * h / 2, 0, h + 0.22), tip, verts=7, rot=(0, tilt, 0))
for z in (0.8, 2.0):
    cube((4.1, 0.14, 0.18), (0, -0.22, z), beam)
export("palisade_4m")
