# Turn rendered frames (<clip>_NN.png, all the same camera) into game sprite sheets, in two styles:
#   toon  : smooth downscale
#   pixel : low-res, shared limited palette, hard alpha, 1-px ink outline
# Usage: python tools/make_sheets.py <frames_dir> <out_dir> <render_ortho_m> [clip:fps ...]
import sys, json, pathlib
from PIL import Image, ImageFilter

src, out, ortho = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]), float(sys.argv[3])
fps = dict((c, int(f)) for c, f in (a.split(":") for a in sys.argv[4:]))
TOON_H, PIXEL_H, COLORS, INK = 256, 84, 24, (20, 14, 20, 255)

clips = {}
for p in sorted(src.glob("*_[0-9][0-9].png")):
    clips.setdefault(p.stem.rsplit("_", 1)[0], []).append(Image.open(p).convert("RGBA"))
assert clips, f"no frames in {src}"

# one crop box for every frame, so the feet anchor never jumps between clips
box = None
for frames in clips.values():
    for im in frames:
        b = im.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox()
        box = b if box is None else (min(box[0], b[0]), min(box[1], b[1]), max(box[2], b[2]), max(box[3], b[3]))
pad = 6
box = (max(0, box[0] - pad), max(0, box[1] - pad), box[2] + pad, box[3] + pad)
res = next(iter(clips.values()))[0].width
cw, ch = box[2] - box[0], box[3] - box[1]


def sheet(frames):
    w, h = frames[0].size
    s = Image.new("RGBA", (w * len(frames), h))
    for i, f in enumerate(frames):
        s.paste(f, (i * w, 0))
    return s


def pixelate(im, size, palette_img):
    small = im.resize(size, Image.BOX)
    alpha = small.getchannel("A").point(lambda a: 255 if a >= 110 else 0)
    rgb = small.convert("RGB").quantize(palette=palette_img, dither=Image.Dither.NONE).convert("RGB")
    px = Image.merge("RGBA", (*rgb.split(), alpha))
    ring = alpha.filter(ImageFilter.MaxFilter(3))
    ink = Image.new("RGBA", px.size, INK)
    ink.putalpha(ring)
    ink.alpha_composite(px)
    return ink


out.mkdir(parents=True, exist_ok=True)
crops = {c: [f.crop(box) for f in fs] for c, fs in clips.items()}
tw = round(cw * TOON_H / ch)
pw = round(cw * PIXEL_H / ch)
# shared palette from a montage of every frame, so colors stay stable across animations
montage = sheet([f.resize((pw, PIXEL_H), Image.BOX) for fs in crops.values() for f in fs]).convert("RGB")
palette = montage.quantize(COLORS, method=Image.Quantize.MEDIANCUT)

meta = {"anchor": [round((res / 2 - box[0]) / cw, 4), 1.0],  # character origin x, feet at bottom
        "height_m": round(ch / res * ortho, 4), "width_m": round(cw / res * ortho, 4), "clips": {}}
for c, fs in crops.items():
    sheet([f.resize((tw, TOON_H), Image.LANCZOS) for f in fs]).save(out / f"toon_{c}.png", optimize=True)
    sheet([pixelate(f, (pw, PIXEL_H), palette) for f in fs]).save(out / f"pixel_{c}.png", optimize=True)
    meta["clips"][c] = {"frames": len(fs), "fps": fps.get(c, 12)}
meta["toon"], meta["pixel"] = [tw, TOON_H], [pw, PIXEL_H]
(out / "sprite.json").write_text(json.dumps(meta, indent=1), encoding="utf-8")
print(json.dumps(meta))
