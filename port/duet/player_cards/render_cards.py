"""Player baseball card mock (PRELAUNCH 117).

Draws the card layout from PLAYER_CARDS_SPEC.md on top of the real card
frames (port/look/frames/*_9s.png, *_crest.png) plus the Diamond and Ruby
frames from frames_plus.js. Everything here is a MOCK: the pose is a
placeholder silhouette, and in the game every word and number is live text.

usage: python3 -I render_cards.py <repo root> <out dir>
needs: cairosvg, Pillow, the fonts Russo One and Saira Condensed installed.
"""
import io
import math
import sys

import cairosvg
from PIL import Image, ImageDraw

ROOT, OUT = sys.argv[1], sys.argv[2]
FR = f"{ROOT}/port/look/frames"
FR2 = f"{ROOT}/port/duet/player_cards/frames"
INK = "#05060f"

# tier colours from port/TIERS_AND_OVERALLS.md
TIER = {
    "bronze":  dict(name="BRONZE",  main="#dd9a5e", dark="#7a4418", band=28),
    "silver":  dict(name="SILVER",  main="#d9dfee", dark="#7c869e", band=30),
    "gold":    dict(name="GOLD",    main="#ffd23b", dark="#b9770a", band=36),
    "diamond": dict(name="DIAMOND", main="#8fe8ff", dark="#2b7fd6", band=34),
    "ruby":    dict(name="RUBY",    main="#ff4d6d", dark="#8a0f2a", band=40),
    "default": dict(name="ROOKIE",  main="#8fa0d8", dark="#1d2250", band=14),
}
BREAKOUT = {"diamond", "ruby"}


def frame_png(tier, kind):
    d = FR2 if tier in ("diamond", "ruby") else FR
    return Image.open(f"{d}/frame_{tier}_{kind}.png").convert("RGBA")


def nine_slice(src, W, H, c_out, c_src=128):
    """Unity-style 9-slice: corners kept square, edges stretched."""
    out = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    S = src.width
    xs_s, xs_d = [0, c_src, S - c_src, S], [0, c_out, W - c_out, W]
    ys_s, ys_d = [0, c_src, S - c_src, S], [0, c_out, H - c_out, H]
    for i in range(3):
        for j in range(3):
            box = (xs_s[i], ys_s[j], xs_s[i + 1], ys_s[j + 1])
            w, h = xs_d[i + 1] - xs_d[i], ys_d[j + 1] - ys_d[j]
            if w > 0 and h > 0:
                piece = src.crop(box).resize((w, h), Image.LANCZOS)
                out.alpha_composite(piece, (xs_d[i], ys_d[j]))
    return out


def svg_png(svg, W, H):
    png = cairosvg.svg2png(bytestring=svg.encode(), output_width=W, output_height=H)
    return Image.open(io.BytesIO(png)).convert("RGBA")


def grade(v):
    t = (v - .85) / .32
    bands = [(.9, 1.2, "S"), (.72, .9, "A"), (.52, .72, "B"), (.36, .52, "C"), (.2, .36, "D"), (-1, .2, "F")]
    for lo, hi, g in bands:
        if t >= lo:
            if g in ("S", "F"):
                return g
            f = (t - lo) / (hi - lo)
            return g + ("+" if f > .66 else "-" if f < .33 else "")
    return "F"


