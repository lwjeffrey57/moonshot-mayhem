# The laser show after a homer: what it draws, when, and the cameras it rides on

> **Checked in a running game (3 Dec, rig `tools/checks/cel.js` with the `las` and `lasmw` flags).** The rest of this page was read from the code by a helper, who also ran a timing rig. Stills of the lasers over the jog, the moonwalk, the pitcher cut and the plate celebration are `port/look/phone_121` to `phone_123`, `pc_69`, `pc_70`. What was and was not confirmed is in `UNITY_REVIEW.md` item 269.

Read from `index.html` with the tag reading BUILD 1064 (line numbers are for that file). Web axes: plate (0, 0, 0), mound z = -18.4, center field is -z, meters and seconds. Timings marked "rig" were measured in headless runs of `tools/checks/page.html` (BUILD 1064, 1280x720), five runs in all, one of them a clean trot; everything else is read from the code. No stills were taken.

## The short answer

**The laser show has no camera of its own.** There is no laser shot list, no cut and no order of angles anywhere in the code. `laserStart()` (line 3578) and `laserTick()` (line 3579) only draw the beams and the dark veil. They never touch `camPos`, `camLook`, the lens, the game state or the clock. So "the shots of the park" during a laser show are simply the homer's own cameras, with the beams and the veil laid over them: the hold on the hitter, the ball camera, the five aerial shots, the trot, the plate celebration, or the fireworks camera. The three held shots in review item 241 (last bullet) were a new idea for Unity, not something the web build does. If Unity built those, that is where the two builds differ.

Nothing is skipped or shortened because the lasers are on. The trot and the plate celebration run exactly as without them (item 253 and `port/PLATE_CELEBRATION_CAMERAS.md`).

## When it starts, and the odds

Three places call `laserStart()`. All of them refuse if the lasers are already on (`LAS.on`) or a light tower is dark (`LAMP.on`).

| # | When | Odds | Line |
|---|---|---|---|
| 1 | The instant the ball clears the wall (`tf >= tr.hrT`, `flight.clr`), if the homer was picked at contact (`lasWant`) | `lasWant` is set at contact only on an admired homer (`kind` is 'admire' or 'show'): 45% (`Math.random()<.45`), or always with `DBG.laser`. Never on a tower shot (`!flight.lamp`). Never for the visitors (`flight.pd` clears `lasWant`, line 6781) | 5046 (pick), 6783 (start) |
| 2 | When the play ends (`finishPlay`), in the same frame the state goes to `celebrate` or `trot` | 40% in Overdrive (`S.over`), 12% otherwise; always with `DBG.laser` or a left-over `lasWant`. Rolled on every home-side homer, the Derby and Gauntlet included (there is no mode check). Visitors' homers never get here (line 5133 returns first) | 5173 |
| 3 | When an aerial shot comes up (first camera frame after the wall is cleared on a homer with `flight.aerial`) | Always | 6856 |

Worked out from those: an admired homer gets lasers about 52% of the time (67% in Overdrive); a homer that stays on the ball gets them 12% (40% in Overdrive) plus every aerial shot.

An admired homer is the only kind that gets a trot, and its lasers (when picked) are already on before he starts round the bases. `lasWant` is always cleared at line 5173.

The beams are built once in the warm-up (line 4614), not on first use.

## How long it runs, and how it ends

Line 3580: the show is wanted while `LAS.on` and any of these is true:

- less than 5.5 s since it started (`now-LAS.t<5.5`);
- the state is `trot`;
- the state is `celebrate`;
- the state is `flight` and the ball in flight is a homer.

Strength `LAS.k` goes up at 3 per second (full in 0.33 s) and down at 1.6 per second (gone in 0.625 s). Once it is not wanted and more than 1 s old, `LAS.on` goes false and it cannot come back for that homer.

So there is no fixed length. Rig timings:

- **With a trot** (lasers from the wall): on at wall clear (3.77 s after contact), through 3.76 s of ball camera, through the whole trot and plate celebration (5.3 s that run), then faded out 0.62 s into the next hitter's walk-up. About 9.7 s in all.
- **No trot** (lasers from the landing): on at the landing, through the 3.1 s celebration, then **still on for another 2.4 s over the next hitter's walk-up** (the 5.5 s floor), gone 6.12 s after the landing. This was the same in three runs. The dark veil is on for that stretch too. This may or may not be intended; it is what the build does.
- **Derby and Gauntlet:** the celebration is 1.3 s, so most of the 5.5 s plays over the next pitch. Read from the code, not run.

