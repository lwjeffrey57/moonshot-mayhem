import sys, math, random
sys.path.insert(0, '/home/claude/work/scripts')
from kit import *

OUT = sys.argv[1]
W, H = 2060, 1290
img = canvas(W, H, BG)
d = ImageDraw.Draw(img)

# faint backdrop vignette like UI v1
bg = vgrad(s(W), s(H), (16, 14, 38, 255), (8, 8, 20, 255))
img.alpha_composite(bg)


def local_glow(img, box, draw_fn, color, radius, alpha=255):
    x0, y0, x1, y1 = [s(v) for v in box]
    pad = s(radius * 3)
    w, h = x1 - x0 + 2 * pad, y1 - y0 + 2 * pad
    m = Image.new('L', (w, h), 0)
    draw_fn(ImageDraw.Draw(m), x0 - pad, y0 - pad)
    m = m.filter(ImageFilter.GaussianBlur(s(radius)))
    c = Image.new('RGBA', (w, h), color + (0,))
    c.putalpha(m.point(lambda v: min(255, v * alpha // 255)))
    img.alpha_composite(c, (x0 - pad, y0 - pad))

# ---------------------------------------------------------------- bat art

def bat_profile(L):
    """Half-thickness along the bat (knob at 0)."""
    pts = []
    for i in range(0, 101):
        t = i / 100
        if t < 0.03:
            r = 0.05
        elif t < 0.05:
            r = 0.05 - (t - 0.03) / 0.02 * 0.028
        elif t < 0.45:
            r = 0.022 + (t - 0.05) / 0.4 * 0.006
        elif t < 0.78:
            u = (t - 0.45) / 0.33
            r = 0.028 + (0.066 - 0.028) * (u * u * (3 - 2 * u))
        else:
            r = 0.066
        if t > 0.97:
            r = 0.066 * math.sqrt(max(0, 1 - ((t - 0.97) / 0.03) ** 2))
        pts.append((t * L, r * L))
    return pts


def bat_layer(L, mat):
    """Bat drawn horizontally, knob left. Returns RGBA layer (supersampled px)."""
    Lp = s(L)
    prof = bat_profile(Lp)
    hmax = int(0.07 * Lp) + 4
    w, h = Lp + 8, hmax * 2 + 8
    cy = h / 2
    top = [(x + 4, cy - r) for x, r in prof]
    bot = [(x + 4, cy + r) for x, r in reversed(prof)]
    mask = Image.new('L', (w, h), 0)
    ImageDraw.Draw(mask).polygon(top + bot, fill=255)
    base = Image.new('RGBA', (w, h), mat['base'] + (255,))
    bd = ImageDraw.Draw(base)
    # cross-shading: light band on top, dark at bottom, built per x from profile
    for x, r in prof:
        xx = int(x + 4)
        for k in range(-int(r), int(r) + 1):
            u = k / max(1, r)  # -1 top .. 1 bottom
            if u < -0.35:
                col = lin(mat['base'], mat['hi'], min(1, (-u - 0.35) / 0.4) * 0.9)
            elif u > 0.3:
                col = lin(mat['base'], mat['lo'], min(1, (u - 0.3) / 0.6))
            else:
                col = mat['base']
            bd.line([xx, cy + k, xx + 1, cy + k], fill=col + (255,))
    kind = mat['kind']
    rnd = random.Random(mat.get('seed', 3))
    if kind == 'wood':
        for i in range(14):
            yy = cy + rnd.uniform(-0.06, 0.06) * Lp
            bd.line([0.45 * Lp, yy, Lp, yy + rnd.uniform(-4, 4)], fill=mat['lo'] + (90,), width=max(1, Lp // 260))
    if kind == 'gem':
        # facets: alternating triangles along the barrel and handle
        n = 16
        for i in range(n):
            x0 = 0.05 * Lp + i * (0.95 * Lp / n)
            x1 = x0 + 0.95 * Lp / n
            xm = (x0 + x1) / 2
            c1 = lin(mat['base'], mat['hi'], 0.35 + 0.3 * (i % 2))
            c2 = lin(mat['base'], mat['lo'], 0.45)
            bd.polygon([(x0, cy - hmax), (x1, cy - hmax), (xm, cy)], fill=c1 + (110,))
            bd.polygon([(x0, cy + hmax), (x1, cy + hmax), (xm, cy)], fill=c2 + (130,))
            bd.line([(x0, cy - hmax), (xm, cy), (x0, cy + hmax)], fill=mat['hi'] + (120,), width=max(1, Lp // 300))
    if kind == 'iron':
        for i in range(60):
            px = rnd.uniform(0.5, 0.97) * Lp
            py = cy + rnd.uniform(-0.05, 0.05) * Lp
            rr_ = rnd.uniform(0.004, 0.011) * Lp
            bd.ellipse([px - rr_, py - rr_, px + rr_, py + rr_], fill=mat['lo'] + (200,))
            bd.arc([px - rr_, py - rr_, px + rr_, py + rr_], 200, 340, fill=mat['hi'] + (160,), width=max(1, Lp // 400))
    if kind == 'rocket':
        # flame decal licking up from the handle
        for i in range(5):
            x0 = 0.5 * Lp + i * 0.04 * Lp
            bd.polygon([(x0, cy - 0.02 * Lp), (x0 + 0.16 * Lp, cy - 0.065 * Lp + i), (x0 + 0.05 * Lp, cy)], fill=(255, 220, 80, 200))
            bd.polygon([(x0, cy + 0.02 * Lp), (x0 + 0.16 * Lp, cy + 0.065 * Lp - i), (x0 + 0.05 * Lp, cy)], fill=(255, 160, 40, 200))
        bd.rectangle([0.9 * Lp, 0, 0.92 * Lp, h], fill=(255, 255, 255, 220))
    if kind == 'void':
        for i in range(30):
            px = rnd.uniform(0.45, 0.97) * Lp
            py = cy + rnd.uniform(-0.05, 0.05) * Lp
            bd.ellipse([px - 2, py - 2, px + 2, py + 2], fill=(230, 210, 255, 230))
        bd.line([(0.5 * Lp, cy), (0.7 * Lp, cy - 0.03 * Lp), (0.82 * Lp, cy + 0.02 * Lp), (0.97 * Lp, cy - 0.01 * Lp)], fill=(220, 180, 255, 230), width=max(2, Lp // 180))
    # grip tape on the handle
    for x in range(int(0.06 * Lp), int(0.3 * Lp), max(3, Lp // 70)):
        bd.line([x, 0, x + Lp // 90, h], fill=(20, 20, 28, 140), width=max(1, Lp // 200))
    # specular glint (the 'obvious shine' he asked for on gems)
    if mat.get('glint'):
        gx = 0.84 * Lp
        bd.ellipse([gx - 0.018 * Lp, cy - 0.05 * Lp, gx + 0.018 * Lp, cy - 0.032 * Lp], fill=(255, 255, 255, 235))
    base.putalpha(mask)
    # thin dark outline like UI v1 icons
    ol = mask.filter(ImageFilter.MaxFilter(5))
    out = Image.new('RGBA', (w, h), (6, 6, 14, 0))
    out.putalpha(ol)
    out.alpha_composite(base)
    return out


def draw_bat(img, cx, cy, L, mat, angle=48, glint_star=False):
    lay = bat_layer(L, mat)
    lay = lay.rotate(angle, resample=Image.BICUBIC, expand=True)
    img.alpha_composite(lay, (s(cx) - lay.width // 2, s(cy) - lay.height // 2))
    if glint_star:
        # four-point star at the barrel
        a = math.radians(angle)
        gx = cx + math.cos(a) * L * 0.34
        gy = cy - math.sin(a) * L * 0.34
        star(img, gx - 4, gy - 8, L * 0.07)


def star(img, x, y, r):
    lay = Image.new('RGBA', (s(r * 2 + 6), s(r * 2 + 6)), (0, 0, 0, 0))
    ld = ImageDraw.Draw(lay)
    c = s(r + 3)
    R = s(r)
    ld.polygon([(c, c - R), (c + R * .14, c - R * .14), (c + R, c), (c + R * .14, c + R * .14), (c, c + R), (c - R * .14, c + R * .14), (c - R, c), (c - R * .14, c - R * .14)], fill=(255, 255, 255, 240))
    g = lay.filter(ImageFilter.GaussianBlur(s(2)))
    img.alpha_composite(g, (s(x - r - 3), s(y - r - 3)))
    img.alpha_composite(lay, (s(x - r - 3), s(y - r - 3)))


MATS = {
    'MAPLE': dict(kind='wood', base=(214, 170, 112), hi=(250, 226, 180), lo=(150, 104, 58)),
    'BLACK LACQUER': dict(kind='plain', base=(28, 28, 36), hi=(150, 156, 180), lo=(8, 8, 12)),
    'METEOR IRON': dict(kind='iron', base=(98, 102, 112), hi=(196, 200, 210), lo=(46, 48, 56)),
    'ROCKET': dict(kind='rocket', base=(236, 84, 28), hi=(255, 170, 110), lo=(150, 40, 10)),
    'SAPPHIRE': dict(kind='gem', base=(30, 90, 220), hi=(170, 210, 255), lo=(10, 30, 110), glint=True),
    'RUBY': dict(kind='gem', base=(200, 20, 50), hi=(255, 150, 160), lo=(90, 0, 20), glint=True, seed=5),
    'EMERALD': dict(kind='gem', base=(20, 160, 100), hi=(150, 255, 200), lo=(0, 70, 40), glint=True),
    'AMETHYST': dict(kind='gem', base=(130, 60, 210), hi=(220, 180, 255), lo=(50, 15, 100), glint=True),
    'VOID STRIKER': dict(kind='void', base=(52, 22, 92), hi=(170, 110, 255), lo=(18, 6, 40)),
}

# ---------------------------------------------------------------- trail art

def trail_thumb(img, box, kind, big=False):
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    lay = Image.new('RGBA', (s(w), s(h)), (0, 0, 0, 0))
    ld = ImageDraw.Draw(lay)
    pts = []
    for i in range(61):
        t = i / 60
        px = 0.08 * w + t * 0.8 * w
        py = 0.82 * h - math.sin(t * math.pi * 0.85) * 0.62 * h
        pts.append((s(px), s(py)))
    bw = (16 if big else 9)
    rnd = random.Random(7)
    if kind == 'CLASSIC':
        for i in range(1, len(pts)):
            a = i / len(pts)
            ld.line([pts[i - 1], pts[i]], fill=(240, 244, 255, int(220 * a)), width=s(bw * (0.5 + 0.5 * a)))
    elif kind == 'STARDUST':
        for i in range(1, len(pts)):
            a = i / len(pts)
            ld.line([pts[i - 1], pts[i]], fill=(255, 236, 170, int(120 * a)), width=s(bw))
        for i in range(140 if big else 70):
            p = pts[rnd.randrange(8, 60)]
            j = s(bw * 1.2)
            q = (p[0] + rnd.randint(-j, j), p[1] + rnd.randint(-j, j))
            r_ = rnd.choice([1, 1, 2, 3]) * S
            ld.ellipse([q[0] - r_, q[1] - r_, q[0] + r_, q[1] + r_], fill=(255, 250, 220, 255))
    elif kind == 'RAINBOW WAKE':
        cols = [(255, 70, 70), (255, 160, 40), (255, 230, 60), (70, 220, 110), (60, 150, 255), (170, 90, 255)]
        for k, c in enumerate(cols):
            off = (k - 2.5) * s(bw) / 3.2
            seg = [(x, y + off) for x, y in pts]
            for i in range(1, len(seg)):
                a = i / len(seg)
                ld.line([seg[i - 1], seg[i]], fill=c + (int(235 * a),), width=max(2, int(s(bw) / 3)))
    elif kind == 'AURORA':
        for k, c in enumerate([(60, 255, 170), (80, 220, 255), (170, 120, 255)]):
            for i in range(1, len(pts)):
                a = i / len(pts)
                wob = math.sin(i * 0.5 + k * 2) * s(bw) * 0.6
                p0 = (pts[i - 1][0], pts[i - 1][1] + wob + (k - 1) * s(bw) * .5)
                p1 = (pts[i][0], pts[i][1] + wob + (k - 1) * s(bw) * .5)
                ld.line([p0, p1], fill=c + (int(150 * a),), width=s(bw * 0.9))
        lay2 = lay.filter(ImageFilter.GaussianBlur(s(5 if big else 2)))
        lay = lay.filter(ImageFilter.GaussianBlur(s(1.5 if big else 0.5)))
        lay = Image.alpha_composite(lay2, lay)
        ld = ImageDraw.Draw(lay)
    elif kind == 'PLASMA':
        for i in range(1, len(pts)):
            a = i / len(pts)
            ld.line([pts[i - 1], pts[i]], fill=(120, 80, 255, int(140 * a)), width=s(bw * 1.1))
        for arc in range(3):
            prev = pts[6]
            for i in range(8, 61, 3):
                p = (pts[i][0] + rnd.randint(-s(bw), s(bw)), pts[i][1] + rnd.randint(-s(bw), s(bw)))
                ld.line([prev, p], fill=(200, 230, 255, 230), width=s(2))
                prev = p
    elif kind == 'NEON':
        for i in range(1, len(pts)):
            a = i / len(pts)
            ld.line([pts[i - 1], pts[i]], fill=(255, 60, 200, int(230 * a)), width=s(bw * 0.8))
            ld.line([(pts[i - 1][0], pts[i - 1][1] + s(bw)), (pts[i][0], pts[i][1] + s(bw))], fill=(60, 230, 255, int(230 * a)), width=s(bw * 0.5))
    if kind not in ('AURORA',):
        g = lay.filter(ImageFilter.GaussianBlur(s(4 if big else 2)))
        lay = Image.alpha_composite(g, lay)
        ld = ImageDraw.Draw(lay)
    # the ball at the head
    bx, by = pts[-1]
    br = s(bw * 0.75)
    ld.ellipse([bx - br, by - br, bx + br, by + br], fill=(250, 250, 250, 255), outline=(30, 30, 40, 255), width=S)
    ld.arc([bx - br * .9, by - br * .9, bx + br * .3, by + br * .9], 290, 70, fill=(220, 40, 40, 255), width=S)
    img.alpha_composite(lay, (s(x0), s(y0)))

# ---------------------------------------------------------------- phone pieces

def moon_rock_icon(d, x, y, r):
    d.polygon([(s(x), s(y - r)), (s(x + r * .9), s(y - r * .2)), (s(x + r * .5), s(y + r)), (s(x - r * .5), s(y + r)), (s(x - r * .9), s(y - r * .2))], fill=(150, 220, 255), outline=(20, 30, 60), width=S)
    d.line([s(x), s(y - r), s(x), s(y + r)], fill=(90, 160, 220), width=S)


def phone(sheet, X, Y, tab, sel_name, sel_rarity, items, preview):
    PW, PH = 640, 1130
    dd0 = ImageDraw.Draw(sheet)
    rr(dd0, (X - 3, Y - 3, X + PW + 3, Y + PH + 3), 54, fill=(40, 40, 70))
    img = Image.new('RGBA', sheet.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # device
    rr(d, (X - 3, Y - 3, X + PW + 3, Y + PH + 3), 54, fill=(40, 40, 70))
    scr = vgrad(s(PW), s(PH), (20, 22, 52, 255), (10, 10, 26, 255))
    m = Image.new('L', scr.size, 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, scr.width - 1, scr.height - 1], radius=s(50), fill=255)
    scr.putalpha(m)
    img.alpha_composite(scr, (s(X), s(Y)))
    d = ImageDraw.Draw(img)
    L = X + 40
    R = X + PW - 40
    # status bar
    text(d, (X + 60, Y + 28), '9:41', font('sb', 20), TXT)
    # header
    d.ellipse([s(L), s(Y + 70), s(L + 52), s(Y + 122)], fill=(14, 14, 30), outline=(70, 76, 120), width=s(2))
    d.line([s(L + 30), s(Y + 84), s(L + 20), s(Y + 96), s(L + 30), s(Y + 108)], fill=TXT, width=s(4), joint='curve')
    italic_text(img, (L + 70, Y + 70), 'LOCKER', font('russo', 40), TXT, shear=0.2, shadow=(0, 0, 0, 170))
    d = ImageDraw.Draw(img)
    # currency + collection on the right
    rr(d, (R - 150, Y + 76, R, Y + 116), 20, fill=(14, 14, 32), outline=(60, 70, 110), width=2)
    moon_rock_icon(d, R - 126, Y + 96, 11)
    text(d, (R - 108, Y + 96), '1,240', font('sb', 22), TXT, anchor='lm')
    rr(d, (R - 25, Y + 84, R - 7, Y + 108), 5, fill=YEL)
    text(d, (R - 16, Y + 96), '+', font('sb', 22), (20, 18, 30), anchor='mm')
    # tabs: one segmented bar, counts under each
    tabs = [('BATS', '9/40'), ('TRAILS', '6/16'), ('CELLIES', '4/18'), ('FIREWORKS', '2/12')]
    tw = (R - L) / 4
    rr(d, (L, Y + 140, R, Y + 196), 14, fill=(12, 12, 28), outline=(44, 50, 92), width=2)
    for i, (nm, ct) in enumerate(tabs):
        x0 = L + i * tw
        active = nm == tab
        if active:
            rr(d, (x0 + 4, Y + 144, x0 + tw - 4, Y + 192), 11, fill=YEL)
        text(d, (x0 + tw / 2, Y + 160), nm, font('sb', 19), (20, 18, 30) if active else TXT, anchor='mm')
        text(d, (x0 + tw / 2, Y + 180), ct, font('ssb', 15), (60, 50, 20) if active else MUTED, anchor='mm')
    # ---------------- live preview stage
    st = (L, Y + 214, R, Y + 584)
    rc = RAR[sel_rarity]
    stage = vgrad(s(st[2] - st[0]), s(st[3] - st[1]), (16, 14, 40, 255), (8, 8, 22, 255))
    sm = Image.new('L', stage.size, 0)
    ImageDraw.Draw(sm).rounded_rectangle([0, 0, stage.width - 1, stage.height - 1], radius=s(22), fill=255)
    stage.putalpha(sm)
    img.alpha_composite(stage, (s(st[0]), s(st[1])))
    cxs, cys = (st[0] + st[2]) / 2, st[1] + 160
    # rarity swirl: soft radial + rays
    local_glow(img, (cxs - 150, cys - 130, cxs + 150, cys + 130), lambda dd, ox, oy: dd.ellipse([s(cxs - 150) - ox, s(cys - 120) - oy, s(cxs + 150) - ox, s(cys + 120) - oy], fill=200), rc, 40)
    ray = Image.new('RGBA', (s(st[2] - st[0]), s(st[3] - st[1])), (0, 0, 0, 0))
    rd = ImageDraw.Draw(ray)
    ccx, ccy = s(cxs - st[0]), s(cys - st[1])
    for k in range(18):
        a0 = math.radians(k * 20)
        a1 = a0 + math.radians(6)
        Rr = s(420)
        rd.polygon([(ccx, ccy), (ccx + Rr * math.cos(a0), ccy + Rr * math.sin(a0)), (ccx + Rr * math.cos(a1), ccy + Rr * math.sin(a1))], fill=rc + (26,))
    ray.putalpha(ImageChops.multiply(ray.split()[3], sm))
    img.alpha_composite(ray, (s(st[0]), s(st[1])))
    d = ImageDraw.Draw(img)
    # pedestal
    local_glow(img, (cxs - 170, cys + 118, cxs + 170, cys + 150), lambda dd, ox, oy: dd.ellipse([s(cxs - 170) - ox, s(cys + 118) - oy, s(cxs + 170) - ox, s(cys + 150) - oy], fill=255), rc, 10, 170)
    d = ImageDraw.Draw(img)
    d.ellipse([s(cxs - 150), s(cys + 122), s(cxs + 150), s(cys + 148)], outline=rc + (255,), width=s(2))
    preview(img, cxs, cys)
    d = ImageDraw.Draw(img)
    # live chip + spin hint
    rr(d, (st[0] + 16, st[1] + 16, st[0] + 112, st[1] + 46), 15, fill=(0, 0, 0, 150), outline=(80, 90, 140), width=1)
    d.ellipse([s(st[0] + 28), s(st[1] + 26), s(st[0] + 38), s(st[1] + 36)], fill=(255, 70, 90))
    text(d, (st[0] + 46, st[1] + 31), 'LIVE', font('sb', 17), TXT, anchor='lm')
    text(d, (st[2] - 18, st[1] + 31), 'DRAG TO SPIN', font('ssb', 16), MUTED, anchor='rm')
    # nameplate
    ny = st[3] - 92
    tag = sel_rarity
    tgw = d.textlength(tag, font=font('sb', 17)) / S + 26
    rr(d, (cxs - tgw / 2, ny - 4, cxs + tgw / 2, ny + 24), 6, fill=rc)
    text(d, (cxs, ny + 10), tag, font('sb', 17), (16, 12, 28), anchor='mm')
    italic_text(img, (cxs, ny + 30), sel_name, font('russo', 36), TXT, shear=0.18, anchor='ma', shadow=(0, 0, 0, 180))
    d = ImageDraw.Draw(img)
    text(d, (cxs, ny + 80), items[0][3], font('ssb', 18), MUTED, anchor='mm')
    # ---------------- EQUIP row
    ey = st[3] + 18
    rr(d, (L, ey, R - 82, ey + 66), 14, fill=YEL)
    local_glow(img, (L, ey, R - 82, ey + 66), lambda dd, ox, oy: dd.rounded_rectangle([s(L) - ox, s(ey) - oy, s(R - 82) - ox, s(ey + 66) - oy], radius=s(14), fill=255), YEL, 8, 60)
    d = ImageDraw.Draw(img)
    rr(d, (L, ey, R - 82, ey + 66), 14, fill=YEL)
    italic_text(img, ((L + R - 82) / 2, ey + 13), 'EQUIP', font('russo', 34), (20, 18, 30), shear=0.18, anchor='ma')
    d = ImageDraw.Draw(img)
    rr(d, (R - 66, ey, R, ey + 66), 14, fill=(14, 14, 32), outline=CYAN, width=2)
    # play icon (preview swing / preview trail)
    d.polygon([(s(R - 41), s(ey + 20)), (s(R - 41), s(ey + 46)), (s(R - 20), s(ey + 33))], fill=CYAN)
    # ---------------- filter row
    fy = ey + 88
    for i, (nm, act) in enumerate([('ALL', True), ('OWNED', False), ('LOCKED', False)]):
        x0 = L + i * 104
        rr(d, (x0, fy, x0 + 94, fy + 34), 17, fill=(40, 46, 90) if act else (14, 14, 32), outline=(70, 80, 130), width=1)
        text(d, (x0 + 47, fy + 17), nm, font('sb', 16), TXT if act else MUTED, anchor='mm')
    text(d, (R - 18, fy + 17), 'SORT: RARITY', font('sb', 16), MUTED, anchor='rm')
    d.polygon([(s(R - 12), s(fy + 13)), (s(R), s(fy + 13)), (s(R - 6), s(fy + 21))], fill=MUTED)
    # ---------------- grid
    gy = fy + 50
    cols, gap = 3, 14
    tw_ = (R - L - gap * (cols - 1)) / cols
    th = 196
    for idx, it in enumerate(items):
        nm, rar, state, how = it[:4]
        r_, c_ = divmod(idx, cols)
        x0 = L + c_ * (tw_ + gap)
        y0 = gy + r_ * (th + gap)
        if y0 > Y + PH - 20:
            break
        rcol = RAR[rar]
        sel = nm == sel_name
        locked = state.startswith('LOCK')
        tile = vgrad(s(tw_), s(th), (24, 26, 60, 255), lin((14, 14, 34), rcol, 0.18) + (255,))
        tm = Image.new('L', tile.size, 0)
        ImageDraw.Draw(tm).rounded_rectangle([0, 0, tile.width - 1, tile.height - 1], radius=s(14), fill=255)
        tile.putalpha(tm)
        img.alpha_composite(tile, (s(x0), s(y0)))
        d = ImageDraw.Draw(img)
        # rarity band on top edge + corner gem
        d.rounded_rectangle([s(x0), s(y0), s(x0 + tw_), s(y0 + 8)], radius=s(4), fill=rcol)
        d.polygon([(s(x0 + tw_ - 22), s(y0 + 16)), (s(x0 + tw_ - 14), s(y0 + 24)), (s(x0 + tw_ - 22), s(y0 + 32)), (s(x0 + tw_ - 30), s(y0 + 24))], fill=rcol, outline=(255, 255, 255), width=S)
        # thumbnail
        if tab == 'BATS':
            draw_bat(img, x0 + tw_ / 2, y0 + 84, 150, MATS[nm], 40, glint_star=MATS[nm].get('glint', False))
        else:
            trail_thumb(img, (x0 + 10, y0 + 20, x0 + tw_ - 10, y0 + 140), nm)
        d = ImageDraw.Draw(img)
        if locked:
            veil = Image.new('RGBA', (s(tw_), s(th)), (8, 8, 20, 120))
            veil.putalpha(tm.point(lambda v: v * 120 // 255))
            img.alpha_composite(veil, (s(x0), s(y0)))
            d = ImageDraw.Draw(img)
        # frame
        d.rounded_rectangle([s(x0), s(y0), s(x0 + tw_), s(y0 + th)], radius=s(14), outline=(YEL if sel else lin(rcol, (40, 40, 70), 0.35)), width=s(4 if sel else 2))
        text(d, (x0 + tw_ / 2, y0 + 140), nm, font('sb', 19 if len(nm) < 12 else 16), TXT if not locked else (190, 192, 210), anchor='mm')
        # state line
        sy = y0 + 170
        if state == 'EQUIPPED':
            rr(d, (x0 + 18, sy - 14, x0 + tw_ - 18, sy + 14), 7, fill=(22, 26, 50), outline=YEL, width=2)
            text(d, (x0 + tw_ / 2 + 8, sy), 'EQUIPPED', font('sb', 15), YEL, anchor='mm')
            cx_ = x0 + tw_ / 2 - 40
            d.line([s(cx_ - 5), s(sy), s(cx_ - 1), s(sy + 4), s(cx_ + 6), s(sy - 5)], fill=YEL, width=s(2.5))
        elif state == 'OWNED':
            text(d, (x0 + tw_ / 2, sy), 'OWNED', font('sb', 15), MUTED, anchor='mm')
        elif state.startswith('$'):
            rr(d, (x0 + 34, sy - 14, x0 + tw_ - 34, sy + 14), 7, fill=(14, 30, 50), outline=CYAN, width=2)
            text(d, (x0 + tw_ / 2, sy), state, font('sb', 16), CYAN, anchor='mm')
        else:  # LOCK:have:need:what
            _, have, need, what = state.split(':')
            have, need = int(have), int(need)
            bx0, bx1 = x0 + 16, x0 + tw_ - 16
            rr(d, (bx0, sy - 4, bx1, sy + 6), 5, fill=(30, 32, 60))
            rr(d, (bx0, sy - 4, bx0 + (bx1 - bx0) * have / need, sy + 6), 5, fill=rcol)
            text(d, (x0 + tw_ / 2, sy + 18), f'🔒 {have}/{need:,} {what}'.replace('🔒 ', ''), font('ssb', 14), MUTED, anchor='mm')
            # small padlock in corner
            lx, ly = x0 + 16, y0 + 18
            d.rectangle([s(lx), s(ly + 7), s(lx + 14), s(ly + 18)], fill=MUTED)
            d.arc([s(lx + 2), s(ly), s(lx + 12), s(ly + 14)], 180, 360, fill=MUTED, width=s(2))
    # bottom fade: the grid scrolls
    fade = vgrad(s(PW), s(110), (10, 10, 26, 0), (10, 10, 26, 255))
    fm = Image.new('L', fade.size, 0)
    ImageDraw.Draw(fm).rounded_rectangle([0, -s(60), fade.width - 1, fade.height - 1], radius=s(50), fill=255)
    fade.putalpha(ImageChops.multiply(fade.split()[3], fm))
    img.alpha_composite(fade, (s(X), s(Y + PH - 110)))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([s(X + PW / 2 - 70), s(Y + PH - 18), s(X + PW / 2 + 70), s(Y + PH - 12)], radius=s(3), fill=(200, 200, 220))
    pm = Image.new('L', sheet.size, 0)
    ImageDraw.Draw(pm).rounded_rectangle([s(X), s(Y), s(X + PW), s(Y + PH)], radius=s(50), fill=255)
    img.putalpha(ImageChops.multiply(img.split()[3], pm))
    sheet.alpha_composite(img)


# ---------------------------------------------------------------- page

bats = [
    ('SAPPHIRE', 'LEGENDARY', 'OWNED', 'Gem finish. Earned: 100 homers with one hitter'),
    ('MAPLE', 'COMMON', 'EQUIPPED', ''),
    ('BLACK LACQUER', 'COMMON', 'OWNED', ''),
    ('METEOR IRON', 'RARE', 'OWNED', ''),
    ('ROCKET', 'EPIC', '$1.99', ''),
    ('VOID STRIKER', 'EPIC', 'OWNED', ''),
    ('EMERALD', 'LEGENDARY', 'LOCK:212:250:HOMERS', ''),
    ('RUBY', 'LEGENDARY', 'LOCK:212:500:HOMERS', ''),
    ('AMETHYST', 'MYTHIC', 'LOCK:212:1000:HOMERS', ''),
]


def bat_preview(img, cx, cy):
    draw_bat(img, cx + 4, cy, 330, MATS['SAPPHIRE'], 38, glint_star=True)

phone(img, 55, 90, 'BATS', 'SAPPHIRE', 'LEGENDARY', bats, bat_preview)

trails = [
    ('AURORA', 'EPIC', 'OWNED', 'Airy green-to-violet veils that ripple behind the ball'),
    ('CLASSIC', 'COMMON', 'EQUIPPED', ''),
    ('STARDUST', 'RARE', 'OWNED', ''),
    ('RAINBOW WAKE', 'EPIC', '$1.99', ''),
    ('PLASMA', 'LEGENDARY', 'OWNED', ''),
    ('NEON', 'RARE', 'LOCK:3:5:WINS IN A ROW', ''),
]


def trail_preview(img, cx, cy):
    # a little night park silhouette and the ball flying over it
    d = ImageDraw.Draw(img)
    for i in range(40):
        rx = cx - 230 + (i * 53) % 460
        ry = cy - 140 + (i * 37) % 120
        d.ellipse([s(rx), s(ry), s(rx + 2), s(ry + 2)], fill=(200, 210, 255))
    d.polygon([(s(cx - 240), s(cy + 110)), (s(cx - 200), s(cy + 60)), (s(cx + 200), s(cy + 60)), (s(cx + 240), s(cy + 110))], fill=(26, 30, 64))
    for k in range(12):
        x = cx - 190 + k * 34
        d.rectangle([s(x), s(cy + 64), s(x + 26), s(cy + 72)], fill=(46, 52, 96))
    trail_thumb(img, (cx - 250, cy - 150, cx + 250, cy + 110), 'AURORA', big=True)

phone(img, 740, 90, 'TRAILS', 'AURORA', 'EPIC', trails, trail_preview)

# button-state inset under the notes
notes = [
    'Big LIVE preview on top: the real item, live and spinnable (bat turns, trail flies, cellie plays, firework bursts). Tapping a tile changes the preview, never the equipped item.',
    'Real thumbnails: each tile is a render of the item, never a color swatch: bats rendered from their Unity models (same camera, 40 degree tilt, rim light), trails captured in-game as a short arc with the ball. The art on this sheet is a stand-in until those captures exist.',
    'Rarity framing: color band on top, corner gem and tile tint in the rarity color (common grey, rare blue, epic purple, legendary gold, mythic pink). The preview swirl takes the same color.',
    'One clear EQUIP button. It changes by state: EQUIP (yellow), EQUIPPED (dimmed, check), BUY $1.99 (ice-blue, store items only), or the goal and progress bar when locked. The square button plays a preview swing or trail.',
    'Clean header: back, title, Moon Rocks with a + to the shop. One tab bar with owned counts. ALL / OWNED / LOCKED filter and a sort.',
    'Locked tiles show the goal and how close you are (212/250 HOMERS), so the next unlock is always in view.',
    'No stat lines anywhere: cosmetics never change play. Every bat keeps Juice orange and Overdrive blue fire.',
    'The grid scrolls under a fade; the preview and EQUIP stay put.',
]
notes_panel(img, 1440, 110, 560, ('119', 'LOCKER REDESIGN'), ['LOCKER:', 'STRONG PASS'],
            'Same suite as UI v1 page 39, rebuilt around a big live preview and real item thumbnails. Look target for his OK before SCREENS builds it.',
            'MOCK FOR OK', notes)

dd = ImageDraw.Draw(img)
rr(dd, (55, 30, 1375, 66), 8, fill=(40, 20, 24), outline=(255, 110, 110), width=2)
text(dd, (715, 48), 'PLACEHOLDER ART: layout and framing are the ask. Tiles and preview become renders of the real in-game bats and trails.', font('sb', 19), (255, 190, 190), anchor='mm')
finish(img, OUT, W, H)
print('ok')
