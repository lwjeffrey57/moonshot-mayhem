# The LIGHTS OUT home run show (code name `lamp`): build sheet

> **Checked in a running game (3 Dec, BUILD 1065, rig `tools/checks/shw.js` with `lamp`).** The rest of this page was read from the code by a helper. The show was then run in the rig at 440x956 (stills `port/look/phone_124` to `phone_131`); what was confirmed is in `UNITY_REVIEW.md` item 272. The rig's lens is wider than the base lens the page quotes; build to the base lens.

Read from `index.html` at BUILD 1065 (tag on line 1243). Line numbers are from that file. **Nothing here was run or looked at on screen**: it is all read from the code, plus my own arithmetic where marked "(my math)". Things I could not confirm are flagged where they come up and listed at the bottom.

Web axes: home plate near the origin, mound at z = -18.4, center field is -z, +x is right field, y is up. Units are meters. Times are seconds after contact (`tf = now - flight.t0`, line 6734) unless it says "after the cut" or "after the smash".

**Three things to clear up first.**

1. "LIGHTS OUT! at 1.9 s" is 1.9 s **after the camera cut** (`now - flight.orb >= 1.9`, line 6776). The cut is at 1.1 s, so the smash is at **3.0 s after contact**.
2. **In a normal game the player does not see the words LIGHTS OUT! or BROKE THE TOWER.** At the smash three things run in one frame, in this order (line 6776): `lampSmash()` (which itself calls `pop('LIGHTS OUT!','BROKE THE TOWER','hot',true)`, line 3564), then `badge('lamp')`, then `pop('LIGHTS OUT!','','hot')`. The second `pop` finds a trophy queued in the last 80 ms, clears the callout (`$('pop').className=''`) and shows the trophy plate as the call instead (lines 3730 to 3731; `'lamp'` is in its list). `badge()` queues a plate the first time each game whether or not the trophy is new on the device (line 5284). So the player sees the **LIGHTS OUT plate** (bulb icon, "LIGHTS OUT", "Smash a light tower"). When a rig forces the show a second time in the same game, the badge is skipped and the second `pop` shows the words LIGHTS OUT! with no second line, short (1.7 s). Either way the "BROKE THE TOWER" line is written and replaced in the same frame, so it is never on screen (read from the code, not seen running).
3. **There is no broken glass, no lamp-by-lamp failure and no board message in the code.** The whole bank goes dark at once by a color change on one material. The comment on line 3558 says "the bank shatters in a shower of sparks": the shatter is sparks only.

## Timeline (no bat-flip hold)

