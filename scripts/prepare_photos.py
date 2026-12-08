"""Prepare photos for the website: JPEG, sRGB, max 1200px, all metadata (incl. GPS) removed.

macOS only (uses the built-in `sips` tool) and needs Pillow (`pip3 install pillow`).

Usage:
    python3 scripts/prepare_photos.py ~/Desktop/new-photos src/gallery/images

Prints one line per photo: date taken|original name|new file|width|height
Use the date for the gallery entry's `date:` field.
"""
import os, re, subprocess, sys
from PIL import Image, ImageOps

import tempfile

src, out = sys.argv[1:3]
max_edge = sys.argv[3] if len(sys.argv) > 3 else "1200"
tmp = tempfile.mkdtemp()
os.makedirs(out, exist_ok=True)
SRGB = "/System/Library/ColorSync/Profiles/sRGB Profile.icc"

def exif_date(path):
    try:
        ex = Image.open(path).getexif()
        d = ex.get_ifd(0x8769).get(36867) or ex.get(306)
        if d:
            return d[:10].replace(":", "-")
    except Exception:
        pass
    return None

def mdls_date(path):
    r = subprocess.run(["mdls", "-raw", "-name", "kMDItemContentCreationDate", path], capture_output=True, text=True)
    return r.stdout[:10]

for name in sorted(os.listdir(src)):
    path = os.path.join(src, name)
    if not os.path.isfile(path) or not name.lower().endswith((".heic", ".jpg", ".jpeg", ".png")):
        continue
    stem = re.sub(r"[^a-z0-9]+", "-", os.path.splitext(name)[0].lower()).strip("-")
    t = os.path.join(tmp, stem + ".jpg")
    # sips: decode HEIC/JPEG, convert to sRGB, shrink, write JPEG (keeps EXIF for the date read below)
    subprocess.run(["sips", "-s", "format", "jpeg", "-m", SRGB, "-Z", max_edge, path, "--out", t],
                   check=True, capture_output=True)
    m = re.match(r"IMG-(\d{4})(\d{2})(\d{2})-WA", name)
    date = exif_date(t) or (m and f"{m[1]}-{m[2]}-{m[3]}") or mdls_date(path)
    im = ImageOps.exif_transpose(Image.open(t)).convert("RGB")
    o = f"{stem}.jpg"
    # Saving without exif=/icc_profile= drops all metadata, including GPS
    im.save(os.path.join(out, o), "JPEG", quality=82, optimize=True, progressive=True)
    print(f"{date}|{name}|{o}|{im.width}|{im.height}")
