# The YOU HIT IT INTO ORBIT! home run show (code name `rev`): cameras, ball path, blue trail

> **Checked in a running game (3 Dec, BUILD 1064, rigs `tools/checks/orb.js` and `tools/checks/cel.js`).** The rest of this page was read from the code by a helper. What the rig confirmed and what it did not is in the review item named here: `UNITY_REVIEW.md` item 257. One correction that applies to the whole page: where it gives the lens as 42 degrees on a wide screen and 68 on an upright phone, that is the base lens from line 2133. The rig's stills read about 13 degrees wider (55 at 1280x720, 81 at 440x956). I believe that is the lens kick from contact not dying away while the rig fast-forwards, not what a player sees a few seconds after contact, but I have not proven it. Build to the code's base lens and use the stills for where things sit, not for how wide the lens is.

Read from `index.html` at BUILD 1064 (the tag on line 1243). Line numbers are from that file. Web axes: home plate near the origin, the mound at z = -18.4, center field is -z, y is up. Distances are meters (the game turns them into feet with x 3.281). Nothing here was run or measured on screen: it is all read from the code. Things I could not confirm are listed at the bottom and flagged where they come up.

One naming trap first: `window.__rev=REV` on line 5558 is NOT this show. That `REV` is the playtest panel's saved verdicts (thumbs up, thumbs down, notes), a different object in a different scope. The show's `REV` is the constant on line 5242 and it is not put on `window`. A rig reaches the show through `__mm.flight` and `__mm.DBG` (line 7352).

## Timeline at a glance (no bat-flip hold)

Times are seconds after contact (`tf = now - flight.t0`, line 6734).

| Time | What happens | Where |
|---|---|---|
| 0 | Contact. The ball starts up its own curve, not the normal arc | 5000 to 5002 |
| 0 to 1.1 | The ordinary follow camera | 6926 to 6931 |
| 1.1 | `flight.orb` is set. Hard cut to the camera behind the plate. Boom, zap, buzz. End time set to 1.1 + 1.9 + 6.2 = 9.2 | 6742 |
| 1.1 to 3.0 | Part one: watching it leave the park (1.9 s, `REV.cut`) | 6881 |
| 3.0 | Hard cut to space. HUD hidden, caption on, badge, sounds | 6744, 5254 |
| 3.0 to 9.2 | Part two: once round the Moon and a little more (6.2 s, `REV.dur`) | 5253 to 5257 |
| 9.2 | Spark burst at the ball, the ball is hidden, `finishPlay()` runs, which calls `revOff()` | 6786 to 6788, 5133, 5258 |

If the homer is also a bat-flip one (`flight.admire`), the 1.1 s start waits until `flight.A` instead (line 6742: `tf>=1.1&&!(flight.admire&&tf<flight.A)`). `flight.A` is between 1.2 and 3.9 s (line 5047: `Math.max(1.2,Math.min(kind==='show'&&!flight.trot?3.9:2.5,play.endT-1.3))`). Everything after that keeps the same lengths: 1.9 s then 6.2 s.

## (a) Part one: the ball leaving the stadium

**The ball's path.** A cubic Bezier curve through four points, `flight.orbP` (line 5002), where `p0` is the contact point and (dx, dz) is the flat direction of the hit:

- P0 = `p0`
- P1 = `p0` + 46 along the hit direction, 15 higher
- P2 = `p0` + 135 along the hit direction, at height y = 96
- P3 = `ORB_TO` = (94, 462, -858) (line 5303), the same far point for every hit

How far along the curve the ball is (line 6743):

- Before `flight.orb`: `u = 0.22 * ease(min(1, tf/1.1))`, with `ease(t) = t*t*(3-2*t)` (line 1356). So it covers the first 22% of the curve in 1.1 s.
- After `flight.orb`: `u = 0.22 + 0.78 * pow(clamp((now-flight.orb)/3.1, 0, 1), 1.5)`. The 3.1 and the 1.5 are the numbers for every show but the light tower.
- At the cut to space (1.9 s in) that is u = 0.22 + 0.78 * (1.9/3.1)^1.5 = about 0.59. The ball never reaches P3: the cut comes first.

