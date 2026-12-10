// Card frames: 5 tiers x (9-slice 512, crest 384x192, share 1080x1920), transparent PNGs.
const { chromium } = require('playwright');
const fs = require('fs');
const OUT = process.argv[2];
const INK = '#05060f';

const T = {
  default: { band: 14, a: '#8fa0d8', b: '#8fa0d8', chamfer: 0 },
  bronze:  { band: 28, a: '#b0703a', b: '#e3a46a', chamfer: 0 },
  silver:  { band: 30, a: '#c9d2e6', b: '#f4f4f0', chamfer: 22 },
  gold:    { band: 36, a: '#b8860b', b: '#ffd23b', chamfer: 0 },
  moon:    { band: 38, a: '#9fb6e8', b: '#e8f0ff', chamfer: 0 },
};

function defs(id, t) {
  return `<linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${t.b}"/><stop offset=".5" stop-color="${t.a}"/><stop offset="1" stop-color="${t.b}"/></linearGradient>
  <radialGradient id="rock"><stop offset="0" stop-color="#c8c8cc"/><stop offset="1" stop-color="#6b6e7a"/></radialGradient>
  <radialGradient id="moonr" cx=".4" cy=".35"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#dfe8ff"/><stop offset="1" stop-color="#9fb6e8"/></radialGradient>
  <linearGradient id="gem" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2b8ff"/><stop offset="1" stop-color="#7a22c9"/></linearGradient>
  <linearGradient id="comet" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#58d6ff" stop-opacity="0"/><stop offset="1" stop-color="#e8f0ff"/></linearGradient>`;
}

// outer ring path (band thickness b), optional chamfer c at outer corners
function ring(W, H, b, c) {
  const o = c ? `M${c},0 H${W-c} L${W},${c} V${H-c} L${W-c},${H} H${c} L0,${H-c} V${c} Z`
              : `M0,0 H${W} V${H} H0 Z`;
  const ci = c ? Math.max(0, c - b * 0.4) : 0;
  const i = ci ? `M${b+ci},${b} H${W-b-ci} L${W-b},${b+ci} V${H-b-ci} L${W-b-ci},${H-b} H${b+ci} L${b},${H-b-ci} V${b+ci} Z`
               : `M${b},${b} H${W-b} V${H-b} H${b} Z`;
  return o + ' ' + i;
}

// corner ornament drawn for the top-left corner in a 128 box; s = scale
function corner(tier, s) {
  const k = (v) => v * s;
  switch (tier) {
    case 'default':
      return `<path d="M${k(6)},${k(46)} V${k(6)} H${k(46)}" fill="none" stroke="#c9d4ff" stroke-width="${k(4)}" stroke-linecap="square"/>`;
    case 'bronze':
      return `<rect x="${k(4)}" y="${k(4)}" width="${k(70)}" height="${k(70)}" rx="${k(6)}" fill="url(#gbronze)" stroke="${INK}" stroke-width="${k(5)}"/>
        <circle cx="${k(24)}" cy="${k(24)}" r="${k(8)}" fill="#f3c08c" stroke="${INK}" stroke-width="${k(4)}"/>
        <circle cx="${k(54)}" cy="${k(54)}" r="${k(8)}" fill="#f3c08c" stroke="${INK}" stroke-width="${k(4)}"/>
        ${[0,1,2].map(i=>`<path d="M${k(84+i*14)},${k(8)} l${k(6)},${k(8)} M${k(84+i*14)},${k(24)} l${k(6)},${k(-8)}" stroke="#ff4d4d" stroke-width="${k(4)}" stroke-linecap="round"/>`).join('')}`;
    case 'silver':
      return `<circle cx="${k(40)}" cy="${k(40)}" r="${k(26)}" fill="url(#rock)" stroke="${INK}" stroke-width="${k(5)}"/>
        <circle cx="${k(32)}" cy="${k(34)}" r="${k(6)}" fill="#55586a"/><circle cx="${k(48)}" cy="${k(48)}" r="${k(4.5)}" fill="#55586a"/><circle cx="${k(46)}" cy="${k(30)}" r="${k(3)}" fill="#55586a"/>
        <path d="M${k(26)},${k(28)} a${k(18)},${k(18)} 0 0 1 ${k(14)},${k(-8)}" stroke="#fff" stroke-width="${k(3)}" fill="none" stroke-linecap="round"/>`;
    case 'gold':
      return `<rect x="${k(4)}" y="${k(4)}" width="${k(84)}" height="${k(84)}" rx="${k(10)}" fill="url(#ggold)" stroke="${INK}" stroke-width="${k(5)}"/>
        <path d="M${k(46)},${k(14)} L${k(74)},${k(46)} L${k(46)},${k(78)} L${k(18)},${k(46)} Z" fill="url(#gem)" stroke="${INK}" stroke-width="${k(5)}" stroke-linejoin="round"/>
        <path d="M${k(46)},${k(14)} L${k(46)},${k(78)} M${k(18)},${k(46)} L${k(74)},${k(46)}" stroke="#b15cff" stroke-width="${k(2)}"/>
        <path d="M${k(34)},${k(32)} L${k(44)},${k(24)}" stroke="#fff" stroke-width="${k(4)}" stroke-linecap="round"/>`;
    case 'moon':
      return `<path d="M${k(118)},${k(10)} C${k(60)},${k(8)} ${k(14)},${k(40)} ${k(10)},${k(110)}" fill="none" stroke="url(#comet)" stroke-width="${k(10)}" stroke-linecap="round" opacity=".95"/>
        <circle cx="${k(116)}" cy="${k(10)}" r="${k(9)}" fill="#e8f0ff" stroke="${INK}" stroke-width="${k(4)}"/>
        <circle cx="${k(36)}" cy="${k(36)}" r="${k(20)}" fill="url(#moonr)" stroke="${INK}" stroke-width="${k(5)}"/>
        <circle cx="${k(30)}" cy="${k(32)}" r="${k(4)}" fill="#b9c8ea"/><circle cx="${k(42)}" cy="${k(42)}" r="${k(3)}" fill="#b9c8ea"/>
        ${[[70,30],[96,40],[30,74],[44,98]].map(([x,y])=>star(k(x),k(y),k(5))).join('')}`;
  }
}
function star(x, y, r) {
  let p = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI/2 + i*Math.PI/5, rr = i%2 ? r*0.45 : r; p += (i?'L':'M') + (x+rr*Math.cos(a)).toFixed(1) + ',' + (y+rr*Math.sin(a)).toFixed(1); }
  return `<path d="${p}Z" fill="#ffffff" stroke="${INK}" stroke-width="${r*0.35}"/>`;
}

