import sys, math
sys.path.insert(0, '/home/claude/work/scripts')
from kit import *

SRC = '/home/claude/moonshot-mayhem/port/look/pc_63_props_from_the_plate.jpg'
OUT = sys.argv[1]
K = 3  # work scale over the 1280x720 still


def lamp_bank(w, h, lit=True, cols=6, rows=4):
    """Flat lamp bank (head) incl. catwalk, at work scale. Returns (art, glow_mask)."""
    W_, H_ = int(w * K), int(h * K)
    pad = int(14 * K)
    art = Image.new('RGBA', (W_ + 2 * pad, H_ + 2 * pad + int(26 * K)), (0, 0, 0, 0))
    gm = Image.new('L', art.size, 0)
    d = ImageDraw.Draw(art)
    g = ImageDraw.Draw(gm)
    x0, y0 = pad, pad
    # hood / visor strip
    d.rectangle([x0 - 3 * K, y0 - 5 * K, x0 + W_ + 3 * K, y0], fill=(30, 33, 44))
    # frame and back plate
    d.rectangle([x0, y0, x0 + W_, y0 + H_], fill=(46, 50, 64))
    d.rectangle([x0 + 2 * K, y0 + 2 * K, x0 + W_ - 2 * K, y0 + H_ - 2 * K], fill=(22, 24, 32))
    d.line([x0, y0, x0 + W_, y0], fill=(120, 126, 150), width=int(1.5 * K))
    cw = (W_ - 4 * K) / cols
    ch = (H_ - 4 * K) / rows
    r = min(cw, ch) * 0.43
    for i in range(cols):
        for j in range(rows):
            cx = x0 + 2 * K + cw * (i + .5)
            cy = y0 + 2 * K + ch * (j + .5)
            d.ellipse([cx - r * 1.08, cy - r * 1.08, cx + r * 1.08, cy + r * 1.08], fill=(12, 12, 16))
            if lit:
                steps = 12
                for k in range(steps, 0, -1):
                    t = k / steps
                    col = lin((255, 254, 246), (255, 205, 130), t ** 1.6)
                    rr_ = r * t
                    d.ellipse([cx - rr_, cy - rr_, cx + rr_, cy + rr_], fill=col)
                g.ellipse([cx - r, cy - r, cx + r, cy + r], fill=255)
            else:
                d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(48, 50, 58))
                d.ellipse([cx - r * .55, cy - r * .7, cx - r * .05, cy - r * .3], fill=(86, 90, 104))
            # small visor lip over each lamp
            d.arc([cx - r * 1.1, cy - r * 1.1, cx + r * 1.1, cy + r * 1.1], 200, 340, fill=(70, 74, 90), width=max(1, int(.8 * K)))
    # catwalk + railing under the bank
    cy0 = y0 + H_ + 3 * K
    d.rectangle([x0 - 4 * K, cy0, x0 + W_ + 4 * K, cy0 + 3 * K], fill=(58, 62, 78))
    for i in range(9):
        px = x0 - 4 * K + i * (W_ + 8 * K) / 8
        d.line([px, cy0, px, cy0 - 7 * K], fill=(80, 86, 104), width=int(1 * K))
    d.line([x0 - 4 * K, cy0 - 7 * K, x0 + W_ + 4 * K, cy0 - 7 * K], fill=(96, 102, 120), width=int(1 * K))
    # red beacon on top
    bx = x0 + W_ / 2
    d.line([bx, y0 - 5 * K, bx, y0 - 11 * K], fill=(60, 64, 80), width=int(1 * K))
    d.ellipse([bx - 2 * K, y0 - 14 * K, bx + 2 * K, y0 - 10 * K], fill=(255, 40, 40))
    g.ellipse([bx - 2 * K, y0 - 14 * K, bx + 2 * K, y0 - 10 * K], fill=120)
    return art, gm