The only thing that kills it early is a ball breaking a light tower: `lampSmash()` sets `LAS.on=false` (line 3562).

## What it draws

All in `laserBuild()` (lines 3574 to 3577) and `laserTick()` (lines 3579 to 3585).

- **Beams: 12.** Each is an open four-sided tube, radius 0.3 m, 520 m long, the same width end to end ("a laser, not a spotlight"). Additive blending, no fog, double-sided, no depth write, `renderOrder` 4.
- **Colors** in turn: magenta `0xff2bd6`, cyan `0x2bf0ff`, green `0x5bff3a`, yellow `0xffe53b`, magenta, cyan (`cols[i%6]`).
- **Where from:** beam `i` stands at angle `d = -62 + 11.3*i` degrees from center field (so -62 to +62.3), at radius `fenceR(d) + 31` and height 34 m when within 45 degrees of center, `fenceR(d) + 52` and height 50 m outside that. Position `(r*sin d, height, -r*cos d)`.
- **How they sweep:** each beam points from its base at a moving target, with `t` the game clock and `ph = i*1.7`:
  - x = `sin(t*(1.1 + 0.13*(i%4)) + ph) * 150`
  - y = `70 + 60*sin(t*0.9 + ph*1.3)`
  - z = `-70 + cos(t*(0.8 + 0.1*(i%3)) + ph) * 110`
  So every beam swings on its own rhythm, through the sky above the outfield and the infield, never in step with the others.
- **Blink:** opacity is `0.95 * blink * k`. `blink` is 1 while `sin(t*7 + i*2.1) > -0.72`, else 0.08. That is each beam dropping to 8% for about a quarter of each 0.9 s cycle, each out of step with its neighbors. With reduced motion on (`REDUCE`), no blink.
- **House lights down (the veil):** one flat panel 1 m in front of the camera, color `0x02030c`, opacity `0.62 * k`, no depth test, `renderOrder` 3.5: over the park, under the beams. It follows whatever camera is up.
- **Fog or haze: none.** No particles, no smoke, no beam glow sprites, no spots on the field.
- **Batter's eye:** its neon surround runs through the colors on any homer; while the lasers are on it runs twice as fast (hue `now*0.9` against `now*0.45`) and pulses (lightness `0.55 + 0.12*sin(now*14)` against a steady 0.6). Line 2098.
- **Crowd: nothing of its own.** The crowd does what it does on any homer (`cheer(.5,3.5)` and `roar` at line 5179, `crowdPump()` on the cut to the plate, `crowdPump(1)` when an aerial shot comes up).
- **Halo board: no laser message.** It shows the homer's own message: GRAND SLAM, NO DOUBTER, or HOME RUN! / SEE YA! (lines 2099, 2634). The scoreboard reads HOME RUN and the distance (line 5172).
- **Sound: one zap at the start** (`SND.zap()`, line 3706: a quarter second of high hiss and a sawtooth falling from 1400 to 200 Hz over 0.2 s, as I read the arguments). Nothing loops, nothing at the end. With start 1 it lands on the same frame as the home-run horn (line 6782).

## The shot table: what the camera is doing while the lasers are on

Lens for every row: the base lens `camera.userData.baseFov` (42 degrees vertical on a wide screen, 68 on an upright phone) plus what is left of the contact kick, which dies away at `exp(-5t)` (line 6941). No shot here changes the lens.

### A. A homer with a trot (admired homer: `flight.admire`, `WALK.on`, not a mode)

