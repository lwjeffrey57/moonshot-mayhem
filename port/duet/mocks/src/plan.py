import sys, math
sys.path.insert(0, '/home/claude/work/scripts')
from kit import *

SRC = '/home/claude/moonshot-mayhem/port/look/pc_64_props_from_straight_above.jpg'
OUT = sys.argv[1]
MX, MY, MW, MH = 40, 90, 1600, 900
SC = MW / 1280.0
HX, HY, PXM = 770, 550, 1.43   # home plate in pc_64 and pixels per meter (ground level)
D2R = math.pi / 180


def P(r, deg):
    a = deg * D2R
    return (MX + (HX + r * math.sin(a) * PXM) * SC, MY + (HY - r * math.cos(a) * PXM) * SC)


W, H = 2460, 1560
img = canvas(W, H, BG)
img.alpha_composite(vgrad(s(W), s(H), (16, 14, 38, 255), (8, 8, 20, 255)))
base = Image.open(SRC).convert('RGBA').resize((s(MW), s(MH)), Image.LANCZOS)
# darken the photo a little so the plan reads on top
base = Image.blend(base, Image.new('RGBA', base.size, (8, 8, 20, 255)), 0.28)
img.alpha_composite(base, (s(MX), s(MY)))

ov = Image.new('RGBA', img.size, (0, 0, 0, 0))
o = ImageDraw.Draw(ov)


def poly(pts, **kw):
    o.polygon([(s(x), s(y)) for x, y in pts], **kw)


def wedge(r0, r1, a0, a1, n=30):
    pts = [P(r0, a0 + (a1 - a0) * i / n) for i in range(n + 1)]
    pts += [P(r1, a1 - (a1 - a0) * i / n) for i in range(n + 1)]
    return pts


# zones (soft fills)
poly(wedge(122, 620, -8, 8), fill=(10, 12, 40, 150))
poly(wedge(250, 420, -36, -18), fill=(255, 212, 59, 38))      # launch row
poly(wedge(250, 420, -80, -40), fill=(111, 227, 240, 34))     # moon base
poly(wedge(200, 420, 28, 62), fill=(255, 120, 40, 40))        # cove
img.alpha_composite(ov.filter(ImageFilter.GaussianBlur(s(2))))
d = ImageDraw.Draw(img)


def line_pts(pts, col, w, dash=None):
    pts = [(s(x), s(y)) for x, y in pts]
    if not dash:
        d.line(pts, fill=col, width=s(w), joint='curve')
        return
    # dashed polyline
    acc, on = 0, True
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        L = math.hypot(x1 - x0, y1 - y0)
        t = 0
        while t < L:
            step = min(s(dash) - acc, L - t)
            if on:
                d.line([x0 + (x1 - x0) * t / L, y0 + (y1 - y0) * t / L,
                        x0 + (x1 - x0) * (t + step) / L, y0 + (y1 - y0) * (t + step) / L], fill=col, width=s(w))
            t += step
            acc += step
            if acc >= s(dash):
                acc, on = 0, not on


# map clip: draw everything, then repaint the margins at the end
# sightline wedge edges
for a in (-8, 8):
    line_pts([P(60, a), P(620, a)], CYAN, 3, dash=14)
line_pts([P(60, 0), P(620, 0)], (111, 227, 240, 150), 1.5, dash=6)
# arcs of the zones
for (r0, r1, a0, a1, col) in [(250, 420, -36, -18, YEL), (250, 420, -80, -40, CYAN), (200, 420, 28, 62, (255, 140, 60))]:
    line_pts(wedge(r0, r1, a0, a1) + [P(r0, a0)], col, 2.5, dash=10)
# air lanes (item 102), dashed arcs at r 205 m outside the wedge
for a0, a1 in ((-52, -14), (14, 52)):
    line_pts([P(205, a0 + (a1 - a0) * i / 40) for i in range(41)], (200, 160, 255), 3, dash=18)

# tower ring markers
for a, r in ((-58, 165), (-24, 180.4), (24, 175.4), (58, 165)):
    x, y = P(r, a)
    d.ellipse([s(x - 9), s(y - 9), s(x + 9), s(y + 9)], outline=YEL, width=s(3))