| Time after contact | What happens | Line, name |
|---|---|---|
| 0 | Contact. Show picked: `flight.orbit=true`, `flight.lamp = tower index + 1`. Nearest tower by angle chosen. `play.endT += 9` (a holding number, replaced at 1.1 s). Ball starts up its own Bezier curve straight at the lamp bank, not the normal arc | 5000, 5002, 5006 |
| 0 to 1.1 | Ordinary ball-follow camera. Ball covers the first 22% of the curve: `u = 0.22 * ease(min(1, tf/1.1))` | 6926 to 6931, 6743, `ease` 1356 |
| 1.1 | THE CUT. `flight.orb = now`. End time set: `play.endT = tf + 3.6` = 4.7 s. **No callout at the cut** for this show. `SND.boom()`, `SND.zap()`, `buzz([40,40,40,40,120])`. Hard cut to the side camera. `#hud` gets class `cel` and class `pcut`. Glow to full, ball and glow switch to the big size rules | 6742, 6775, 6878, 1471, 2105 |
| 1.1 to 3.0 | Ball runs the rest of the curve: `u = 0.22 + 0.78 * pow(clamp((now-flight.orb)/1.9, 0, 1), 1.15)`. Camera fixed in place, look-at tracks 60% of the way from the ball to the tower | 6743, 6878 |
| 3.0 | THE SMASH (`flight.lampHit = now`, `lampSmash(i)`). Bank goes dark, that tower's glow off, lasers killed, `flash(.8)`, `shake = max(shake, .5*FX)`, `rumble = 1`, three spark bursts (140 gold, 70 blue-white, 40 white), `SND.boom()`, two `noise()` crackles, six `SND.zap()` over 2.2 s, `crowdPump(1)`, arcs and a blue glow on the bank, the power surge starts, `badge('lamp')`, the LIGHTS OUT plate. Ball and glow hidden. Camera look-at locks on the bank | 6776, 3562 to 3564, 3068 |
| 3.0 to 5.6 | Surge flicker: the field lights, the other towers' glows and a black veil jump between brown-out, flare and normal every 0.05 s. Scoreboard picture flickers for the first 1.8 s (to 4.8 s) | 3070 to 3081, 3067 |
| 3.0 on | Dead bank spits 4 sparks every 0.08 to 0.22 s for as long as the lights are out | 3570 |
| 3.7 to 4.15 | The dark comes down: a dark blue veil over the whole 3D picture fades in to 42% (0.7 s wait, then 0.45 s fade) (my math) | 3566 to 3569 |
| 4.7 | `tf >= play.endT`: a last burst of 30 sparks at the ball's spot (the bank), `SND.boom()`, `finishPlay()`. Normal homer payoff: `buzz([40,50,90])`, GONE! with the feet and runs (or a fresh trophy plate in its place), `scoreboard('HOME RUN', feet)`, state `celebrate`, then the trot | 6786 to 6788, 5133, 5162 to 5174 |
| to 6.4 | Arcs and glow on the bank end (3.4 s after the smash) unless the trot is on screen, then they loop | 3070 |
| trot | Veil stays at 42%, bank stays dark and spitting, no lasers. While the runner is shown rounding the bases (up to 16 s after the smash) the flicker and arcs loop | 3070, 3566 |
| next hitter | `lampFix()` in `toReady`: lamp material back to white, `LAMP.on=false`. Veil fades out at 1.5 per second (0.67 s) (my math) | 4257, 3565, 3566 |

Total length of the show: **4.7 s** from contact (1.1 + 1.9 + 1.7). With a bat-flip hold (`flight.admire`) the 1.1 s start waits for `flight.A` (line 6742), which is 1.2 to 3.9 s (line 5047), so up to 3.9 + 3.6 = 7.5 s. Everything after the cut keeps the same lengths. During the hold the ball sits at 22% of the curve.

## 1. How it is picked, and how a rig forces it

**The gate** (line 5000), same as the sister shows: `flight.od` (Overdrive on: `S.over && S.overOn`, line 4997), `play.type === 'hr'`, not the Apollo lander homer (`!flight.apollo`), and a roll `Math.random() < 0.65 * showPw(b)` with at least one show left (`odAvail().length > 0`). `showPw` is on line 3947.

**Which show** (`odAvail` 5263, `odPick` 5264 to 5265). Four cards `rev`, `lamp`, `sat`, `earth`, weights 3, 2, 2, 3: `lamp` is 2 in 10 when all four are available. Once a game (`S.odUsed`, cleared line 4639), never the same one twice running even across games (`odLastK`, saved as `mm_odlast`, line 5260), dealt from a bag.

`lampH = kd==='lamp' && TOWERS.length>0` (line 5000). If there were no towers the pick would fall through to the plain NEXT STOP: EARTH flight (no `flight.sat`, no `flight.rev`), still marked as `lamp` used.

**Which tower** (line 5006). `ph = atan2(dx, -dz)` in degrees, the spray angle of the hit (0 = dead center, + = right field). The tower whose angle `d` is closest to `ph` wins. Towers stand at **-58, -24, 24, 58 degrees** (line 2976), index 0 to 3. Ties go to the lower index. `flight.lamp = index + 1`.

