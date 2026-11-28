"""
Builds the GCI emblem (vector edition) and its lockups, all text as outlines.

Direction (28 Nov 2026): premium and Indian, a quiet South Indian (Tamil temple) accent, no
European heraldry and no wording in any language inside the emblem. Laid out after Kiran's brand
sheet (emblem beside a stacked serif name, "GCI" below).

Elements and what they stand for:
- lotus of six petals in a medallion: the six governing councils, the gold core is the apex node;
- thiruvaachi (the flame arch of Chola bronzes): energy and execution around the work;
- kalasam finials: completion, the crown of a finished structure;
- two Dravidian pillars with pothigai bracket capitals: the load-bearing confederation;
- stepped plinth (adhishthana) with a kolam band: the foundation, order from a grid of points.

Kept clear of marks a private body may not use: no State Emblem of India (Lion Capital), no
Ashoka Chakra, no flag or map, no gopuram (the Tamil Nadu state emblem), no deities.

    python brand/tools/build_crest.py brand/logo brand/fonts
"""

import math
import sys

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

OUT, FONTS = sys.argv[1], sys.argv[2]

# Kiran's palette (brand sheet, 28 Nov 2026).
NAVY = "#0A101E"
GOLD = "#C9A54A"
GOLD_LIGHT = "#D8BC66"
GOLD_DEEP = "#B18C36"
PLATINUM = "#E0E7F1"

CX = 300.0
MY = 248.0  # medallion centre


def f2(v):
    return f"{v:.2f}"


def polar(cx, cy, r, deg):
    a = math.radians(deg)
    return cx + r * math.cos(a), cy + r * math.sin(a)


# ---- type (wordmark only; the emblem has no text) ----------------------------------------
def load(path, wght=None):
    f = TTFont(path)
    if wght is not None and "fvar" in f:
        f = instancer.instantiateVariableFont(f, {"wght": wght})
    return f


def text_line(font, text, size, x, y, tracking_em=0.0, fill=GOLD):
    upm = font["head"].unitsPerEm
    s = size / upm
    cmap, gs, hmtx = font.getBestCmap(), font.getGlyphSet(), font["hmtx"]
    parts, pen = [], 0.0
    for i, ch in enumerate(text):
        g = cmap[ord(ch)]
        if ch != " ":
            sp = SVGPathPen(gs)
            gs[g].draw(TransformPen(sp, (s, 0, 0, -s, 0, 0)))
            parts.append(f'<path transform="translate({f2(x + pen)} {f2(y)})" d="{sp.getCommands()}"/>')
        pen += hmtx[g][0] * s + (tracking_em * size if i < len(text) - 1 else 0)
    return f'<g fill="{fill}">{"".join(parts)}</g>', pen


# ---- parts ---------------------------------------------------------------------------------
def petal(cx, cy, r0, r1, half_w, angle, fill, vein=None):
    """Pointed lotus petal from radius r0 to r1 along `angle`."""
    bx, by = polar(cx, cy, r0, angle)
    tx, ty = polar(cx, cy, r1, angle)
    L = r1 - r0
    lx, ly = polar(bx, by, half_w, angle - 90)
    rx, ry = polar(bx, by, half_w, angle + 90)
    c1 = polar(lx, ly, L * 0.55, angle)
    c2 = polar(rx, ry, L * 0.55, angle)
    shoulder_l = polar(*polar(cx, cy, r0 + L * 0.62, angle), half_w * 0.9, angle - 90)
    shoulder_r = polar(*polar(cx, cy, r0 + L * 0.62, angle), half_w * 0.9, angle + 90)
    d = (
        f"M{f2(bx)},{f2(by)} Q{f2(lx)},{f2(ly)} {f2(shoulder_l[0])},{f2(shoulder_l[1])} "
        f"Q{f2(c1[0])},{f2(c1[1])} {f2(tx)},{f2(ty)} "
        f"Q{f2(c2[0])},{f2(c2[1])} {f2(shoulder_r[0])},{f2(shoulder_r[1])} "
        f"Q{f2(rx)},{f2(ry)} {f2(bx)},{f2(by)} Z"
    )
    out = f'<path d="{d}" fill="{fill}"/>'
    if vein:
        m1 = polar(cx, cy, r0 + L * 0.18, angle)
        m2 = polar(cx, cy, r1 - L * 0.14, angle)
        out += f'<line x1="{f2(m1[0])}" y1="{f2(m1[1])}" x2="{f2(m2[0])}" y2="{f2(m2[1])}" stroke="{vein}" stroke-width="1"/>'
    return out


