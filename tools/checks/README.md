# The regression checks and the still-picture rigs

Everything needed to test the web build before shipping lives here (it used to live only in one chat's temporary folder).

## Set up (once per fresh machine or session)

```bash
cd tools/checks
npm install three@0.128.0
```

Playwright and Chromium are preinstalled in the cloud sessions (`require('playwright')` works; do not install another).

## Before every ship

```bash
cd tools/checks
sh wrap.sh
node check.js
```

- `wrap.sh` refreshes the asset version map inside `index.html`, and writes `page.html` (what the artifact is published from) and `chk.js` here.
- `node check.js` runs all 23 checks (13 to 16 minutes: run it in the background with a long timeout). `node check.js "steal"` runs only checks whose name contains that word.
- Known flaky: `practice + derby modes` fails about a third of the time on old builds too; run it again before believing it.
- Publish the artifact from `tools/checks/page.html`.

## Rigs for pictures and measurements

Run from this folder, e.g. `node stm.js 440 956 R`.

- `stm.js W H R|L`: where HUD pieces sit (STEAL?, card, buttons), with a screenshot.
- `stc.js`: 3x close-up of the STEAL? button (`arm` for GOING!).
- `jp.js W H R <PITCH> <fraction of flight> [noarm]`: a CPU Juice pitch mid-flight with the real 3D picture.
- `hbp.js W H R <0.1|0.5|0.9>`: the hit-by-pitch result card (up / down / no change).
- `ld.js W H`: the loading screen.
- Patterns worth copying: stub `__mm.renderer.render` while fast-forwarding with `__mm.sim(1/60)`, put it back and call `__mm.step(1,1/120)` before a screenshot; force things with `__mm.DBG`; for pure looks, paste the CSS lines and markup into a small standalone page instead of driving the game.