**Where the towers are** (line 2976): `p = pol(fenceR(phi) + 66, phi)`, 66 m behind the fence. The target point `TOWERS[i].p` is `(p.x, 87, p.z)`, the center of the lamp bank, 87 m up (line 2981). Worked out (my math, using `fenceR` lines 2213 to 2216 with `ALLEY_R` 128):

| Index | Angle | Target point (x, y, z) | Show camera (x, y, z) | Camera to bank |
|---|---|---|---|---|
| 0 | -58 | (-139.9, 87, -87.4) | (-89.8, 26, 0.5) | 118 m |
| 1 | -24 | (-73.4, 87, -164.8) | (-77.6, 26, -56.3) | 125 m |
| 2 | +24 | (71.3, 87, -160.2) | (76.7, 26, -54.2) | 122 m |
| 3 | +58 | (139.9, 87, -87.4) | (89.8, 26, 0.5) | 118 m |

**Forcing it in a rig.** `DBG` and `S` are on `window.__mm` (line 7352; `DBG` defaults line 7079, `lamp:false`).

1. `__mm.DBG.lamp = true` : picks this show and skips the odds roll (line 5000). `DBG.lamp` wins over `DBG.sat`, `DBG.rev`, `DBG.orbit`.
2. `__mm.S.over = true; __mm.S.overOn = true; __mm.S.juice = 1` : Overdrive on, so `flight.od` is true.
3. `__mm.S.apoG = true` : stops the Apollo lander show taking the hit first.
4. `__mm.DBG.trail = true` : makes `kind` empty (line 5040), so no bat-flip hold and the times are exactly 1.1 / 3.0 / 4.7 s. (It also means `lasWant` is false.)
5. `__mm.DBG.auto = true; __mm.DBG.shot = 'hr'` : auto-swing (line 6796) and a forced homer (line 4961: launch 28 to 31 degrees, speed 49 to 50.5, spray held to plus or minus 15 degrees). With the spray inside 15 degrees the tower is always one of the two inner ones (index 1 or 2, at -24 or +24). To get an outer tower a rig would need a hit sprayed past 41 degrees; no ready switch for that was found.
6. Step until `__mm.flight && __mm.flight.lamp`. Time in the show is `__mm.now() - __mm.flight.t0`. `__mm.flight.orb` is set from 1.1 s, `__mm.flight.lampHit` from 3.0 s.

`tools/checks/shw.js` (the rig used for the satellite and Earth stills) has no `lamp` option today: its setup line sets `D.lamp=false` and only knows `sat`, `earth`, `chase`, `aerial`, `sky`. It needs one more case (`D.lamp=true`, ok when `F.lamp`). Its stepping loop also stops when the state leaves `flight`, so stills after 4.7 s (the dark during the celebration and trot) need a loop that keeps stepping. `LAMP`, `ZAP` and `TOWERS` are not on `__mm`; read the dark from the picture, or `__mm.zapStart` is there if a surge alone is wanted.

A forced show does not go through `odPick`, so it is not marked used and can be staged again. The trophy plate is once a game: start a new game (`__mm.newGame()`) for each take to get the plate; without it the second take shows the words LIGHTS OUT! instead.

## 2. The ball off the bat

**The curve** (lines 5002, 5006 to 5007). A cubic Bezier, `flight.orbP`, with `p0` the contact point and `T1` the tower's target point:

- P0 = `p0`
- P1 = 30% of the way to the tower in x and z, 40% of the way in height
- P2 = 70% of the way in x and z, 86% of the way in height
- P3 = `T1` (center of the lamp bank)

The comment: "a line shot: it leaves the bat on a rope and is still climbing when it smashes into the lights, never dropping onto them". Curve length is about 187 m to an outer tower and 196 to 201 m to an inner one (my math).

Point on the curve: `bez(u) = P0*(1-u)^3 + 3*P1*(1-u)^2*u + 3*P2*(1-u)*u^2 + P3*u^3` (line 6741).

**Progress** (line 6743):

- before the cut: `u = 0.22 * ease(min(1, tf/1.1))`, `ease(t) = t*t*(3-2t)`
- after the cut: `u = 0.22 + 0.78 * pow(clamp((now - flight.orb)/1.9, 0, 1), 1.15)`