**Camera, 0 to 1.1 s (before the show's own camera).** The ordinary ball-follow camera, lines 6926 to 6931 (the last `else if(flight)` branch of `updateCamera`):

- h = flat distance of the ball from the origin; `back = 13 + h*0.14`; `r = min(72, max(0, h - back))`
- Wanted position: x = `bp.x/h*r - 0.1*(1 - min(1,h/30))`, y = `max(1.9, 3 + bp.y*0.45 + h*0.05)`, z = `bp.z/h*r + 3.7*(1 - min(1,h/30))`
- Smoothing: position eases to that at `k = 1 - exp(-2.6*rdt)`; the look-at eases to the ball at `1 - exp(-9*rdt)` (`rdt` is real frame time)
- If the bat-flip hold is on, the camera stays on the hitter instead (lines 6918 to 6920) until `flight.A`.

**Camera, part one proper (1.9 s).** Line 6881, runs while `flight.rev && !flight.revOn`:

- Position: fixed at (-2.2, 3.4, 9). That is behind the plate, a little up and a touch to the third-base side. It does not move and has no offset from the ball.
- Look-at: the ball's exact position, every frame (`camLook.copy(ball.position)`). No look-ahead.
- Smoothing: none. Line 6882 lerps with factor 1 when `flight.rev` is set, and line 6933 then copies `camPos` to the camera anyway. So it is a hard cut in at 1.1 s and a locked-off tripod shot that pans to stay on the ball.
- Field of view: no special value. It is the game's normal lens, `camera.userData.baseFov` (line 2133): `clamp(2*atan(tan(31 deg)/aspect), 42, 68)` degrees vertical. That works out to 42 on a 16:9 screen and 68 on a phone held upright. On top sits the contact kick, `fovKick = (4 + 10*q)*FX` (line 5012), which dies off at `exp(-5*t)` (line 6941), so it is down to a few hundredths of a degree by 1.1 s.
- Shake: the contact shake (line 5012) decays at `exp(-7*t)` (line 6934); nothing new is added for this show.

**Cut points.** In at 1.1 s (or `flight.A`), out at 1.9 s later. Both are hard cuts. At the first cut (line 6742): `SND.boom()`, `SND.zap()`, `buzz([40,40,40,40,120])`, and no callout (the `if(flight.rev||flight.lamp){}` is empty on purpose).

**The ball's look in part one.** From `flight.orb` on (line 6775): the glow sprite is at full strength (`opacity=1`), its size is `max(5, dc*0.11)` and the ball itself is scaled `max(1, dc*0.075)`, where `dc` is the camera-to-ball distance (line 6768). The ball's real radius is 0.05 (line 3283). The glow color in Overdrive is 0x3a9bff (line 6774). The ground shadow is off for these flights (line 6770).

## (b) Part two: round the Moon

Everything lives in a group placed at `REV.C` = (0, -3000, 0) (line 5242), far below the park, so the park is never in the picture.

**The Moon** (`revBuild`, lines 5243 to 5251): a sphere of radius `REV.R` = 60 (64 x 40 segments), texture `moon_d.jpg` mirrored and repeated 6 x 3, color 0xa8a8b0, emissive 0x3c3c42 with the same map, shininess 2, no fog. The ballpark is a small cream ball (radius 0.9, color 0xfff2c8) sitting on the surface at direction `REV.a` = (0.22, 0.62, 0.75) normalized, with a soft additive halo around it (radius 3.4, color 0xffd890, opacity 0.3) that pulses in size: `1 + 0.25*sin(now*9)` (line 5257).

**The ball's path** (`revAt`, line 5252, and `revTick`, line 5253):

- It moves in one flat circle: position = `a*cos(th)*r + b*sin(th)*r`, with `a` the park's direction and `b` = (0.95, 0.12, -0.3) made square to `a` and normalized (line 5245).
- Radius: `r = 60 * (1 + 0.24*(1 - (1-up)^2))`, with `up = clamp(th/1.1, 0, 1)`. So it starts on the surface at the park (r = 60) and climbs to r = 74.4 over the first 1.1 radians (about a sixth of the lap), then holds 74.4.
- Angle: total `2*PI + 0.5` = 6.78 radians (about 389 degrees: one lap and a little more). With `u = clamp(e/6.2, 0, 1)`: first half `th = 6.78 * (1.8*u*u + 0.1*u)`, second half `th = 6.78 * (1 - 1.8*(1-u)^2 - 0.1*(1-u))`. It eases away, cruises, eases in.
- Duration: `REV.dur` = 6.2 s.
- Speed: average 1.09 radians a second. Fastest at the halfway point: 6.78 * 1.9 / 6.2 = 2.08 radians a second, about 155 units a second at r = 74.4 (my arithmetic from the formula).

**Camera** (line 5255, applied on line 6882):

- Position: `REV.C` + (20 + 30*u, 40 - 12*u, 268 - 18*u). It starts at (20, 40, 268) from the Moon's center and drifts in a straight line to (50, 28, 250) over the 6.2 s. Linear in `u`, no easing.
- Look-at: `REV.C` + (0, 4, 0), just above the Moon's center. Fixed. The camera does NOT follow the ball: the whole Moon stays in the frame and the ball goes round it.
- Smoothing: none (lerp factor 1 on line 6882, then the copy on line 6933).
- Field of view: the same normal lens as above (42 to 68 by screen shape). Nothing special is set.
- The sky and stars travel with the camera (line 6937, `SKYG`), so the starfield is behind the Moon.

**At the cut into space** (first call of `revTick`, line 5254): `flight.revOn=true`, the IN ORBIT trophy drops (`badge('rev')`), the group is shown, `#hud` gets class `rv`, `SND.zap()`, `tone('sine',70,180,1.6,.5)`, `crowdPump(1)`, `buzz([30,40,30,40,200])`.

**Caption.** `#orbc` (markup line 1169): "YOU HIT IT INTO ORBIT!". Shown only while `#hud` has `rv` (line 709). Top of the screen: `top: max(8%, safe area + 12px)`, or 12.5% on a phone (`#hud.mob`). Font `clamp(24px, 6.4vw, 62px)`, italic display face, color #eaffff, stroke #02103a, blue glow (`0 0 18px #3ad6ff, 0 0 42px #1e7bff`). It pops in 0.55 s after the cut over 0.6 s, from 1.6x size down to 1x (`orbcIn`, line 712), and flickers brightness 1 to 1.25 every 0.16 s. Behind the words is a row of CSS blue flames (lines 710 to 711, screen blend, opacity 0.9). Note the code comment on line 5241 still says "No caption": the caption was added later.

**How it ends.** At `play.endT` (9.2 s, set on line 6742 as `tf + REV.cut + REV.dur`) line 6787 fires a burst of 30 sparks at the ball (`burst(fxL,_p,30,14,.9,[1,.9,.6],4,4)`) and `SND.boom()`; line 6788 hides the ball and glow and calls `finishPlay()`, whose first act is `revOff()` (line 5133): the Moon group is hidden and `rv` comes off the HUD (line 5258). Then the normal homer payoff runs. The celebration camera sees it is coming back from a far-off shot and cuts straight to (0, 18, -12) looking at (8, 58, -150), no glide (line 6924). The ball does not land or come back: the show just ends with the ball still in orbit.

## (c) The blue fire trail

There are two different trails. The first runs in both parts; the second exists only in space.

**1. The game's ordinary hit trail (both parts).** `trail(flight, flight.trailC, dc>9, hot)` on line 6772, the function is at lines 6638 to 6657.

- Color: `flight.trailC` = [0.2, 0.55, 1] in Overdrive (line 4997: "Overdrive hits burn blue, Juice hits orange").
- `hot` is true: an Overdrive swing is always `turbo` (line 5354), and `hot = flight.tb || (flight.pw && flight.q>.75)`.
- Which pool: `far = dc > 9` (camera more than 9 from the ball). Far uses `fxT`, near uses `fxS` (line 3415): `fxT = makeFx(2600, .55)`, `fxS = makeFx(900, .13)`. So `fxT` holds 2,600 particles of size 0.55 world units, `fxS` 900 of size 0.13. In both parts of this show the camera is well over 9 away after the first instant, so it is `fxT`.
- Spawn: by distance, not by time. Each frame it lays particles along the line from the ball's last position to its new one: one step every 0.16 (far) or 0.05 (near), at least 1 and at most 40 steps a frame (line 6641). Each step is jittered by up to 0.05 (far) or 0.012 (near) on each axis.
- Per step, hot (lines 6654 to 6655): one tail particle, life 0.45 to 0.8 s, color (c0, c1*0.55, c2*0.4) = (0.2, 0.30, 0.40); and on every second step one bright core particle, life 0.1 to 0.2 s, color (0.7, 1, 1). So 1.5 particles a step.
- Motion: each drifts at a small random speed, x and z within 0.15, y from -0.05 to 0.3 a second; no gravity.
- Fade: color is multiplied by life left over life (straight line to black), line 3411. With additive blending that is the fade out.
- Reach: the tail is as long as the ball travels in 0.45 to 0.8 s; the bright core is the last 0.1 to 0.2 s.
- Material (`makeFx`, lines 3402 to 3414): three.js `Points`, `PointsMaterial` with `glowTex` (a 64 px round soft dot: white center, 55% at a quarter radius, clear at the edge, line 2205), vertex colors, `AdditiveBlending`, transparent, no depth write, no fog, size attenuation on (the default), so the sprites shrink with distance.
- The pool is a ring: when it is full the oldest slot is reused (line 3410).

**2. The orbit ribbon (space only).** Built in `revBuild` (lines 5248 to 5251), drawn in `revTick` (line 5256).

- 140 points (`REV.N`), redrawn every frame along the orbit behind the ball. Not particles: nothing is spawned or dies. Point i sits at angle `th - span*(1-k)`, `k = i/139`, with `span = min(th, 2.4)` radians. So the ribbon reaches back up to 2.4 radians (about 137 degrees of the lap, about 179 units of arc at r = 74.4). It starts at zero length at the park and grows as the ball goes.
- Color: (0.25*f, 0.6*f, 1*f) with `f = k*k`: full blue-white at the ball, fading to black at the tail.
- Sprite: size 7 pixels on screen whatever the distance (`sizeAttenuation:false`), a 32 px round soft dot texture (white center, 70% at 0.3 radius, clear at the edge), vertex colors, `AdditiveBlending`, transparent, no depth write, no fog.
- Head: one extra point at the ball, size 30 pixels on screen, color 0x9fdcff, same texture and blending.
- Because the ribbon is recomputed from the orbit formula, it follows the climb off the surface too.

**Through the cut: the trail is reset, not carried.** At the cut the ball jumps about 3,000 units straight down to the Moon scene. `trail()` has a guard on line 6640: if the ball moved more than 12 in one frame it lays nothing and just restarts from the new spot (`if(d>12){lp.copy(p);return;}`). So no particles bridge the cut. The particles already laid in the park stay where they are and fade out within 0.8 s, out of sight. In space the ordinary trail starts again from the next frame (the ball moves about 2.6 a frame at its fastest at 60 frames a second, under the 12 guard) and the orbit ribbon starts from zero length. In space the ordinary trail is small on screen (0.55 world units seen from about 260 away), so the ribbon and the 30 px head do most of the work there: that last part is my reading of the sizes, not measured.

A caution on part one: by my rough math the ball is moving several hundred units a second by the end of part one, which is close to 12 units a frame at 60 frames a second and over it at 30. If so the same guard would make the ordinary trail drop out late in part one on a slow device. Not measured.

**The ball and glow in space** (line 6775): glow sprite opacity 1, size `max(5, dc*0.11)` (about 28 to 30 units at this distance), color 0x3a9bff, additive (line 3286); ball scale `max(1, dc*0.075)` (about 19 to 20 times, so a radius of about 1).

## (d) How it is picked, length, HUD, tap, and how to force it

**Trigger** (line 5000). All of these must hold at contact:

- `flight.od`: Overdrive is on (`S.over && S.overOn`, line 4997)
- `play.type === 'hr'`
- not the Apollo lander homer (`!flight.apollo`)
- then a roll: `Math.random() < 0.65 * showPw(b)`, and at least one show still unused this game (`odAvail().length > 0`)

`showPw(b)` (line 3947): 0.13 for a hitter with `pwr` under 0.92; otherwise `clamp(0.75 + (pwr-0.92)*2.2, 0.75, 1.25)`. So the roll is about 8.5% for ordinary hitters and 49% to 81% for the sluggers.

**Which show** (`odPick`, lines 5264 to 5265, `odAvail` line 5263). Four Overdrive shows are dealt like cards: `rev` (this one), `lamp` (light tower), `sat` (satellite, half of those become the saucer), `earth` (NEXT STOP: EARTH). Weights: rev 3, lamp 2, sat 2, earth 3. Each can come up once a game (`S.odUsed`, cleared on line 4639 at the start of a game), and the last one shown is remembered across games and never repeats straight away (`odLastK`, saved as `mm_odlast`, line 5260). With all four available rev is 3 in 10.

**Total length.** 1.1 + 1.9 + 6.2 = 9.2 s from contact, or `flight.A` + 8.1 s after a bat-flip hold (so up to 12.0 s).

**HUD.** Line 705: `#hud.rv>*:not(#bdg):not(#orbc){visibility:hidden!important}`. From the cut to space every direct child of `#hud` is hidden except the trophy toast (`#bdg`) and the caption (`#orbc`). During part one the HUD is not hidden by `rv`; the class `cel` is put on `#hud` from `flight.orb` on (line 1471), which I did not trace. Known open flaw (D7 in `OWNER_DECISIONS.md`): the "OUTTA HERE!" call and the horn fire by the flight clock (`tr.hrT - 0.9` and `tr.hrT`, lines 6779 to 6780) and can land mid-show; in space the call is hidden by `rv` but its boom and the horn are still heard.

**Tap or skip** (line 5343; keys and pad the same way through line 5432). On any homer, once 0.45 s have passed since contact, a tap sets `flight.play.endT = min(endT, tf + 0.05)`: the show ends a twentieth of a second later, wherever it is, straight to the burst and `finishPlay()`. Nothing on screen says so. One catch: if the tap lands before the cut to space, `flight.revOn` is never set and the IN ORBIT trophy is still given at the payoff (line 5163, `else if(f.rev)badge('rev')`).

**Forcing it in a rig.** `DBG` is reachable as `__mm.DBG` (line 7352; the README's "force things with `__mm.DBG`"). Set, before the swing that will be the homer:

1. `__mm.DBG.rev = true` : picks this show and skips the odds roll (line 5000). `DBG.lamp` and `DBG.sat` win over it if also set, so leave those false.
2. `__mm.S.over = true; __mm.S.overOn = true; __mm.S.juice = 1` : Overdrive on, so `flight.od` is true (same lines the regression rig uses, `tools/checks/regC.js` line 18).
3. `__mm.S.apoG = true` : stops the Apollo lander show from taking the hit first (line 4986: it only rolls when `!S.apoG`). Leave `DBG.apollo` unset.
4. `__mm.DBG.trail = true` : makes `kind` empty on line 5040, so no bat-flip hold and the times are exactly 1.1 / 3.0 / 9.2 s. It does not turn on the chase camera here, because line 5042 needs `!flight.orbit`.
5. Hit a home run. After contact check `__mm.flight.rev === true` and `__mm.flight.orbit === true`.

Then step the clock and shoot: part one is flight time 1.1 to 3.0 s (`__mm.flight.orb` is set); space is 3.0 to 9.2 s (`__mm.flight.revOn` is true; the caption has finished popping in by about 4.2 s). The ball is at `__mm.ballPos()`. The Moon needs `moon_d.jpg` to have loaded; the game pre-builds the scene at start (line 4614).

A forced show does not go through `odPick`, so it is not marked as used and can be staged again and again in one game.

## Not confirmed from the code

- Nothing was run. No frame was looked at; sizes on screen ("small", "does most of the work") are my reading of the numbers.
- How a rig gets a home run on demand (step 5). I did not find or test a one-line way to force the contact itself; the Overdrive and show flags above are confirmed, the swing is up to the rig.
- The ball's speed late in part one and whether the 12-unit guard really breaks the ordinary trail there. Rough arithmetic only.
- What the `cel` class on `#hud` hides during part one (line 1471). Not traced.
- `FX` (the effects scale in the fov kick and shake) and `rdt` were taken at face value; their values were not looked up.
- `baseFov` examples (42 at 16:9, 68 upright phone) are my arithmetic from line 2133.
- Sounds are named only (`SND.boom`, `SND.zap`, `tone(...)`, `crowdPump`); what they sound like was not looked up.