# ---------------------------------------------------------------- art layers
def backdrop(tier, x, y, w, h):
    t = TIER[tier]
    cx, cy = x + w / 2, y + h * .42
    if tier == "bronze":
        return f"""<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="url(#bg_{tier})"/>
          <ellipse cx="{cx}" cy="{y+h*.95}" rx="{w*.7}" ry="{h*.22}" fill="#3a2214" opacity=".8"/>"""
    if tier == "silver":
        stars = "".join(f'<circle cx="{x+(i*53)%w:.1f}" cy="{y+(i*37)%(h*.7):.1f}" r="{.8+(i%3)*.5}" fill="#fff" opacity=".7"/>' for i in range(28))
        return f"""<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="url(#bg_{tier})"/>{stars}
          <circle cx="{x+w*.22}" cy="{y+h*.2}" r="{w*.09}" fill="#c8ccd8" opacity=".55"/>"""
    if tier == "gold":
        rays = "".join(
            f'<path d="M{cx},{cy} L{cx+600*math.cos(a):.1f},{cy+600*math.sin(a):.1f} L{cx+600*math.cos(a+.09):.1f},{cy+600*math.sin(a+.09):.1f} Z" fill="#ffd23b" opacity=".13"/>'
            for a in [i * math.pi / 12 for i in range(24)])
        return f"""<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="url(#bg_{tier})"/>{rays}
          <circle cx="{cx}" cy="{cy}" r="{w*.34}" fill="url(#glow_{tier})"/>"""
    if tier == "diamond":
        shards = ""
        pts = [(0, 0), (.3, 0), (.55, .18), (.8, 0), (1, .1), (1, .45), (.78, .35), (.6, .55), (.35, .38), (.15, .52), (0, .4)]
        tri = [(0, 1, 8), (1, 2, 8), (2, 3, 6), (3, 4, 5), (3, 5, 6), (2, 6, 7), (2, 7, 8), (8, 9, 10), (0, 8, 10)]
        for k, (a, b, c) in enumerate(tri):
            p = " ".join(f"{x+pts[i][0]*w:.1f},{y+pts[i][1]*h:.1f}" for i in (a, b, c))
            shards += f'<polygon points="{p}" fill="#bff4ff" opacity="{.05+.05*(k%3)}" stroke="#bff4ff" stroke-opacity=".25" stroke-width=".8"/>'
        return f"""<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="url(#bg_{tier})"/>{shards}
          <circle cx="{cx}" cy="{cy}" r="{w*.36}" fill="url(#glow_{tier})"/>"""
    if tier == "ruby":
        streaks = "".join(f'<path d="M{x-20},{y+h*(.15+i*.13):.1f} Q{cx},{y+h*(.05+i*.15):.1f} {x+w+20},{y+h*(.25+i*.1):.1f}" stroke="#ff8fa3" stroke-opacity="{.12+.06*(i%2)}" stroke-width="{2+i}" fill="none"/>' for i in range(5))
        sparks = "".join(f'<circle cx="{x+(i*61)%w:.1f}" cy="{y+(i*29)%(h*.8):.1f}" r="{.8+(i%3)*.6}" fill="#ffd23b" opacity=".75"/>' for i in range(18))
        return f"""<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="url(#bg_{tier})"/>{streaks}{sparks}
          <circle cx="{cx}" cy="{cy}" r="{w*.38}" fill="url(#glow_{tier})"/>"""
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#141a3a"/>'


def bg_defs(tier):
    t = TIER[tier]
    top = {"bronze": "#3b2230", "silver": "#2a3350", "gold": "#1d1f4a", "diamond": "#123a6e", "ruby": "#3d0716", "default": "#141a3a"}[tier]
    mid = {"bronze": "#6a3a1e", "silver": "#596482", "gold": "#3a2a40", "diamond": "#1f6fb0", "ruby": "#7a1030", "default": "#1d2250"}[tier]
    return f"""<linearGradient id="bg_{tier}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{top}"/><stop offset="1" stop-color="{mid}"/></linearGradient>
      <radialGradient id="glow_{tier}"><stop offset="0" stop-color="{t['main']}" stop-opacity=".55"/><stop offset="1" stop-color="{t['main']}" stop-opacity="0"/></radialGradient>
      <linearGradient id="plate_{tier}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="{t['dark']}"/><stop offset=".7" stop-color="#0b0f2a"/></linearGradient>
      <linearGradient id="gem_{tier}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="{t['main']}"/><stop offset="1" stop-color="{t['dark']}"/></linearGradient>
      <linearGradient id="fig" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a3160"/><stop offset="1" stop-color="#0a0d20"/></linearGradient>
      <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset=".40" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".22"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>"""


