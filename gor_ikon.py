#!/usr/bin/env python3
"""gor_ikon.py – ikoner för Felsökaren. Motiv: ett förstoringsglas med en blixt i."""
import os
from PIL import Image, ImageDraw

GRÖN = (47, 125, 91, 255)
MÖRK = (31, 90, 64, 255)
CREME = (253, 248, 236, 255)
GUL = (232, 181, 58, 255)
HÄR = os.path.dirname(os.path.abspath(__file__))
UT = os.path.join(HÄR, "public")


def icon(size, full_bleed=False, safe=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=GRÖN)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=GRÖN)
    k = S * safe
    m = (S - k) / 2
    # lins
    r = k * 0.26
    cx, cy = m + k * 0.44, m + k * 0.42
    w = int(k * 0.075)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=CREME, width=w)
    # skaft
    d.line([cx + r * 0.72, cy + r * 0.72, m + k * 0.88, m + k * 0.86], fill=CREME, width=w)
    # blixt i linsen
    bx, by, bs = cx, cy, r * 1.05
    d.polygon([(bx + bs * 0.10, by - bs * 0.72), (bx - bs * 0.38, by + bs * 0.08),
               (bx - bs * 0.02, by + bs * 0.08), (bx - bs * 0.18, by + bs * 0.74),
               (bx + bs * 0.40, by - bs * 0.06), (bx + bs * 0.04, by - bs * 0.06)], fill=GUL)
    return im.resize((size, size), Image.LANCZOS)


def main():
    for s in (512, 192, 48, 180):
        icon(s).save(os.path.join(UT, f"icon-{s}.png"))
    icon(512, full_bleed=True, safe=0.80).save(os.path.join(UT, "icon-maskable-512.png"))
    icon(192, full_bleed=True, safe=0.80).save(os.path.join(UT, "icon-maskable-192.png"))
    icon(180, full_bleed=True).save(os.path.join(UT, "apple-touch-icon.png"))
    icon(48).save(os.path.join(UT, "favicon-48.png"))
    icon(64).save(os.path.join(UT, "favicon.png"))
    print("ikoner skrivna")


if __name__ == "__main__":
    main()
