import sys, math, random
sys.path.insert(0, '/home/claude/work/scripts')
from kit import *

LOOK = '/home/claude/moonshot-mayhem/port/look/'
OUTDIR = sys.argv[1]
K = 3
LW, LH = 2400, 1100        # layer: u 0..1 -> 0..LW, v -0.1..1.0 -> 0..LH
V0 = 0.1


def L(u, v):
    return (u * LW, (v + V0) * 1000)


def tri_facets(d, rnd, u0, u1, cols, rows, base, jitter=0.45, edge=(95, 95, 150, 70), skip=None):
    pts = {}
    for i in range(cols + 1):
        for j in range(rows + 1):
            u = u0 + (u1 - u0) * i / cols
            v = -0.12 + 1.14 * j / rows
            if 0 < i < cols:
                u += (rnd.random() - 0.5) * jitter * (u1 - u0) / cols
            if 0 < j < rows:
                v += (rnd.random() - 0.5) * jitter * 1.14 / rows
            pts[i, j] = L(u, v)
    for i in range(cols):
        for j in range(rows):
            a, b, c, e = pts[i, j], pts[i + 1, j], pts[i + 1, j + 1], pts[i, j + 1]
            for t in ((a, b, c), (a, c, e)) if rnd.random() < 0.5 else ((a, b, e), (b, c, e)):
                cx = sum(p[0] for p in t) / 3 / LW
                cy = sum(p[1] for p in t) / 3 / 1000 - V0
                side_ = abs(cx - 0.5) > 0.18
                k = rnd.randint(-7, 22) if side_ else rnd.randint(-4, 7)
                col = (base[0] + k, base[1] + k, base[2] + k + rnd.randint(0, 6))
                # darker low down, a touch lighter up top where tower light falls
                f = max(0, 0.6 - cy) * 18
                col = tuple(max(0, min(255, int(c_ + f))) for c_ in col)
                d.polygon(t, fill=col + (255,))
                quiet = 0.36 < cx < 0.64 and cy > 0.35
                if rnd.random() < (0.12 if quiet else 0.55):
                    q = rnd.randrange(3)
                    d.line([t[q], t[(q + 1) % 3]], fill=edge if not quiet else edge[:3] + (30,), width=3)


def top_edge(rnd):
    # jagged cliff top: bigger peaks at the sides, a calm, lower line through the middle
    pts = []
    n = 44
    for i in range(n + 1):
        u = i / n
        side = abs(u - 0.5) * 2
        peak = -0.1 * side ** 1.2 + 0.03 * (1 - side)
        v = peak + (rnd.random() - 0.5) * (0.09 * side + 0.012)
        pts.append(L(u, v))
    return pts


