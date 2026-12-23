# Render a dressed Quaternius character as 2D toon sprite frames (Blender 5.x, headless).
# Run: blender -b -P tools/blender/render_sprites.py -- <project_root> <out_dir> <body> <outfit> <hair|-> <clip:frames_step>...
# e.g. ... -- . assets/sprites/kai Male Male_Ranger Hair_Beard Idle_Shield_Loop:2 Sword_Regular_A:2 Hit_Knockback:2
import sys, os, math
import bpy

argv = sys.argv[sys.argv.index("--") + 1:]
root, out_dir, body, outfit, hair = argv[:5]
root, out_dir = os.path.abspath(root), os.path.abspath(out_dir)  # Blender resolves relative render paths oddly
clips = [a.split(":") for a in argv[5:]]
CH = os.path.join(root, "assets/vendor/characters")
RES, ORTHO, CAM_Z = 512, 2.7, 0.98

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.fps = 24


def imported(path):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=path)
    return [o for o in bpy.data.objects if o not in before]


# --- character: body + outfit + hair on ONE armature --------------------------------------
objs = imported(f"{CH}/base/Superhero_{body}_FullBody.gltf")
arm = next(o for o in objs if o.type == "ARMATURE")
parts = [o for o in objs if o.type == "MESH"]
for path in [f"{CH}/outfits/{outfit}.gltf"] + ([f"{CH}/hair/{hair}.gltf"] if hair != "-" else []):
    new = imported(path)
    for o in new:
        if o.type == "MESH":
            for m in o.modifiers:
                if m.type == "ARMATURE":
                    m.object = arm
            o.parent = arm
            parts.append(o)
    for o in new:
        if o.type in {"ARMATURE", "EMPTY"}:
            bpy.data.objects.remove(o, do_unlink=True)

# the free outfits fit the "Regular" body; push the "Superhero" body inward under the cloth
for o in parts:
    if "superhero" not in o.name.lower():
        continue
    vg = o.vertex_groups.new(name="UnderCloth")
    mw = o.matrix_world
    for v in o.data.vertices:
        p = mw @ v.co
        if p.z < 1.38 and abs(p.x) < 0.58:
            vg.add([v.index], 1.0, "REPLACE")
    d = o.modifiers.new("Shrink", "DISPLACE")
    d.vertex_group, d.direction, d.mid_level, d.strength = "UnderCloth", "NORMAL", 0.0, -0.045
    o.modifiers.move(o.modifiers.find(d.name), 0)  # before the Armature modifier: shrink in rest pose

# --- animations from UAL2 (same 65-bone rig) ---------------------------------------------
before_actions = set(bpy.data.actions)
for o in imported(os.path.join(root, "assets/vendor/ual/UAL2.glb")):
    bpy.data.objects.remove(o, do_unlink=True)
actions = {a.name.split("|")[-1].removesuffix("_Armature"): a for a in bpy.data.actions if a not in before_actions}

# --- toon look (Cycles, CPU-only safe): hard-edged Toon BSDF --------------------------------
for mat in ({s.material for o in parts for s in o.material_slots if s.material} if os.environ.get('TOON', '1') == '1' else ()):
    nt = mat.node_tree
    bsdf = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
    out = next((n for n in nt.nodes if n.type == "OUTPUT_MATERIAL"), None)
    if not bsdf or not out:
        continue
    base = bsdf.inputs["Base Color"]
    toon = nt.nodes.new("ShaderNodeBsdfToon")
    toon.component = "DIFFUSE"
    toon.inputs["Size"].default_value = 0.55
    toon.inputs["Smooth"].default_value = 0.0
    if base.is_linked:
        nt.links.new(base.links[0].from_socket, toon.inputs["Color"])
    else:
        toon.inputs["Color"].default_value = base.default_value
    nt.links.new(toon.outputs[0], out.inputs["Surface"])

# comic ink lines: Freestyle (CPU line renderer, works with Cycles)
scene.render.use_freestyle = os.environ.get("OUTLINE", "1") == "1"
scene.render.line_thickness_mode = "ABSOLUTE"
scene.render.line_thickness = 1.0
vl = scene.view_layers[0]
vl.use_freestyle = True
ls = vl.freestyle_settings.linesets[0] if vl.freestyle_settings.linesets else vl.freestyle_settings.linesets.new("Ink")
ls.select_by_visibility = True
ls.select_silhouette = ls.select_border = ls.select_crease = True
ls.linestyle = ls.linestyle or bpy.data.linestyles.new("Ink")
ls.linestyle.color = (0.05, 0.035, 0.05)
ls.linestyle.thickness = 1.3
ls.linestyle.alpha = 1.0

# --- camera, light, render settings -------------------------------------------------------
arm.rotation_euler[2] = math.radians(-35)  # 3/4 view, facing screen-right
cam_data = bpy.data.cameras.new("Cam"); cam_data.type = "ORTHO"; cam_data.ortho_scale = ORTHO
cam = bpy.data.objects.new("Cam", cam_data); scene.collection.objects.link(cam)
cam.location = (-10, 0, CAM_Z); cam.rotation_euler = (math.radians(90), 0, math.radians(-90))
scene.camera = cam
sun = bpy.data.objects.new("Sun", bpy.data.lights.new("Sun", "SUN"))
from mathutils import Vector
sun.rotation_euler = Vector((1.0, 0.45, -0.9)).to_track_quat("-Z", "Y").to_euler()  # light travels away from the camera, downward; scene.collection.objects.link(sun)

scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 24
scene.cycles.use_denoising = False
scene.cycles.transparent_max_bounces = 16
scene.render.resolution_x = scene.render.resolution_y = RES
scene.render.film_transparent = True
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "Standard"
scene.world = bpy.data.worlds.new("W")
scene.world.use_nodes = True if hasattr(scene.world, "use_nodes") else None
bg = next(n for n in scene.world.node_tree.nodes if n.type == "BACKGROUND")
bg.inputs["Color"].default_value = (0.55, 0.52, 0.60, 1)  # flat ambient = the toon shadow tone
bg.inputs["Strength"].default_value = 1.0
sun.data.energy = 4.5

# --- render each clip -----------------------------------------------------------------------
arm.animation_data_create()
os.makedirs(out_dir, exist_ok=True)
for name, step in clips:
    act = actions.get(name)
    if not act:
        print("MISSING ACTION", name, sorted(actions)[:10]); continue
    arm.animation_data.action = act
    if getattr(arm.animation_data, "action_slot", None) is None and getattr(act, "slots", None):
        arm.animation_data.action_slot = act.slots[0]
    f0, f1 = (int(round(x)) for x in act.frame_range)
    for i, f in enumerate(range(f0, f1 + 1, int(step))):
        scene.frame_set(f)
        scene.render.filepath = os.path.join(out_dir, f"{name}_{i:02d}.png")
        bpy.ops.render.render(write_still=True)
    print("RENDERED", name, f0, f1)