function cornersAll(tier, W, H, s) {
  const c = corner(tier, s), S = 128 * s;
  return `<g>${c}</g>
    <g transform="translate(${W},0) scale(-1,1)">${c}</g>
    <g transform="translate(0,${H}) scale(1,-1)">${c}</g>
    <g transform="translate(${W},${H}) scale(-1,-1)">${c}</g>`;
}

function band(tier, W, H, s) {
  const t = T[tier], b = t.band * s, c = t.chamfer * s;
  let out = `<path d="${ring(W,H,b,c)}" fill-rule="evenodd" fill="url(#g${tier})" stroke="${INK}" stroke-width="${5*s}"/>`;
  if (tier === 'default') out = `<path d="${ring(W,H,b,0)}" fill-rule="evenodd" fill="#1d2250" stroke="${INK}" stroke-width="${3*s}"/>
      <rect x="${b*0.45}" y="${b*0.45}" width="${W-b*0.9}" height="${H-b*0.9}" fill="none" stroke="#8fa0d8" stroke-width="${3*s}"/>`;
  if (tier === 'silver') out += `<path d="${ring(W,H,b*0.5,c)}" fill="none" stroke="#ffffff" stroke-opacity=".8" stroke-width="${2*s}" transform="translate(${b*0.25},${b*0.25}) scale(${(W-b*0.5)/W},${(H-b*0.5)/H})"/>`;
  if (tier === 'moon') {
    out += `<rect x="${b*0.55}" y="${b*0.55}" width="${W-b*1.1}" height="${H-b*1.1}" fill="none" stroke="#141a3a" stroke-width="${b*0.32}"/>
      <rect x="${2*s}" y="${2*s}" width="${W-4*s}" height="${H-4*s}" fill="none" stroke="#58d6ff" stroke-width="${3*s}" stroke-opacity=".9"/>`;
  }
  if (tier === 'gold') out += `<rect x="${b*0.3}" y="${b*0.3}" width="${W-b*0.6}" height="${H-b*0.6}" fill="none" stroke="#fff3b0" stroke-width="${2.5*s}" stroke-opacity=".8"/>`;
  return out;
}