def medallion(gold):
    out = []
    # Rings.
    out.append(f'<circle cx="{CX}" cy="{MY}" r="66" fill="{NAVY}" stroke="{gold}" stroke-width="3"/>')
    out.append(f'<circle cx="{CX}" cy="{MY}" r="60" fill="none" stroke="{gold}" stroke-width="1"/>')
    # Bead ring (a kolam pulli ring).
    for i in range(36):
        x, y = polar(CX, MY, 63, i * 10)
        out.append(f'<circle cx="{f2(x)}" cy="{f2(y)}" r="1.15" fill="{gold}"/>')
    # Engraved field: fine horizontal lines (no radial spokes, so it never reads as a chakra).
    lines = "".join(
        f'<line x1="{CX - 60}" y1="{f2(MY - 58 + k * 2.9)}" x2="{CX + 60}" y2="{f2(MY - 58 + k * 2.9)}"/>' for k in range(41)
    )
    out.append(
        f'<clipPath id="field"><circle cx="{CX}" cy="{MY}" r="57"/></clipPath>'
        f'<g clip-path="url(#field)" stroke="{gold}" stroke-width="0.5" opacity="0.55">{lines}</g>'
    )
    # Lotus seen from above: six broad petals (the councils) over six back petals.
    for i in range(6):
        a = -90 + 30 + i * 60
        out.append(petal(CX, MY, 9, 50, 12, a, NAVY))
        out.append(petal(CX, MY, 9, 48, 10.5, a, gold, vein=NAVY))
    for i in range(6):
        a = -90 + i * 60
        out.append(petal(CX, MY, 8, 55, 19.5, a, NAVY))
        out.append(petal(CX, MY, 8, 53, 17.5, a, gold, vein=NAVY))
        # Inner contour line, like the raised edge of a repousse petal.
        out.append(petal(CX, MY, 14, 45, 11, a, "none").replace('fill="none"', f'fill="none" stroke="{NAVY}" stroke-width="0.9"'))
    # Core: the apex node.
    out.append(f'<circle cx="{CX}" cy="{MY}" r="11" fill="{NAVY}"/>')
    out.append(f'<circle cx="{CX}" cy="{MY}" r="8.2" fill="{gold}"/>')
    out.append(f'<circle cx="{CX}" cy="{MY}" r="8.2" fill="none" stroke="{NAVY}" stroke-width="0.8" stroke-dasharray="1.2 1.6"/>')
    return "".join(out)


def flame(x, y, angle, size, gold):
    """One jwala tongue of the thiruvaachi, curling clockwise, base at (x, y)."""
    L, W = size, size * 0.42
    d = (
        f"M{f2(-W)},0 C{f2(-W)},{f2(-L * 0.45)} {f2(W * 0.2)},{f2(-L * 0.55)} {f2(W * 0.15)},{f2(-L)} "
        f"C{f2(W * 1.1)},{f2(-L * 0.7)} {f2(W * 1.05)},{f2(-L * 0.25)} {f2(W)},0 Z"
    )
    return f'<path transform="translate({f2(x)} {f2(y)}) rotate({f2(angle)})" d="{d}" fill="{gold}"/>'


