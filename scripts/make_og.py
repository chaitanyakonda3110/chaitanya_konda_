"""Generates public/og-image.png (1200x630) and apple-touch-icon.png from the real portrait."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
W, H = 1200, 630
bg = Image.new("RGB", (W, H), (6, 7, 8))
glow = Image.new("RGB", (W, H), (6, 7, 8))
d = ImageDraw.Draw(glow)
d.ellipse((-200, -300, 700, 500), fill=(40, 46, 110))
d.ellipse((700, 300, 1400, 900), fill=(20, 70, 64))
bg = Image.blend(bg, glow.filter(ImageFilter.GaussianBlur(160)), 0.9)
draw = ImageDraw.Draw(bg)
for x in range(0, W, 48):
    draw.line([(x, 0), (x, H)], fill=(13, 15, 19))
for y in range(0, H, 48):
    draw.line([(0, y), (W, y)], fill=(13, 15, 19))

p = Image.open(ROOT / "public/assets/profile/portrait.webp").convert("RGB")
p = p.resize((380, round(380 * p.height / p.width)))
p = p.crop((0, 0, 380, min(470, p.height)))
mask = Image.new("L", p.size, 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, *p.size), 36, fill=255)
bg.paste(p, (W - 380 - 70, (H - p.height) // 2), mask)

def font(names, size):
    for n in names:
        try:
            return ImageFont.truetype(n, size)
        except OSError:
            pass
    return ImageFont.load_default()

f_big = font(["segoeuisb.ttf", "arialbd.ttf"], 64)
f_it = font(["georgiai.ttf", "timesi.ttf"], 66)
f_mid = font(["segoeui.ttf", "arial.ttf"], 30)
f_sm = font(["consola.ttf", "cour.ttf"], 20)
draw.text((70, 110), "OPERATIONS & BUSINESS ANALYTICS", font=f_sm, fill=(130, 136, 150))
draw.text((70, 160), "Konda Chaitanya", font=f_big, fill=(245, 245, 247))
draw.text((70, 235), "Sai Teja", font=f_it, fill=(180, 191, 255))
draw.text((70, 345), "Mechanical Engineer · Ex-TCS (L2 Ops & SRE)", font=f_mid, fill=(200, 202, 210))
draw.text((70, 388), "PGDM · MS Ramaiah Institute of Management", font=f_mid, fill=(200, 202, 210))
draw.text((70, 500), "Engineering × Business × Analytics × Technology", font=f_sm, fill=(110, 231, 210))
draw.text((70, 532), "Bengaluru, India", font=f_sm, fill=(130, 136, 150))
bg.save(ROOT / "public/og-image.png", optimize=True)

icon = Image.new("RGB", (180, 180), (10, 11, 14))
di = ImageDraw.Draw(icon)
di.rounded_rectangle((4, 4, 176, 176), 40, outline=(139, 156, 255), width=3)
fi = font(["georgiai.ttf", "timesi.ttf"], 92)
di.text((90, 86), "ck", font=fi, fill=(180, 191, 255), anchor="mm")
icon.save(ROOT / "public/apple-touch-icon.png")
print("ok")
