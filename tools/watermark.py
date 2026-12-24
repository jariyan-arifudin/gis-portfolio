#!/usr/bin/env python3
"""Beri watermark diagonal tipis "Jariyan Arifudin" pada gambar sertifikat.

Pakai:  python3 tools/watermark.py                 (semua gambar di private/certs/)
        python3 tools/watermark.py file.jpg        (satu file)
        python3 tools/watermark.py --inplace DIR [DIR2]  (timpa gambar di folder, mis. assets/img/certs;
                                                    gambar yang sudah bertanda watermark dilewati)
Hasil ditulis sebagai PNG dengan nama dasar yang sama (mis. qgis-agentic-ai-2026.png), sisi terpanjang maks 1600px.
Folder bernama "archive" (Arsip Peta) otomatis memakai watermark lebih tipis (opacity 30 vs 64).
Default: private/certs/ -> assets/img/certs/. Foto profil (about/) tidak diberi watermark.
Perlu Pillow:  pip install Pillow
"""
import sys, math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps, PngImagePlugin

TEXT = "Jariyan Arifudin"
ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "private" / "certs", ROOT / "assets" / "img" / "certs"
MAXSIDE, ANGLE, OPACITY = 1600, 30, 64  # OPACITY 0-255 (sertifikat/pelatihan)
OPACITY_ARCHIVE, SIZE_ARCHIVE = 30, 0.03  # folder "archive": jauh lebih tipis dan sedikit lebih kecil

FONT = Path(__file__).resolve().parent / "fonts" / "Archivo-SemiBold.ttf"  # font situs (Archivo, OFL)

def font(size):
    try: return ImageFont.truetype(str(FONT), size)
    except OSError: pass
    for n in ("DejaVuSans.ttf", "Arial.ttf", "arial.ttf", "Helvetica.ttc", "LiberationSans-Regular.ttf"):
        try: return ImageFont.truetype(n, size)
        except OSError: pass
    return ImageFont.load_default()

TAG = b"wm:jariyan-arifudin"

def mark(path, out_dir):
    src = Image.open(path)
    if src.info.get("wm") == "jariyan-arifudin" or src.info.get("comment") == TAG:
        print("lewati (sudah ada watermark):", path); return
    im = ImageOps.exif_transpose(src).convert("RGB")
    im.thumbnail((MAXSIDE, MAXSIDE), Image.LANCZOS)
    w, h = im.size
    soft = Path(path).resolve().parent.name == "archive" or out_dir.name == "archive"
    op = OPACITY_ARCHIVE if soft else OPACITY
    size = max(14, int(min(w, h) * (SIZE_ARCHIVE if soft else 0.035)))
    f = font(size)
    tb = ImageDraw.Draw(Image.new("L", (1, 1))).textbbox((0, 0), TEXT, font=f)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]
    d = int(math.hypot(w, h))
    layer = Image.new("RGBA", (d, d), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    sx, sy = int(tw * 1.9), int(th * 5.5)
    for row, y in enumerate(range(0, d, sy)):
        for x in range(-sx, d, sx):
            ld.text((x + (sx // 2 if row % 2 else 0), y), TEXT, font=f, fill=(128, 128, 128, op))
    layer = layer.rotate(ANGLE, resample=Image.BICUBIC)
    layer = layer.crop(((d - w) // 2, (d - h) // 2, (d - w) // 2 + w, (d - h) // 2 + h))
    res = Image.alpha_composite(im.convert("RGBA"), layer).convert("RGB")
    out_dir.mkdir(parents=True, exist_ok=True)
    dst = out_dir / (Path(path).stem + ".png")
    meta = PngImagePlugin.PngInfo(); meta.add_text("wm", "jariyan-arifudin")
    res.save(dst, "PNG", optimize=True, pnginfo=meta)
    print("ok", dst)
    return dst

def main():
    if len(sys.argv) > 2 and sys.argv[1] == "--inplace":
        for dd in sys.argv[2:]:
            d = Path(dd)
            for p in sorted(d.glob("*")):
                if p.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp"):
                    dst = mark(p, d)
                    if dst and dst.resolve() != p.resolve(): p.unlink()  # hapus JPG/WEBP asli, sisakan PNG bermark
        return
    files = [Path(a) for a in sys.argv[1:]] or sorted(p for p in SRC.glob("*") if p.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp"))
    if not files: print("Tidak ada gambar di", SRC); return
    for p in files: mark(p, OUT)

if __name__ == "__main__": main()
