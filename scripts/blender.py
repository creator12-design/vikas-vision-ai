import math
import sys

import bpy

folder, w, h, n = sys.argv[-4:]
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 3
scene.render.resolution_percentage = 100
scene.render.resolution_x = int(w)
scene.render.resolution_y = int(h)
scene.render.filepath = folder + "/"
scene.render.image_settings.file_format = "PNG"
cube = bpy.data.objects["Cube"]
cube.modifiers.new("Rounded", "BEVEL").width = 0.18
material = bpy.data.materials.new("Jade")
material.diffuse_color = (0.03, 0.83, 0.59, 1)
cube.data.materials.append(material)
bpy.ops.mesh.primitive_plane_add(size=80, location=(0, 0, -1.5))
scene.frame_end = int(n)
for frame in range(1, int(n) + 1):
    angle = 2 * math.pi * (frame - 1) / int(n)
    cube.rotation_euler = (angle, 0, angle)
    cube.location.z = 0.7 * abs(math.sin(angle))
    cube.keyframe_insert(data_path="rotation_euler", frame=frame)
    cube.keyframe_insert(data_path="location", frame=frame)
bpy.ops.render.render(animation=True)