def mast(d, top_c, top_w, base_c, base_w):
    """Tapered steel lattice mast from head to roofline (work scale coords in still px)."""
    (tx, ty), (bx, by) = top_c, base_c
    lt, rt = (tx - top_w / 2, ty), (tx + top_w / 2, ty)
    lb, rb = (bx - base_w / 2, by), (bx + base_w / 2, by)
    P = lambda p: (p[0] * K, p[1] * K)
    steel = (52, 56, 70)
    hi = (110, 116, 138)
    d.polygon([P(lt), P(rt), P(rb), P(lb)], fill=(24, 26, 34, 150))
    d.line([P(lt), P(lb)], fill=hi, width=int(1.6 * K))
    d.line([P(rt), P(rb)], fill=steel, width=int(1.6 * K))
    n = 9
    for i in range(n):
        t0, t1 = i / n, (i + 1) / n
        a = (lt[0] + (lb[0] - lt[0]) * t0, lt[1] + (lb[1] - lt[1]) * t0)
        b = (rt[0] + (rb[0] - rt[0]) * t1, rt[1] + (rb[1] - rt[1]) * t1)
        c = (rt[0] + (rb[0] - rt[0]) * t0, rt[1] + (rb[1] - rt[1]) * t0)
        e = (lt[0] + (lb[0] - lt[0]) * t1, lt[1] + (lb[1] - lt[1]) * t1)
        d.line([P(a), P(b)], fill=steel, width=int(.9 * K))
        d.line([P(c), P(e)], fill=steel, width=int(.9 * K))
        d.line([P(a), P(c)], fill=hi, width=int(.7 * K))
    # ladder cage on one leg
    for i in range(14):
        t = i / 14
        x = lt[0] + (lb[0] - lt[0]) * t + 3
        y = lt[1] + (lb[1] - lt[1]) * t
        d.line([P((x, y)), P((x + 3, y))], fill=(90, 96, 116), width=int(.6 * K))