def figure(tier, x, y, s, pitcher=False):
    """Placeholder pose: a right-handed hitter admiring a homer, bat raised.
    The real card uses a Unity pose render (transparent PNG) here."""
    rim = TIER[tier]["main"]
    g = f'<g transform="translate({x},{y}) scale({s})" stroke-linecap="round" stroke-linejoin="round">'
    limbs = [
        ((98, 128), (70, 190), (58, 246)), ((118, 128), (138, 188), (132, 246)),   # legs
        ((92, 80), (70, 104), (84, 70)), ((116, 78), (128, 54), (104, 40)),        # arms
    ]
    if pitcher:
        limbs = [((98, 128), (64, 182), (40, 240)), ((118, 128), (146, 176), (168, 222)),
                 ((92, 80), (60, 96), (40, 80)), ((116, 78), (146, 56), (162, 22))]
    body = ""
    for w, col in ((24, rim), (18, "url(#fig)")):
        for a, b, c in limbs:
            body += f'<path d="M{a[0]},{a[1]} Q{b[0]},{b[1]} {c[0]},{c[1]}" stroke="{col}" stroke-width="{w}" fill="none" {"opacity=\".9\"" if col == rim else ""}/>'
        if col == rim:
            body += f'<path d="M86,70 L122,68 L130,132 L88,136 Z" fill="none" stroke="{rim}" stroke-width="6"/>'
    torso = '<path d="M86,70 L122,68 L130,132 L88,136 Z" fill="url(#fig)"/>'
    head = f'<circle cx="104" cy="46" r="19" fill="url(#fig)" stroke="{rim}" stroke-width="3"/><path d="M86,46 Q104,22 122,44 L132,48 Z" fill="#0a0d20" stroke="{rim}" stroke-width="2"/>'
    feet = f'<path d="M44,250 h26" stroke="{rim}" stroke-width="12"/><path d="M122,250 h26" stroke="{rim}" stroke-width="12"/>'
    bat = "" if pitcher else f'<path d="M100,42 L62,-46" stroke="{INK}" stroke-width="13"/><path d="M100,42 L62,-46" stroke="#c98a3e" stroke-width="9"/><path d="M70,-28 L62,-46" stroke="#e3a46a" stroke-width="11"/>'
    ball = f'<circle cx="168" cy="20" r="9" fill="#f4f4f0" stroke="{INK}" stroke-width="2"/>' if pitcher else ""
    return g + bat + body + torso + head + feet + ball + "</g>"


def gem_badge(tier, x, y, w, ovr, label=True, sz=1.0):
    t = TIER[tier]
    h = w * 1.18
    if tier in ("bronze", "silver", "gold", "default"):  # shields
        p = f"M{x},{y+h*.12} L{x+w/2},{y} L{x+w},{y+h*.12} L{x+w},{y+h*.55} Q{x+w},{y+h*.85} {x+w/2},{y+h} Q{x},{y+h*.85} {x},{y+h*.55} Z"
        inner = f'<path d="{p}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="{w*.04}" transform="translate({x+w/2},{y+h/2}) scale(.82) translate({-(x+w/2)},{-(y+h/2)})"/>'
    elif tier == "diamond":
        p = f"M{x+w*.2},{y+h*.08} L{x+w*.8},{y+h*.08} L{x+w},{y+h*.32} L{x+w/2},{y+h} L{x},{y+h*.32} Z"
        inner = f'<path d="M{x},{y+h*.32} H{x+w} M{x+w*.2},{y+h*.08} L{x+w*.35},{y+h*.32} L{x+w/2},{y+h} L{x+w*.65},{y+h*.32} L{x+w*.8},{y+h*.08}" stroke="{t["dark"]}" stroke-opacity=".6" stroke-width="{w*.03}" fill="none"/>'
    else:  # ruby: faceted hexagon
        p = f"M{x+w/2},{y} L{x+w},{y+h*.25} L{x+w},{y+h*.75} L{x+w/2},{y+h} L{x},{y+h*.75} L{x},{y+h*.25} Z"
        inner = f'<path d="M{x+w/2},{y+h*.18} L{x+w*.84},{y+h*.33} L{x+w*.84},{y+h*.67} L{x+w/2},{y+h*.82} L{x+w*.16},{y+h*.67} L{x+w*.16},{y+h*.33} Z" fill="none" stroke="#ffd0da" stroke-opacity=".7" stroke-width="{w*.03}"/>'
    fs = w * .5
    ty = y + (h * .56 if tier != "diamond" else h * .5)
    out = f'<path d="{p}" fill="url(#gem_{tier})" stroke="{INK}" stroke-width="{w*.07}" stroke-linejoin="round"/>{inner}'
    out += f'<text x="{x+w/2}" y="{ty+fs*.36}" font-family="Russo One" font-size="{fs}" text-anchor="middle" fill="{INK}">{ovr}</text>'
    if label:
        out += f'<text x="{x+w/2}" y="{y+h+w*.3}" font-family="Saira Condensed" font-weight="800" font-size="{w*.22}" letter-spacing="{w*.03}" text-anchor="middle" fill="{t["main"]}">{t["name"]}</text>'
    return out