So 22% of the curve in the first 1.1 s, the other 78% in 1.9 s, speeding up slightly (power 1.15; the other shows use 3.1 s and 1.5). The ball's position is taken from this curve, not from the simulated flight. The simulated flight still runs underneath for the feet, the OUTTA HERE! call and the horn (see section 6).

**Cameras.**

- 0 to 1.1 s: the ordinary ball-follow camera (lines 6926 to 6931). Not special to this show. The chase camera, the blimp and the aerial are all ruled out by `flight.orbit` (lines 5042 to 5043).
- From 1.1 s: one fixed camera (line 6878). With `T1` the bank, `h1 = hypot(T1.x, T1.z)`, `sd = +1` for a right-field tower and `-1` for a left-field one:
  - position = `(T1.x*0.46 + (-T1.z/h1)*sd*48, 26, T1.z*0.46 + (T1.x/h1)*sd*48)`: 46% of the way out to the tower, then 48 m sideways toward the foul line, 26 m up. Values in the table above.
  - look-at before the smash = a point 60% of the way from the ball to the bank (`ball.lerp(T1, .6)`), so the picture pans gently as the ball comes in and the tower stays in frame.
  - look-at from the smash = the bank itself (`T1`).
  - It is a hard cut and the camera does not move. No zoom: the lens is the base lens (`baseFov`, line 2133) plus any `fovKick` left over.
  - Comment: "from off to the side, toward the foul line (clear of the scoreboard): the rope is seen side-on, climbing all the way into the lights".
- The camera holds here until 4.7 s, then the celebration camera takes over (lines 6923 to 6924: cuts straight to (0, 18, -12) looking at (8, 58, -150) when coming from far away).
- Shake at the smash: `shake = max(shake, 0.5*FX)`, position jitter that dies at `exp(-7*dt)` (line 6934). `rumble = 1`: the frame trembles in roll, pitch and yaw, dying at `exp(-3.5*dt)` (lines 6938 to 6939). `FX` is 1, or 0.25 with reduced motion (line 1359).

**The callout spot.** While this camera is on, `pcutT=now` every frame and `pcutH = (T1.x, T1.y+11, T1.z)` (line 6878): the HUD gets class `pcut` and the `#pop` callout is placed above that point on screen, 11 m over the bank (lines 2105 to 2108). When the camera ends, the callout is cleared (`e.className=''`, line 2105).

**Ball scale** (lines 6771, 6775). `dc` = distance from camera to ball.

- before the cut: `ball.scale = max(1, dc*0.05)`
- after the cut: `ball.scale = max(1, dc*0.075)` (the later line wins)
- at the smash the ball is hidden (`ball.visible=false`)

**Glow** (`ballGlow`, lines 6774, 6775, 6777).

- color `0x3a9bff` (Overdrive blue)
- before the cut: opacity 0.8 on a Juice swing, 0.4 when contact quality `q > .75`, else 0; scale `max(.3, dc*.04)`
- after the cut: opacity 1, scale `max(5, dc*.11)`
- at the smash: opacity 0

**Trail** (line 6775, `trail()` 6638). Color `flight.trailC = [.2, .55, 1]` (Overdrive blue, line 4997). Uses the far particle set (`fxT`, size 0.55, a point every 0.16 m, at most 40 a frame) whenever the camera is more than 9 m from the ball. The fire look ("hot": long tail plus bright core) only on a Juice swing or a power swing with `q > .75`; otherwise short dim puffs (life 0.12 to 0.22 s, color x0.6). Same rule as every other flight. If the ball jumps more than 12 m in a frame the trail skips that frame. The trail stops at the smash only because the ball stops moving (not confirmed on screen).

**The tower is not hidden for the ball.** The rule that hides a mast while a homer passes (line 6805) needs the ball under 70 m high within 15 m of the mast; on this curve the ball is above 82 m by then (my math). The prop-bounce code is switched off for this show (`!flight.lamp`, line 6739).