function crest(tier, s, cx, top) {
  // art sits in a 384x128 box (s=1), centered at cx, starting at y=top
  const k = (v) => v * s, X = (v) => cx + k(v - 192), Y = (v) => top + k(v);
  switch (tier) {
    case 'bronze':
      return `<circle cx="${X(192)}" cy="${Y(64)}" r="${k(46)}" fill="url(#gbronze)" stroke="${INK}" stroke-width="${k(6)}"/>
        <path d="M${X(162)},${Y(40)} Q${X(192)},${Y(64)} ${X(162)},${Y(88)} M${X(222)},${Y(40)} Q${X(192)},${Y(64)} ${X(222)},${Y(88)}" fill="none" stroke="#ff4d4d" stroke-width="${k(5)}" stroke-linecap="round"/>
        ${[-1,1].map(d=>[48,64,80].map(y=>`<path d="M${X(192+d*22)},${Y(y)} l${k(d*9)},${k(-4)}" stroke="#ff4d4d" stroke-width="${k(4)}" stroke-linecap="round"/>`).join('')).join('')}`;
    case 'silver':
      return `<circle cx="${X(192)}" cy="${Y(66)}" r="${k(56)}" fill="#1d2250" stroke="${INK}" stroke-width="${k(6)}"/>` + star(X(192), Y(68), k(50)).replace('fill="#ffffff"', 'fill="#dfe5f2"') + star(X(192), Y(68), k(16));
    case 'gold': {
      const bat = (rot) => `<g transform="rotate(${rot} ${X(192)} ${Y(68)})"><path d="M${X(192)-k(14)},${Y(4)} Q${X(192)},${Y(-4)} ${X(192)+k(14)},${Y(4)} L${X(192)+k(5)},${Y(116)} L${X(192)+k(7)},${Y(124)} L${X(192)-k(7)},${Y(124)} L${X(192)-k(5)},${Y(116)} Z" fill="#c98a3e" stroke="${INK}" stroke-width="${k(5)}" stroke-linejoin="round"/></g>`;
      const leaves = (dir) => [0,1,2,3,4].map(i=>{const a=(dir<0?200:-20)+dir*i*28, r=k(78), x=X(192)+r*Math.cos(a*Math.PI/180)*1.15, y=Y(80)+r*Math.sin(a*Math.PI/180)*0.75; return `<ellipse cx="${x}" cy="${y}" rx="${k(20)}" ry="${k(10)}" transform="rotate(${a+dir*60} ${x} ${y})" fill="url(#ggold)" stroke="${INK}" stroke-width="${k(4)}"/>`}).join('');
      return `<circle cx="${X(192)}" cy="${Y(68)}" r="${k(50)}" fill="#1d2250" stroke="${INK}" stroke-width="${k(6)}"/>` + leaves(-1) + leaves(1) + bat(-35) + bat(35) + `<path d="M${X(192)},${Y(54)} L${X(204)},${Y(68)} L${X(192)},${Y(82)} L${X(180)},${Y(68)} Z" fill="url(#gem)" stroke="${INK}" stroke-width="${k(4)}"/>`;
    }
    case 'moon':
      return `<circle cx="${X(192)}" cy="${Y(66)}" r="${k(62)}" fill="#58d6ff" opacity=".25"/>
        <circle cx="${X(192)}" cy="${Y(66)}" r="${k(52)}" fill="url(#moonr)" stroke="${INK}" stroke-width="${k(6)}"/>
        <circle cx="${X(176)}" cy="${Y(52)}" r="${k(11)}" fill="#b9c8ea" stroke="#8ea3d6" stroke-width="${k(2)}"/>
        <circle cx="${X(208)}" cy="${Y(80)}" r="${k(8)}" fill="#b9c8ea" stroke="#8ea3d6" stroke-width="${k(2)}"/>
        <circle cx="${X(212)}" cy="${Y(48)}" r="${k(5)}" fill="#b9c8ea"/><circle cx="${X(178)}" cy="${Y(88)}" r="${k(4)}" fill="#b9c8ea"/>
        ${star(X(110),Y(40),k(9))}${star(X(276),Y(46),k(8))}${star(X(132),Y(96),k(6))}${star(X(258),Y(100),k(6))}`;
  }
  return '';
}

function svg(W, H, inner, tier) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${['bronze','silver','gold','moon','default'].map(t=>defs(t,T[t])).join('')}</defs>${inner}</svg>`;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  async function shot(file, W, H, body) {
    await page.setViewportSize({ width: W, height: H });
    await page.setContent(`<html><body style="margin:0;background:transparent">${body}</body></html>`);
    await page.screenshot({ path: `${OUT}/${file}`, omitBackground: true, clip: { x: 0, y: 0, width: W, height: H } });
  }
  for (const tier of Object.keys(T)) {
    const p = `frame_${tier}`;
    await shot(`${p}_9s.png`, 512, 512, svg(512, 512, band(tier, 512, 512, 1) + cornersAll(tier, 512, 512, 1)));
    if (tier !== 'default') await shot(`${p}_crest.png`, 384, 192, svg(384, 192, crest(tier, 1, 192, 0)));
    // share: 1080x1920; ring 64 thick; middle 920x1600 (80/160 in) stays clear
    const s = 2.2, W = 1080, H = 1920;
    let body = band(tier, W, H, s) + cornersAll(tier, W, H, s);
    if (tier !== 'default') body += crest(tier, 1.05, W/2, 14);
    await shot(`${p}_share.png`, W, H, svg(W, H, body));
  }
  await browser.close();
})();
