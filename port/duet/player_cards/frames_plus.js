// Player card frames: adds DIAMOND and RUBY to the existing card-frame set
// (port/look/frames/gen.js) WITHOUT copying it. It loads gen.js's own drawing
// code, adds two tiers, and writes SVGs (render them to PNG with any SVG
// renderer; the mock used cairosvg). Fold the two tier entries into gen.js
// once the owner OKs them, so one script draws all seven.
//
// usage: node frames_plus.js <path to port/look/frames/gen.js> <out dir>
const fs = require('fs');
const vm = require('vm');
const [GEN, OUT] = process.argv.slice(2);

let src = fs.readFileSync(GEN, 'utf8');
src = src.replace(/^.*require\(.*\n/gm, '');          // gen.js loads playwright and fs; neither is needed here
src = src.slice(0, src.indexOf('(async () =>'));                  // drop the render loop
const ctx = { process: { argv: [] }, console };
vm.createContext(ctx);
vm.runInContext(src + '\n;this.T=T;this.INK=INK;this.api={defs,ring,corner,cornersAll,band,crest,star,svg};', ctx);
const { T, INK } = ctx;
const base = { ...ctx.api };

// The two rating tiers above Gold. Colors are the tier colors from
// port/TIERS_AND_OVERALLS.md (Diamond #8fe8ff/#2b7fd6, Ruby #ff4d6d/#8a0f2a).
T.diamond = { band: 34, a: '#2b7fd6', b: '#c8f6ff', chamfer: 22 };
T.ruby    = { band: 40, a: '#8a0f2a', b: '#ff4d6d', chamfer: 0 };
const ALL = ['bronze', 'silver', 'gold', 'moon', 'default', 'diamond', 'ruby'];

const extraDefs = `
  <linearGradient id="dia" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#c8f6ff"/><stop offset="1" stop-color="#58b8f0"/></linearGradient>
  <linearGradient id="rub" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb3c2"/><stop offset=".4" stop-color="#ff4d6d"/><stop offset="1" stop-color="#8a0f2a"/></linearGradient>`;

ctx.svg = (W, H, inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${ALL.map(t => base.defs(t, T[t])).join('')}${extraDefs}</defs>${inner}</svg>`;

// a cut stone seen from above: outer kite + table + facet lines
function brilliant(cx, cy, r, fill, line, sw) {
  const p = (a, rr) => [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
  const out = [0, 1, 2, 3, 4, 5, 6, 7].map(i => p(-Math.PI / 2 + i * Math.PI / 4, r));
  const tab = [0, 1, 2, 3, 4, 5, 6, 7].map(i => p(-Math.PI / 2 + i * Math.PI / 4 + Math.PI / 8, r * 0.52));
  const poly = (pts) => pts.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ',' + q[1].toFixed(1)).join('') + 'Z';
  const spokes = out.map((q, i) => `M${q[0].toFixed(1)},${q[1].toFixed(1)}L${tab[i][0].toFixed(1)},${tab[i][1].toFixed(1)}`).join('');
  return `<path d="${poly(out)}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>
    <path d="${poly(tab)} ${spokes}" fill="none" stroke="${line}" stroke-width="${sw * 0.45}" stroke-linejoin="round"/>
    <path d="M${(cx - r * 0.3).toFixed(1)},${(cy - r * 0.18).toFixed(1)} l${(r * 0.18).toFixed(1)},${(-r * 0.14).toFixed(1)}" stroke="#fff" stroke-width="${sw * 0.8}" stroke-linecap="round"/>`;
}

ctx.corner = (tier, s) => {
  const k = (v) => v * s;
  if (tier === 'diamond')
    return brilliant(k(40), k(40), k(30), 'url(#dia)', '#2b7fd6', k(5)) +
      `<g transform="translate(${k(86)},${k(16)})">${base.star(0, 0, k(8))}</g><g transform="translate(${k(16)},${k(86)})">${base.star(0, 0, k(8))}</g>`;
  if (tier === 'ruby')
    return `<rect x="${k(4)}" y="${k(4)}" width="${k(84)}" height="${k(84)}" rx="${k(14)}" fill="url(#ggold)" stroke="${INK}" stroke-width="${k(5)}"/>` +
      brilliant(k(46), k(46), k(32), 'url(#rub)', '#ffd0da', k(5));
  return base.corner(tier, s);
};

ctx.band = (tier, W, H, s) => {
  const t = T[tier], b = t.band * s, c = t.chamfer * s;
  let out = `<path d="${base.ring(W, H, b, c)}" fill-rule="evenodd" fill="url(#g${tier})" stroke="${INK}" stroke-width="${5 * s}"/>`;
  if (tier === 'diamond')
    out += `<path d="${base.ring(W, H, b * 0.5, c)}" fill="none" stroke="#ffffff" stroke-opacity=".9" stroke-width="${2.5 * s}" transform="translate(${b * 0.25},${b * 0.25}) scale(${(W - b * 0.5) / W},${(H - b * 0.5) / H})"/>`;
  if (tier === 'ruby')
    out += `<rect x="${b * 0.28}" y="${b * 0.28}" width="${W - b * 0.56}" height="${H - b * 0.56}" fill="none" stroke="#ffd23b" stroke-width="${4 * s}"/>
      <rect x="${b - 1.5 * s}" y="${b - 1.5 * s}" width="${W - 2 * b + 3 * s}" height="${H - 2 * b + 3 * s}" fill="none" stroke="#ffd23b" stroke-width="${2.5 * s}" stroke-opacity=".9"/>`;
  if (tier === 'diamond' || tier === 'ruby') return out;
  return base.band(tier, W, H, s);
};

ctx.crest = (tier, s, cx, top) => {
  const k = (v) => v * s, X = (v) => cx + k(v - 192), Y = (v) => top + k(v);
  if (tier === 'diamond') {
    // side view of a brilliant cut: crown over pavilion
    const d = `M${X(150)},${Y(34)} L${X(234)},${Y(34)} L${X(262)},${Y(58)} L${X(192)},${Y(124)} L${X(122)},${Y(58)} Z`;
    const f = `M${X(122)},${Y(58)} H${X(262)} M${X(150)},${Y(34)} L${X(170)},${Y(58)} L${X(192)},${Y(124)} L${X(214)},${Y(58)} L${X(234)},${Y(34)} M${X(170)},${Y(58)} L${X(192)},${Y(34)} L${X(214)},${Y(58)}`;
    return `<circle cx="${X(192)}" cy="${Y(70)}" r="${k(62)}" fill="#8fe8ff" opacity=".22"/>
      <path d="${d}" fill="url(#dia)" stroke="${INK}" stroke-width="${k(6)}" stroke-linejoin="round"/>
      <path d="${f}" fill="none" stroke="#2b7fd6" stroke-width="${k(3)}" stroke-linejoin="round"/>
      ${base.star(X(112), Y(30), k(10))}${base.star(X(276), Y(96), k(9))}${base.star(X(268), Y(26), k(6))}`;
  }
  if (tier === 'ruby') {
    // the gold crest (laurel + crossed bats) with a big ruby in place of the amethyst
    const g = base.crest('gold', s, cx, top);
    return g.replace(/<path d="[^"]*" fill="url\(#gem\)"[^>]*\/>$/, '') + brilliant(X(192), Y(68), k(26), 'url(#rub)', '#ffd0da', k(4));
  }
  return base.crest(tier, s, cx, top);
};

fs.mkdirSync(OUT, { recursive: true });
for (const tier of ['diamond', 'ruby']) {
  const p = `${OUT}/frame_${tier}`;
  fs.writeFileSync(`${p}_9s.svg`, ctx.svg(512, 512, ctx.band(tier, 512, 512, 1) + ctx.cornersAll(tier, 512, 512, 1)));
  fs.writeFileSync(`${p}_crest.svg`, ctx.svg(384, 192, ctx.crest(tier, 1, 192, 0)));
  const s = 2.2, W = 1080, H = 1920;
  fs.writeFileSync(`${p}_share.svg`, ctx.svg(W, H, ctx.band(tier, W, H, s) + ctx.cornersAll(tier, W, H, s) + ctx.crest(tier, 1.05, W / 2, 14)));
}
console.log('wrote diamond + ruby SVGs to', OUT);
