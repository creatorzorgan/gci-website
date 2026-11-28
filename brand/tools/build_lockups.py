"""
Builds the GCI emblem lockups as SVG, with the traced emblem and medallion and all type as outlines.

Inputs (internal, gitignored): brand-book/source/trace-raw.svg (emblem) and
brand-book/source/trace-medallion.svg (lotus medallion), both potrace output.
Outputs go to brand-book/logo.

    python brand/tools/build_lockups.py brand-book brand/fonts
"""

import re
import sys

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

BOOK, FONTS = sys.argv[1], sys.argv[2]

NAVY = "#0A101E"
GOLD = "#C9A54A"
GOLD_LIGHT = "#D8BC66"
GOLD_DEEP = "#B18C36"
GOLD_HI = "#E6CC80"
PLATINUM = "#E0E7F1"
PLATINUM_75 = "#AAB5C6"

GRAD = (
    '<linearGradient id="gold" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="0.3" y2="1">'
    f'<stop offset="0" stop-color="{GOLD_HI}"/><stop offset="0.35" stop-color="{GOLD_LIGHT}"/>'
    f'<stop offset="0.7" stop-color="{GOLD}"/><stop offset="1" stop-color="{GOLD_DEEP}"/></linearGradient>'
)


def traced(path):
    s = open(path, encoding="utf8").read()
    w, h = re.search(r'viewBox="0 0 (\d+) (\d+)"', s).groups()
    d = " ".join(re.findall(r'<path[^>]*d="([^"]+)"', s))
    return float(w), float(h), d


def load(path, wght):
    f = TTFont(path)
    return instancer.instantiateVariableFont(f, {"wght": wght})


def text(font, s, size, x, y, fill, tracking=0.0):
    upm = font["head"].unitsPerEm
    k = size / upm
    cmap, gs, hmtx = font.getBestCmap(), font.getGlyphSet(), font["hmtx"]
    out, pen = [], 0.0
    for i, ch in enumerate(s):
        g = cmap[ord(ch)]
        if ch != " ":
            sp = SVGPathPen(gs)
            gs[g].draw(TransformPen(sp, (k, 0, 0, -k, 0, 0)))
            out.append(f'<path transform="translate({x + pen:.2f} {y:.2f})" d="{sp.getCommands()}"/>')
        pen += hmtx[g][0] * k + (tracking * size if i < len(s) - 1 else 0)
    return f'<g fill="{fill}">{"".join(out)}</g>', pen


def mark(d, w, h, x, y, height, fill):
    s = height / h
    return f'<g transform="translate({x:.2f} {y:.2f}) scale({s:.5f})"><path d="{d}" fill="{fill}" fill-rule="evenodd"/></g>', w * s


def svg(w, h, body, bg=None):
    bgr = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}">'
        f"<defs>{GRAD}</defs>{bgr}{body}</svg>\n"
    )


def main():
    ew, eh, ed = traced(f"{BOOK}/source/trace-raw.svg")
    mw, mh, md = traced(f"{BOOK}/source/trace-medallion.svg")
    serif = load(f"{FONTS}/Cinzel-Variable.ttf", 500)
    serif_b = load(f"{FONTS}/Cinzel-Variable.ttf", 600)

    def primary(ink, sub, gold, bg, name):
        # After Kiran's sheet: emblem, stacked name beside it, hairline, GCI under the name.
        body, ew_s = mark(ed, ew, eh, 40, 40, 300, gold)
        x = 40 + ew_s + 44
        parts = [body]
        y = 118
        widest = 0.0
        for line in ("Global", "Confederation", "of Industries"):
            g, lw = text(serif, line, 40, x, y, ink, 0.02)
            parts.append(g)
            widest = max(widest, lw)
            y += 50
        parts.append(f'<rect x="{x:.1f}" y="{y - 22:.1f}" width="{widest:.1f}" height="2" fill="{GOLD}"/>')
        g, gw = text(serif_b, "GCI", 92, x - 4, y + 86, sub, 0.06)
        parts.append(g)
        width = x + widest + 48
        open(f"{BOOK}/logo/{name}.svg", "w", encoding="utf8").write(svg(width, 380, "".join(parts), bg))

    primary(PLATINUM, PLATINUM_75, "url(#gold)", None, "gci-lockup-primary")
    primary(PLATINUM, PLATINUM_75, "url(#gold)", NAVY, "gci-lockup-primary-on-navy")
    primary(NAVY, NAVY, NAVY, None, "gci-lockup-primary-navy-ink")

    def horizontal(ink, gold, bg, name):
        # Header and small spaces: medallion + GCI + the full name in one line.
        body, mw_s = mark(md, mw, mh, 20, 20, 120, gold)
        x = 20 + mw_s + 28
        g1, w1 = text(serif_b, "GCI", 72, x, 106, ink, 0.06)
        rx = x + w1 + 30
        rule = f'<rect x="{rx:.1f}" y="40" width="2" height="80" fill="{GOLD}"/>'
        g2, w2 = text(serif, "Global Confederation", 30, rx + 30, 74, ink, 0.03)
        g3, w3 = text(serif, "of Industries", 30, rx + 30, 112, ink, 0.03)
        width = rx + 30 + max(w2, w3) + 24
        open(f"{BOOK}/logo/{name}.svg", "w", encoding="utf8").write(svg(width, 160, body + g1 + rule + g2 + g3, bg))

    horizontal(PLATINUM, "url(#gold)", None, "gci-lockup-horizontal")
    horizontal(PLATINUM, "url(#gold)", NAVY, "gci-lockup-horizontal-on-navy")
    horizontal(NAVY, NAVY, None, "gci-lockup-horizontal-navy-ink")

    m, _ = mark(md, mw, mh, 0, 0, mh, "url(#gold)")
    open(f"{BOOK}/logo/gci-medallion.svg", "w", encoding="utf8").write(svg(mw, mh, m))
    m, _ = mark(md, mw, mh, 0, 0, mh, PLATINUM)
    open(f"{BOOK}/logo/gci-medallion-platinum.svg", "w", encoding="utf8").write(svg(mw, mh, m))
    print("ok")


if __name__ == "__main__":
    main()
