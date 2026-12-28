#!/usr/bin/env python3
"""assets-raw/<slot>/* -> site/public/images/<slot>/*.webp + assets-manifest.json
Hero/circuit/logo: max 1920px q82. Lainnya: max 1200px q80. Strip EXIF (Pillow save tanpa exif).
Logo PNG transparan dipertahankan sebagai PNG teroptimasi + WebP."""
import json, pathlib, sys
from PIL import Image, ImageOps
ROOT = pathlib.Path(__file__).resolve().parent.parent
RAW, OUT = ROOT/"assets-raw", ROOT/"site/public/images"
BIG = {"hero","circuit","logo"}
manifest=[]
for src in sorted(p for p in RAW.rglob("*") if p.is_file()):
    slot = src.relative_to(RAW).parts[0]
    maxw, q = (1920,82) if slot in BIG else (1200,80)
    im = ImageOps.exif_transpose(Image.open(src))
    if im.width > maxw: im = im.resize((maxw, round(im.height*maxw/im.width)), Image.LANCZOS)
    dst = OUT/slot/(src.stem+".webp"); dst.parent.mkdir(parents=True, exist_ok=True)
    im.convert("RGBA" if im.mode in ("RGBA","LA","P") else "RGB").save(dst,"WEBP",quality=q,method=6)
    if slot=="logo" and src.suffix.lower()==".png":
        im.quantize(colors=256, method=Image.FASTOCTREE).save(OUT/slot/src.name, optimize=True)
    manifest.append({"id":src.stem,"source":str(src.relative_to(ROOT)),"path":str(dst.relative_to(ROOT)),
      "width":im.width,"height":im.height,"size_kb":round(dst.stat().st_size/1024,1),"slot":slot,
      "livery_flag": slot=="optional-racing"})
(ROOT/"assets-manifest.json").write_text(json.dumps({"assets":manifest},indent=2))
big=[m for m in manifest if m["size_kb"]>500]
print(f"{len(manifest)} aset terkonversi, {len(big)} file >500KB")
sys.exit(1 if big else 0)