def thiruvaachi(gold):
    """Flame arch: semicircle over the medallion, legs down to the plinth, flames outside."""
    out = []
    r_in, r_out = 80.0, 90.0
    leg_b = 344.0
    for r, w in ((r_in, 1.4), (r_out, 3)):
        out.append(
            f'<path d="M{f2(CX - r)},{leg_b} V{MY} A{r},{r} 0 0 1 {f2(CX + r)},{MY} V{leg_b}" fill="none" stroke="{gold}" stroke-width="{w}"/>'
        )
    # Beading between the two lines.
    for i in range(29):
        a = 180 + i * (180 / 28)
        x, y = polar(CX, MY, 85, a)
        out.append(f'<circle cx="{f2(x)}" cy="{f2(y)}" r="1.4" fill="{gold}"/>')
    for k in range(1, 9):
        y = MY + k * 11
        for sx in (-85, 85):
            out.append(f'<circle cx="{f2(CX + sx)}" cy="{f2(y)}" r="1.4" fill="{gold}"/>')
    # Flames along the arc, leaning outward; left side mirrored.
    n = 15
    for i in range(n):
        a = 180 + (i + 0.5) * (180 / n)
        x, y = polar(CX, MY, r_out + 1, a)
        size = 17 if abs(a - 270) > 20 else 14  # leave room for the central kalasam
        if abs(a - 270) < 8:
            continue
        out.append(flame(x, y, a + 90, size, gold))
    # Flames down the legs.
    for k in range(5):
        y = MY + 10 + k * 17
        out.append(flame(CX - r_out - 1, y, -90 - 4, 15, gold))
        out.append(flame(CX + r_out + 1, y, 90 + 4, 15, gold))
    # Scroll curls where the arch meets the plinth (makara tails, abstracted).
    for side in (-1, 1):
        x0 = CX + side * r_out
        d = (
            f"M{f2(x0)},{leg_b} c{f2(side * 14)},0 {f2(side * 22)},-8 {f2(side * 18)},-18 "
            f"c{f2(-side * 3)},-7 {f2(-side * 12)},-6 {f2(-side * 11)},1 c{f2(side * 1)},5 {f2(side * 7)},5 {f2(side * 7)},1"
        )
        out.append(f'<path d="{d}" fill="none" stroke="{gold}" stroke-width="2.2" stroke-linecap="round"/>')
    return "".join(out)


def kalasam(x, base_y, h, gold):
    """Temple finial: footed base, round pot, neck, tiered lid, pointed bud."""
    s = h / 60.0
    out = []

    def r(v):
        return v * s

    y = base_y
    # Foot.
    out.append(f'<rect x="{f2(x - r(13))}" y="{f2(y - r(4))}" width="{f2(r(26))}" height="{f2(r(4))}" fill="{gold}"/>')
    y -= r(4)
    out.append(f'<rect x="{f2(x - r(8))}" y="{f2(y - r(3))}" width="{f2(r(16))}" height="{f2(r(3))}" fill="{gold}"/>')
    y -= r(3)
    # Pot.
    pot_h = r(18)
    out.append(
        f'<path d="M{f2(x - r(5))},{f2(y)} C{f2(x - r(16))},{f2(y - r(2))} {f2(x - r(16))},{f2(y - pot_h)} {f2(x - r(5))},{f2(y - pot_h)} '
        f'H{f2(x + r(5))} C{f2(x + r(16))},{f2(y - pot_h)} {f2(x + r(16))},{f2(y - r(2))} {f2(x + r(5))},{f2(y)} Z" fill="{gold}"/>'
    )
    # Bands engraved on the pot.
    for t in (0.35, 0.62):
        yy = y - pot_h * t
        out.append(f'<line x1="{f2(x - r(12.5))}" y1="{f2(yy)}" x2="{f2(x + r(12.5))}" y2="{f2(yy)}" stroke="{NAVY}" stroke-width="{f2(max(0.7, r(1)))}"/>')
    y -= pot_h
    # Neck and lid tiers.
    for w, hh in ((7, 3), (11, 2.5), (8, 2.5), (5, 2.5)):
        out.append(f'<rect x="{f2(x - r(w))}" y="{f2(y - r(hh))}" width="{f2(r(2 * w))}" height="{f2(r(hh))}" fill="{gold}"/>')
        y -= r(hh) + r(0.8)
    # Bud.
    out.append(
        f'<path d="M{f2(x - r(4.5))},{f2(y)} C{f2(x - r(5))},{f2(y - r(6))} {f2(x - r(1))},{f2(y - r(10))} {f2(x)},{f2(y - r(16))} '
        f'C{f2(x + r(1))},{f2(y - r(10))} {f2(x + r(5))},{f2(y - r(6))} {f2(x + r(4.5))},{f2(y)} Z" fill="{gold}"/>'
    )
    return "".join(out)