| # | Shot | When | Camera position | Look-at | Move | Length | Lasers | Lines |
|---|---|---|---|---|---|---|---|---|
| A1 | Hold on the hitter | From contact | `(sd*2.5 -> sd*1.8, 0.7, hipZ - 3.3 -> hipZ - 2.5)`, `sd` = +1 if his hips are left of x 0, else -1 | His hips, height 1.18 | Slow creep in (eased) | `flight.A` = up to 2.5 s with a trot (at least 1.2 s; 3.9 s cap on a 'show' with no trot) | Normally **not yet on**: the ball clears the wall at about 3.3 to 3.9 s (rig), after this shot has ended | 5047, 6918 to 6920 |
| A2 | The ball camera | Hard cut at `flight.A`, until the ball lands (`play.endT`) | With `h` the ball's distance from the plate along the ground: `r = min(72, max(0, h - (13 + 0.14h)))`; position `(bx/h*r, max(1.9, 3 + 0.45*by + 0.05h), bz/h*r)` (plus a small offset that is gone past 30 m) | The ball | Follows: position eases at `1-exp(-2.6dt)`, look at `1-exp(-9dt)` | Rig: 5.0 s, of which the last 3.76 s had lasers | **Come on here**, at the wall, with the zap, the horn and OUTTA HERE! (0.9 s earlier) | 6926 to 6931, 6779 to 6783 |
| A3 | Rounding the bases | Trot clock `e` 0 to `TROT.celT` 3.05 s | The spot 0.3 of a base ahead of him, pushed 3.5 m straight away from the point (0, -19.4), height 1.5 | The runner, height 1.3 | Tracks him every frame, hard cut in | 3.05 s | On, full | 4173, 6910 |
| A3b | Instead of A3, 35% of trots: the pitcher wearing it (`TROT.pcut`) | `e` 0 to 2.5 s | (1.3, 1.25, -15.4) fixed | (0, 1.25, -18.4), raised 0.42 phone / 0.24 PC | None | 2.5 s | On. This shot looks toward center field, so the beams are behind him | 4155, 6909, 6935 |
| A3c | Added after A3 on 30% of trots: the moonwalk home (`TROT.mw`) | `e` 3.05 to 6.35 s | Runner + (4.384, 1.25, -2.121) | The runner, height 1.3 | Tracks him, hard cut in | 3.3 s | On | 4158, 4174 |
| A4 | The plate celebration | From `e` = `celT`, hard cut with `flash(.4)` | (1.5, 0.6, 2.7) fixed. Loser sign: (1.1, 1.35, -3.6), then the pitcher shot after 2.1 s | (0, 1.15, 0). Loser sign: (0, 1.3, 0) | None | 2.8 s (4.25 s for the loser sign) | On to the end. A4 looks from behind the plate out over third and left field, so beams are in the sky behind him | 4176 to 4180, 6910 |
| A5 | Next hitter's walk-up | After `TROT.dur` | Walk-up camera | | | | Fade out over 0.625 s | 3580, 6699 |

If the admired homer was not picked at the wall (55%) but hits the roll at the landing (12% / 40%), the lasers start on the first frame of A3 instead, and rows A3 to A5 are the same.

### B. A homer with no trot (state `celebrate`)

| # | Shot | When | Camera position | Look-at | Move | Length | Lasers | Lines |
|---|---|---|---|---|---|---|---|---|
| B1 | The ball's own camera: the chase from behind the ball (`flight.trailCam`: 7 m behind the ball along its path and 1.7 m up, looking 14 m ahead, lifted over the rim), or the blimp cut (`flight.sky`), or A2's ball camera | Contact to landing | See lines | | | | **Off** (they are rolled at the landing), unless B2 | 6869 to 6876, 6926 |
| B2 | An aerial shot (`flight.aerial`), one of five, see the next table | From the wall, held 5.2 s (`endT` is pushed out) | | | | 5.2 s | **Start with the shot.** Also 14 fireworks from +0.3 s every 0.33 s, `crowdPump(1)`, and the scoreboard power surge at +3.1 s | 6854 to 6868 |
| B3 | The fireworks camera | State `celebrate`, from the landing | Eases to **(0, 18, -12)** | Eases to **(8, 58, -150)**: up and out over center field | Ease `1-exp(-3dt)` per frame (about 1 s to settle). Hard cut instead if it is coming from below height 3 or from more than 500 m off | 3.1 s (`readyDur`); 1.3 s in the Derby and Gauntlet | On. If they were not on already, they start on its first frame and are full 0.33 s in. Nine fireworks burst in this view | 5174, 5178, 6923, 6924 |
| B3b | Locked In at the plate, in place of B3 (his second hit running is this homer) | From 0.65 s after the landing | (hips x + 2.6*sg, 1.9, hips z - 5.2), `sg` -1 for a lefty | (hips x, 1.35, hips z) + 0.42 phone / 0.24 PC | Follows his hips | `readyDur` at least 4.2 s | On | 2086, 6883 |
| B4 | Next hitter's walk-up | After `readyDur` | Walk-up camera | | | | **Still on** until 5.5 s after they started, then the 0.625 s fade (rig: gone 6.12 s after the landing) | 3580 |

