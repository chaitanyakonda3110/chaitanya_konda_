"""One-off asset pipeline: copies the real source images used by the portfolio
into public/assets as resized WebP files. Re-run after replacing a source image.
Usage: python scripts/prepare_assets.py
"""
from pathlib import Path
from PIL import Image, ImageFilter
import fitz, shutil

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "assets"
D = Path("D:/")
CK = D / "Chaitanya Konda"
PG = D / "PGDM"
IG = D / "IGRIS - Core"

def save(src, dest, max_w=1600, quality=80, blur_box=None, crop=None):
    im = Image.open(src).convert("RGB")
    if crop:
        im = im.crop(crop)
    if blur_box:  # (x0,y0,x1,y1) in source pixels -> privacy blur
        region = im.crop(blur_box).filter(ImageFilter.GaussianBlur(18))
        im.paste(region, blur_box[:2])
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    p = OUT / dest
    p.parent.mkdir(parents=True, exist_ok=True)
    im.save(p, "WEBP", quality=quality, method=6)
    print(f"{dest}: {im.size} {p.stat().st_size//1024}KB")

def save_png(src, dest, max_w=512):
    im = Image.open(src).convert("RGBA")
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    p = OUT / dest
    p.parent.mkdir(parents=True, exist_ok=True)
    im.save(p, "WEBP", quality=85, method=6)
    print(f"{dest}: {im.size} {p.stat().st_size//1024}KB")

def pdf_page(src, dest, dpi=110, max_w=1400):
    tmp = OUT / "_tmp.png"
    fitz.open(src)[0].get_pixmap(dpi=dpi).save(tmp)
    save(tmp, dest, max_w=max_w)
    tmp.unlink()

# Profile
save(CK / "Photos/Chaitanya Photo.png", "profile/portrait.webp", max_w=900, quality=85)

# IGRIS (real screenshots; bottom-left network panel showing an IP address is blurred)
V = IG / "Video"
save(V / "2.png", "projects/igris/hud-overlay.webp", blur_box=(0, 900, 260, 999))
save(V / "image.png", "projects/igris/overlay-chat.webp", blur_box=(0, 900, 260, 999))
save(V / "3.png", "projects/igris/dashboard.webp")
save(V / "4.png", "projects/igris/agent-network.webp")
save(V / "5.png", "projects/igris/plan-trace.webp")
save_png(IG / "IGRIS/frontend/public/igris-icon.png", "projects/igris/icon.webp", 256)

# AI Vault (no UI screenshots in the folder: icon only)
save_png(CK / "Projects/ai_vault/App Icon.png", "projects/ai-vault/icon.webp", 256)

# Event platforms
EV = PG / "Events"
save(EV / "Analytics/Data Escape Room/Data Escape Room - Logo.png", "projects/data-escape-room/poster.webp", max_w=900)
CT = EV / "Operations/CrackTheOps - Treasure Hunt Event"
save(CT / "CrackTheOps - Poster.png", "projects/cracktheops/poster.webp", max_w=900)
save(CT / "Photos/image.png", "projects/cracktheops/admin-control.webp")
save(CT / "Photos/image2.png", "projects/cracktheops/admin-teams.webp")
# Event photos are not published: they show other people.
save_png(EV / "Operations/Logo/Only Logo Transparent.png", "logos/opschain.webp", 320)

# Logos for other projects
P = CK / "Projects"
save_png(P / "Smart Inventory and Supply Chain Optimization Project/inventory-optimization/Logo.png", "projects/smart-inventory/logo.webp", 512)
save_png(P / "AI Business Decision Support System/Logo.png", "projects/stratify/logo.webp", 512)

# Certificates
C = PG / "Certifications"
certs = {
    "AI Capabilities and Limitations - Anthropic.jpg": "anthropic-ai-fluency",
    "Applied Agentic AI - SimuLab.jpg": "simulab-agentic-ai",
    "Build a Data Mesh with Dataplex - Google Skill Badge.png": "google-dataplex",
    "Build a Data Warehouse with Bigquery - Google Skill Badge.png": "google-bigquery",
    "Business Analysis & Process Management - Coursera.jpg": "coursera-bapm",
    "Claude 101 - Anthropic.jpg": "anthropic-claude-101",
    "Claude Code 101 - Anthropic.jpg": "anthropic-claude-code-101",
    "Essentials of Prompt Engineering - AWS.jpg": "aws-essentials-pe",
    "Foundations of Prompt Engineering - AWS.jpg": "aws-foundations-pe",
    "Getting Started with Machine Learning Algorithms - SimpliLearn SkillUp.jpg": "simplilearn-ml-algorithms",
    "Introduction to Supervised & Unsupervised Machine Learning - SimpliLearn SkillUp.jpg": "simplilearn-supervised",
    "Python Course for Beginners - Scalar.jpg": "scaler-python",
    "SAP S 4 HANA Basics and S 4 HANA PP Module - Udemy.jpg": "udemy-sap-s4hana",
    "SQL (Basic) - HackerRank.jpg": "hackerrank-sql-basic",
    "SQL (Intermediate) - HackerRank.jpg": "hackerrank-sql-intermediate",
}
for src, slug in certs.items():
    save(C / src, f"certificates/{slug}.webp", max_w=1200, quality=78)
pdf_page(PG / "NPTEL - Leadership and Team Effectiveness/Certificate/251117.pdf", "certificates/nptel-leadership.webp")
save(PG / "Internships/TrinetraX Solutions Pvt. Ltd/Certificate/Konda_Chaitanya_Sai_Teja_Internship_Certificate.jpg",
     "certificates/trinetrax-internship.webp", max_w=1000)

# Resume (master ATS version, 1 Dec 2026)
(ROOT / "public/resume").mkdir(parents=True, exist_ok=True)
shutil.copy(PG / "Resume/ATS Friendly Resume/Version 9/Konda_Chaitanya_Sai_Teja_Resume.pdf",
            ROOT / "public/resume/Konda_Chaitanya_Sai_Teja_Resume.pdf")
print("resume copied")
