import sys, math, random
sys.path.insert(0, '/home/claude/work/scripts')
from kit import *

SRC = '/home/claude/moonshot-mayhem/port/look/stadium/stadium_08_behind_home_stands_from_the_mound_side.jpg'
OUT = sys.argv[1]
K = 3
TW, WALL_H, NET_H = 6800, 300, 840
TH = NET_H + WALL_H
SPONSORS = ['ZAPP COLA', 'TURBO TIRE', 'BURGER BARN', 'GLITCH SODA', 'MOONSHOT PARK']
NAVY = (30, 42, 98)


def ribbon_text_items():
    out = []
    for i in range(40):
        out.append(SPONSORS[i % len(SPONSORS)])
        if i % 5 == 4:
            out.append('KRA 2  COM 3  ·  TOP 4TH')
    return out


def wall_texture():
    tex = Image.new('RGBA', (TW, TH), (0, 0, 0, 0))
    d = ImageDraw.Draw(tex)
    y0 = NET_H
    rnd = random.Random(11)
    # ---- padded panels
    pw = 150
    for i in range(TW // pw + 1):
        x0 = i * pw
        for yy in range(y0, TH):
            t = (yy - y0) / WALL_H
            if t < 0.08:
                col = (70, 74, 92)  # brushed cap rail
            elif t < 0.30:
                col = (8, 10, 18)  # LED ribbon housing
            else:
                u = (t - 0.30) / 0.70
                # pad: sheen near the top of the pad, darker toward the ground
                sheen = max(0, 1 - abs(u - 0.18) / 0.22)
                col = lin(lin((44, 60, 132), (18, 24, 60), u), (96, 118, 196), sheen * 0.55)
            d.line([x0, yy, x0 + pw, yy], fill=col + (255,))
        # puffy pad edges: darker seam, lighter roll either side
        sx = x0
        d.line([sx, y0 + 0.30 * WALL_H, sx, TH], fill=(8, 10, 24, 255), width=5)
        d.line([sx + 4, y0 + 0.32 * WALL_H, sx + 4, TH - 6], fill=(70, 88, 160, 200), width=3)
        d.line([sx - 4, y0 + 0.32 * WALL_H, sx - 4, TH - 6], fill=(14, 18, 44, 220), width=3)
        # stitching along the top of each pad
        for k in range(8, pw - 6, 12):
            d.line([x0 + k, y0 + 0.335 * WALL_H, x0 + k + 6, y0 + 0.335 * WALL_H], fill=(110, 128, 190, 200), width=2)
        # wear: a few scuffs low on the pad
        for k in range(rnd.randint(0, 3)):
            cx = x0 + rnd.randint(15, pw - 15)
            cy = y0 + rnd.randint(int(0.7 * WALL_H), WALL_H - 14)
            d.ellipse([cx - rnd.randint(6, 16), cy - 4, cx + rnd.randint(6, 16), cy + 4], fill=(120, 126, 150, 60))
    # orange piping (club color) under the ribbon
    d.line([0, y0 + 0.31 * WALL_H, TW, y0 + 0.31 * WALL_H], fill=(236, 120, 40, 255), width=5)
    # club crest on the panel right behind the plate + low-contrast wordmarks
    cxm = TW // 2
    cy = y0 + 0.64 * WALL_H
    d.ellipse([cxm - 62, cy - 62, cxm + 62, cy + 62], fill=(22, 30, 72, 255), outline=(236, 120, 40, 255), width=6)
    text(d, (cxm / S, cy / S), 'MM', font('russo', 34 / S * 2), (220, 226, 245), anchor='mm')
    for off in (-1500, 1500, -3000, 3000):
        text(d, ((cxm + off) / S, cy / S), 'LUNAR LEAGUE', font('sb', 40 / S * 2), (58, 74, 140), anchor='mm')
    # ---- LED ribbon (thin, dim, calm palette)
    ry0, ry1 = y0 + 0.10 * WALL_H, y0 + 0.28 * WALL_H
    d.rectangle([0, ry0, TW, ry1], fill=(10, 14, 30, 255))
    x = 40
    items = ribbon_text_items()
    f = ImageFont.truetype(F + 'SairaCondensed-Bold.ttf', 42)
    cols = [(110, 200, 230), (150, 170, 230), (110, 200, 230), (200, 180, 120)]
    i = 0
    while x < TW:
        t = items[i % len(items)]
        col = cols[i % len(cols)] if 'KRA' not in t else (230, 230, 240)
        d.text((x, (ry0 + ry1) / 2), t, font=f, fill=col + (255,), anchor='lm')
        x += d.textlength(t, font=f) + 40
        d.ellipse([x - 26, (ry0 + ry1) / 2 - 5, x - 16, (ry0 + ry1) / 2 + 5], fill=(236, 120, 40, 255))
        x += 10
        i += 1
    # LED dot texture
    for yy in range(int(ry0), int(ry1), 5):
        d.line([0, yy, TW, yy], fill=(0, 0, 0, 70), width=1)
    # ---- net: fine diamond mesh on thin posts, mostly see-through
    net = Image.new('RGBA', (TW, NET_H), (0, 0, 0, 0))
    nd = ImageDraw.Draw(net)
    step = 22
    for k in range(-NET_H, TW + NET_H, step):
        nd.line([k, 0, k + NET_H, NET_H], fill=(16, 18, 26, 150), width=2)
        nd.line([k, NET_H, k + NET_H, 0], fill=(16, 18, 26, 150), width=2)
    for px in range(0, TW, 600):
        nd.rectangle([px - 5, 0, px + 5, NET_H], fill=(40, 44, 58, 255))
        nd.line([px - 3, 0, px - 3, NET_H], fill=(110, 116, 138, 255), width=2)
    nd.line([0, 4, TW, 4], fill=(40, 44, 58, 230), width=6)
    tex.alpha_composite(net, (0, 0))
    return tex


# ---- projection: wall is an arc round home seen from the mound side
R, D, AMAX = 17.0, 55.0, 1.65
F_ = 650 / (R * math.sin(AMAX) / (D + R * math.cos(AMAX)))


def xoff(a):
    return F_ * R * math.sin(a) / (D + R * math.cos(a))


TAB = [(xoff(-AMAX + 2 * AMAX * i / 4000), -AMAX + 2 * AMAX * i / 4000) for i in range(4001)]


def a_of(dx):
    lo, hi = 0, 4000
    while lo < hi:
        m = (lo + hi) // 2
        if TAB[m][0] < dx:
            lo = m + 1
        else:
            hi = m
    return TAB[lo][1]


TOP = [(0, 612), (100, 614), (150, 619), (200, 630), (250, 650), (300, 672), (400, 707), (500, 740), (600, 776), (650, 797)]


def top_of(dx):
    dx = abs(dx)
    for (x0, y0), (x1, y1) in zip(TOP, TOP[1:]):
        if dx <= x1:
            return y0 + (y1 - y0) * (dx - x0) / (x1 - x0)
    return TOP[-1][1]


def h_of(dx):
    return 27 + 0.000009 * dx * dx


def paint():
    base = Image.open(SRC).convert('RGBA').resize((1600 * K, 900 * K), Image.LANCZOS)
    tex = wall_texture()
    shadow = Image.new('RGBA', base.size, (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    for X in range(160 * K, 1440 * K):
        x = X / K
        dx = x - 800
        a = a_of(dx)
        u = (a + AMAX) / (2 * AMAX)
        tc = min(TW - 1, max(0, int(u * (TW - 1))))
        t = top_of(dx)
        h = h_of(dx)
        nh = h * 2.6
        col = tex.crop((tc, 0, tc + 1, TH))
        tot = int((nh + h + 2.5) * K)
        col = col.resize((1, tot), Image.BILINEAR)
        base.alpha_composite(col, (X, int((t - nh - 1) * K)))
        sd.line([X, (t + h + 1.5) * K, X, (t + h + 7) * K], fill=(0, 0, 0, 120))
    shadow = shadow.filter(ImageFilter.GaussianBlur(3 * K))
    base.alpha_composite(shadow)
    # stadium light falling on the wall: warm wash from above, stronger behind the plate
    wash = Image.new('L', base.size, 0)
    wd = ImageDraw.Draw(wash)
    wd.ellipse([500 * K, 560 * K, 1100 * K, 700 * K], fill=60)
    wash = wash.filter(ImageFilter.GaussianBlur(40 * K))
    lay = Image.new('RGBA', base.size, (255, 226, 180, 255))
    lay.putalpha(wash)
    base.alpha_composite(lay)
    return base


big = paint()
after = big.resize((1600, 900), Image.LANCZOS)
today = Image.open(SRC).convert('RGBA').resize((1600, 900), Image.LANCZOS)

W, H = 2460, 1680
img = canvas(W, H, BG)
img.alpha_composite(vgrad(s(W), s(H), (16, 14, 38, 255), (8, 8, 20, 255)))
d = ImageDraw.Draw(img)


def put(im, x, y, w, h, label, sub=None, col=YEL):
    p = im.resize((s(w), s(h)), Image.LANCZOS)
    img.alpha_composite(p, (s(x), s(y)))
    dd = ImageDraw.Draw(img)
    dd.rectangle([s(x), s(y), s(x + w), s(y + h)], outline=(60, 66, 110), width=s(2))
    tw = dd.textlength(label, font=font('sb', 20)) / S + 24
    rr(dd, (x + 12, y + 12, x + 12 + tw, y + 44), 6, fill=col)
    text(dd, (x + 24, y + 28), label, font('sb', 20), (20, 18, 30), anchor='lm')
    if sub:
        text(dd, (x, y + h + 10), sub, font('ssb', 19), MUTED)


rr(d, (40, 30, 1640, 66), 8, fill=(40, 20, 24), outline=(255, 110, 110), width=2)
text(d, (840, 48), 'PAINT-OVER on the real park (web build still stadium_08, behind home from the mound side). Wall art drawn by hand.', font('sb', 19), (255, 190, 190), anchor='mm')
put(after, 40, 90, 1600, 900, 'TARGET')
# detail: same framing, today vs target (crop from the work-scale paint for detail)
bx = (560, 545, 1040, 665)
put(today.crop(bx), 40, 1035, 790, 198, 'TODAY', 'Flat blue band, nothing above it')
put(big.crop(tuple(v * K for v in bx)), 850, 1035, 790, 198, 'TARGET, CLOSE')
# flat elevation strip of one section, readable
tex = wall_texture()
sec = tex.crop((TW // 2 - 1300, NET_H - 260, TW // 2 + 1300, TH)).resize((1600 * S, int((WALL_H + 260) * 1600 / 2600) * S), Image.LANCZOS)
ey = 1285
bgp = Image.new('RGBA', sec.size, (34, 36, 60, 255))
bgp.alpha_composite(sec)
img.alpha_composite(bgp, (s(40), s(ey)))
d = ImageDraw.Draw(img)
d.rectangle([s(40), s(ey), s(1640), s(ey + sec.height / S)], outline=(60, 66, 110), width=s(2))
rr(d, (52, ey + 12, 52 + 230, ey + 44), 6, fill=CYAN)
text(d, (64, ey + 28), 'FLAT ELEVATION, ONE SECTION', font('sb', 18), (20, 18, 30), anchor='lm')

notes = [
    'Padded panels with depth: navy pads about 1.2 m wide, rolled seams, a stitch line along the top, a soft sheen where the light hits, a little scuffing low down.',
    'Net above: a fine dark mesh on thin steel posts, about 2.5 times the wall\'s height. Mostly see-through, so the crowd behind still reads.',
    'LED ribbon: a thin strip along the top of the wall, inside a brushed cap rail. Our own made-up sponsors (Zapp Cola, Turbo Tire, Burger Barn, Glitch Soda) plus live game info (score, inning).',
    'Club look: orange piping under the ribbon, the MM crest on the panel right behind the plate, LUNAR LEAGUE wordmarks pressed into the pads in a low-contrast tone.',
    'Calm behind the pitch: dim, cool ribbon colors, no fast scroll or flashing while a pitch is live; the ribbon only animates between pitches. The pads stay darker than the field so the ball pops.',
    'Lit by the stadium: a warm wash from the towers on the wall behind the plate, a contact shadow at its foot.',
    'Real-shot check after the build: the pitching camera, this view, and a replay of a foul back into the net.',
]
notes_panel(img, 1700, 110, 710, ('122', 'BACKSTOP WALL'), ['BACKSTOP WALL'],
            'A look target for the wall behind home plate, painted over the real park. For his OK before SHOWS builds it.',
            'MOCK FOR OK', notes)
finish(img, OUT, W, H)
after.convert('RGB').save(OUT.replace('.jpg', '_full.jpg'), quality=90)
print('ok')
