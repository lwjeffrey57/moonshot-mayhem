"""Small drawing kit for the duet look mocks (Pillow only)."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
import math

F = '/home/claude/work/fonts/'
S = 2  # supersample factor

def font(name, size):
    path = {'russo': 'RussoOne-Regular.ttf', 'sb': 'SairaCondensed-Bold.ttf',
            'ssb': 'SairaCondensed-SemiBold.ttf', 'sm': 'SairaCondensed-Medium.ttf'}[name]
    return ImageFont.truetype(F + path, int(size * S))

# palette measured off UI v1 page 39
BG = (11, 10, 26)
BG2 = (14, 12, 33)
PANEL = (21, 25, 54)
PANEL2 = (26, 31, 66)
LINE = (44, 52, 98)
YEL = (255, 212, 59)
CYAN = (111, 227, 240)
TXT = (237, 238, 247)
MUTED = (139, 143, 176)
DIM = (92, 96, 130)
RAR = {  # rarity colors (common/rare/epic/legendary/mythic), as on the reveal-card rarity strip
    'COMMON': (176, 184, 200), 'RARE': (64, 156, 255), 'EPIC': (176, 92, 255),
    'LEGENDARY': (255, 184, 40), 'MYTHIC': (255, 92, 200)}


def canvas(w, h, color=BG):
    return Image.new('RGBA', (w * S, h * S), color + (255,))


def s(v):
    return int(round(v * S))


def rr(d, box, r, fill=None, outline=None, width=1):
    d.rounded_rectangle([s(box[0]), s(box[1]), s(box[2]), s(box[3])], radius=s(r), fill=fill,
                        outline=outline, width=s(width) if outline else 0)


def text(d, xy, t, f, fill=TXT, anchor='la', stroke=0, stroke_fill=(0, 0, 0)):
    d.text((s(xy[0]), s(xy[1])), t, font=f, fill=fill, anchor=anchor,
           stroke_width=s(stroke), stroke_fill=stroke_fill)


def italic_text(img, xy, t, f, fill=TXT, shear=0.2, anchor='la', stroke=0, stroke_fill=(0, 0, 0), shadow=None):
    """Draw sheared (italic) text, like the UI v1 display titles."""
    tmp = Image.new('RGBA', (1, 1))
    bb = ImageDraw.Draw(tmp).textbbox((0, 0), t, font=f, stroke_width=s(stroke))
    w, h = bb[2] - bb[0] + int(abs(shear) * (bb[3]) ) + s(20), bb[3] + s(20)
    layer = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    ld.text((s(10) - bb[0] + int(abs(shear) * bb[3]), s(10)), t, font=f, fill=fill,
            stroke_width=s(stroke), stroke_fill=stroke_fill)
    layer = layer.transform(layer.size, Image.AFFINE, (1, shear, -shear * h, 0, 1, 0), Image.BICUBIC)
    x, y = s(xy[0]), s(xy[1])
    if anchor[0] == 'm':
        x -= w // 2
    elif anchor[0] == 'r':
        x -= w
    if shadow:
        sh = Image.new('RGBA', layer.size, (0, 0, 0, 0))
        sh.paste(shadow, mask=layer.split()[3])
        img.alpha_composite(sh, (x + s(3), y - s(10) + s(4)))
    img.alpha_composite(layer, (x, y - s(10)))
    return w / S


def glow(img, box_fn, color, radius, alpha=255):
    """Draw a soft glow: box_fn(draw) draws the shape in white on a mask."""
    m = Image.new('L', img.size, 0)
    box_fn(ImageDraw.Draw(m))
    m = m.filter(ImageFilter.GaussianBlur(s(radius)))
    c = Image.new('RGBA', img.size, color + (0,))
    c.putalpha(m.point(lambda v: v * alpha // 255))
    img.alpha_composite(c)


def vgrad(w, h, top, bottom):
    g = Image.new('RGBA', (w, h))
    px = g.load()
    for y in range(h):
        t = y / max(1, h - 1)
        c = tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(len(top)))
        for x in range(w):
            px[x, y] = c if len(c) == 4 else c + (255,)
    return g


def lin(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def finish(img, path, w, h, quality=90):
    out = img.convert('RGB').resize((w, h), Image.LANCZOS)
    out.save(path, quality=quality, optimize=True)
    return out


def wrap(d, t, f, maxw):
    words, lines, cur = t.split(), [], ''
    for wd in words:
        trial = (cur + ' ' + wd).strip()
        if d.textlength(trial, font=f) <= s(maxw):
            cur = trial
        else:
            lines.append(cur)
            cur = wd
    if cur:
        lines.append(cur)
    return lines


def para(d, xy, t, f, maxw, fill=TXT, lh=1.35):
    x, y = xy
    for ln in wrap(d, t, f, maxw):
        text(d, (x, y), ln, f, fill)
        y += f.size / S * lh
    return y


def notes_panel(img, x, y, w, header, title_lines, sub, chip, notes, kicker_color=YEL):
    """The right-hand build-notes column, laid out like UI v1 pages."""
    d = ImageDraw.Draw(img)
    text(d, (x, y), header[0], font('sb', 22), YEL)
    hx = x + d.textlength(header[0], font=font('sb', 22)) / S + 14
    text(d, (hx, y), '·  ' + header[1], font('sb', 22), CYAN)
    y += 44
    for ln in title_lines:
        italic_text(img, (x, y), ln, font('russo', 50), TXT, shear=0.18, shadow=(0, 0, 0, 160))
        y += 58
    y += 10
    y = para(d, (x, y), sub, font('ssb', 25), w, (215, 218, 238), 1.3) + 14
    if chip:
        cw = d.textlength(chip, font=font('sb', 19)) / S + 32
        rr(d, (x, y, x + cw, y + 40), 6, fill=YEL)
        text(d, (x + cw / 2, y + 20), chip, font('sb', 19), (20, 18, 30), anchor='mm')
        y += 62
    d.line([s(x), s(y), s(x + w), s(y)], fill=(40, 62, 90), width=s(2))
    y += 26
    text(d, (x, y), 'BUILD NOTES', font('sb', 20), CYAN)
    y += 42
    fn = font('ssb', 21)
    for n in notes:
        d.rectangle([s(x), s(y + 9), s(x + 8), s(y + 15)], fill=YEL)
        y = para(d, (x + 22, y), n, fn, w - 22, (222, 224, 240), 1.32) + 9
    return y