def paint(lit=True):
    base = Image.open(SRC).convert('RGBA').resize((1280 * K, 720 * K), Image.LANCZOS)
    d = ImageDraw.Draw(base)
    heads = [  # (center, w, h, angle, mast top width, mast base center, base width)
        ((457, 168), 124, 82, 4, 28, (452, 300), 46),
        ((972, 140), 132, 88, -12, 30, (978, 300), 50),
        ((22, 38), 120, 80, -14, 26, (40, 200), 44),
    ]
    glow_total = Image.new('L', base.size, 0)
    # masts first (behind heads); they run down behind the props, so draw only above the roofline band
    for (c, w, h, a, mw, mb, mbw) in heads:
        mast(d, (c[0], c[1] + h * .45), mw, mb, mbw)
    # re-lay the props that sit in front of the masts (rocket body, MOONSHOT board, comets sign) from the source
    src = Image.open(SRC).convert('RGBA').resize((1280 * K, 720 * K), Image.LANCZOS)
    for box in [(388, 196, 432, 300), (472, 196, 515, 300), (405, 280, 520, 330), (918, 258, 1032, 335)]:
        crop = src.crop(tuple(v * K for v in box))
        base.alpha_composite(crop, (box[0] * K, box[1] * K))
    for (c, w, h, a, mw, mb, mbw) in heads:
        art, gm = lamp_bank(w, h, lit)
        art = art.rotate(a, resample=Image.BICUBIC, expand=True)
        gm = gm.rotate(a, resample=Image.BICUBIC, expand=True)
        ox, oy = int(c[0] * K - art.width / 2), int(c[1] * K - art.height / 2 + 10 * K)
        base.alpha_composite(art, (ox, oy))
        glow_total.paste(ImageChops.lighter(glow_total.crop((ox, oy, ox + gm.width, oy + gm.height)), gm), (ox, oy))
    if lit:
        # bloom: tight core + wide halo, warm white; plus short horizontal streaks (two sprites per bank)
        core = glow_total.filter(ImageFilter.GaussianBlur(4 * K))
        halo = glow_total.filter(ImageFilter.GaussianBlur(22 * K))
        streak = glow_total.resize((glow_total.width // 40, glow_total.height), Image.BILINEAR).resize(glow_total.size, Image.BILINEAR)
        streak = streak.filter(ImageFilter.GaussianBlur(1.5 * K)).point(lambda v: min(255, v * 2))
        for m, col, k in [(halo, (255, 214, 150), 1.6), (core, (255, 246, 220), 1.4), (streak, (255, 240, 210), 0.55)]:
            lay = Image.new('RGBA', base.size, col + (255,))
            lay.putalpha(m.point(lambda v, k=k: min(255, int(v * k))))
            rgb = Image.composite(lay, Image.new('RGBA', base.size, (0, 0, 0, 255)), lay.split()[3]).convert('RGB')
            base = Image.merge('RGBA', (*ImageChops.screen(base.convert('RGB'), rgb).split(), base.split()[3]))
    return base.resize((1600, 900), Image.LANCZOS)


lit = paint(True)
out_ = paint(False)
today = Image.open(SRC).convert('RGBA').resize((1600, 900), Image.LANCZOS)

W, H = 2460, 1500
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
text(d, (840, 48), 'PAINT-OVER on the real park (web build still pc_63, from the plate). The tower art is drawn by hand; the lane builds the real thing.', font('sb', 19), (255, 190, 190), anchor='mm')
put(lit, 40, 90, 1600, 900, 'TARGET: LIGHTS ON')
# detail crops: today vs target, same framing round the right-center tower
box = (1080, 60, 1360, 360)  # in 1600x900 space
put(today.crop(box), 40, 1040, 380, 407, 'TODAY', 'Toy-like: 12 flat discs on a blue tray')
put(lit.crop(box), 440, 1040, 380, 407, 'TARGET')
put(out_.crop(box), 840, 1040, 380, 407, 'LIGHTS OUT', 'Same tower when a show shorts the park', col=CYAN)
# small elevation key
ex, ey = 1250, 1050
d = ImageDraw.Draw(img)
text(d, (ex, ey), 'TOWER, FRONT VIEW (to scale-ish)', font('sb', 18), CYAN)
art, _ = lamp_bank(64, 42, True)
art = art.resize((art.width * S // K * 2, art.height * S // K * 2), Image.LANCZOS)
img.alpha_composite(art, (s(ex + 40), s(ey + 30)))
d = ImageDraw.Draw(img)
mx = ex + 40 + (art.width / S) / 2
d.polygon([(s(mx - 16), s(ey + 150)), (s(mx + 16), s(ey + 150)), (s(mx + 34), s(ey + 420)), (s(mx - 34), s(ey + 420))], outline=(110, 116, 138), width=s(2))
for i in range(8):
    y1 = ey + 150 + i * 34
    y2 = y1 + 34
    t1, t2 = (y1 - ey - 150) / 270, (y2 - ey - 150) / 270
    d.line([s(mx - 16 - 18 * t1), s(y1), s(mx + 16 + 18 * t2), s(y2)], fill=(80, 86, 110), width=s(1.5))
    d.line([s(mx + 16 + 18 * t1), s(y1), s(mx - 16 - 18 * t2), s(y2)], fill=(80, 86, 110), width=s(1.5))
lab = font('ssb', 17)
for y_, t in [(ey + 40, 'Hood + red beacon'), (ey + 75, 'Lamp bank: 6 x 4, white-hot cores'), (ey + 132, 'Catwalk + rail'), (ey + 260, 'Tapered steel lattice, ladder cage'), (ey + 410, 'Base hidden behind the stands roof')]:
    text(d, (ex + 230, y_), t, lab, (210, 212, 232))
    d.line([s(ex + 222), s(y_ + 10), s(ex + 180), s(y_ + 10)], fill=(90, 96, 130), width=s(1))

notes = [
    'Believable tower: a dark steel lattice mast that tapers, a ladder cage, a catwalk under the lamps, a hood on top and a red beacon. Gunmetal, not toy blue, so it sits in the park instead of on it.',
    'Lamp banks that read bright: 24 lamps per bank (6 x 4), each a white-hot core going warm at the rim inside a dark housing. The bright core is in the texture (emissive), so it reads even with bloom off.',
    'Glare that works on a phone: one camera-facing halo sprite per bank plus one short horizontal streak, both additive and faded by distance. No full-screen lens flare, no ghosts across the frame.',
    'Glare stays out of the hitter\'s way: the towers stand at 24 and 58 degrees, outside the pitch window, and the halo fades when a tower is behind the ball in a show camera.',
    'LIGHTS OUT state: lamps go to dark glass, only the beacon stays on. The same lamp mesh, swapped material, so the short-out show has a real thing to kill.',
    'The light pools on the field and stands come from the tower spots (baked or light probes), so the park looks lit by these four heads.',
    'Real-shot check after the build: batting cam, wide, the high homer cam and the night glow, the four stills item 101 asks for.',
]
notes_panel(img, 1700, 110, 710, ('101', 'LIGHT TOWERS'), ['LIGHT TOWERS', '+ LIGHTS'],
            'A look target for the towers, painted over the real park from the plate. For his OK before SHOWS builds it.',
            'MOCK FOR OK', notes)
finish(img, OUT, W, H)
lit.convert('RGB').save(OUT.replace('.jpg', '_full.jpg'), quality=90)
print('ok')
