#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real atlas UI: dark amber background, schematic garden map
(dots sized by area, colored by yield band) beside the neighborhood
yield ranking. Deterministic: fixed fictional demo values.
"""
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (20, 13, 4)
PANEL = (43, 30, 12)
LINE = (90, 67, 28)
AMBER = (255, 179, 64)
TEXT = (255, 243, 214)
MUTED = (201, 168, 106)
GREEN = (74, 222, 128)
RED = (248, 113, 113)
DARK = (23, 16, 6)

# (id, x, y, areaM2, band color) — same values as the demo.
GARDENS = [
    ("R1", 18, 72, 1800, AMBER), ("R2", 27, 81, 1200, GREEN),
    ("R3", 10, 60, 500, GREEN), ("M1", 47, 45, 450, AMBER),
    ("M2", 54, 39, 300, RED), ("H1", 72, 21, 900, AMBER),
    ("H2", 83, 30, 1500, RED), ("S1", 62, 67, 2100, AMBER),
    ("S2", 71, 77, 800, GREEN), ("G1", 14, 23, 2400, GREEN),
    ("G2", 24, 32, 600, AMBER), ("G3", 33, 17, 350, GREEN),
]
# (rank, neighborhood, yield, production kg, share %)
RANKING = [
    (1, "Riverside", 4.24, 14850, 31.03),
    (2, "Garden Suburb", 3.91, 13100, 27.37),
    (3, "Station District", 3.64, 10550, 22.04),
    (4, "Old Market", 3.28, 2460, 5.14),
    (5, "Hilltop", 2.88, 6900, 14.42),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def draw_frame(w=1280, h=800, highlight=-1, pulse=0):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([w - 520, -260, w + 160, 300], fill=(74, 50, 8, 90))
    d.ellipse([-260, 300, 320, 760], fill=(46, 31, 6, 80))
    # atlas mark: street grid + dots
    rounded(d, [48, 40, 114, 106], 16, fill=(255, 179, 64, 40), outline=AMBER, width=3)
    for gx in (70, 92):
        d.line([gx, 48, gx, 98], fill=LINE, width=3)
    for gy in (62, 84):
        d.line([56, gy, 106, gy], fill=LINE, width=3)
    d.ellipse([58, 86, 74, 102], fill=GREEN)
    d.ellipse([84, 52, 98, 66], fill=AMBER)
    d.ellipse([94, 78, 104, 88], fill=RED)
    d.text((132, 42), "ARA 1097 · Urban Agriculture Atlas", font=font(38, True), fill=TEXT)
    d.text((134, 92), "Schematic atlas of city gardens: yield, production and green cover by neighborhood",
           font=font(18), fill=MUTED)
    # language pills
    x = w - 250
    rounded(d, [x, 44, x + 202, 88], 22, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 8 + i * 64
        if i == 0:
            rounded(d, [bx, 50, bx + 58, 82], 16, fill=AMBER)
            d.text((bx + 16, 57), lab, font=font(17, True), fill=(42, 26, 2))
        else:
            d.text((bx + 16, 57), lab, font=font(17, True), fill=MUTED)
    # summary stats
    stats = [("3.71 kg/m²", "Overall yield"), ("47860 kg", "Total production"),
             ("12900 m²", "Total garden area"), ("753", "Families served"),
             ("12", "Gardens mapped")]
    sw = (w - 96 - 4 * 14) // 5
    for i, (v, k) in enumerate(stats):
        x = 48 + i * (sw + 14)
        rounded(d, [x, 138, x + sw, 224], 20, fill=PANEL, outline=LINE, width=2)
        d.text((x + 18, 152), v, font=font(30, True), fill=AMBER)
        d.text((x + 18, 194), k, font=font(15), fill=MUTED)
    # schematic map (hero, left)
    mx0, my0, mx1, my1 = 48, 248, 800, 700
    rounded(d, [mx0, my0, mx1, my1], 24, fill=(36, 24, 6), outline=LINE, width=2)
    for gx in range(mx0 + 44, mx1, 44):
        d.line([gx, my0 + 6, gx, my1 - 6], fill=(90, 67, 28, 110), width=1)
    for gy in range(my0 + 44, my1, 44):
        d.line([mx0 + 6, gy, mx1 - 6, gy], fill=(90, 67, 28, 110), width=1)
    # river band bottom-left
    d.line([mx0 - 20, my1 - 40, mx0 + 470, my1 - 130], fill=(56, 189, 248, 70), width=34)
    for i, (gid, gx, gy, area, color) in enumerate(GARDENS):
        cx = mx0 + gx / 100 * (mx1 - mx0)
        cy = my1 - gy / 100 * (my1 - my0)
        r = max(15, min(32, math.sqrt(area) * 0.68))
        if i == highlight:
            rr = r + 7 + pulse * 4
            d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], outline=AMBER, width=3)
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=color, outline=DARK, width=3)
        tw = d.textlength(gid, font=font(13, True))
        d.text((cx - tw / 2, cy - 8), gid, font=font(13, True), fill=(36, 24, 6))
    d.text((mx0 + 18, my0 + 14), "Garden map by neighborhood — dot = area, color = yield band",
           font=font(16, True), fill=TEXT)
    # ranking panel (right)
    rx0, ry0, rx1, ry1 = 824, 248, w - 48, 700
    rounded(d, [rx0, ry0, rx1, ry1], 24, fill=PANEL, outline=LINE, width=2)
    d.text((rx0 + 20, ry0 + 18), "Neighborhood ranking", font=font(20, True), fill=TEXT)
    d.text((rx0 + 20, ry0 + 46), "by yield (kg/m²)", font=font(15), fill=MUTED)
    max_y = RANKING[0][2]
    for i, (rank, name, yv, prod, share) in enumerate(RANKING):
        y = ry0 + 92 + i * 70
        d.text((rx0 + 20, y), f"#{rank}", font=font(22, True), fill=AMBER)
        d.text((rx0 + 66, y + 2), name, font=font(18, True), fill=TEXT)
        d.text((rx1 - 92, y), f"{yv}", font=font(22, True), fill=AMBER)
        d.text((rx0 + 66, y + 28), f"{prod} kg ({share}% of production)",
               font=font(13), fill=MUTED)
        bw = rx1 - rx0 - 86
        rounded(d, [rx0 + 66, y + 50, rx0 + 66 + bw, y + 58], 4, fill=(42, 29, 7))
        rounded(d, [rx0 + 66, y + 50, rx0 + 66 + bw * yv / max_y, y + 58], 4, fill=AMBER)
    d.text((48, 728), "Local only · 127.0.0.1:10970 · fictional demo gardens · schematic map, not an official registry",
           font=font(16), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame().save(ASSETS / "print.png")
    frames = []
    for i in range(24):  # ~2.4 s loop: highlight sweeps the gardens
        frames.append(
            draw_frame(highlight=i % len(GARDENS), pulse=i % 3)
            .resize((768, 480)).convert("P", palette=Image.ADAPTIVE, colors=128))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=100, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