def pillar(x, gold):
    """Dravidian pillar: square blocks alternating with octagonal bands, pothigai bracket on top."""
    out = []
    top, bot = 176.0, 344.0
    w = 30.0
    l, r = x - w / 2, x + w / 2
    # Shaft outline.
    out.append(f'<rect x="{f2(l)}" y="{top + 14}" width="{w}" height="{f2(bot - top - 14)}" fill="none" stroke="{gold}" stroke-width="2"/>')
    # Square blocks (sadurams) with a lotus medallion, and octagonal bands (kattu) between.
    blocks = [(top + 22, 30), (top + 84, 30)]
    for by, bh in blocks:
        out.append(f'<rect x="{f2(l + 3)}" y="{f2(by)}" width="{w - 6}" height="{bh}" fill="none" stroke="{gold}" stroke-width="1.1"/>')
        cy = by + bh / 2
        for i in range(8):
            out.append(petal(x, cy, 2, 10, 3.2, -90 + i * 45, gold))
        out.append(f'<circle cx="{f2(x)}" cy="{f2(cy)}" r="2.2" fill="{NAVY}"/>')
    for by in (top + 58, top + 120):
        out.append(
            f'<path d="M{f2(l)},{f2(by)} L{f2(l + 4)},{f2(by + 8)} H{f2(r - 4)} L{f2(r)},{f2(by)}" fill="none" stroke="{gold}" stroke-width="1"/>'
        )
        for k in range(1, 6):
            xx = l + 4 + (w - 8) * k / 6
            out.append(f'<line x1="{f2(xx)}" y1="{f2(by + 2)}" x2="{f2(xx)}" y2="{f2(by + 8)}" stroke="{gold}" stroke-width="0.6"/>')
    # Hatching on the outer face.
    side = -1 if x < CX else 1
    for k in range(1, 4):
        xx = (l + 1.6 * k) if side < 0 else (r - 1.6 * k)
        out.append(f'<line x1="{f2(xx)}" y1="{f2(top + 16)}" x2="{f2(xx)}" y2="{f2(bot - 2)}" stroke="{gold}" stroke-width="0.45" opacity="0.7"/>')
    # Capital: thin neck, bowl (kalasa), plank (palagai), then the pothigai bracket with a drooping bud.
    out.append(f'<rect x="{f2(l + 4)}" y="{top + 8}" width="{w - 8}" height="6" fill="{gold}"/>')
    out.append(
        f'<path d="M{f2(l - 2)},{top + 8} Q{f2(x)},{top + 1} {f2(r + 2)},{top + 8} Z" fill="{gold}"/>'
    )
    pl, pr = x - 30, x + 30
    out.append(f'<rect x="{f2(pl)}" y="{top - 6}" width="60" height="6" fill="{gold}"/>')
    for sgn in (-1, 1):
        ex = x + sgn * 30
        d = (
            f"M{f2(x + sgn * 8)},{top - 6} H{f2(ex)} "
            f"C{f2(ex)},{top + 4} {f2(ex - sgn * 4)},{top + 9} {f2(ex - sgn * 7)},{top + 9} "
            f"C{f2(ex - sgn * 11)},{top + 9} {f2(ex - sgn * 12)},{top + 3} {f2(ex - sgn * 9)},{top + 1}"
        )
        out.append(f'<path d="{d}" fill="none" stroke="{gold}" stroke-width="2" stroke-linecap="round"/>')
        # Pendant bud (pumunai).
        bx = ex - sgn * 7
        out.append(
            f'<path d="M{f2(bx - 2.6)},{top + 9} Q{f2(bx)},{top + 17} {f2(bx + 2.6)},{top + 9} Z" fill="{gold}"/>'
        )
    # Abacus above the bracket.
    out.append(f'<rect x="{f2(pl + 4)}" y="{top - 11}" width="52" height="3.2" fill="{gold}"/>')
    return "".join(out)