def stroke_text(x, y, txt, size, fill="#fff", anchor="start", skew=-10, font="Russo One", sw=None):
    sw = sw or size * .14
    tr = f'transform="translate({x},{y}) skewX({skew})"'
    base = f'font-family="{font}" font-size="{size}" text-anchor="{anchor}"'
    return (f'<text {tr} {base} x="0" y="0" fill="{INK}" stroke="{INK}" stroke-width="{sw}" stroke-linejoin="round">{txt}</text>'
            f'<text {tr} {base} x="0" y="0" fill="{fill}">{txt}</text>')


# ---------------------------------------------------------------- the L card
def card_L(p, scale=2, back=False):
    """300 x 420 pt card. p = player dict."""
    tier = p["tier"]
    t = TIER[tier]
    W, H = 300, 420
    I = 15                       # safe inset (same for every tier)
    ART_B, PLATE_B = 262, 310
    px = lambda v: int(round(v * scale))
    defs = f"<defs>{bg_defs(tier)}<clipPath id='art'><rect x='{I}' y='{I}' width='{W-2*I}' height='{ART_B-I}'/></clipPath>" \
           f"<clipPath id='card'><rect x='0' y='0' width='{W}' height='{H}'/></clipPath></defs>"
    base = f'<rect x="0" y="0" width="{W}" height="{H}" rx="10" fill="#0b0f2a"/>'
    top, brk = "", ""
    if not back:
        fig_svg = figure(tier, 52, ART_B - 252 * .86 - 4 + (0 if tier in BREAKOUT else 26), .86, p.get("pitcher", False))
        base += f'<g clip-path="url(#art)">{backdrop(tier, I, I, W-2*I, ART_B-I)}'
        if tier not in BREAKOUT:
            base += fig_svg
        if tier in ("gold", "diamond", "ruby"):
            base += f'<rect x="{I}" y="{I}" width="{W-2*I}" height="{ART_B-I}" fill="url(#sheen)"/>'
        base += "</g>"
        if tier in BREAKOUT:   # the pose breaks out over the frame (drawn after it)
            brk = f'<g clip-path="url(#card)">{fig_svg}</g>'
        # nameplate
        base += f'<rect x="{I}" y="{ART_B}" width="{W-2*I}" height="{PLATE_B-ART_B}" fill="url(#plate_{tier})"/>'
        base += f'<rect x="{I}" y="{ART_B}" width="{W-2*I}" height="2.5" fill="{t["main"]}"/>'
        base += stroke_text(I + 12, ART_B + 30, p["name"], 26)
        base += f'<text x="{I+13}" y="{ART_B+43}" font-family="Saira Condensed" font-weight="700" font-size="11" letter-spacing="1.6" fill="#b8c2e6">{p["line"]}</text>'
        # ratings
        sw_, gap, ry = (W - 2*I - 2*8) / 3, 8, 316
        for k, (lab, val) in enumerate(p["ratings"]):
            x0 = I + k * (sw_ + gap)
            base += f'<path d="M{x0+5},{ry} H{x0+sw_} L{x0+sw_-5},{ry+44} H{x0} Z" fill="#141a3a" stroke="#3a4478" stroke-width="1.2"/>'
            base += f'<text x="{x0+sw_/2}" y="{ry+13}" font-family="Saira Condensed" font-weight="700" font-size="9.5" letter-spacing="1.4" text-anchor="middle" fill="#8f9bc8">{lab}</text>'
            base += stroke_text(x0 + sw_/2, ry + 38, val, 22, fill="#ffd23b", anchor="middle", sw=2.6)
        base += f'<text x="{I+4}" y="{378}" font-family="Saira Condensed" font-weight="800" font-size="12" letter-spacing=".8" fill="#ffd23b">★ {p["perk"]}</text>'
        base += f'<text x="{W/2}" y="{398}" font-family="Saira Condensed" font-weight="600" font-size="9" letter-spacing="1.4" text-anchor="middle" fill="#6f7aa8">{p["club"]} · {p["set"]}</text>'
        # top layer: gem + tier label, position chip
        top += gem_badge(tier, W - I - 58, I + 22, 44, p["ovr"])
        top += f'<circle cx="{I+22}" cy="{ART_B-22}" r="15" fill="#0b0f2a" stroke="{t["main"]}" stroke-width="2.5"/>'
        top += stroke_text(I + 22, ART_B - 17, p["pos"], 12.5, anchor="middle", skew=-8, sw=1.5)
        if p.get("arrow"):
            top += f'<path d="M{W-I-12},{I+30} l7,-9 l7,9 z" fill="#4dff88" stroke="{INK}" stroke-width="1.5"/>'
    else:
        base += f'<rect x="{I}" y="{I}" width="{W-2*I}" height="{H-2*I}" fill="#10153a"/>'
        base += stroke_text(I + 14, 62, p["name"], 26)
        base += f'<text x="{I+15}" y="78" font-family="Saira Condensed" font-weight="700" font-size="11" letter-spacing="1.6" fill="#b8c2e6">{p["line"]}</text>'
        top += gem_badge(tier, W - I - 50, 34, 34, p["ovr"], label=False)
        yy = 104
        def sect(title, y):
            return f'<text x="{I+15}" y="{y}" font-family="Saira Condensed" font-weight="800" font-size="10.5" letter-spacing="2" fill="{t["main"]}">{title}</text><rect x="{I+15}" y="{y+5}" width="{W-2*I-30}" height="1" fill="#2c3566"/>'
        base += sect("SIGNATURE PERK", yy)
        base += f'<text x="{I+15}" y="{yy+24}" font-family="Saira Condensed" font-weight="800" font-size="13" fill="#ffd23b">★ {p["perk"]}</text>'
        for i, ln in enumerate(p["perk_text"]):
            base += f'<text x="{I+15}" y="{yy+42+i*15}" font-family="Saira Condensed" font-weight="500" font-size="11" fill="#dfe4f7">{ln}</text>'
        yy = 214
        base += sect("WITH YOU (SINCE YOUR FIRST SAVE)", yy)
        stats = [("GAMES", "64"), ("HR", "31"), ("AVG", ".318"), ("LONGEST", "512 FT")]
        cw = (W - 2*I - 30) / 4
        for i, (a, b) in enumerate(stats):
            cx = I + 15 + cw * i + cw / 2
            base += f'<text x="{cx}" y="{yy+26}" font-family="Saira Condensed" font-weight="700" font-size="9" letter-spacing="1.2" text-anchor="middle" fill="#8f9bc8">{a}</text>'
            base += stroke_text(cx, yy + 48, b, 17, fill="#ffffff", anchor="middle", sw=2)
        yy = 290
        base += sect("DID YOU KNOW?", yy)
        for i, ln in enumerate(p["trivia"]):
            base += f'<text x="{I+15}" y="{yy+24+i*15}" font-family="Saira Condensed" font-weight="600" font-size="12" font-style="italic" fill="#dfe4f7">{ln}</text>'
        base += f'<text x="{W/2}" y="{H-I-10}" font-family="Saira Condensed" font-weight="700" font-size="9" letter-spacing="2" text-anchor="middle" fill="#6f7aa8">TAP TO FLIP BACK</text>'

    svg = lambda inner: f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{defs}{inner}</svg>'
    img = svg_png(svg(base), px(W), px(H))
    # frame: 9-slice, corner 46 pt
    img.alpha_composite(nine_slice(frame_png(tier, "9s"), px(W), px(H), px(46)))
    if not back and tier != "default":
        cr = frame_png(tier, "crest").resize((px(104), px(52)), Image.LANCZOS)
        img.alpha_composite(cr, (px(W / 2 - 52), px(1)))
    img.alpha_composite(svg_png(svg(top), px(W), px(H)))
    if brk:
        img.alpha_composite(svg_png(svg(brk), px(W), px(H)))
        # frame corners and crest stay on top of the breakout except where the bat crosses: redraw crest only
        if tier != "default":
            img.alpha_composite(cr, (px(W / 2 - 52), px(1)))
    return img