### The five aerial shots (row B2). `e` = seconds since the shot came up; `flight.aerK`

Picked from the bag `[0,0,0,1,2,3,4]`, never the same twice running; `DBG.aerK` forces one. The camera moves 30% of the way to its target each frame (hard cut in the first 0.08 s). Aerial shots only happen on homers that are **not** admired, so never with a trot. They come up on 45% of such homers under 600 ft, not twice running (line 5043).

| K | Shot | Camera position | Look-at | Line |
|---|---|---|---|---|
| 0 | Straight down over the mound, slowly turning | `(sin(a)*40, 268 - 5e, -62 + cos(a)*40)`, `a = 0.4 + 0.2e` | (0, 0, -62) | 6867 |
| 1 | The blimp circling the bowl | `(sin(a)*150, 128 - 2e, -62 + cos(a)*150)`, `a = random start + 0.2e` | (0, 8, -62) | 6863 |
| 2 | From high over the first-base side, across the park to the rocket lifting off | `(78 - 3e, 124 + 3e, 72)` | `(0.72*rocket x, 46 + 9e, 0.72*rocket z)` | 6864 |
| 3 | A crane rising behind home plate | `(0, 72 + 13e, 78 + 4e)` | (0, 0, -70) | 6865 |
| 4 | Riding high above the ball | `(0.55*bx, max(96, by + 62), 0.55*bz + 62)` | The ball | 6866 |
| 5 | Behind the three interceptors (only with `DBG.aerK=5`; it is not in the bag) | `(sin(3.1u)*14 + 10, flyY(fz) + 62, fz - 190)`, `fz = lerp(-680, 330, u)`, `u = (now-FLY.t)/4.6` | (0, 34, fz + 110) | 6862 |

### Which camera wins (order in `updateCamera`, line 6845 on)

Aerial (6854), then the blimp cut (6869), the chase camera (6870), the Overdrive orbit shots (6877), Locked In at the plate (6883), the pitcher cut in a trot (6909), the trot (6910), the hold on the hitter (6918), the fireworks camera (6923), the ball camera (6926). The lasers are not in that list at all.

## What a tap does

A tap never touches the lasers themselves. It only ends the shot it is under:

- During the hold on the hitter (A1): cuts to the ball (line 5342).
- During a homer's flight, any camera, after 0.45 s: ends the flight there (line 5343). This also ends an aerial shot.
- During the trot or the plate celebration: ends the whole trot at once, `S.t=now-TROT.dur` (line 5333).
- During `celebrate`, after 0.25 s: ends it (line 5344). Not in the first 0.9 s of a Locked In moment.

After a skip the lasers follow the same rule as always: they run on until 5.5 s after they started, then fade. So a quick skip leaves them up over the next hitter's walk-up.

## Forcing it in a test rig

`DBG` is at line 7079, exposed as `__mm.DBG`. `__mm.flight` (a getter), `__mm.S`, `__mm.TROT`, `__mm.now()`, `__mm.scene`, `__mm.camera` are exposed. `LAS` is **not** exposed. To tell whether the beams are up, count them in the scene:

```js
const lasersUp = () => __mm.scene.children.filter(o => o.renderOrder===4 && o.material && o.material.blending===2 && o.visible).length; // 12 when on
```

The in-game test menu has the trot case ready: 'NO-DOUBTER WITH THE LASERS' = `{auto:true,shot:'hr',admire:'admire',laser:true}` (line 5499).

**Two things about the rig clock that matter here:**

1. `__mm.sim(dt)` does **not** run the camera. `__mm.step(n,dt)` does, once, at its end (line 7354). The trot and plate cameras are copied straight in, so one `step(1,1/120)` before the still is enough for them (the `cel.js` pattern). The ball camera, the fireworks camera and the aerial shots **ease**, and the aerial shot (with its `laserStart()`) only starts from inside the camera code. For those, advance frame by frame with `__mm.step(1,1/60)` (rendering stubbed) for the stretch before the still. Rig-confirmed: with `sim()` alone an aerial homer never showed its lasers until the landing.
2. The beams sweep and blink on the game clock, so no two stills match beam for beam.