def arrow(a0, r0, a1, r1, col=(255, 110, 110)):
    x0, y0 = P(r0, a0)
    x1, y1 = P(r1, a1)
    # curved: bow away from home
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2
    hx, hy = MX + HX * SC, MY + HY * SC
    vx, vy = mx - hx, my - hy
    L = math.hypot(vx, vy)
    cx, cy = mx + vx / L * 50, my + vy / L * 50
    pts = [((1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1) for t in [i / 30 for i in range(31)]]
    line_pts(pts[:-1], col, 3.5, dash=12)
    ex, ey = pts[-1]
    px, py = pts[-3]
    ang = math.atan2(ey - py, ex - px)
    hd = [(ex, ey), (ex - 18 * math.cos(ang - 0.45), ey - 18 * math.sin(ang - 0.45)), (ex - 18 * math.cos(ang + 0.45), ey - 18 * math.sin(ang + 0.45))]
    d.polygon([(s(x), s(y)) for x, y in hd], fill=col)
    d.ellipse([s(x0 - 11), s(y0 - 11), s(x0 + 11), s(y0 + 11)], outline=col, width=s(3))
    d.ellipse([s(x1 - 11), s(y1 - 11), s(x1 + 11), s(y1 + 11)], fill=col + (90,) if len(col) == 3 else col, outline=col, width=s(3))


arrow(-10, 236, 48, 250)        # M1 soda can into the Cove
arrow(9, 262, -50, 300)         # M2 dish 1 to the Moon Base
arrow(12, 300, -66, 330)        # M3 dome C to the Moon Base


def tag(x, y, t, col, fg=(20, 18, 30), size=19, anchor='l'):
    f = font('sb', size)
    tw = d.textlength(t, font=f) / S + 20
    if anchor == 'm':
        x -= tw / 2
    rr(d, (x, y - 15, x + tw, y + 15), 6, fill=col)
    text(d, (x + 10, y), t, f, fg, anchor='lm')


def pin(x, y, n, col):
    d.ellipse([s(x - 13), s(y - 13), s(x + 13), s(y + 13)], fill=col, outline=(10, 10, 20), width=s(2))
    text(d, (x, y + 1), str(n), font('sb', 17), (20, 18, 30), anchor='mm')


# zone labels
x, y = P(470, 0)
tag(x, max(y, MY + 40), 'PITCH SIGHTLINE  ±8°', CYAN, anchor='m')
x, y = P(150, 0)
tag(x + 14, y + 4, 'keep dark, calm, low', (10, 12, 40), fg=CYAN, size=17)
x, y = P(430, -27)
tag(x - 40, max(y, MY + 40), 'LAUNCH ROW', YEL)
x, y = P(350, -62)
tag(x - 120, y - 10, 'MOON BASE', CYAN)
x, y = P(330, 45)
tag(x - 60, y, 'ZAPP COLA COVE', (255, 140, 60))
x, y = P(205, -40)
tag(x - 150, y + 6, 'AIR LANE (item 102)', (200, 160, 255))
x, y = P(205, 40)
tag(x + 10, y + 26, 'AIR LANE (item 102)', (200, 160, 255))
# move pins
for n, (a, r) in enumerate([(48, 250), (-50, 300), (-66, 330)], 1):
    x, y = P(r, a)
    pin(x + 20, y - 20, 'M%d' % n if False else n, (255, 110, 110))
# lander note
x, y = P(343, -4.6)
pin(x + 22, y + 6, 'L', CYAN)

# repaint margins so nothing spills off the map
d.rectangle([0, 0, s(W), s(MY) - 1], fill=None)
m = Image.new('RGBA', img.size, (0, 0, 0, 0))
img_bg = vgrad(s(W), s(H), (16, 14, 38, 255), (8, 8, 20, 255))
mask = Image.new('L', img.size, 255)
ImageDraw.Draw(mask).rectangle([s(MX), s(MY), s(MX + MW), s(MY + MH)], fill=0)
img.paste(img_bg, (0, 0), mask)
d = ImageDraw.Draw(img)
d.rectangle([s(MX), s(MY), s(MX + MW), s(MY + MH)], outline=(60, 66, 110), width=s(2))
rr(d, (MX + 12, MY + 12, MX + 200, MY + 44), 6, fill=YEL)
text(d, (MX + 24, MY + 28), 'PLAN, FROM ABOVE', font('sb', 20), (20, 18, 30), anchor='lm')
text(d, (MX + MW - 14, MY + MH - 18), 'Center field is up. Home plate at the bottom.', font('ssb', 18), (220, 222, 240), anchor='rm')

rr(d, (40, 30, 1640, 66), 8, fill=(40, 20, 24), outline=(255, 110, 110), width=2)
text(d, (840, 48), 'PLAN drawn over the real park (web build still pc_64, straight above). Positions from PROPS_OUTSIDE_THE_PARK.md.', font('sb', 19), (255, 190, 190), anchor='mm')

# ---------- skyline from the plate: today vs plan ----------
PROPS = [  # name, deg, r, top, bottom, width, kind
    ('tower', -58, 165, 96, 0, 34, 'tower'), ('tower', -24, 180, 96, 0, 34, 'tower'),
    ('tower', 24, 175, 96, 0, 34, 'tower'), ('tower', 58, 165, 96, 0, 34, 'tower'),
    ('board', -36, 158, 65, 27, 50, 'board'), ('rocket', -26.5, 318, 161, 0, 34, 'rocket'),
    ('can', -10, 236, 62, 0, 41, 'can'), ('fuel', 37, 238, 29, 0, 36, 'fuel'),
    ('domeA', -57, 352, 35, 0, 44, 'dome'), ('domeB', -46, 372, 24, 0, 30, 'dome'),
    ('domeC', 12, 300, 30, 0, 38, 'dome'), ('dish1', 9, 262, 46, 0, 29, 'dish'),
    ('dish2', -44, 290, 54, 0, 39, 'dish'), ('dish3', -72, 252, 40, 0, 24, 'dish'),
    ('lander', -4.6, 343, 15, 0, 16, 'lander'), ('score', 9.3, 137, 48, 30, 48, 'score'),
    ('eye', 0, 126, 19, 0, 32, 'eye'),
]
MOVES = {'can': (48, 250), 'dish1': (-50, 300), 'domeC': (-66, 330)}
COLS = {'tower': (150, 156, 190), 'board': (90, 140, 230), 'rocket': (235, 235, 245), 'can': (230, 70, 70),
        'fuel': (240, 150, 60), 'dome': (200, 206, 225), 'dish': (200, 206, 225), 'lander': (210, 190, 120),
        'score': (90, 140, 230), 'eye': (40, 60, 140)}


def skyline(x0, y0, w, h, plan, label):
    d = ImageDraw.Draw(img)
    rr(d, (x0, y0, x0 + w, y0 + h), 4, fill=(6, 6, 16))
    AZ, EL = 80.0, 34.0
    gy = y0 + h - 22

    def X(a):
        return x0 + w / 2 + a / AZ * (w / 2)

    def Y(e):
        return gy - e / EL * (h - 40)

    # sightline window
    d.rectangle([s(X(-8)), s(y0 + 2), s(X(8)), s(gy)], fill=(14, 18, 50))
    for a in (-8, 8):
        d.line([s(X(a)), s(y0 + 2), s(X(a)), s(gy)], fill=CYAN, width=s(1.5))
    for a in range(-75, 76, 15):
        text(d, (X(a), gy + 11), ('%d°' % a) if a else '0°', font('sm', 14), DIM, anchor='mm')
    d.line([s(x0), s(gy), s(x0 + w), s(gy)], fill=(80, 84, 120), width=s(2))
    items = []
    for nm, a, r, top, bot, wd, kind in PROPS:
        moved = plan and nm in MOVES
        if moved:
            a, r = MOVES[nm]
        e1 = math.degrees(math.atan(top / r))
        e0 = math.degrees(math.atan(bot / r))
        hw = math.degrees(math.atan(wd / 2 / r))
        items.append((r, nm, a, e0, e1, hw, kind, moved))
    for r, nm, a, e0, e1, hw, kind, moved in sorted(items, reverse=True):
        col = COLS[kind]
        if moved:
            col = (255, 110, 110)
        xa, xb = X(a - hw), X(a + hw)
        if kind == 'tower':
            d.rectangle([s(X(a) - 2), s(Y(e1 * 0.8)), s(X(a) + 2), s(gy)], fill=col)
            d.rectangle([s(xa), s(Y(e1)), s(xb), s(Y(e1 * 0.8))], fill=(255, 244, 200))
        elif kind == 'rocket':
            d.polygon([(s(X(a)), s(Y(e1))), (s(xa), s(Y(e1 * 0.8))), (s(xa), s(gy)), (s(xb), s(gy)), (s(xb), s(Y(e1 * 0.8)))], fill=col)
        elif kind == 'dome':
            d.pieslice([s(xa), s(Y(e1) ), s(xb), s(gy + (gy - Y(e1)))], 180, 360, fill=col)
        elif kind == 'dish':
            d.line([s(X(a)), s(gy), s(X(a)), s(Y(e1 * 0.5))], fill=col, width=s(3))
            d.ellipse([s(xa), s(Y(e1)), s(xb), s(Y(e1 * 0.45))], fill=col)
        elif kind == 'lander':
            d.polygon([(s(xa), s(gy)), (s(xb), s(gy)), (s(X(a) + hw * 0.5 / AZ * w / 2), s(Y(e1))), (s(X(a) - hw * 0.5 / AZ * w / 2), s(Y(e1)))], fill=col)
        elif kind == 'board' or kind == 'score':
            d.rectangle([s(xa), s(Y(e1)), s(xb), s(Y(e0))], fill=col)
            d.line([s(X(a)), s(Y(e0)), s(X(a)), s(gy)], fill=(110, 114, 140), width=s(2))
        elif kind == 'eye':
            d.rectangle([s(X(-8)), s(Y(e1)), s(X(8)), s(gy)], fill=col)
        else:
            d.rectangle([s(xa), s(Y(e1)), s(xb), s(gy)], fill=col)
    rr(d, (x0 + 10, y0 + 10, x0 + 10 + d.textlength(label, font=font('sb', 17)) / S + 20, y0 + 38), 5, fill=YEL if plan else (200, 204, 225))
    text(d, (x0 + 20, y0 + 24), label, font('sb', 17), (20, 18, 30), anchor='lm')


sk_y = 1030
skyline(40, sk_y, 1600, 230, False, 'SKYLINE FROM THE PLATE, TODAY')
skyline(40, sk_y + 250, 1600, 230, True, 'SKYLINE FROM THE PLATE, PLAN (moved props in red)')
d = ImageDraw.Draw(img)
text(d, (40, sk_y + 500), 'Each prop drawn at its true angle left-right and its true height as seen from the plate, worked out from its spot in the code. The stands and the fence will hide the lowest bits.', font('ssb', 17), MUTED)

notes = [
    'Pitch sightline: everything within 8° of center stays dark, still and low. The batter\'s eye lives here (center field A or B). Nothing tall, bright or moving.',
    'Move 1: the Zapp Cola can, from 10° left of center into Zapp Cola Cove (48° right, 250 m). Today it is 41 m wide, so it pokes into the sightline. In the Cove the Cola sits in its own cove.',
    'Moves 2 and 3: dish 1 and dome C, from just right of center to the Moon Base on the left. They also crowd the sightline, and on the right they sit on the lava edge.',
    'L, the lander: stays at 4.6° left, inside the sightline. It is only 15 m tall at 343 m, below the batter\'s eye line. Its work lights dim while a pitch is live.',
    'Launch Row: the rocket is the one tall thing on the left skyline, with the big board in front. Moon Base: domes and dishes in one group, with a lit path between them.',
    'Air lanes: the 3 air props from item 102 fly on these two arcs, outside the sightline, so they are hittable and never cross the pitch.',
    'Towers stay where they are (24° and 58°). Cool bounces stay: every prop keeps its hit box and its call.',
    'Check: the scoreboard sits 9° right and high. I left it, but it should not animate while a pitch is live. Also whether the 5 old code-built domes are still drawn.',
]
notes_panel(img, 1700, 110, 710, ('116', 'OUTSIDE THE PARK'), ['LAYOUT PLAN'],
            'Zones with a purpose: a dark sightline in the middle, the rocket\'s Launch Row on the left, the Moon Base past it, Zapp Cola Cove on the right. Three props move.',
            'PLAN FOR OK', notes)
finish(img, OUT, W, H)
print('ok')