# ---------------------------------------------------------------- M and S cards
def card_M(p, scale=2):
    """150 x 210 pt grid tile (pick screens, Squad lists)."""
    tier, t = p["tier"], TIER[p["tier"]]
    W, H, I, AB = 150, 210, 8, 150
    px = lambda v: int(round(v * scale))
    defs = f"<defs>{bg_defs(tier)}<clipPath id='a'><rect x='{I}' y='{I}' width='{W-2*I}' height='{AB-I}'/></clipPath></defs>"
    fig_svg = figure(tier, 28, AB - 252 * .5 + (0 if tier in BREAKOUT else 12), .5, p.get("pitcher", False))
    b = f'<rect width="{W}" height="{H}" fill="#0b0f2a"/><g clip-path="url(#a)">{backdrop(tier, I, I, W-2*I, AB-I)}{"" if tier in BREAKOUT else fig_svg}</g>'
    b += f'<rect x="{I}" y="{AB}" width="{W-2*I}" height="{H-AB-I}" fill="url(#plate_{tier})"/><rect x="{I}" y="{AB}" width="{W-2*I}" height="2" fill="{t["main"]}"/>'
    b += stroke_text(I + 7, AB + 22, p["name"], 16, sw=2.2)
    b += f'<text x="{I+8}" y="{AB+38}" font-family="Saira Condensed" font-weight="700" font-size="9.5" letter-spacing="1" fill="#b8c2e6">{p["mline"]}</text>'
    top = gem_badge(tier, W - I - 34, I + 12, 28, p["ovr"], label=False)
    sv = lambda inner: f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{defs}{inner}</svg>'
    img = svg_png(sv(b), px(W), px(H))
    img.alpha_composite(nine_slice(frame_png(tier, "9s"), px(W), px(H), px(22)))
    img.alpha_composite(svg_png(sv(top), px(W), px(H)))
    if tier in BREAKOUT:
        img.alpha_composite(svg_png(sv(f'<g>{fig_svg}</g>'), px(W), px(H)))
    return img