## 3. The hit on the tower (`lampSmash(i)`, lines 3562 to 3564)

**Where.** Everything is centered on `TOWERS[i].p`: the middle of the lamp bank, 87 m up. The ball's curve ends exactly there.

**What a tower is** (lines 2963 to 2984). Built-in version: a 79 m lattice mast, a platform, and a bank at y = 87 facing the point (0, 20, 0): dark frame 27 x 12.6 x 1.4, a hood, and one flat panel 25.6 x 11.2 with a painted texture of **21 lamps (7 across, 3 down)**. With the Tripo tower model loaded (line 4587) the old frame is removed and the same material is put on a 21.5 x 12.75 panel on the new head, with a texture of **15 lamp discs (5 across, 3 down)**. Each tower has its own copy of the lamp material (`lm2`, stored as `TOWERS[i].m`). Two glow sprites per tower (`towerGlows`): a soft bloom 46 x 46 and a lens streak 150 x 7, color `0xdbe7ff`, additive.

**What breaks.**

- `T0.m.color.setHex(0x16161e)`: the lamp panel's material is tinted near-black. **All the lamps on that tower go dark in the same frame.** No geometry breaks, nothing falls, no glass.
- That tower's two glow sprites go to opacity 0 at once (line 6942: `LAMP.out === (i>>1) ? 0 : 1`).
- The other three towers are untouched except for the surge flicker (section 4).

**Sparks** (`burst(fx, p, n, speed, life, color, gravity, up)`, line 3417: each spark gets a random direction, speed x 0.3 to 1, `up` added to its y speed, life x 0.5 to 1; color fades straight to black over its life; additive points, size 2.2, set `fxL`, a shared pool of 900):

| Burst | Count | Speed | Life | Color (r, g, b) | Gravity | Up |
|---|---|---|---|---|---|---|
| Shower | 140 | 40 | 2.0 s | 1, .95, .6 (gold) | 14 | 4 |
| Arc sparks | 70 | 22 | 1.5 s | .7, .9, 1 (blue-white) | 10 | 2 |
| Pop | 40 | 60 | 0.5 s | 1, 1, 1 (white) | 0 | 0 |
| Spitting, every 0.08 to 0.22 s while the lights are out (line 3570) | 4 | 9 | 1.1 s | 1, .9, .5 | 12 | 1 |
| Arc drips, every 0.05 s during the surge (line 3081) | 5 | 7 | 0.6 s | .6, .85, 1 | 9 | 1 |
| Last burst at 4.7 s (line 6787) | 30 | 14 | 0.9 s | 1, .9, .6 | 4 | 4 |

**Arcs** (`zapStart(T0.p, false, true)`, lines 3060 to 3081). Five jagged lines (9 points each), color `0xbfeaff`, opacity 0.95, additive. Redrawn every 0.05 s from the bank center in a random direction: length `(4 to 14) * (0.4 + k)`, jitter 1.1 m, flattened to 70% in height; each one visible with chance `0.5 + 0.5k`. `k = 1 - e/3.4` where `e` is seconds since the smash, so they shrink over 3.4 s. A glow sprite, color `0x6fd0ff`, additive, at the bank (z + 0.6), scale `(6 + random*16)*k + 2`, new every frame.

**Flash.** `flash(.8)` (line 3871): the white `#flash` overlay jumps to opacity `0.8*FX` and fades over 0.35 s.

**Shake.** `shake = max(shake, .5*FX)`, `rumble = 1` (see section 2).

## 4. The power surge and the dark

