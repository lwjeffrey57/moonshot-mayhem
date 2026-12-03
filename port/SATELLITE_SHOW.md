# The SPACE JUNK (satellite) home run show: build sheet

> **Checked in a running game (3 Dec, BUILD 1064, rig `tools/checks/shw.js`, 440x956).** The rest of this page was read from the code by a helper. What the rig measured (camera positions, the ball's size on screen, what the trail looks like) and what it did not is in `UNITY_265IEW.md` items 265. The rig's lens is about 12 degrees wider than the base lens the page quotes (see the note in `ORBIT_HOMER_SHOW.md`); build to the base lens.

Read from `index.html` at BUILD 1064 (tag on line 1243). Line numbers are from that file. Nothing here was run or looked at on screen: it is all read from the code, plus my own arithmetic where marked "(my math)". Things I could not confirm are flagged where they come up and listed at the bottom.

Web axes: home plate near the origin, mound at z = -18.4, center field is -z, y is up. Units are meters. Times are seconds after contact (`tf = now - flight.t0`, line 6734) unless it says "after the cut".

**One thing to clear up in the question first.** "DIRECT HIT! at 3.1 s" is 3.1 s after the camera cut (`now - flight.orb >= 3.1`, line 6777), not after contact. The cut is at 1.1 s, so the hit is at **4.2 s after contact**. "WAY UP THERE! at 1.1 s" is after contact (line 6742).

**A second thing: in a real game the player does not see the words DIRECT HIT!.** `badge('sat')` runs just before `pop('DIRECT HIT!','','hot')` (line 6777). `pop()` checks for a trophy earned in the last 80 ms and, if there is one, shows the trophy plate as the call and returns without showing the words (lines 3730 to 3731; `'sat'` is in its list `R`). `badge()` queues a plate the first time each game whether or not the trophy is new on the device (lines 5284 to 5285, `S.bdgGame`). The show itself can only come up once a game. So the SPACE JUNK plate stands in for DIRECT HIT! every time in normal play. The words only show when a rig forces the show a second time in one game (the badge is then skipped), or while the player is pitching (`PD.on`, line 5284), which cannot happen here. Read from the code, not seen running.

## Timeline (no bat-flip hold)

| Time after contact | What happens | Line, name |
|---|---|---|
| 0 | Contact. Show picked. `flight.orbit=true`, `flight.sat=true`. Satellite placed 430 out along the hit line at height 500 (`satPlace`). `play.endT += 9` (a holding number, replaced at 1.1 s). Ball starts up its own Bezier curve, not the normal arc | 5000, 5002, 5004, 5225 |
| 0 to 1.1 | Ordinary ball-follow camera. Ball covers the first 22% of the curve: `u = 0.22 * ease(min(1, tf/1.1))` | 6926 to 6931, 6743, `ease` 1356 |
| 1.1 | `flight.orb = now`. `flight.orbFrom = bez(0.22)`. End time set: `play.endT = tf + 4.7` = 5.8 s. Callout `pop('WAY UP THERE!','','cool')`. `SND.boom()`, `SND.zap()`, `buzz([40,40,40,40,120])`. Hard cut to the high camera. `#hud` gets class `cel`. Glow goes to full, ball and glow switch to the big size rules | 6742, 6775, 6879, 1471 |
| 1.1 to 4.2 | Ball climbs the rest of the curve: `u = 0.22 + 0.78 * pow(clamp((now-flight.orb)/3.1, 0, 1), 1.5)`. Camera pans with the ball and drifts 4% of the ball's travel. Satellite turns slowly | 6743, 6879, 5239 |
| 4.2 | THE HIT (`flight.satHit = now`). `satBreak()`, `flash(.8)`, two spark bursts (90 gold, 60 blue), `SND.boom()`, `SND.zap()`, a second `SND.zap()` 160 ms later, `buzz([60,40,60,40,160])`, `shake = max(shake, .4*FX)`, `rumble = 1`, `badge('sat')`, `pop('DIRECT HIT!','','hot')` (shown as the SPACE JUNK plate, see above). Ball and glow hidden. Camera look-at locks on the satellite's spot | 6777, 6778, 6879 |
| 4.2 to 5.8 | Pieces fly apart and tumble for 1.6 s. Sparks fade. Camera does not move | 5238 |
| 5.8 | `tf >= play.endT`: a last burst of 30 sparks at the ball's spot, `SND.boom()`, ball and glow off, `finishPlay()`. Normal homer payoff follows | 6786 to 6788, 5133 |

Total length: **5.8 s** from contact (1.1 + 3.1 + 1.6). With a bat-flip hold (`flight.admire`), the 1.1 s start waits for `flight.A` (line 6742: `tf>=1.1&&!(flight.admire&&tf<flight.A)`); `flight.A` is 1.2 to 3.9 s (line 5047), so up to 3.9 + 4.7 = 8.6 s. Everything after the cut keeps the same lengths.

## 1. How it is picked, and how a rig forces it

**The gate** (line 5000). All must hold at contact:

- `flight.od`: Overdrive is on (`S.over && S.overOn`, line 4997)
- `play.type === 'hr'`
- not the Apollo lander homer (`!flight.apollo`, line 4999)
- a roll: `Math.random() < 0.65 * showPw(b)` with at least one show left (`odAvail().length > 0`)

`showPw(b)` (line 3947): 0.13 if the hitter's `pwr` is under 0.92, else `clamp(0.75 + (pwr-0.92)*2.2, 0.75, 1.25)`. So about 8.5% for ordinary hitters, 49% to 81% for sluggers (my math).

**Which show** (`odAvail` line 5263, `odPick` lines 5264 to 5265). Four cards: `rev`, `lamp`, `sat`, `earth`, weights 3, 2, 2, 3. So `sat` is 2 in 10 when all four are available.

- Once a game: `S.odUsed[k]=1` (line 5265), cleared at the start of a game (`S.odUsed={}`, line 4639).
- Never the same one twice running, even across games: `odLastK`, saved as `mm_odlast` (line 5260); `odAvail` leaves it out.
- Dealt from a bag (`odBag`) that refills only when empty (line 5264).

**Satellite or saucer** (line 5004). When `sat` is dealt and the saucer model is loaded (`UFO.ok`), half of them become the saucer show instead: `UFO.ok && (DBG.ufo || (!DBG.sat && Math.random() < .5))`. So the satellite itself is about 1 in 10 of the shows. With `DBG.sat` set it is always the satellite (unless `DBG.ufo` is also set).

**Forcing it in a rig.** `DBG` and `S` are on `window.__mm` (line 7352; `DBG` defaults line 7079). This is the same recipe `tools/checks/orb.js` uses for the orbit show, with `rev` swapped for `sat`:

1. `__mm.DBG.sat = true` : picks this show, skips the odds roll (line 5000), and rules out the saucer (line 5004). Leave `DBG.lamp` false (it wins over `sat`) and `DBG.ufo` unset.
2. `__mm.S.over = true; __mm.S.overOn = true; __mm.S.juice = 1` : Overdrive on, so `flight.od` is true.
3. `__mm.S.apoG = true` : stops the Apollo lander show taking the hit first (lines 4972, 4986 need `!S.apoG`).
4. `__mm.DBG.trail = true` : makes `kind` empty (line 5040), so no bat-flip hold and the times are exactly 1.1 / 4.2 / 5.8 s. It does not turn on the chase camera, because line 5042 needs `!flight.orbit`.
5. `__mm.DBG.auto = true; __mm.DBG.shot = 'hr'` : the auto-swing (line 6796) and a forced homer (line 4961: launch 28 to 31 degrees, speed 49 to 50.5, spray held to plus or minus 15 degrees).
6. Step until `__mm.flight && __mm.flight.sat`. Time in the show is `__mm.now() - __mm.flight.t0`. `__mm.flight.orb` is set from 1.1 s, `__mm.flight.satHit` from 4.2 s.

A forced show does not go through `odPick`, so it is not marked used and can be staged again. But the trophy plate is once a game: on a second forced run in the same game the words DIRECT HIT! show instead of the plate. Start a new game (`__mm.newGame()`) for each take if you want the plate.

Other bookkeeping at the pick (line 5000): `S.orbN++`, `orbSeen=true`, `localStorage mm_orbit='1'`.

## 2. The ball's path and speed

**The curve.** A cubic Bezier through four points, `flight.orbP` (lines 5002 and 5004). `p0` is the contact point (`new V3(pitch.tx, pitch.ty, clamp(-dt*6, -.7, .3))`, line 4978) and (dx, dz) is the flat direction of the hit (`v0` flattened and normalized, line 5002):

- P0 = `p0`
- P1 = `p0` + 46 along the hit line, 15 higher than `p0`
- P2 = `p0` + 190 along the hit line, at height y = 250 (the satellite show moves P2; the other shows use 135 and 96)
- P3 = `T0` = `p0` + 430 along the hit line, at height y = 500. This is where the satellite sits.

Point on the curve: `bez(u) = P0*(1-u)^3 + 3*P1*(1-u)^2*u + 3*P2*(1-u)*u^2 + P3*u^3` (line 6741).

**Progress** (line 6743):

- Before the cut: `u = 0.22 * ease(min(1, tf/1.1))`, `ease(t) = t*t*(3-2*t)` (line 1356).
- After the cut: `u = 0.22 + 0.78 * pow(clamp((now-flight.orb)/3.1, 0, 1), 1.5)`.
- The ball reaches P3 (u = 1) exactly 3.1 s after the cut. That is the same moment the hit fires (line 6777), so the ball arrives at the satellite's center on the frame of the hit.

**Speeds (my math, from the formulas, for a hit to dead center with p0 = (0, 1, 0)):**

| Time | Ball position | Speed (units a second) |
|---|---|---|
| 0.6 | (0, 16, -22) | 87 |
| 1.1 (the cut) | (0, 40, -45) | about 0: both formulas have zero speed here, so the ball hangs for a beat at the cut |
| 1.5 | (0, 52, -55) | 61 |
| 2.0 | (0, 85, -82) | 110 |
| 3.0 | (0, 217, -185) | 231 |
| 4.0 | (0, 445, -378) | 366 |
| 4.2 (the hit) | (0, 500, -430) | about 390 on arrival |

It keeps speeding up all the way in: no ease-out before the hit. Ground shadow is off for the whole flight (`ballShadow.visible=!flight.orbit`, line 6770). The ball still spins (line 6740 uses the simulated flight's points).

## 3. Cameras

**Shot A, 0 to 1.1 s: the ordinary follow camera** (lines 6926 to 6931).

- `h` = flat distance of the ball from the origin; `back = 13 + h*0.14`; `r = min(72, max(0, h - back))`
- Wanted position: x = `bp.x/h*r - 0.1*(1 - min(1,h/30))`, y = `max(1.9, 3 + bp.y*0.45 + h*0.05)`, z = `bp.z/h*r + 3.7*(1 - min(1,h/30))`
- Position eases at `k = 1 - exp(-2.6*rdt)`; look-at eases to the ball at `1 - exp(-9*rdt)`

**Shot B, 1.1 s to the end (5.8 s): one high camera, hard cut in** (line 6879; the branch starts on line 6877, `flight.orb && !flight.done`).

- Position: `(orbFrom.x*0.45 + 16, 104, orbFrom.z*0.45 + 34)` plus `0.04 * (ball.position - orbFrom)`. `orbFrom` is the ball's spot at the cut, `bez(0.22)` (line 6742). Code comment: "from high over the park, clear of every deck and roof, looking up and out at it".
- For a hit to dead center (my math): `orbFrom` = (0, 40.5, -44.6); camera starts at (16, 104, 13.9) and creeps to (16, 122.4, -1.5) by the hit. So the move is small: about 18 up and 15 toward center field over 3.1 s, following 4% of the ball's travel. It stops when the ball stops (at the hit).
- Look-at: the ball, exactly, every frame (`camLook.copy(ball.position)`), until the hit. From the hit on: `SAT.g.position`, the satellite's center. That is the same point the ball just reached, so there is no jump.
- Smoothing: none. Line 6882 lerps the camera at factor 1 for the first 0.08 s and 0.2 after, but line 6933 then copies `camPos` straight onto the camera, so it is a hard cut and a locked follow. `camera.lookAt(camLook)` on line 6937.
- Lens: nothing special. `camera.userData.baseFov` (line 2133): `clamp(2*atan(tan(31 deg)/aspect), 42, 68)` degrees vertical, which is 42 on a 16:9 screen and 68 on an upright phone (my math), plus `fovKick` and `wkFov` (line 6941). `fovKick = (4 + 10*q)*FX` at contact (line 5012), dying at `exp(-5*rdt)`. See the caution in `port/ORBIT_HOMER_SHOW.md`: the rig's stills read about 13 degrees wider than the base lens, cause not proven.
- There is no second camera and no cut at the hit. One shot from 1.1 s to the end.

**Distances from the camera (my math, dead center):** ball at the cut 88; ball at 3.0 s 222; ball at 4.0 s 499; ball and satellite at the hit 571. The satellite is 595 from the camera at the cut and 571 at the hit (about 563 to 587 for a hit 30 degrees off center).

## 4. The ball's drawn size, glow and blue trail

Ball mesh: sphere radius 0.05 (line 3283). Glow: a `Sprite` with `glowTex` (64 px soft round dot, line 2205), additive, no depth write (line 3286). `dc` = camera to ball distance (line 6768).

| Shot | Ball scale | Glow size | Glow opacity | Glow color |
|---|---|---|---|---|
| A (0 to 1.1 s) | `max(1, dc*0.05)` (6768) | `max(0.3, dc*0.04)` (6773) | 0.8 (`flight.tb` is true: an Overdrive swing is always turbo, line 5354) (6773) | 0x3a9bff (`flight.od`, 6774) |
| B (1.1 to 4.2 s) | `max(1, dc*0.075)` (6775) | `max(5, dc*0.11)` (6775) | 1 (6775) | 0x3a9bff |
| After the hit | hidden (`ball.visible=false`, 6778) | n/a | 0 (6778) | n/a |

Sizes in shot B (my math, dead center): at the cut, ball scale 6.6 (radius 0.33), glow 9.7 wide. At 3.0 s, scale 16.6 (radius 0.83), glow 24 wide. At the hit, scale 43 (radius 2.1), glow 63 wide. Because both grow with distance, the ball and glow stay about the same size on screen the whole climb. At the hit the glow is about two thirds as wide as the satellite (63 against about 94, see below).

The ball is also drawn over everything once it is past 88 from the plate (depth test off, line 6805).

**Blue trail.** `trail(flight, flight.trailC, dc>9, hot)` (line 6772; function lines 6638 to 6657). No pattern argument is passed.

- Color `flight.trailC` = [0.2, 0.55, 1] in Overdrive (line 4997). `hot` is true (`flight.tb`).
- Far pool (`dc > 9`, always true in shot B): `fxT = makeFx(2600, .55)` (line 3415): 2,600 particles, 0.55 world units each.
- Laid by distance: one step every 0.16 units, at least 1 and at most 40 steps a frame (line 6641), each jittered up to 0.05 on each axis.
- Per step (lines 6654 to 6655): one tail particle, life 0.45 to 0.8 s, color (0.2, 0.3025, 0.4); every second step one bright core particle, life 0.1 to 0.2 s, color (0.7, 1, 1).
- Drift: x and z within 0.15, y from -0.05 to 0.3 units a second (line 6643). No gravity. Fades in a straight line to black (line 3412), additive.
- Guard (line 6640): if the ball moved more than 12 units in a frame, nothing is laid that frame. At the speeds above that is never hit at 60 frames a second (390 a second is 6.5 a frame), but at 30 frames a second it trips from about 360 units a second, which is roughly the last quarter second before the hit (my math).
- My reading, not seen: 0.55 unit particles from 90 to 570 away are very small on screen, and with the 40 step cap the trail gets sparse once the ball covers more than 6.4 units a frame (from about 3.6 s at 60 frames a second). The glow sprite does most of the work in this shot. A Unity build may want a ribbon that scales with distance to read the same.
- After the hit the ball is hidden but `trail()` still runs with the ball parked at P3, so it lays one tail particle a frame at the impact point. Tiny at that range.

## 5. The satellite

There are two builds. The Tripo model replaces the box one if `sat.txt` loads (line 4591).

**Group** `SAT.g` (line 5217): scale 1.5 (line 5224), hidden until placed.

**Box build (fallback), lines 5218 to 5223.** All `MeshBasicMaterial`, no fog. Sizes before the 1.5 scale. Six parts, each one a piece that can fly off:

| Part | Shape | Color | Position |
|---|---|---|---|
| 0 Bus | Box 9 x 9 x 13 | 0xd9a521 gold | (0, 0, 0) |
| 1, 2 Solar wings | Box 26 x 0.5 x 10 each, with 5 ribs (box 0.35 x 0.6 x 10, color 0x9fc4ff) at x = -10, -5, 0, 5, 10 | 0x1f4fd6 blue | (-18.5, 0, 0) and (18.5, 0, 0) |
| 3 Dish | Open cone radius 5, height 3.2, 14 sides, double sided, turned over (`rotation.x = PI`) | 0xe8ecf5 | (0, 7.5, 2) |
| 4 Mast | Cylinder radius 0.25, length 9 | 0xcfd6e6 | (0, -8, -3) |
| 5 Beacon | Sphere radius 0.9 | 0xff3b3b red | (0, -12.6, -3) |

Wingtip to wingtip is 63, times 1.5 = about 94 units across (my math).

**Tripo build, lines 4591 to 4594.** The model `sat.txt` is cut into three pieces by where each triangle sits across the model: left of x = -0.17, right of x = 0.17, and the middle (the bus). Each piece is scaled 62 and hung in a holder group at x = 0, -0.34*62 = -21.1, and +21.1, with the mesh dropped 0.26*62 = 16.1. Material color set to white, no fog. So with the Tripo model there are **three pieces: bus, left wing, right wing**. With the group's 1.5 scale the model is drawn at 93 times its file size. I did not open `sat.txt`, so its true width is not confirmed; the cut lines suggest about one model unit wide, so about 93 units across, close to the box build.

**Where it sits** (`satPlace`, line 5225, called from line 5004): at `T0` = `p0` + 430 along the hit line, y = 500. It is always dead on the ball's line, whatever direction the homer goes.

**Attitude and turn:** `SAT.g.rotation.set(0.35, yaw + 0.6, 0.25)` with `yaw = atan2(dx, dz)` (the hit direction). Before the hit it turns slowly about its own y: `SAT.g.rotation.y += dt * 0.12` radians a second (line 5239), about 0.5 radians (29 degrees) over the 4.2 s. After the hit the group stops turning and the pieces move instead.

**Distance from the camera:** about 571 at the hit (dead center, my math). About 9 to 10 degrees wide on screen against a 42 degree lens on a wide screen.

It is hidden again by `satTick` once the current flight is not a `sat` flight (line 5237).

## 6. THE IMPACT (4.2 s after contact; line 6777)

**Flash.** `flash(.8)` (line 3871): the full-screen `#flash` layer (line 747: a radial gradient centered at 50% 55%, white in the middle, `rgba(255,240,180,.7)` at 40%, clear at 75%) jumps to opacity `0.8 * FX` and fades to 0 over 0.35 s. `FX` is 1, or 0.25 with reduced motion (line 1359).

**Sparks.** Two calls to `burst(fx, p, n, sp, life, col, gr, up)` (line 3417) on `fxL` (`makeFx(900, 2.2)`, line 3415: 900 particles, each 2.2 world units, additive soft dots that fade to black over their life), both at `SAT.g.position`:

| Burst | Count | Speed | Life | Color (r, g, b) | Gravity, lift |
|---|---|---|---|---|---|
| 1 | 90 | 95 x rand(0.3, 1) = 28.5 to 95 units a second | 1.7 x rand(0.5, 1) = 0.85 to 1.7 s | (1, 0.85, 0.4) gold | 0, 0 |
| 2 | 60 | 50 x rand(0.3, 1) = 15 to 50 units a second | 1.3 x rand(0.5, 1) = 0.65 to 1.3 s | (0.6, 0.85, 1) pale blue | 0, 0 |

Directions are random over the whole sphere. Straight lines, no gravity, no drag. The gold ones reach up to about 160 units out before they die, about 1.7 times the satellite's width (my math).

**The pieces** (`satBreak`, line 5226; moved by `satTick`, line 5238). Every part gets a velocity and a spin, in the satellite group's own space (so on screen they are 1.5 times faster and turned by the group's attitude):

- Each piece flies away from the center along its home position: `home.normalize() * rand(8, 16)` plus a random kick of (rand(-5,5), rand(-3,6), rand(-5,5)).
- Piece 0, the bus, is at the center and has no "away", so it is set by hand: `(rand(-3,3), rand(-2,2), -14)`. That is 14 units a second along the group's -z, which is roughly back the way the ball was going, turned by the group's attitude (not worked out exactly).
- Spin: `(rand(-3,3), rand(-3,3), rand(-3,3))` radians a second on each axis, constant.
- No gravity, no slowing. Straight lines.
- How many: 3 with the Tripo model (bus and two wings), 6 with the box build.
- Which way: the two wings go out to the sides (their homes are on the x axis), each 8 to 16 plus the kick. In the box build the dish goes up and the mast and beacon go down.
- How fast on screen: 12 to 24 world units a second along the main line (8 to 16 times 1.5), plus the kick. In the 1.6 s they are seen, a wing travels roughly 20 to 45 units, which is a quarter to a half of the satellite's own width (my math). So this is a slow, heavy drift apart, not a blast: the flash and sparks carry the violence.
- How long seen: 1.6 s (4.2 to 5.8), less if the player taps.
- `satTick` caps its time step at 0.05 s (line 5237).

**Camera shake.** Two things:

- `shake = max(shake, 0.4*FX)` (line 6777). Line 6934: each frame the camera's x and y are moved by a random amount within plus or minus `shake`, and `shake` dies at `exp(-7*rdt)`. At 571 away a 0.4 unit move is very little on screen (my reading).
- `rumble = 1` (line 6777). Lines 6938 to 6939: after the camera is aimed, with `t` the wall clock in seconds and `a = rumble*FX`, it is rolled `(sin(47t) + sin(71.3t)) * 0.007 * a`, pitched `(sin(53.7t) + sin(83.1t)) * 0.0045 * a` and yawed `sin(61.3t) * 0.0035 * a` radians. `rumble` dies at `exp(-3.5*rdt)`. This is the one that shows: up to about 0.8 degrees of roll at the start.

## 7. After the hit

- **The ball:** hidden, with its glow at 0, from the frame of the hit (line 6778). It does not bounce, pass through or come back. Its position stays at P3.
- **At 5.8 s** (line 6787): `burst(fxL, ball position, 30, 14, .9, [1,.9,.6], 4, 4)`: 30 sparks, speed 4.2 to 14, life 0.45 to 0.9 s, color (1, 0.9, 0.6), gravity 4, lift 4. Then `SND.boom()`. This is the ordinary end-of-homer puff every homer gets; here it lands on the wreck. Then `finishPlay()` (line 6788).
- **Then:** the normal homer payoff. The celebration camera (line 6924) goes to (0, 18, -12) looking at (8, 58, -150). It only hard-cuts when the old camera is under y = 3 or more than 500 from the origin; this camera is at about (16, 122, -1), so by my reading it glides there at `1 - exp(-3*rdt)`, with the look-at sweeping down from the satellite. Not seen running.
- The pieces keep drifting until the satellite is hidden (when the next flight starts or the flight is cleared, line 5237). They are out of the picture by then.

## 8. Sounds and haptics

All synthesized; this show plays no sound file of its own. `tone(type, f0, f1, dur, vol, delay)` is an oscillator sweeping f0 to f1 Hz (line 3476); `noise(dur, type, f0, f1, vol, q, delay)` is filtered noise (line 3473).

- `SND.boom()` (line 3705): `tone('sine', 90, 30, .6, .6)` plus `noise(.5, 'bandpass', 2400, 5000, .18, .6, .05)`
- `SND.zap()` (line 3706): `noise(.25, 'highpass', 2500, 6000, .25, 3)` plus `tone('sawtooth', 1400, 200, .2, .12)`

| Time | Sound | Haptic (`buzz`, ms on, off, on...; line 3735, `navigator.vibrate`) | Line |
|---|---|---|---|
| 1.1 | `SND.boom()`, `SND.zap()` | `buzz([40,40,40,40,120])` | 6742 |
| 4.2 | `SND.boom()`, `SND.zap()` | `buzz([60,40,60,40,160])` | 6777 |
| 4.36 | `SND.zap()` again (`setTimeout`, 160 ms, real time) | | 6777 |
| 5.8 | `SND.boom()` | | 6787 |

**Sounds from the ordinary homer code that can land inside the show** (the known open flaw D7 in `OWNER_DECISIONS.md`): the "OUTTA HERE!" call with a `SND.boom()` at `tr.hrT - 0.9` (line 6779) and the horn `sfx('horn', 1.5)` at `tr.hrT` (line 6782), both timed off the simulated flight (`tr`), not the show's curve. `tr.hrT` is when the simulated ball would clear the wall. If that falls before 5.8 s they fire mid-show, and "OUTTA HERE!" would replace WAY UP THERE! on screen. The lasers can start then too (line 6783, `lasWant`). The flyover and rocket are shut out (`!flight.orbit`, lines 6782 to 6783). Fireworks bursts and crowd camera flashes also run during any homer (lines 6791 to 6792) and use the same `fxL` pool. Do not copy the mid-show horn into Unity without a ruling on D7.

## 9. Callouts, the trophy plate, the HUD, taps

- **1.1 s: `pop('WAY UP THERE!','','cool')`** (line 6742). Style `cool`, short: `#pop.go` runs the `slam` animation for 1.5 s (line 482) and holds the trophy plate off for 1.7 s (line 3729). Position: `#pop` top 12.5%, or 15% on a phone (lines 223 to 224).
- **4.2 s: `badge('sat')` then `pop('DIRECT HIT!','','hot')`** (line 6777). As said at the top, the plate takes the place of the words. The plate (`#bdg`, `bdgShow`, line 5293): small line "ACHIEVEMENT UNLOCKED" the first time ever, "ACHIEVEMENT" after that; icon 🛰️; name "SPACE JUNK"; under it "Take out the satellite" (`BADGES`, line 5270). It runs `bdgIn` for 3.1 s (line 681; drops in from 140 px above, small overshoot, holds, lifts out, line 682). Position: top 9% (line 458), or top 172 px on a phone (line 681). It is still up when the show ends at 5.8 s; the payoff call takes it down (line 3729; it comes back once only if it had been up under about 1.1 s).
- If the player taps out before the hit, the trophy is still given at the payoff (line 5163: `else if(f.sat)badge('sat')`).
- **HUD.** From the cut (1.1 s) to the end `#hud` has class `cel` (line 1471: `flight.orb && !flight.done`). The only `cel` rule I found (line 293) hides `#tbar`, `#tim` and `#sharp`. Nothing else is hidden by this show: there is no full hide like the orbit show's `rv`. What those three ids are on the glass I did not trace.
- **Tap** (line 5343; keys and pad the same way per the sister page). Once 0.45 s have passed since contact, a tap on any homer sets `play.endT = min(endT, tf + 0.05)`. The show ends a twentieth of a second later, wherever it is: the 30-spark puff, the boom, `finishPlay()`. Nothing on screen says so. A tap before the hit means the satellite never breaks and no flash or bursts play. (During a bat-flip hold the first tap instead cuts to the ball, line 5342.)

## Stills: when to shoot (seconds after contact, with `DBG.trail` set)

| Time | What it shows |
|---|---|
| 0.6 | Shot A, follow camera, ball off the bat |
| 1.3 | Just after the cut: high camera, ball nearly still, WAY UP THERE! up |
| 2.6 | Mid climb: ball, glow, trail |
| 3.9 | Closing on the satellite, both in frame |
| 4.15 | Last frames before the hit: ball glow against the whole satellite |
| 4.25 | Just after: flash, sparks starting, rumble. The flash is a CSS fade on real time, so a rig that fast-forwards may miss it |
| 4.6 | Sparks spread, pieces starting to part, plate dropping in |
| 5.2 | Pieces apart, plate up |
| 5.75 | Last frame before the end |

## Not confirmed from the code

- Nothing was run. No frame was looked at. Every "on screen" remark is my reading of the numbers.
- That the SPACE JUNK plate replaces DIRECT HIT! is read from `pop()` and `badge()`; worth one still at 4.6 s to prove it.
- The Tripo model's real size and look (`sat.txt` not opened). Which build a player sees depends on that file loading.
- The exact world direction the bus flies (group attitude times its -z) was not worked out.
- The follow camera numbers for shot A are from lines 6926 to 6931 as printed; whether a bat-flip hold or `flight.cut` changes the first second was not traced beyond the sister page.
- What `#tbar`, `#tim`, `#sharp` are.
- The glide (not cut) into the celebration camera after the show.
- When `tr.hrT` falls for a typical forced homer, so whether OUTTA HERE! and the horn land inside this 5.8 s show.
- Lens: base value only; see the lens caution in `port/ORBIT_HOMER_SHOW.md`.
- `rdt` (real frame time) and `wkFov` were taken at face value.
- All speeds, distances and sizes marked "(my math)" are for a hit to dead center from p0 = (0, 1, 0); they shift a little with the hit's direction and contact height.