def card_S(p, scale=2):
    """72 x 100 pt chip (Squad diamond, bullpen strip, walk-up card, pitching change).
    No ornaments: a flat 3 pt band in the tier colour, bust crop, gem 24 pt."""
    tier, t = p["tier"], TIER[p["tier"]]
    W, H = 72, 100
    px = lambda v: int(round(v * scale))
    defs = f"<defs>{bg_defs(tier)}<clipPath id='a'><rect x='3' y='3' width='{W-6}' height='{H-6}' rx='5'/></clipPath></defs>"
    fig_svg = figure(tier, -38, 18, .78, p.get("pitcher", False))  # bust crop of the same render
    b = f'<rect width="{W}" height="{H}" rx="7" fill="{t["main"]}" stroke="{INK}" stroke-width="2"/>'
    b += f'<g clip-path="url(#a)">{backdrop(tier, 0, 0, W, H)}{fig_svg}</g>'
    b += gem_badge(tier, W - 26, 4, 22, p["ovr"], label=False)
    sv = f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{defs}{b}</svg>'
    return svg_png(sv, px(W), px(H))


def gem_only(tier, ovr, scale=2):
    W = 40
    sv = f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{W*1.3}" viewBox="0 0 {W} {W*1.3}"><defs>{bg_defs(tier)}</defs>{gem_badge(tier, 4, 4, 28, ovr, label=False)}</svg>'
    return svg_png(sv, int(W * scale), int(W * 1.3 * scale))


# ---------------------------------------------------------------- sample data
def hitter(name, tier, ovr, pos, num, bats, pw, co, sp, perk, club, setno, third="SPEED"):
    return dict(name=name, tier=tier, ovr=ovr, pos=pos, perk=perk, club=club, set=setno,
                line=f"#{num} · {pos} · BATS {bats}",
                ratings=[("POWER", grade(pw)), ("CONTACT", grade(co)), (third, grade(sp))],
                mline=f"PWR {grade(pw)} · CON {grade(co)}")