def plinth(gold):
    """Stepped adhishthana with a kolam band in the middle course."""
    out = []
    y0 = 344.0
    # Top moulding.
    out.append(f'<rect x="132" y="{y0}" width="336" height="4" fill="{gold}"/>')
    # Kolam course: a row of pulli dots joined by interlaced loops (sikku kolam, abstracted).
    band_t, band_b = y0 + 7, y0 + 25
    out.append(f'<rect x="138" y="{band_t}" width="324" height="{band_b - band_t}" fill="none" stroke="{gold}" stroke-width="1.2"/>')
    cy = (band_t + band_b) / 2
    step = 12.0
    x = 144.0 + step / 2
    xs = []
    while x < 462 - step / 2 + 0.1:
        xs.append(x)
        x += step
    for xd in xs:
        out.append(f'<circle cx="{f2(xd)}" cy="{f2(cy)}" r="1.25" fill="{gold}"/>')
    # Loops weaving above and below alternate dots.
    d_up, d_dn = [], []
    for i in range(len(xs) - 1):
        a, b = xs[i], xs[i + 1]
        m = (a + b) / 2
        if i % 2 == 0:
            d_up.append(f"M{f2(a - 3)},{f2(cy)} C{f2(a - 3)},{f2(cy - 7)} {f2(b + 3)},{f2(cy - 7)} {f2(b + 3)},{f2(cy)}")
        else:
            d_dn.append(f"M{f2(a - 3)},{f2(cy)} C{f2(a - 3)},{f2(cy + 7)} {f2(b + 3)},{f2(cy + 7)} {f2(b + 3)},{f2(cy)}")
        _ = m
    out.append(f'<path d="{" ".join(d_up + d_dn)}" fill="none" stroke="{gold}" stroke-width="0.9"/>')
    # Lower steps.
    out.append(f'<rect x="126" y="{band_b + 3}" width="348" height="4" fill="{gold}"/>')
    out.append(f'<rect x="120" y="{band_b + 10}" width="360" height="1.6" fill="{gold}"/>')
    out.append(f'<rect x="114" y="{band_b + 14}" width="372" height="5" fill="{gold}"/>')
    return "".join(out)


def emblem(uid, gold=GOLD, light=GOLD_LIGHT, deep=GOLD_DEEP):
    grad = f"{uid}-gold"
    paint = f"url(#{grad})"
    defs = (
        f'<defs><linearGradient id="{grad}" x1="0" y1="0" x2="0.3" y2="1">'
        f'<stop offset="0" stop-color="{light}"/><stop offset="0.55" stop-color="{gold}"/><stop offset="1" stop-color="{deep}"/>'
        f"</linearGradient></defs>"
    )
    parts = [defs]
    parts.append(pillar(168, paint))
    parts.append(pillar(432, paint))
    parts.append(kalasam(168, 159, 34, paint))
    parts.append(kalasam(432, 159, 34, paint))
    parts.append(thiruvaachi(paint))
    parts.append(medallion(paint))
    parts.append(kalasam(CX, MY - 92, 48, paint))
    parts.append(plinth(paint))
    return "".join(parts)


def svg(w, h, inner, vb):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{w}" height="{h}">{inner}</svg>\n'


# Content box of the emblem (x 106..494, y 104..392).
VB = (100, 98, 400, 300)


def main():
    cinzel_reg = load(f"{FONTS}/Cinzel-Variable.ttf", 500)
    cinzel = load(f"{FONTS}/Cinzel-Variable.ttf", 600)
    x, y, w, h = VB
    vb = f"{x} {y} {w} {h}"
    with open(f"{OUT}/gci-emblem-vector.svg", "w", encoding="utf8") as f:
        f.write(svg(w * 2, h * 2, emblem("e1"), vb))
    with open(f"{OUT}/gci-emblem-vector-navy.svg", "w", encoding="utf8") as f:
        f.write(svg(w * 2, h * 2, f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{NAVY}"/>' + emblem("e2"), vb))

    # Lockup after his sheet: emblem, stacked serif name, gold rule, GCI.
    lines, ty = [], 178
    for word in ("GLOBAL", "CONFEDERATION", "OF INDUSTRIES"):
        g, _ = text_line(cinzel_reg, word, 30, 520, ty, 0.06, PLATINUM)
        lines.append(g)
        ty += 40
    rule = f'<rect x="520" y="{ty - 14}" width="268" height="1.5" fill="{GOLD}"/>'
    gci, _ = text_line(cinzel, "GCI", 64, 518, ty + 52, 0.08, GOLD_LIGHT)
    inner = f'<g transform="translate(-90 0)">{emblem("e3")}</g>' + "".join(lines) + rule + gci
    lvb = "0 92 820 320"
    with open(f"{OUT}/gci-lockup-emblem.svg", "w", encoding="utf8") as f:
        f.write(svg(1640, 640, inner, lvb))
    with open(f"{OUT}/gci-lockup-emblem-navy.svg", "w", encoding="utf8") as f:
        f.write(svg(1640, 640, f'<rect x="0" y="92" width="820" height="320" fill="{NAVY}"/>' + inner, lvb))
    print("ok")


if __name__ == "__main__":
    main()