def layer_A():
    rnd = random.Random(7)
    lay = Image.new('RGBA', (LW, LH), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    # facets
    tri_facets(d, rnd, 0, 1, 30, 12, (13, 12, 22), edge=(120, 120, 185, 130))
    # glassy glints on the side buttresses only (the middle stays matte)
    gl = Image.new('RGBA', (LW, LH), (0, 0, 0, 0))
    gd = ImageDraw.Draw(gl)
    for k in range(26):
        u = rnd.choice([rnd.uniform(0.02, 0.3), rnd.uniform(0.7, 0.98)])
        v = rnd.uniform(0.0, 0.7)
        x, y = L(u, v)
        ln = rnd.uniform(40, 120)
        gd.line([x, y, x + ln * 0.5, y + ln], fill=(150, 150, 220, 80), width=4)
    gl = gl.filter(ImageFilter.GaussianBlur(3))
    lay.alpha_composite(gl)
    # lava seams in the outer edges only, dim and steady
    sm = Image.new('RGBA', (LW, LH), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sm)
    for side in (0, 1):
        for k in range(3):
            u = (rnd.uniform(0.02, 0.11) if side == 0 else rnd.uniform(0.89, 0.98))
            v = rnd.uniform(0.05, 0.3)
            pts = [L(u, v)]
            for s_ in range(7):
                u += rnd.uniform(-0.012, 0.012)
                v += rnd.uniform(0.06, 0.11)
                pts.append(L(u, v))
            sd.line(pts, fill=(255, 120, 40, 255), width=5, joint='curve')
    glow_ = sm.filter(ImageFilter.GaussianBlur(14))
    a = glow_.split()[3].point(lambda p: p * 0.55)
    glow_.putalpha(a)
    lay.alpha_composite(glow_)
    core = sm.copy()
    core.putalpha(sm.split()[3].point(lambda p: p * 0.75))
    lay.alpha_composite(core)
    # ambient occlusion at the foot
    ao = Image.new('L', (LW, LH), 0)
    ImageDraw.Draw(ao).rectangle([0, L(0, 0.8)[1], LW, LH], fill=150)
    ao = ao.filter(ImageFilter.GaussianBlur(40))
    blk = Image.new('RGBA', (LW, LH), (0, 0, 0, 255))
    blk.putalpha(ao)
    lay.alpha_composite(blk)
    # shape mask
    m = Image.new('L', (LW, LH), 0)
    top = top_edge(rnd)
    ImageDraw.Draw(m).polygon(top + [L(1, 1.0), L(0, 1.0)], fill=255)
    m = m.filter(ImageFilter.GaussianBlur(1.2))
    # rim light along the top edge
    rim = Image.new('RGBA', (LW, LH), (0, 0, 0, 0))
    ImageDraw.Draw(rim).line(top, fill=(160, 160, 220, 210), width=7)
    rim = rim.filter(ImageFilter.GaussianBlur(2))
    lay.alpha_composite(rim)
    lay.putalpha(ImageChops.multiply(lay.split()[3], m))
    return lay


def layer_B():
    rnd = random.Random(5)
    lay = Image.new('RGBA', (LW, LH), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    hz = 0.42
    # sky: deep black with a few faint stars
    for y in range(int(L(0, -0.1)[1]), int(L(0, hz)[1]) + 1):
        t = y / L(0, hz)[1]
        d.line([0, y, LW, y], fill=lin((2, 2, 8), (10, 10, 22), t) + (255,))
    for k in range(110):
        x, y = rnd.uniform(0, LW), rnd.uniform(0, L(0, hz)[1] - 40)
        r = rnd.choice([1.5, 2, 2.5])
        d.ellipse([x - r, y - r, x + r, y + r], fill=(200, 205, 230, rnd.randint(60, 140)))
    # far crater rim, dark (night side), low
    pts = [L(0, hz + 0.02)]
    u = 0
    while u < 1:
        u += rnd.uniform(0.02, 0.05)
        pts.append(L(min(u, 1), hz - rnd.uniform(0.0, 0.07)))
    pts += [L(1, hz + 0.1), L(0, hz + 0.1)]
    d.polygon(pts, fill=(38, 40, 54, 255))
    d.line(pts[:-2], fill=(84, 86, 112, 255), width=4)
    # ground plane
    y0 = int(L(0, hz + 0.02)[1])
    for y in range(y0, LH):
        t = (y - y0) / (LH - y0)
        d.line([0, y, LW, y], fill=lin((30, 30, 42), (12, 12, 20), t) + (255,))
    # faint crater rims on the ground, fewer in the middle
    for k in range(40):
        u = rnd.random()
        if 0.33 < u < 0.67 and rnd.random() < 0.8:
            continue
        v = rnd.uniform(hz + 0.06, 0.85)
        x, y = L(u, v)
        w = 20 + (v - hz) * 160
        d.ellipse([x - w, y - w * 0.22, x + w, y + w * 0.22], outline=(60, 60, 80, 150), width=3)
    # lander far off, 4.6 deg left of center (u ~ 0.21), tiny, work lights dimmed
    lx, ly = L(0.21, hz + 0.015)
    d.polygon([(lx - 40, ly), (lx + 40, ly), (lx + 26, ly - 46), (lx - 26, ly - 46)], fill=(70, 66, 60, 255))
    d.line([lx - 34, ly, lx - 18, ly - 16], fill=(70, 66, 60, 255), width=6)
    d.line([lx + 34, ly, lx + 18, ly - 16], fill=(70, 66, 60, 255), width=6)
    gl = Image.new('RGBA', (LW, LH), (0, 0, 0, 0))
    gd = ImageDraw.Draw(gl)
    for dx in (-60, 60):
        gd.line([lx + dx, ly, lx + dx, ly - 46], fill=(60, 60, 70, 255), width=3)
        gd.ellipse([lx + dx - 7, ly - 53, lx + dx + 7, ly - 39], fill=(255, 196, 120, 170))
    gl2 = gl.filter(ImageFilter.GaussianBlur(10))
    lay.alpha_composite(gl2)
    lay.alpha_composite(gl)
    # low boulders at both sides
    for side in (0, 1):
        for k in range(7):
            u = rnd.uniform(0.05, 0.3) if side == 0 else rnd.uniform(0.7, 0.95)
            v = rnd.uniform(0.62, 0.86)
            x, y = L(u, v)
            w = rnd.uniform(40, 90) * (0.6 + v)
            d.chord([x - w, y - w * 0.7, x + w, y + w * 0.5], 180, 360, fill=(26, 26, 36, 255))
            d.arc([x - w, y - w * 0.7, x + w, y + w * 0.5], 200, 300, fill=(96, 96, 124, 255), width=4)
    # a parked rover on the right, small and dark
    rx, ry = L(0.8, 0.6)
    d.rectangle([rx - 100, ry - 68, rx + 100, ry - 16], fill=(44, 48, 66, 255))
    d.line([rx - 100, ry - 68, rx + 100, ry - 68], fill=(110, 114, 140, 255), width=4)
    d.rectangle([rx - 60, ry - 104, rx + 20, ry - 68], fill=(44, 48, 66, 255))
    d.line([rx + 40, ry - 68, rx + 70, ry - 150], fill=(90, 94, 120, 255), width=5)
    d.ellipse([rx + 52, ry - 172, rx + 92, ry - 140], outline=(120, 124, 150, 255), width=5)
    for wx in (-76, -20, 40, 80):
        d.ellipse([rx + wx - 24, ry - 32, rx + wx + 24, ry + 16], fill=(18, 18, 26, 255), outline=(80, 80, 100, 255), width=3)
    d.ellipse([rx + 8, ry - 100, rx + 20, ry - 88], fill=(255, 150, 70, 200))
    # league pennants on poles at the outer edges
    for u in (0.07, 0.93):
        px_, py_ = L(u, 0.86)
        sg = 1 if u < 0.5 else -1
        d.line([px_, py_, px_, py_ - 420], fill=(110, 114, 140, 255), width=8)
        d.polygon([(px_, py_ - 420), (px_ + sg * 130, py_ - 380), (px_, py_ - 340)], fill=(44, 62, 140, 255))
        d.line([px_, py_ - 420, px_ + sg * 130, py_ - 380], fill=(236, 120, 40, 255), width=5)
    # notch side walls with orange trim, and the low base wall
    for u0, u1, tu in ((0, 0.035, 0.035), (0.965, 1, 0.965)):
        d.rectangle([*L(u0, -0.1), *L(u1, 1.0)], fill=(20, 24, 54, 255))
        d.line([*L(tu, -0.1), *L(tu, 1.0)], fill=(236, 120, 40, 255), width=6)
    d.rectangle([*L(0, 0.88), *L(1, 1.0)], fill=(14, 16, 34, 255))
    d.line([*L(0, 0.88), *L(1, 0.88)], fill=(236, 120, 40, 255), width=5)
    return lay


def paint(src, box, lay, protect=None):
    """box = (xl, yt, xr, yb) of the batter's eye in the still; the layer's v range -0.1..1 maps onto it."""
    base = Image.open(LOOK + src).convert('RGBA')
    W0, H0 = base.size
    big = base.resize((W0 * K, H0 * K), Image.LANCZOS)
    xl, yt, xr, yb = box
    top = yt - V0 * (yb - yt)
    w, h = int((xr - xl) * K), int((yb - top) * K)
    big.alpha_composite(lay.resize((w, h), Image.LANCZOS), (int(xl * K), int(top * K)))
    if protect:  # re-lay what stands in front (the pitcher) from the original
        px0, py0, px1, py1 = protect
        crop = base.crop(protect)
        m = Image.new('L', crop.size, 0)
        cp, mp = crop.load(), m.load()
        for yy in range(crop.size[1]):
            for xx in range(crop.size[0]):
                r, g, b, _ = cp[xx, yy]
                if (r + g + b) / 3 > 62 and not (b > r + 30):
                    mp[xx, yy] = 255
        m = m.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(0.6))
        cb = crop.resize((crop.size[0] * K, crop.size[1] * K), Image.LANCZOS)
        mb = m.resize(cb.size, Image.LANCZOS)
        big.paste(cb, (px0 * K, py0 * K), mb)
    return big.resize((W0, H0), Image.LANCZOS), big


EYE63 = (600, 387, 806, 472)
EYE03 = (508, 213, 772, 330)
PROT03 = (626, 304, 654, 334)
CROP03 = (400, 160, 900, 420)
WIN03 = (598, 262, 700, 332)


def dashed_rect(d, box, col, w=2.5, dash=10):
    x0, y0, x1, y1 = box
    for (a, b) in (((x0, y0), (x1, y0)), ((x1, y0), (x1, y1)), ((x1, y1), (x0, y1)), ((x0, y1), (x0, y0))):
        L_ = math.hypot(b[0] - a[0], b[1] - a[1])
        n = int(L_ // dash)
        for i in range(0, n, 2):
            t0, t1 = i / n, min(1, (i + 1) / n)
            d.line([s(a[0] + (b[0] - a[0]) * t0), s(a[1] + (b[1] - a[1]) * t0), s(a[0] + (b[0] - a[0]) * t1), s(a[1] + (b[1] - a[1]) * t1)], fill=col, width=s(w))


def sheet(ver, lay, out):
    after63, _ = paint('pc_63_props_from_the_plate.jpg', EYE63, lay)
    after03, big03 = paint('pc_03_batting_ready_default_view.jpg', EYE03, lay, PROT03)
    today03 = Image.open(LOOK + 'pc_03_batting_ready_default_view.jpg').convert('RGBA')
    W, H = 2460, 1500
    img = canvas(W, H, BG)
    img.alpha_composite(vgrad(s(W), s(H), (16, 14, 38, 255), (8, 8, 20, 255)))
    d = ImageDraw.Draw(img)

    def put(im, x, y, w, h, label, col=YEL):
        img.alpha_composite(im.resize((s(w), s(h)), Image.LANCZOS), (s(x), s(y)))
        dd = ImageDraw.Draw(img)
        dd.rectangle([s(x), s(y), s(x + w), s(y + h)], outline=(60, 66, 110), width=s(2))
        tw = dd.textlength(label, font=font('sb', 20)) / S + 24
        rr(dd, (x + 12, y + 12, x + 12 + tw, y + 44), 6, fill=col)
        text(dd, (x + 24, y + 28), label, font('sb', 20), (20, 18, 30), anchor='lm')

    rr(d, (40, 30, 1640, 66), 8, fill=(40, 20, 24), outline=(255, 110, 110), width=2)
    text(d, (840, 48), 'PAINT-OVER on the real park (web build stills pc_63 and pc_03). The rock and the view are drawn by hand.', font('sb', 19), (255, 190, 190), anchor='mm')
    put(after63, 40, 90, 1600, 900, 'TARGET ' + ver[0] + ', FROM THE PLATE')
    cw, ch = 790, int(790 * (CROP03[3] - CROP03[1]) / (CROP03[2] - CROP03[0]))
    yb = 1030
    put(today03.crop(CROP03), 40, yb, cw, ch, 'TODAY, BATTING VIEW', (200, 204, 225))
    put(after03.crop(CROP03), 850, yb, cw, ch, ver[0] + ', BATTING VIEW')
    d = ImageDraw.Draw(img)
    sx = cw / (CROP03[2] - CROP03[0])
    for ox in (40, 850):
        bx = (ox + (WIN03[0] - CROP03[0]) * sx, yb + (WIN03[1] - CROP03[1]) * sx,
              ox + (WIN03[2] - CROP03[0]) * sx, yb + (WIN03[3] - CROP03[1]) * sx)
        dashed_rect(d, bx, CYAN)
        text(d, (bx[0] + 6, bx[1] - 14), 'PITCH WINDOW', font('sb', 17), CYAN)
    text(d, (40, yb + ch + 12), 'The dashed box is where the ball leaves the pitcher\'s hand in the default batting view: it has to stay dark and still behind it.', font('ssb', 18), MUTED)
    notes_panel(img, 1700, 110, 710, ('116', 'CENTER FIELD, VERSION ' + ver[0]), [ver[1]], ver[2], 'MOCK FOR OK', ver[3])
    finish(img, out, W, H)
    after63.convert('RGB').save(out.replace('.jpg', '_full.jpg'), quality=90)


A = ('A', 'OBSIDIAN CLIFF',
     'A themed batter\'s eye: a wall of black volcanic glass in place of the blue panel. Same spot, same job.',
     ['A faceted cliff of dark volcanic glass, as wide as today\'s panel (8° each side of center). The top is a jagged rock line, higher at the sides, low and calm in the middle.',
      'Dark and matte in the middle, where the ball leaves the hand. Glassy glints only on the outer buttresses.',
      'Thin lava seams only at the two outer edges, dim and steady. No pulse or flicker, so nothing moves behind the pitch.',
      'A cool rim light along the top from the towers, so it reads as rock at night, not a flat black wall.',
      'It keeps today\'s bounce: the ball comes off the rock with the same "OFF THE BATTER\'S EYE!" call and its trophy. The hit shape stays as it is; the jagged top is art only.',
      'Real shots to check after the build: the default batting view, the HIGH and FAR cameras, and a homer that hits it.'])
B = ('B', 'OPEN VIEW',
     'No batter\'s eye: the stands open onto the lunar night beyond center field, decorated low and dark.',
     ['The blue panel goes. In its place, an opening in the stands, 8° each side of center, framed by navy walls with orange trim.',
      'Through it: black sky with a few faint stars, a dark crater rim on the horizon, dark ground. The night side of the Moon, so it stays darker than the field.',
      'Decor stays low and out of the middle: boulders at the sides, a small parked rover on the right, league pennants on the two poles, the lander far off with its work lights dimmed.',
      'The middle, where the ball leaves the hand, is left empty and dark.',
      'Choice for Jose: with no panel there is nothing to hit, so the "OFF THE BATTER\'S EYE!" bounce and its trophy go away, unless a low wall stays at the base. I drew a low base wall to keep it.',
      'Real shots to check after the build: the default batting view, the HIGH and FAR cameras, and a homer to dead center.'])
sheet(A, layer_A(), OUTDIR + '/116_center_A_obsidian.jpg')
sheet(B, layer_B(), OUTDIR + '/116_center_B_open.jpg')
print('ok')
