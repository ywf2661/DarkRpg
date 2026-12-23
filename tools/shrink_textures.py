# Downscale PNG textures in place so web builds stay light. Originals remain in assets/_downloads zips.
# Usage: python tools/shrink_textures.py <folder> [max_px=1024]
import sys, pathlib
from PIL import Image

folder, limit = pathlib.Path(sys.argv[1]), int(sys.argv[2]) if len(sys.argv) > 2 else 1024
before = after = 0
for p in folder.rglob("*.png"):
    before += p.stat().st_size
    with Image.open(p) as im:
        if max(im.size) > limit:
            im.thumbnail((limit, limit), Image.LANCZOS)
            im.save(p, optimize=True)
    after += p.stat().st_size
print(f"{folder}: {before / 1e6:.1f} MB -> {after / 1e6:.1f} MB")