C, K, D = "TRANQUILITY COMETS", "KEPLER KRAKENS", "DUSTERS"
EDDIE = hitter("EDDIE", "bronze", 71, "C", 12, "R", 1.04, .90, .84, "FRAMER", K, "S1 · KRK 09")
BRICK = hitter("BRICKHOUSE", "silver", 75, "1B", 44, "R", 1.16, .82, .78, "LIGHT TOWER POWER", C, "S1 · CMT 04")
RAZOR = hitter("RAZOR", "gold", 80, "CF", 27, "R", 1.00, 1.05, 1.00, "PROFESSIONAL HITTER", C, "S1 · CMT 01")
XENON = hitter("XENON", "diamond", 85, "2B", 3, "L", .96, 1.12, 1.14, "BAD-BALL HITTER", C, "S1 · CMT 03")
PIP = hitter("PIP", "ruby", 92, "SS", 1, "L", 1.08, 1.17, 1.10, "SMALL ZONE", D, "S1 · DST 01")
ACE = dict(name="ACE", tier="gold", ovr=80, pos="SP", perk="BULLDOG", club=C, set="S1 · CMT 10", pitcher=True,
           line="#31 · SP · THROWS R", ratings=[("VELO", "B+"), ("BREAK", "B"), ("CONTROL", "A-")],
           mline="VELO B+ · CTRL A-")
RAZOR_BACK = dict(RAZOR, perk_text=["With two strikes his contact ring is 15% bigger.",
                                    "Two strikes against a pitcher in Overdrive:",
                                    "he sees where the next pitch is going."],
                  trivia=["Hit one into orbit as a rookie.", "Got billed for the satellite."])
ROOKIE = dict(name="NEW SIGNING", tier="default", ovr="?", pos="RF", perk="PERK REVEALED ON SIGNING", club=C, set="SEASON 1",
              line="#-- · RF · BATS R", ratings=[("POWER", "?"), ("CONTACT", "?"), ("SPEED", "?")], mline="LOCKED · LEVEL 12")

# ---------------------------------------------------------------- sheets
BG = (10, 12, 30, 255)


def label(draw_svg_parts, x, y, txt, size=26, col="#8fe8ff", weight=800, ls=3):
    draw_svg_parts.append(f'<text x="{x}" y="{y}" font-family="Saira Condensed" font-weight="{weight}" font-size="{size}" letter-spacing="{ls}" fill="{col}">{txt}</text>')


def sheet_with_text(W, H, parts):
    sv = f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{"".join(parts)}</svg>'
    return svg_png(sv, W, H)


# Sheet 1: the five rating tiers
cards = [EDDIE, BRICK, RAZOR, XENON, PIP]
CW, CH, G = 600, 840, 50
W1, H1 = 5 * CW + 6 * G, CH + 330
s1 = Image.new("RGBA", (W1, H1), BG)
txt = []
label(txt, G, 78, "PLAYER BASEBALL CARDS · PRELAUNCH 117 · MOCK v1 (10 DEC)", 30, "#ffd23b")
txt.append(f'<text x="{G}" y="150" font-family="Russo One" font-size="62" fill="#ffffff" transform="skewX(-8)">ONE CARD PER PLAYER, FRAMED BY HIS RATING TIER</text>')
label(txt, G, 200, "Same layout every tier. What changes: frame, crest, backdrop, gem, finish. Diamond and Ruby poses break out over the frame.", 28, "#b8c2e6", 600, 1)
for k, p in enumerate(cards):
    x = G + k * (CW + G)
    label(txt, x, H1 - 34, f"{TIER[p['tier']]['name']} · {'UNDER 75' if p['tier']=='bronze' else {'silver':'75 TO 79','gold':'80 TO 84','diamond':'85 TO 89','ruby':'90 AND UP'}[p['tier']]}", 26, TIER[p["tier"]]["main"])
s1.alpha_composite(sheet_with_text(W1, H1, txt))
for k, p in enumerate(cards):
    s1.alpha_composite(card_L(p), (G + k * (CW + G), 240))
