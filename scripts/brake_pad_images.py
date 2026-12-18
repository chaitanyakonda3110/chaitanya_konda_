"""Extracts the brake-pad project images from the B.Tech project report PDF
into public/assets/projects/brake-pads as WebP.
Usage: python scripts/brake_pad_images.py
"""
from pathlib import Path
from io import BytesIO
from PIL import Image
import fitz

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "assets" / "projects" / "brake-pads"
REPORT = Path("D:/Chaitanya Konda/Projects/College Projects/DEVELOPMENT OF ORGANIC COMPOSITE MATERIALS FOR BRAKE PADS.pdf")

doc = fitz.open(REPORT)
OUT.mkdir(parents=True, exist_ok=True)


def write(im: Image.Image, name: str, max_w=1400, quality=82):
    im = im.convert("RGB")
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    p = OUT / name
    im.save(p, "WEBP", quality=quality, method=6)
    print(f"{name}: {im.size} {p.stat().st_size // 1024}KB")


def embedded(xref: int, name: str, rotate=0):
    pix = fitz.Pixmap(doc, xref)
    if pix.n - pix.alpha > 3:
        pix = fitz.Pixmap(fitz.csRGB, pix)
    im = Image.open(BytesIO(pix.tobytes("png")))
    if rotate:
        im = im.rotate(rotate, expand=True)
    write(im, name)


def chart(page: int, clip: tuple, name: str):
    pix = doc[page - 1].get_pixmap(dpi=220, clip=fitz.Rect(*clip))
    write(Image.open(BytesIO(pix.tobytes("png"))), name)


embedded(1523, "hardness-samples.webp")      # Fig 4.1
embedded(1544, "wear-samples.webp")          # Fig 4.2
chart(41, (118, 80, 540, 345), "hardness-chart.webp")  # Fig 6.1
chart(45, (118, 370, 545, 650), "wear-chart.webp")     # Fig 6.8