### Case 1: with a trot

```js
const D=__mm.DBG; __mm.newGame(); D.auto=true; D.shot='hr'; D.laser=true; D.admire='admire'; D.trail=false;
```

- After contact check `__mm.flight.admire==='admire'`. If not, start again: `DBG.shot='hr'` sometimes gives a ball of 600 ft or more (always followed, never admired) or one bound for the lava (same). Two of my three trot attempts missed for that reason (one at 667 ft; one that read `flight.admire===false` with the chase camera on, which is what the lava branch at line 5041 sets).
- After `startTrot`, check `__mm.TROT.pcut`: 35% of the time the pitcher is shown instead of the jog. `DBG` cannot switch that off. Either start again, or set `D.mw=true` (the moonwalk forces `pcut` false; the jog is then `e` 0 to 3.05 and the plate cut is at 6.35).
- Stills, with `e = now - S.t` once `S.state==='trot'` (`e` 0 is the ball landing):
  - **Ball camera with lasers (A2):** before the landing. Step with `step(1,1/60)` from contact; shoot 1.0 s after `lasersUp()` first reads 12 (rig: about 4.8 s after contact, 2.7 s before the landing; both move with the distance).
  - **Jog round the bases (A3):** `e` = 1.5 s.
  - **Pitcher cut (A3b):** `D.pcut=true`, `e` = 1.2 s.
  - **Moonwalk (A3c):** `D.mw=true`, `e` = 3.05 + 1.6 = 4.65 s.
  - **Plate celebration (A4):** `e` = `TROT.celT` + 1.0 s (4.05; 3.5 after the pitcher cut; 7.35 after a moonwalk). Pick the clip with `D.cel`.
  - **Loser sign and its pitcher shot:** `D.loser=true`, `e` = `celT` + 1.0 and `celT` + 3.0.

### Case 2: no trot

```js
const D=__mm.DBG; __mm.newGame(); D.auto=true; D.shot='hr'; D.laser=true; D.admire=''; D.trail=true;
```

- `D.trail=true` stops the admire but does **not** stop the aerial shot (45%) or the blimp cut (30%): both of my no-trot runs came up `flight.aerial`. Read `__mm.flight.aerial` and `__mm.flight.sky` after contact so you know which flight camera you have. For the plain chase camera, start again until both are false.
- **Fireworks camera with lasers (B3):** from the landing (`S.state==='celebrate'`) advance with `step(1,1/60)` and shoot at `now - S.t` = 1.5 s (anywhere from 1.2 to 2.8 works; the celebration ends at 3.1). The lasers are full from 0.33 s.
- **Lasers over the next walk-up (B4):** `now - S.t` (still counting from the landing) about 4.0 to 5.3 s.
- **Aerial shots with lasers (B2):** add `D.aerial=true` and `D.aerK=0` (then 1, 2, 3, 4; 5 for the interceptor shot). Step with `step(1,1/60)` from before the wall. The shot starts when `__mm.flight.aerT` is set; shoot at `now - flight.aerT` = 2.0 s (it holds 5.2 s; the scoreboard surge is at 3.1 s).
- **Overdrive odds or Locked In:** not needed to see the lasers; `D.laser` forces them in every case above.

## Not confirmed

- **No stills were taken and no picture was looked at.** The rig runs only logged states, times and how many beams were visible.
- The hold on the hitter (A1) with lasers already on: it would need the ball over the wall in under 2.5 s. Not seen in any run; I believe it does not happen with `DBG.shot='hr'`.
- How the lasers look under the Overdrive orbit, satellite and Moon shots (lines 6877 to 6882). By the code they roll at the landing like any homer (and stay on through flight if already on), and a tower shot turns them off. Not run.
- The Derby and Gauntlet timing (1.3 s celebration, lasers over the next pitch) is read from the code, not run.
- What exactly the zap's `noise(...)` and `tone(...)` arguments mean was read from the call at line 3706, not from the two functions.
- Whether the lasers running 2.4 s into the next hitter's walk-up is intended. The comment at line 3572 says "It keeps going for as long as the hitter is shown rounding the bases, then fades"; the 5.5 s floor is what carries it over.
- `CLAUDE.md` says BUILD 1063; the file and `tools/checks/page.html` both read 1064.