s1.convert("RGB").save(f"{OUT}/player_cards_tiers.jpg", quality=90)

# Sheet 2: anatomy, sizes, back
W2, H2 = 3440, 1180
s2 = Image.new("RGBA", (W2, H2), BG)
txt = []
label(txt, 50, 78, "ANATOMY, SIZES, BACK · ALL TEXT AND NUMBERS ARE LIVE GAME TEXT (NEVER BAKED INTO ART)", 30, "#ffd23b")
LX, LY = 640, 190
callouts = [  # (pt x, pt y on card, text) left side then right side
    (8, 70, "L", "1 FRAME: 9-slice, corner 46 pt"), (150, 20, "L", "2 CREST: 104 x 52 pt, top centre"),
    (36, 240, "L", "3 POSITION CHIP: 30 pt"), (100, 150, "L", "4 POSE RENDER over tier backdrop"),
    (60, 290, "L", "5 NAMEPLATE: name 26 pt + line 11 pt"), (60, 340, "L", "6 THREE GRADES: 9.5 pt label, 22 pt letter"),
    (60, 375, "L", "7 SIGNATURE PERK: 12 pt"), (150, 396, "L", "8 CLUB · SET NUMBER: 9 pt, centred"),
]
for (cx, cy, side, t) in callouts:
    yy = LY + cy * 2
    txt.append(f'<path d="M{LX + cx*2},{yy} H{LX - 20}" stroke="#58d6ff" stroke-width="2" stroke-dasharray="6 5"/><circle cx="{LX + cx*2}" cy="{yy}" r="6" fill="#58d6ff"/>')
    txt.append(f'<text x="{LX - 30}" y="{yy + 9}" font-family="Saira Condensed" font-weight="700" font-size="25" text-anchor="end" fill="#dfe4f7">{t}</text>')
txt.append(f'<path d="M{LX + 252*2},{LY + 60*2} H{LX + 600 + 30}" stroke="#58d6ff" stroke-width="2" stroke-dasharray="6 5"/><circle cx="{LX + 252*2}" cy="{LY + 60*2}" r="6" fill="#58d6ff"/>')
label(txt, LX, LY - 24, "L · 300 x 420 PT (5:7, a real card's shape)", 26, "#8fe8ff")
BX = LX + 600 + 440
txt.append(f'<text x="{LX + 640}" y="{LY + 60*2 + 9}" font-family="Saira Condensed" font-weight="700" font-size="25" fill="#dfe4f7">9 TIER GEM: 44 pt + tier name</text>')
label(txt, BX, LY - 24, "BACK · TAP THE CARD TO FLIP", 26, "#8fe8ff")
MX = BX + 600 + 80
label(txt, MX, LY - 24, "M · 150 x 210 PT · pick screens, lists", 26, "#8fe8ff")
label(txt, MX, LY + 470, "S · 72 x 100 PT · Squad, bullpen, walk-up", 26, "#8fe8ff")
label(txt, MX, LY + 760, "GEM ONLY · 24 PT MIN · HUD, scoreboard, THE DUEL", 26, "#8fe8ff")
label(txt, MX + 830, LY + 470, "LOCKED", 26, "#8fe8ff")
s2.alpha_composite(sheet_with_text(W2, H2, txt))
s2.alpha_composite(card_L(RAZOR), (LX, LY))
s2.alpha_composite(card_L(RAZOR_BACK, back=True), (BX, LY))
for k, p in enumerate([XENON, ACE, BRICK]):
    s2.alpha_composite(card_M(p), (MX + k * 330, LY))
for k, p in enumerate([EDDIE, BRICK, RAZOR, XENON, PIP]):
    s2.alpha_composite(card_S(p), (MX + k * 164, LY + 500))
s2.alpha_composite(card_S(ROOKIE), (MX + 5 * 164 + 30, LY + 500))
for k, (tr, ov) in enumerate([("bronze", 71), ("silver", 75), ("gold", 80), ("diamond", 85), ("ruby", 92)]):
    s2.alpha_composite(gem_only(tr, ov), (MX + k * 110, LY + 790))
s2.convert("RGB").save(f"{OUT}/player_cards_anatomy.jpg", quality=90)
print("ok")