Two separate things run from the smash: the **flicker** (`ZAP`, shared with the batter's eye and scoreboard hits) and the **dark** (`LAMP`, this show only).

**The flicker** (`zapTick`, lines 3069 to 3081; `zapLights`, line 3067).

- Length `ZD = 3.4` s of arcs; the light flicker runs for the first **2.6 s**.
- Every 0.05 s a new light level `lv` is rolled: 50% chance a brown-out `rand(.12, .5)`; else 25% chance a flare `1.25`; else `1`. (So about half brown-out, one in eight flare, the rest normal.) After 2.6 s it is `1`.
- `zapLights(lv)` sets: `hemi.intensity = .85*lv` and `sun.intensity = .8*lv` (the light on players and lit objects); the black DOM veil `#surge` to opacity `(1 - lv) * 0.6` (0 with reduced motion; `#surge` is a black full-screen layer, line 1064); and every live tower's glow sprites to `x lv` (line 6942). The dead tower's glow stays 0.
- **Scoreboard**: for the first 1.8 s the board's picture (`sbMat`) flickers every frame: 30% chance dimmed to 0.12, else chance `0.45k` (less 0.3) blown out to 1.8, else normal (line 3074).
- **Batter's eye**: NOT flickered in this show. `zapStart` is called with `noEye = true` (line 3564, line 3073).
- **When it ends** (line 3071): arcs and glow hidden, eye and scoreboard colors back to 1, `zapLights(1)`.
- **During the trot** (line 3070): if 3.4 s have passed, less than 16 s have passed, the state is `trot`, the runner exists and the trot has not cut away (`!TROT.cut`), the clock loops between 1.2 and 2.4 s, so the lights keep flickering, the arcs keep crawling at 65% to 29% strength, and the scoreboard flickers for the first half of each 1.2 s loop (my math). Not during `celebrate`.

**The dark** (`lampTick`, lines 3566 to 3569).

- `LAMP.k` rises at 2.2 per second starting 0.7 s after the smash ("the dark comes down a beat after the smash, so the shower of sparks is seen first"): full at about 1.15 s after the smash (4.15 s after contact).
- A flat panel right in front of the camera (1 m ahead, scale 40), color `0x02030c` (near-black blue), opacity `0.42 * LAMP.k`, no depth test, render order 3.4. It darkens the whole 3D picture: field, players, stands, crowd, sky, boards alike. It is in the scene, not the HUD, so the HUD is not dimmed.
- It stays at 42% through the celebration and the trot.
- **The lights come back** when the next hitter is set: `lampFix()` in `toReady` (line 4257) puts the lamp material back to white (`0xffffff`), `LAMP.out = -1`, `LAMP.on = false`. The dead tower's glow is back the same frame; the veil fades at 1.5 per second (0.67 s from full). Comment (line 3560): "The lights are back for the next hitter."

**Not in the code** (I looked and found nothing): no change to the sky, no change to the crowd's look, no halo board or ribbon board message about the lights, no per-lamp flicker on the other towers' lamp panels (only their glow sprites dim), no relight animation. The only board change is the usual `scoreboard('HOME RUN', feet)` at 4.7 s (line 5172). Whether additive things (glows, sparks, lasers) draw over or under the dark panel was not checked on screen.

## 5. Sounds, haptics, calls, HUD

Signatures: `tone(type, f0, f1, dur, vol, delay)` (line 3476), `noise(dur, filterType, f0, f1, vol, q, delay)` (line 3473). `SND.boom()` = `tone('sine',90,30,.6,.6)` + `noise(.5,'bandpass',2400,5000,.18,.6,.05)` (line 3705). `SND.zap()` = `noise(.25,'highpass',2500,6000,.25,3)` + `tone('sawtooth',1400,200,.2,.12)` (line 3706).

| When | Sound | Haptic |
|---|---|---|
| 1.1 s, the cut | `SND.boom()`, `SND.zap()` | `buzz([40,40,40,40,120])` |
| 3.0 s, the smash | `SND.zap()` now and again at 160, 420, 900, 1500, 2200 ms (`zapStart`); `SND.boom()`; `noise(.5,'highpass',3200,1100,.7)`; `noise(.25,'bandpass',1800,500,.6,1,.08)`; `crowdPump(1)` (the roar swells, plus a slice of `cheer_big` at 0.5, line 3625) | `buzz([60,40,60,40,200])` |
| 3.0 s, the plate (same frame) | four triangle notes 660, 880, 1100, 1320 Hz, 0.12 s, volume 0.4, 70 ms apart (`bdgShow`, line 5294) | `buzz([20,40,20,40,90])`, which replaces the smash buzz because it is called later in the same frame (my reading; not felt on a phone) |
| 4.7 s, the end | `SND.boom()`, then the payoff | `buzz([40,50,90])` |

**Calls and plate.**

- 1.1 s: nothing (line 6742: `if(flight.rev||flight.lamp){}`).
- 3.0 s: the LIGHTS OUT plate as the call (`bdgShow(B, true)`, class `lead`; "ACHIEVEMENT UNLOCKED" if new on the device, "ACHIEVEMENT" if not; up for 3.0 s unless a callout takes it down). Trophy row: `['lamp','LIGHTS OUT','Smash a light tower', bulb]` (line 5270). See point 2 at the top for when the words show instead.
- 4.7 s: `pop('GONE!', '<feet> FT · +N RUNS', 'hot', true)` (line 5172), or a trophy plate earned at the payoff in its place (`hr`, `odhr` and so on are queued just before it). This takes the LIGHTS OUT plate down after 1.7 s; it does not come back (it had been up over a second, line 3729). `badge('lamp')` runs again at line 5163 but does nothing the second time.
- No feet readout during the show (`hrFtShow` skips `F.lamp`, line 7256).

**HUD classes.** `cel` on `#hud` from the cut until the flight is done (line 1471), and it stays through `trot`. `pcut` on `#hud` while the tower camera is on (line 2105). Together they hide `#tbar`, `#tim`, `#sharp`, `#card`, `#hitinfo`, `#pitchinfo` (line 293).

**A tap.** Any tap (or the swing key) after 0.45 s ends the homer there and then: `flight.play.endT = min(endT, tf + .05)` (lines 5343, 5432). If the tap comes before the smash, **the smash never happens**: no dark, no plate from the show, though `badge('lamp')` still runs in the payoff (line 5163) so the trophy is still earned. If it comes after the smash, the dark stays through the celebration as normal.

**Lasers.** `lampSmash` sets `LAS.on=false` (line 3562); the beams fade out at 1.6 per second (line 3581). While `LAMP.on` is true no laser show can start: the three start points all check `!LAMP.on` (lines 5173, 6783, 6856), and the one at the wall also checks `!flight.lamp`. So no lasers from the smash until the next hitter. The rocket and the flyover are already off for every orbit-type show (`!flight.orbit`, line 6783).

## 6. Known flaw (already with the owner as D7)

`OUTTA HERE!` (`pop`, with `SND.boom()`) fires at `tr.hrT - 0.9` and the horn (`sfx('horn',1.5)`) at `tr.hrT` of the simulated flight (lines 6779 to 6781), which this show does not follow. They land wherever that clock puts them, usually mid-show. If OUTTA HERE! lands after the smash it takes the LIGHTS OUT plate down (the plate comes back once only if it had been up under 1.1 s). I did not work out `hrT` for the forced rig homer.

## Not confirmed

- Nothing was run. All timings are read from the code; table positions are my arithmetic.
- How the trail, the big ball and the glow actually look from the side camera, and whether the ball reads as a "rope".
- Whether the plate and OUTTA HERE! collide in a given take (depends on `tr.hrT`).
- Draw order of the dark panel against glows, sparks and arcs.
- Whether the smash buzz is audible under the plate buzz on a phone.
- With the Tripo tower loaded, exactly where the 15-lamp panel sits against the bank point (the sparks are centered on the old bank point (x, 87, z); the new panel is at local (1.2, 87.9, 7) on the tower, line 2963 `TWL`).
- The separate "OFF THE LIGHT TOWER!" clang (line 6754) and the Derby target `lamp: LIGHTS OUT! / TOWER LAMPS` (line 7194) are different features and are not part of this show.
