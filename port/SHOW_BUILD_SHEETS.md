<!-- Written 2 Dec 2026 by the web-build session for Unity review items 230 and 231, from index.html at BUILD 1061. -->

# Home-run shows: build sheets (from index.html, BUILD 1061)

Axes are the web build's: home plate at the origin, y up, the mound at z = -18.4, so center field is **-z**; `pol(r, phi, y) = (r·sin phi, y, -r·cos phi)` (line 2218), phi = 0 is dead center, + toward right field. Distances in meters unless marked ft. "tf" = seconds since contact. "orb" = the moment an Overdrive show takes over its own flight (tf = 1.1 s, see 2.1). All camera "lerp" factors below are **per frame** (the web code is frame-rate dependent there); "hard" means the camera is set straight onto the spot. Field of view everywhere in these shows is the normal base lens, `clamp(2·atan(tan31°/aspect), 42, 68)` vertical (line 2133) plus the decaying contact kick: **68° on an upright phone, 42° on 16:9**. No show changes the lens.

How the order was judged: from the trigger odds in the code. Fireworks run on every homer; the aerial shots take about 45% of homers that are not no-doubters; lasers run on every aerial shot plus 12% of other homers (40% in Overdrive) plus 45% of no-doubters; the surge runs on every batter's-eye hit, scoreboard hit, aerial shot and light-tower smash; the flyover on every grand slam and a quarter of other homers (30 s apart). The four big Overdrive shows (in orbit, off the Moon, satellite/saucer, light tower) need an Overdrive homer and then a 65% roll (x a power factor), each at most once a game; Apollo is rarer still; the Cove depends on the hitter pulling one into the lava.

---

## 1. **Fireworks (every home run)**

- **Trigger:** every homer that ends the play (`finishPlay`, line 5178): 9 shells. The aerial shots add 14 more (line 6856). (A walk-off adds 16 more, line 5080.) A visitors' homer goes through `pdFinish` instead (no fireworks there; not checked further).
- **Beats:** shell i bursts at `now + .1 + i·.3` s (i = 0..8), from the moment the play ends (= the start of the celebration). Aerial: shell i at `aerial start + .3 + i·.33` s (i = 0..13).
- **Where:** homer: x rand(-65, 65), y rand(50, 88), z rand(-165, -115) (over and beyond center field). Aerial: x rand(-70, 70), y rand(40, 80), z rand(-150, -20). Walk-off: x rand(-80, 80), y rand(45, 92), z rand(-170, -105).
- **Each burst (line 6791):** `burst(fxL, p, 70, 26, 1.5, color, 7)` = 70 particles, speed 26·rand(.3, 1) m/s in a random direction, life 1.5·rand(.5, 1) s, gravity 7. Color one of five, picked at random: (1, .3, .25) red, (1, .9, .3) gold, (.3, .85, 1) blue, (.5, 1, .5) green, (1, .5, .9) pink. `SND.boom()` on each (line 3705: sine 90 to 30 Hz .6 s vol .6 + band-pass noise .5 s).
- **Camera during the celebration (line 6924):** pos (0, 18, -12) looking at (8, 58, -150), eased `1 - exp(-3·dt)`. If the camera was below 3 m or more than 500 m from the origin (coming back from space, the blimp), it is put there hard: never glides through the ground or the stands.
- **Also:** "crowd camera flashes" (line 6792): while a homer flies and during the celebration, 3 white points a frame in the bleachers: phi rand(-45°, 45°), r = fenceR(phi) + rand(4, 33), y = WALL_H + (r - fenceR)·.66 + 1, life .12 s.
- **Tap:** the celebration skips after .25 s (line 5344).

## 2. **The aerial homer shots (five cameras from the air)**

- **Trigger (line 5043):** a homer with no admire/show (`kind` empty), not an Overdrive orbit show, not a Cove ball, under 600 ft, and the last homer's camera was not aerial: **45%** (`Math.random()<.45`); `DBG.aerial` forces it. It overrides the trail cam. Decided at contact (`flight.aerial`); `hrCamLast` remembers it.
- **Beats:**
  - Contact to the ball clearing the wall: the ordinary chase camera.
  - The instant it clears (`flight.clr`, tf = `tr.hrT`, line 6780), the aerial shot starts (line 6854): the play is held at least **5.2 s** more (`endT = max(endT, tf + 5.2)`).
  - At start: lasers on (unless already on or a tower is dark), 14 fireworks (section 1), `crowdPump(1)`; at **+3.1 s** a power surge on the scoreboard (section 4: `zapStart((SBX = 22, 39, -(fenceR(0) + 13)), sb = true, noEye = true)`).
- **Which shot:** drawn from the bag `[0, 0, 0, 1, 2, 3, 4]`, never the same as the last aerial shot (`aerLast`). `flight.aerA = rand(0, 6.28)`. e = seconds since the shot started. Each is set hard for the first .08 s, then lerp .3 per frame toward the spot:
  - **K 0, straight down over the park with the fighters crossing underneath** (the `else` branch, line 6867): a = .4 + .2e; pos (sin(a)·40, 268 - 5e, -62 + cos(a)·40); look (0, 0, -62). Launches the flyover (section 5) at +.5 s and plays `tone('sawtooth', 420, 70, 2.6 s, vol .4, delay .3)`.
  - **K 1, the blimp circling** (line 6863): a = aerA + .2e; pos (sin(a)·150, 128 - 2e, -62 + cos(a)·150); look (0, 8, -62).
  - **K 2, the rocket going up** (line 6864): pos (78 - 3e, 124 + 3e, 72); look (A.x·.72, 46 + 9e, A.z·.72), A = the rocket pad (`ROCKET.at`). Launches the rocket at +.8 s if it has not gone in the last 19 s. If the rocket has no pad position, the code falls through to the K 0 picture.
  - **K 3, the crane rising behind home plate** (line 6865): pos (0, 72 + 13e, 78 + 4e); look (0, 0, -70).
  - **K 4, high above the ball** (line 6866): pos (ball.x·.55, max(96, ball.y + 62), ball.z·.55 + 62); look at the ball.
  - (A K 5, riding behind the fighters, still exists in the code but is not in the bag: it clipped through the ridges.)
- **Ball:** ordinary homer ball and trail (scale = 0.05 x camera distance, so it stays the same size on screen; line 6768); the trail color is the swing's (`flight.trailC`: Overdrive blue (.2, .55, 1), Juice orange (1, .45, .1), power and q > .75 gold (1, .85, .25), else gray (.5, .5, .55)).
- **Calls:** none of its own. OUTTA HERE! (hot) at tf = hrT - .9 and the horn at hrT come from the normal homer (line 6779 to 6782).
- **No flyover on top of it** (the normal flyover is skipped when `flight.aerial`), except the one K 0 launches.
- **Tap:** after .45 s any homer camera ends at once (`endT = tf + .05`, line 5343).
- **Badges:** none special.

## 3. **The laser show**

- **Triggers:**
  - At contact, a no-doubter that is admired / shown (`kind`): `lasWant` 45% (line 5046). The lasers then come on the instant the ball clears the wall (line 6783), unless a light tower is dark or this flight hit one.
  - At the end of every homer (line 5173): if lasers are not already on and no tower is dark: on when `lasWant`, else at random **12%** (**40%** when `S.over`, the Overdrive state).
  - Every aerial shot (section 2).
  - Never for the visitors (`flight.pd` clears `lasWant`, line 6781).
- **Rig (line 3574 to 3577):** 12 beams, each a thin open cylinder r .3 m, 520 m long, from its base outward. Base i at angle d = (-62 + 11.3·i)°, radius fenceR(d) + 31 (within 45° of center) or + 52, height 34 m (center) or 50 m. Colors in order cycling: 0xff2bd6 magenta, 0x2bf0ff cyan, 0x5bff3a green, 0xffe53b yellow, magenta, cyan. Additive, no depth write, render order 4.
- **Motion (line 3583 to 3585):** ph = 1.7i. Each beam looks at (sin(t·(1.1 + .13·(i mod 4)) + ph)·150, 70 + 60·sin(.9t + 1.3ph), -70 + cos(t·(.8 + .1·(i mod 3)) + ph)·110). Opacity .95·blink·k, blink = 1 when sin(7t + 2.1i) > -.72, else .08 (a hard blink now and then; reduced motion: always 1).
- **House lights down:** a dark veil 0x02030c in front of the camera, opacity .62·k, drawn over the park but under the beams (render order 3.5).
- **Fade:** k rises 3 per second, falls 1.6 per second. On while `now - start < 5.5 s`, or during the trot or celebration, or while a homer is in flight; then off.
- **Sound:** `SND.zap()` at start (line 3706: high-pass noise .25 s + sawtooth 1400 to 200 Hz .2 s).
- **A smashed light tower turns the lasers off** (`LAS.on = false` in `lampSmash`) and blocks them while it is dark.

## 4. **Lights flicker / power surge**

- **Triggers (`zapStart(p, sb, noEye)`, line 3068):** a homer off the batter's eye (every time, line 6763: at the hit point, eye flickers), a homer off the scoreboard (line 6806: at the hit point, `sb = true`; the scoreboard light show is skipped 92% of the time on the homer right after a scoreboard homer), every aerial shot at +3.1 s (scoreboard, eye left alone), a light-tower smash (section 9: at the tower, eye left alone).
- **Length:** 3.4 s (`ZD`). If the trot is on screen, the flicker repeats in 1.2 s cycles for up to 16 s.
- **Each frame (line 3070 to 3081), k = 1 - e/3.4, fl = random:**
  - Batter's eye (unless `sb` or `noEye`): brightness x9 when fl < .35k, x.25 when fl < .6, else 1.
  - Scoreboard (when `sb`, or in the first 1.8 s): x.12 when fl < .3, x1.8 when fl < .45k, else 1.
  - A glow sprite (0x6fd0ff, additive) at the point, .6 m forward, size (6 + 16·rand)·k + 2.
  - Every .05 s: whole-park brownout: in the first 2.6 s, 50% chance the lights go to rand(.12, .5), else 25% chance a flare to 1.25, else 1. "Lights" = hemisphere .85·level, sun .8·level, and a black full-screen layer `#surge` (line 1064) at opacity (1 - level)·.6 (0 with reduced motion).
  - 5 arcs (9-point lines, 0xbfeaff, additive, .95): each visible with chance .5 + .5k, length (4 + 10·rand)·(.4 + k), jitter 1.1 m, random angle; 5 spark particles (.6, .85, 1) per tick near the point.
- **Sound:** `SND.zap()` at 0, 160, 420, 900, 1500, 2200 ms.
- **Calls/badges (from the callers):** eye: OFF THE BATTER'S EYE! (hot), badge `eye`; scoreboard: SCOREBOARD! (hot), badge `board`.

## 5. **The fighter flyover, and when it is cut**

- **Trigger (line 6782), at the instant the ball clears the wall:** only on the home side's homers (never `flight.pd`), never on an Overdrive orbit show, never during an aerial shot (K 0 launches its own), not within 30 s of the last one (`now - FLY.t > 30`), and then on **every grand slam** or when r is in [.3, .55) (**25%**). `DBG.fly` forces it.
- **Timing:** the fighters start .5 s after the ball clears (`FLY.t = now + .5`) and take **4.6 s**. Sound: the owner's `jet` file starts 2.7 s after the ball clears (its roar peaks .8 s in, when the fighters pass over the home camera, about 3.5 s after the clear); without the file, synth: sawtooth 420 to 70 Hz 2.6 s vol .4 delay .6, square 210 to 50 Hz 2.8 s vol .2 delay .7. Haptic `[30, 30, 30, 30, 150]`.
- **Path (line 2094, `flyY` line 1509):** u = e/4.6; z = lerp(-680, 330, u); x = sin(3.1u)·14; y = flyY(z) = 116 + 205·((-z - 200)/480)^.8 for z < -200 (over both ridges), 116 + (z - 150)·.62 for z > 150 (climbs out over the grandstand), else 116 + 8·sin((z + 200)/350·pi). Roll = sin(6.3u)·.16 rad; it faces +z (toward home). About 220 m/s.
- **Prop (line 2759 to 2772):** three code-built interceptors in a vee at (0, 0, 0), (-17, -2, 15), (17, -2, 15), group scale 1.7: cone body r 1.5 x 13 (0xdfe4f2), dark canopy, orange delta wings (0xff8a3a), two engines with blue glow sprites (0x8fe8ff, 6 m) and two crossed 3.4 x 90 m additive trail planes each (white to blue). **The owner's Tripo fighter (`fighter.txt`) is in the repo but index.html does not load it**: review item 217 asks Unity for five of his fighters in a delta V on this path.
- **Camera:** no cut of its own. It flies AT the home camera, so it is seen from whatever camera follows the homer (chase / trail cam). The only dedicated picture is aerial K 0 (section 2).
- **Rocket (same moment, line 6783):** home side only, not on orbit shows, 30 s apart, every grand slam or r < .3 (30%).

## 6. **"IN ORBIT": round the Moon (Overdrive show `rev`)**

- **Trigger, shared by all four Overdrive shows (line 5000):** an Overdrive homer (`flight.od`: `S.over && S.overOn` at contact), not an Apollo shot, at least one show left this game (`odAvail`), and `Math.random() < .65·showPw(b)`. `showPw` (line 3947): hitter power < .92 gives .13 (so 8.5%); otherwise clamp(.75 + (pwr - .92)·2.2, .75, 1.25), i.e. 49% to 81% (above 1 it is certain). `DBG.orbit / sat / lamp / rev` force one.
- **Which show (`odPick`, line 5264):** dealt like cards from a bag `[rev, lamp, sat, earth]`, weights rev 3, lamp 2, sat 2, earth 3. Each plays **at most once a game** (`S.odUsed`) and **never the same one two Overdrive shows running, even across games** (`mm_odlast` in local storage). `sat` then splits 50/50 into satellite or saucer (section 8). When none is left, the homer gets the normal cameras.
- **Common opening for every show (lines 5002, 6741 to 6743):** the ball leaves the simulated flight and rides a cubic Bezier: B0 = contact point p0; B1 = p0 + 46·dir, y = p0.y + 15; B2 = p0 + 135·dir, y = 96; B3 = the show's target (dir = the batted ball's horizontal direction). Until orb: u = .22·smoothstep(min(1, tf/1.1)) (if the hitter is admiring it, the ball waits at u = .22 until the camera leaves him). At orb (tf >= 1.1 and the admire is over): `play.endT = tf + show length`, then u = .22 + .78·((now - orb)/3.1)^1.5. Camera before orb: the normal chase camera. `play.endT += 9` is added at contact as a cap.
- **Beats (rev):**
  - orb: `SND.boom()` + `SND.zap()`, haptic `[40, 40, 40, 40, 120]`. Camera **hard** at (-2.2, 3.4, 9) (behind the plate, a little up) looking at the ball climbing away. No call of its own.
  - orb + 1.9 s (`REV.cut`): **cut to space**. The badge plate IN ORBIT drops in within half a second (`bdgBusy` is pulled to now + .5 s). `SND.zap()`, tone sine 70 to 180 Hz 1.6 s vol .5, `crowdPump(1)`, haptic `[30, 40, 30, 40, 200]`. The HUD gets class `rv`: **everything on the glass is hidden except the badge plate and the line YOU HIT IT INTO ORBIT!** (section 6 calls).
  - orb + 1.9 to orb + 8.1 s (`REV.dur` 6.2 s): the ball goes once round the Moon and a little more.
  - orb + 8.1 s: play over; `revOff()` hides the Moon; the celebration camera is put on hard (the camera was 3,000 m down).
- **Space set (`revBuild`, line 5243):** everything at C = (0, -3000, 0). Moon sphere r 60, texture `moon_d.jpg` (mirrored repeat 6 x 3), Phong color 0xa8a8b0, emissive 0x3c3c42 with the same map, shininess 2, no fog. The ballpark is a dot r .9 (0xfff2c8) on the surface at direction a = normalize(.22, .62, .75), with an additive halo r 3.4 (0xffd890, .3) pulsing 1 + .25·sin(9t).
- **Camera in space:** pos C + (20 + 30u, 40 - 12u, 268 - 18u), look C + (0, 4, 0), u = e/6.2 (a slow drift), set hard every frame. The Moon fills about 37% of an upright phone's height.
- **Ball path:** in the plane of a and b (b = (.95, .12, -.3) made square to a). Angle th = (2pi + .5)·g(u) with g eased away, cruising, eased in: u < .5: 1.8u² + .1u; else 1 - 1.8(1-u)² - .1(1-u). Radius R·(1 + .24·(1 - (1 - min(th/1.1, 1))²)): it climbs off the surface to 1.24R = 74 m over the first 1.1 rad, then holds.
- **Ball look:** while orb is set the ball is scaled max(1, distance·.075) (bigger than in normal flight's .05), its glow sprite opacity 1 at max(5, distance·.11), color 0x3a9bff (Overdrive). In space a trail of 140 points (7 px, screen-size, additive) along the last min(th, 2.4) rad of the path, color (.25, .6, 1)·k² from tail (k = 0) to head, plus a 30 px head point 0x9fdcff. No shadow.
- **Calls:** the orbit line `#orbc` "YOU HIT IT INTO ORBIT!" (markup line 1169, CSS lines 707 to 717): top max(8%, safe area + 12 px), on a phone 12.5%; Russo One italic, clamp(24px, 6.4vw, 62px) (28 px on a 440-wide phone), color #eafaff, stroke clamp(4px, .8vw, 7px) #02103a, shadows 0 4px 0 #000, 0 0 18px #3ad6ff, 0 0 42px #1e7bff; a blue flame licking up behind the letters (two repeating radial gradients, `odzLick` .4 s); enters .55 s after the cut with `orbcIn` .6 s (scale 1.6 to 1, fade in), flickers `orbcF` .16 s steps(2) brightness 1 to 1.25. The plate sits at top 20% on a phone (85% on a wide screen), under the line.
- **Watch out:** the ordinary homer calls still fire from the original flight: OUTTA HERE! at tf = hrT - .9 and the horn at hrT (confirmed in the running game: OUTTA HERE! was up at orb + 1.0 s). Under `rv` the callout is hidden, but `pop()` still takes a plate down if one is up (line 3729). After the show the result call is GONE! with the original flight's distance.
- **Tap:** ends the homer at once (line 5343); the Moon is hidden at `finishPlay`. The badge is still given at the end of the play (line 5163).
- **Badges:** `rev` IN ORBIT. Counts toward `show2` DOUBLE FEATURE and `showall` THE FULL TOUR.

## 7. **"NEXT STOP: EARTH": clean off the Moon (Overdrive show `earth`)**

- **Trigger:** section 6 (weight 3 of 10).
- **Target:** B3 = `ORB_TO` (94, 462, -858) (line 5303), next to the Earth sprite at (150, 372, -928), 350 m across (line 2202).
- **Beats:**
  - Contact to orb (1.1 s): chase camera, ball on the Bezier.
  - orb: badge `earth` and the call LEFT ORBIT! / NEXT STOP: EARTH (cool, long). Because the badge is fresh, **the badge plate NEXT STOP: EARTH goes up in place of the callout** (line 3730); the callout text is only seen if the badge was already given this game (cannot happen: once a game). `SND.boom()`, `SND.zap()`, haptic `[40, 40, 40, 40, 120]`.
  - orb to orb + 3.1 s: the ball reaches the Earth point exactly at the end (u = 1).
  - orb + 3.1 s: play over; celebration camera eases in (not hard: the camera is only about 110 m out).
- **Camera from orb (line 6880):** pos = orbFrom·.45 + (16, 104, 34) (y = 104 fixed) + (ball - orbFrom)·.04, looking at the ball; orbFrom = the curve point at u = .22 (about 34 m out along the line, 23 m up). For a ball to center that is about (16, 104, 19): high over the plate, a little toward first. Hard for the first .08 s, then lerp .2 per frame.
- **Ball:** as section 6 (scale max(1, d·.075), blue glow max(5, d·.11), opacity 1), Overdrive blue trail.
- **Badges:** `earth` NEXT STOP: EARTH ("Hit one clean off the Moon").

## 8. **SPACE JUNK: the satellite, and FIRST CONTACT: the saucer (Overdrive show `sat`)**

- **Trigger:** section 6 (weight 2 of 10). Then the saucer replaces the satellite when its model loaded (`UFO.ok`) and `Math.random() < .5` (line 5004). (`DBG.sat` alone forces the satellite; `DBG.sat` + `DBG.ufo` the saucer.)
- **Satellite position:** T0 = p0 + 430·dir at y 500. Curve: B2 = p0 + 190·dir at y 250, B3 = T0. Placed at T0 with rotation (.35, atan2(dx, dz) + .6, .25) (line 5225); turns .12 rad/s about y until hit.
- **Satellite model:** `sat.txt` (base64 .glb, Tripo) loaded at line 4591: one mesh at scale 62 inside a group scaled 1.5, cut into three pieces where the wings meet the bus (triangles with center x < -.17, > .17, else the bus) so it comes apart. Fallback (line 5218 to 5223, if the file is missing): gold-foil bus 9 x 9 x 13 (0xd9a521), two blue wings 26 x .5 x 10 at x ±18.5 (0x1f4fd6) with five light ribs (0x9fc4ff), white dish cone r 5 at y 7.5, antenna, red beacon ball; all unlit, no fog, group scale 1.5 (about 95 m wing to wing).
- **Satellite beats:**
  - orb: call **WAY UP THERE!** (cool, normal length 1.5 s). `SND.boom()`, `SND.zap()`, haptic `[40, 40, 40, 40, 120]`. Note: the normal OUTTA HERE! (hot) can land on top of it (seen in the running game at orb + 1.5 s).
  - orb + 3.1 s (`satHit`): the ball reaches the satellite. `satBreak()`: each piece flies off at its home direction x rand(8, 16) m/s + (rand ±5, rand -3..6, rand ±5), the bus at (rand ±3, rand ±2, -14), each spinning rand ±3 rad/s on all axes. `flash(.8)` (white radial flash, `#flash` line 747, fades .35 s), two bursts at the satellite: 90 particles speed 95 life 1.7 (1, .85, .4) and 60 particles speed 50 life 1.3 (.6, .85, 1). `SND.boom()`, `SND.zap()` and another zap at +160 ms; haptic `[60, 40, 60, 40, 160]`; shake .4 (x FX), rumble 1. Badge `sat`, call DIRECT HIT! (hot): **the SPACE JUNK plate goes up in place of the callout** (confirmed in the running game). The ball and its glow are hidden.
  - orb + 4.7 s: play over (1.6 s of debris).
- **Camera:** as section 7 (same high spot over the park), looking at the ball until the hit, then at the satellite (or the saucer).
- **Saucer variant (FIRST CONTACT):** the satellite is hidden; the saucer is placed at T0 (line 5233): scale 1.8, tilt (.16, 0, .1); B3 = 112 m straight below it (`UFO.hold`), so the ball flies in under it.
  - Model: `ufo.txt` (Tripo .glb) at scale 70, y -8, re-skinned by a small shader as brushed chrome with a green rim (line 4597 to 4599: luminance of its own texture x up-facing, mix (.16, .19, .27) to (.9, .94, 1), rim (.35, 1, .65)·fresnel^2.5·.55, top sheen). 12 rim lights (spheres r 1.7 at radius 27, y 2.2) 0x7dffb0, each white one frame in three in a chase (`((now·7 + i)|0) % 3`); the light ring spins 1.5 rad/s. Tractor beam: open cone, top r 5, bottom r 30, 76 tall, centered 36 below, 0x7dffb0 additive, opacity .24 + .1·sin(17t).
  - orb: no call of its own (OUTTA HERE! may still land). boom + zap + haptic as above.
  - orb + 3.1 s (`satHit`): `flash(.5)`, `SND.zap()` at 0, 220, 480 ms; haptic `[30, 40, 30, 40, 30, 40, 140]`; rumble .6; badge `ufo`, call ABDUCTED! / YOU CAUSED AN ALIEN INVASION (cool, long): **the FIRST CONTACT plate goes up in place of it**.
  - Hit + 0 to .95 s: the ball is drawn up the beam into the ship, eased in (u²), scale 5 shrinking to .8, glow off; beam brightens x(1 + u).
  - Hit + 1.05 s: beam off; the ship leaves: y += dt·(90 + 900k), x += dt·420k, scale 1.8·max(.03, 1 - 1.3k), k = seconds since 1.05 (gone in about .75 s).
  - orb + 4.7 s: play over.
- **Badges:** `sat` SPACE JUNK ("Take out the satellite"), `ufo` FIRST CONTACT ("Hit a homer into a flying saucer"). Both count as the one `sat` show for `show2` / `showall`. Also given at the end of the play if the hit was skipped (line 5163).

## 9. **LIGHTS OUT: into a light tower (Overdrive show `lamp`)**

- **Trigger:** section 6 (weight 2 of 10), and towers exist.
- **Which tower (line 5006):** the one whose angle is closest to the ball's direction. Towers (line 2976 to 2981) stand at -58°, -24°, 24°, 58°, radius fenceR(phi) + 66, the lamp bank at y 87 (27 x 12.6 frame, 25.6 x 11.2 lamp face, 3 x 5 lamps on the Tripo tower), facing (0, 20, 0).
- **Path (a rope, still climbing when it hits, line 5007):** B1 = lerp(p0, T1, .3) with y lerp .4; B2 = lerp(p0, T1, .7) with y lerp .86; B3 = T1 (the lamp bank). After orb: u = .22 + .78·((now - orb)/1.9)^1.15.
- **Beats:**
  - orb: cut to the side camera (below). `SND.boom()`, `SND.zap()`, haptic `[40, 40, 40, 40, 120]`. No call.
  - orb + 1.9 s: the smash (`lampSmash`, line 3562): the bank's lamps go dark (color 0x16161e); lasers off; a power surge at the tower (section 4, eye left alone); `flash(.8)`; shake .5; rumble 1; haptic `[60, 40, 60, 40, 200]`; `SND.boom()` + high-pass noise .5 s (3200 to 1100 Hz, vol .7: glass) + band-pass noise .25 s; three bursts at the bank: 140 particles speed 40 life 2 (1, .95, .6) gravity 14 up 4; 70 particles speed 22 life 1.5 (.7, .9, 1) gravity 10 up 2; 40 particles speed 60 life .5 white; `crowdPump(1)`. Calls: LIGHTS OUT! / BROKE THE TOWER (hot, long), then badge `lamp` and LIGHTS OUT! (hot): **the LIGHTS OUT plate replaces both**. Ball and glow hidden.
  - Smash + .7 s: the park goes half dark: a veil 0x02030c in front of the camera, opacity .42·k, k rising 2.2 per second (full about 1.15 s later). The dead bank spits 4 sparks every .08 to .22 s. This stays through the trot and celebration; it fades (1.5 per second) when the next hitter comes up (`lampFix` in `toReady`, line 4257).
  - orb + 3.6 s: play over (1.7 s after the smash).
- **Camera (line 6878):** sd = sign(T1.x); pos (T1.x·.46 + (-T1.z/h)·sd·48, 26, T1.z·.46 + (T1.x/h)·sd·48), h = horizontal distance of the tower: from the outfield grass about halfway out, 48 m off to the foul-line side, 26 m up. Look: before the hit lerp(ball, T1, .6), after it T1. Hard for .08 s, then lerp .2. It counts as a cutaway (`pcutT`), so **the callout drops to the bottom of the screen** (`#hud.pcut #pop`: bottom 3%, left/right 14%) while it holds.
- **Badges:** `lamp` LIGHTS OUT ("Smash a light tower").

## 10. **THE EAGLE HAS LANDED: the Apollo shot**

- **Trigger (lines 4972 to 4989):** first the ball must become a MOONSHOT: power swing, q > .88, launch 21° to 37°, not a pop-up; 10% (30% with Juice/Overdrive) it becomes a TAPE-MEASURE SHOT (speed x1.14, gravity .8), and then with Juice/Overdrive 30% a MOONSHOT (speed x(1.06 + .225k), gravity .72 - .225k, launch clamped 24° to 34°). Then Apollo when the site exists (`APO.ok`) and either `apoWant` or (Overdrive on, the last Overdrive show was not Apollo, not yet this game, and 55%). `apoWant` = Overdrive on, site exists, not a pop-up, not last, not this game, and either (playtest builds only: never seen before, q > .55, hitter power >= .92) or (seen before, power swing, q > .8, 22%·showPw). The flight is then trimmed (up to 18 tries: speed and direction) until it comes down within 1.5 m of 334 m (1,096 ft) at phi -.13 rad (left-center). If the trim fails, it is an ordinary moonshot. Saves `mm_apo1`; `S.apoG` (once a game); `mm_odlast = apollo`. It shuts out the four orbit shows on that ball.
- **The site (line 2222 to 2241):** at pol(343, -.13) moved 17 m to the right of the line, scale 1.7, turned -phi: gold-foil descent stage, ascent stage, legs and pads, an American flag on a pole (it wobbles on the landing: rot y = sin(15e)·.6·(1 - e/3) for 3 s, then sways sin(1.3t)·.06), a 44 x 44 m pool of work-light (0xfff0c8, .26 additive), two light poles with glow sprites, a soft halo and a thin vertical beacon (two crossed 2.2 x 150 m planes, .16) so it can be seen from the park. The Tripo `lander.txt` replaces the code-built lander.
- **Beats:** the ball flies its real (simulated) flight; 600 ft and up always gets the trail cam (line 5042) (aerial and blimp are under 600 ft only). At the landing (`tr.outT`, line 6759): `apoLand()` (line 2242): badge `eagle`, call **THE EAGLE HAS LANDED** / "<feet> FT · TRANQUILITY BASE" (hot, long): **the plate replaces it the first time in a game** (always, since once a game); `flash(.5)`, shake .45, haptic `[40, 40, 40, 40, 160]`, `cheer(.9, 4)`, `SND.boom()`, a dust burst (46 particles speed 8 life 1.6 (.82, .82, .86) up 3). The shot holds 2.6 s past the landing (line 5043: `endT = min(endT, outT + 2.6)`).
- **Tap:** a tap before the landing still gives the `eagle` badge (line 5343).
- **Badges:** `eagle` THE EAGLE HAS LANDED ("Land an Overdrive moonshot on the Apollo site").

## 11. **The Cove (lava), briefly**

- A homer bound for the lava is always followed in by the trail cam (`coveCam`, line 5041); no admire, no aerial, no blimp. When it is swallowed (`tr.seatT`, line 6762): bursts of 70 particles speed 11 life 1.1 (1, .18, .05) gravity 7 up 6 and 30 particles speed 5 life .8 (1, .9, .4); `SND.zap()`; haptic `[30, 30, 90]`; badge `cove` MELTDOWN; the count `mm_cove` goes up and is painted on (`COVE.paint`). Full spec is already in `port/` (Unity review 226).

---

## 12. **The achievement badge: callout, plate and trophy case**

Measured at an upright 440 x 956 phone (the web HUD has class `mob` there: width <= 560 or a coarse pointer). Fonts: `--display` = Russo One, `--hud` = Saira Condensed. Stills listed at the end.

**12.1 When a badge is earned (`badge(id)`, line 5284)**
- Unlocked once for good (`mm_badges3`). The plate also comes up the **first time the feat happens in each new game**, marked ACHIEVEMENT instead of ACHIEVEMENT UNLOCKED (`S.bdgGame`). Exceptions: `hit`, `charge` and the career-distance rungs `ft1` to `ft7` only ever plate the first time; `badge1()` (career milestones) only the first time.
- While the player pitches, only pitching badges plate (`PITCH_BADGES`, line 5283).
- Queue: a plate is shown at most one at a time, checked every 250 ms; never during the title, a quick-time event, or a hitter's reaction close-up; a plate that cannot show within 9 s of the feat is dropped (it is still in the trophy case).
- **The plate IS the call (line 3725 to 3731):** if a badge was queued in the last 80 ms when a callout is about to go up, the callout is not shown at all; the proudest fresh badge goes up as a larger "lead" plate instead. Proudest first: slam, b2b, five, hr500, rev, earth, sat, lamp, pole, board, eye, aura, duel, showboat, charge, juicehr, ambush, odhr, hr450, hr, walkoff, jump, brawl, send, heater, ten, win, wore, hit (anything else after these). The rest wait their turn as normal plates.
- **A callout always wins the screen:** a plate that is up when a callout arrives is taken down; it comes back once afterward only if it had been up for under 1.1 s.
- Sound: four triangle tones 660, 880, 1100, 1320 Hz (each gliding up 2%), .12 s, vol .4, .07 s apart (an arpeggio). Haptic `[20, 40, 20, 40, 90]`.
- Up for 3.0 s (the next plate or callout waits 3.3 s).

**12.2 The plate `#bdg` (markup line 1170, CSS lines 680 to 692)**
- Markup: `<div id="bdg"><i>icon</i><div><em>ACHIEVEMENT UNLOCKED</em><b>NAME</b><span>what it takes</span></div></div>`.
- Box: every plate the same size and shape whatever it says (a long name wraps to two lines inside). Phone: width min(292 px, 78vw) = **292 x 100 px**, radius 50 px (a pill), padding 6 16 6 11, gap 9, items left-aligned. Wide screen: 330 x 108, radius 54, padding 8 20 8 14, gap 12.
- Scale (`--bs`, transform origin top center): normal plate .82 on a phone (.86 wide); lead plate .92 on a phone (1.0 wide). So on a phone a normal plate reads **239 x 82 px**, a lead **269 x 92 px**.
- Fill: vertical gradient #2a2208 to #0e0b02 (dark gold to near black). Border 2 px #ffd23b. Shadow: 0 4px 0 #000 (a hard drop) and a gold glow 0 0 22px 4px rgba(255, 210, 59, .55).
- Icon `<i>`: the emoji, 46 px box, 38 px (wide: 54 px box, 44 px), drop shadow 0 2px 0 #000.
- `<em>`: ACHIEVEMENT UNLOCKED / ACHIEVEMENT: Saira Condensed 800, 10 px, letter spacing .16em, #ffd23b.
- `<b>` name: Russo One italic, 20 px (wide 23 px), line height 1.04, white, text shadow 0 2px 0 #000.
- `<span>` description: Saira Condensed, 11.5 px (wide 12.5 px), color #f2f5ff, line height 1.15, letter spacing .03em, 2 px above.
- Where: centered (left 50%), top **172 px** on a phone (136 px wide). Exceptions: during the orbit show (`rv`) 20% on a phone / 85% wide; while admiring a homer 76% on a phone (wide: 100% - 96 px, under his feet); hit-by-pitch scene 70%, and 14% on a phone (9% wide) while the hit batter runs to first (`hbr`); the brawl 76% (13% wide / 21% phone in the brawl's first 3.5 s, class `brc`). It never takes taps (`pointer-events: none`), z-index 60.
- Motion `bdgIn`, 3.1 s, cubic-bezier(.2, 1.3, .3, 1), fill both: 0%: up 140 px, scale .7·, invisible; 9% (.28 s): in place, scale 1.08·bs, fully visible (it drops in and overshoots); 14% (.43 s): settles to bs; holds to 86% (2.67 s); 100%: rises 30 px, scale .96·bs, fades out. During the brawl the whole thing runs in 1.6 s.
- How it keeps clear: it sits in the strip under the score bug and meters and above the hitter (on a phone the batter's head is below about 40% of the height); in the shots where a man stands high (admiring, hit by pitch, fight) it moves to the bottom under his feet; on the orbit show it is the only thing on the glass besides the orbit line. The timing read-out moves below any plate or callout in the upper part of the screen (line 1521 to 1526).
- **Unused CSS:** `#pop.bdgp` (lines 470 to 473: a gold pill callout) has no code that sets the class. The "lead" plate is the real big badge call.

**12.3 The callout styles used by the shows (`#pop`, CSS lines 223 to 300, 440 to 483, 522)**
- Position on a phone: top 21.5% (205 px), full width, centered; `hot` adds 2vh (19 px) margin on top. In a cutaway (`pcut`): bottom 3%, left/right 14%, smaller (.t clamp(24px, 6.2vw, 64px)).
- Main line `.t`: Russo One italic, clamp(36px, 8.6vw, 96px) = **37.8 px** on a 440 phone, line height .95, stroke clamp(5px, 1vw, 9px) #05060f under the fill, balanced wrap; a line too wide for 90% of the HUD is shrunk to fit. Colors: plain #ffe53b with shadow 0 4px 0 #05060f + 0 0 34px rgba(255, 229, 59, .5); `hot` #ff8a2e + glow rgba(255, 110, 40, .75) 38 px; `cool` #7fe6ff + glow rgba(58, 214, 255, .6) 34 px.
- **Every show here is an Overdrive homer, so `#hud.odhr` overrides the colors (line 522):** text #eafaff, shadows 0 4px 0 #04102a, 0 -6px 12px #58d6ff, 0 -16px 26px #2a8cff, 0 -30px 44px rgba(40, 110, 255, .75) (blue fire rising off the letters), flickering `odCallTxt` .2 s steps(3) (drop-shadow shifting between #58d6ff and #2a8cff); the sub-line chip text #8fe8ff with a #58d6ff border.
- Sub-line `.s`: a chip: 15 px, letter spacing .04em, white, background rgba(6, 7, 20, .84), 2 px border rgba(242, 245, 255, .28), radius 8, padding 4 14 3, shadow 0 3px 0 #000, 9 px above; hidden when empty.
- Motion `slam`: 1.5 s (long 3.2 s, sharp .8 s), cubic-bezier(.2, 1.4, .3, 1): 0% scale 2.6 rotate -4° invisible; 9% scale .94 rotate -2°; 14% 1.04; 20% to 80% 1.0 at -2°; 100% scale 1.08, gone. Callout time on screen: 1.7 s, long 3.3 s.

**12.4 The trophy case `#bdgs` (built in `bdgOpen`, line 5288; CSS lines 693 to 700)**
- Opened from the button `#bdgbtn` (line 1255) that reads "Achievements: N / 149". Full-screen layer, z-index 80, background rgba(4, 5, 16, .95), scrolls; a tap on the backdrop or BACK closes it.
- Header: ACHIEVEMENTS (Russo One italic clamp(24px, 6vw, 40px) = 26.4 px, #ffd23b, shadow 0 3px 0 #000); "N OF 149 EARNED" (12 px, spacing .14em, #9aa3c7).
- Career distance card `#bdgtree`: width up to 920 px, padding 10 14 12, 2 px #ffd23b border, radius 12, gradient #2a2208 to #151104. "CAREER HOME RUN DISTANCE" (Saira 11 px, .16em, gold); the feet (Russo italic clamp(26px, 7vw, 44px), white); a 12 px bar (radius 6, track rgba(255,255,255,.12), fill gold #ffd23b to orange #ff8a2e) with seven 4 x 18 px ticks for the rungs (white when reached, else 35% white); "NEXT: <rung> AT <n> FT (<n> TO GO)" (11 px).
- Tiles `#bdgl`: a grid of columns at least 210 px wide, gap 8 (one column on a 440 phone). Each tile: flex row, gap 9, padding 8 10, radius 10, 2 px border rgba(242, 245, 255, .16), background rgba(20, 22, 48, .7), **50% opacity and a gray-scale icon when not earned**; earned: full opacity, gold border #ffd23b, gradient #2a2208 to #151104, glow 0 0 10px 1px rgba(255, 210, 59, .3), icon in color. Icon 26 px; name Russo italic 16 px white; description 11 px #f2f5ff. Quirk: the name and description sit in a `<p>`, so the header's `#bdgs p` rule (12 px, letter spacing .14em, color #9aa3c7) also spreads their letters (.14em): that is the wide-spaced look in the web build.
- Order: the order of the `BADGES` table below.

**12.5 The full badge list (`BADGES`, line 5267; 149 badges)**

| id | name | what it takes | icon |
|---|---|---|---|
| `invin` | ROOKIE CONTRACT | Joined with a friend's invite code | ✍️ |
| `inv1` | SCOUT | One friend joined with your code | 🤝 |
| `inv3` | RECRUITER | Three friends joined with your code | 📣 |
| `inv5` | FRANCHISE BUILDER | Five friends joined with your code | 🏗️ |
| `inv10` | GENERAL MANAGER | Ten friends joined with your code | 👔 |
| `hr7` | SEVEN-HOMER NIGHT | Seven home runs in one game | 7️⃣ |
| `hr10` | TEN-PIECE | Ten home runs in one game | 🍗 |
| `hits15` | FIFTEEN KNOCKS | Fifteen hits in one game | 🥁 |
| `hits20` | TWENTY-HIT NIGHT | Twenty hits in one game | 🎆 |
| `streak5` | FIVE STRAIGHT | Five hits in a row | 🖐️ |
| `streak12` | CAN'T MISS | Twelve hits in a row | 🎯 |
| `r25` | QUARTER CENTURY | Score 25 runs in one game | 🪙 |
| `r30` | THIRTY-PIECE | Score 30 runs in one game | 🧨 |
| `in10` | DIME INNING | Score ten runs in one inning | 🔟 |
| `hr650` | LEAVING THE SOLAR SYSTEM | Hit one 650 feet or more | 🪐 |
| `show2` | DOUBLE FEATURE | Two different Overdrive shows in one game | 🎬 |
| `showall` | THE FULL TOUR | All four Overdrive shows in one game | 🎡 |
| `perk1` | SIGNATURE MOVE | A player perk comes through for you | ⭐ |
| `perk4` | FULL TOOLBOX | Four different perks come through in one game | 🧰 |
| `g250` | PART OF THE FURNITURE | Play 250 games | 🛋️ |
| `chr1000` | THOUSAND-HOMER CLUB | 1,000 career home runs | 🏛️ |
| `cr1000` | RUN FACTORY | 1,000 career runs | 🏭 |
| `lv15` | EVERYDAY PLAYER | Reach level 15 | 🧱 |
| `lv50` | HALL OF FAMER | Reach level 50 | 🏅 |
| `skipper` | SKIPPER | Change your batting order in My Squad | 📝 |
| `derby20` | DERBY: TWENTY | Twenty homers in a Home Run Derby | 🎇 |
| `derby10k` | TEN THOUSAND | Score 10,000 in a Home Run Derby | 🎰 |
| `shot7` | RUN THE GAUNTLET | Reach round 7 of The Gauntlet | ⚔️ |
| `shot25k` | HIGH ROLLER | Score 25,000 in The Gauntlet | 💎 |
| `eagle` | THE EAGLE HAS LANDED | Land an Overdrive moonshot on the Apollo site | 🦅 |
| `hit` | KNOCK | Get your first hit | 🧢 |
| `hr` | WENT YARD | Hit your first home run | 💥 |
| `hr450` | TAPE MEASURE | Hit one 450 feet or more | 📏 |
| `hr500` | 5 HUNNID | Hit one 500 feet or more | 🚀 |
| `odhr` | PRIME TIME | Homer in Overdrive | 🔥 |
| `juicehr` | GOT HEEEM! | Homer off a Juice pitch | 😂 |
| `duel` | BEAT THE HEAT | Homer while the pitcher is in Overdrive | 🥵 |
| `charge` | BRAWLER | Charge the mound | 😤 |
| `showboat` | SHOWBOAT | Admire one and flip the bat | 🕺 |
| `aura` | MAX AURA | Take a pitcher deep while he is in Overdrive | ✨ |
| `ambush` | AMBUSH | Homer on the first pitch | ⚡ |
| `slam` | GRAND SALAMI | Hit a grand slam | 🍖 |
| `b2b` | BACK TO BACK | Homers in consecutive at-bats | 👯 |
| `five` | DERBY NIGHT | Five homers in one game | 🎆 |
| `heater` | ON A HEATER | Five hits in a row | ♨️ |
| `rev` | IN ORBIT | Put one into orbit round the Moon | 🌕 |
| `earth` | NEXT STOP: EARTH | Hit one clean off the Moon | 🌍 |
| `sat` | SPACE JUNK | Take out the satellite | 🛰️ |
| `ufo` | FIRST CONTACT | Hit a homer into a flying saucer | 🛸 |
| `lamp` | LIGHTS OUT | Smash a light tower | 💡 |
| `pole` | DOINK! | Homer off the foul pole | 🔔 |
| `board` | SCOREBOARD! | Homer off the scoreboard | 📺 |
| `web` | WEB GEM | Your defense turns a great play behind you | 🕸️ |
| `side` | SAT THEM DOWN | Retire all three batters you pitch to | 🧊 |
| `plunk` | MESSAGE SENT | Drill a batter on purpose | 🎯 |
| `pk` | PUNCHOUT | Strike a batter out | 🥊 |
| `paint` | PAINTED IT | Strikeout looking on the edge of the zone | 🎨 |
| `kside` | STRUCK OUT THE SIDE | Strike out all three batters in a half | 🔥 |
| `dialed` | DIALED IN | Three perfect releases in a row | 🎯 |
| `tunnel` | TUNNEL VISION | Tunnel one pitch off another | 🕳️ |
| `machine` | THE MACHINE | Five perfect releases in a row | 🤖 |
| `immac` | IMMACULATE | Strike a hitter out on three straight strikes | ✨ |
| `buckle` | BUCKLED HIM | Get an ugly swing on a sharp breaking ball | 🌀 |
| `corn` | CAN OF CORN | Get a lazy fly ball out while you pitch | 🌽 |
| `cannon` | CANNON | Throw a runner out at the plate while you pitch | 🎯 |
| `gunned` | GUNNED DOWN | Throw out a runner trying for an extra base | 🔫 |
| `legged` | LEGGED IT | Beat out an infield single | 👟 |
| `thief` | GRAND THEFT | Steal a base | 🥷 |
| `trucked` | TRUCKED | Run over the catcher at the plate | 🚚 |
| `gas` | PURE GAS | Strikeout on a Juice pitch | ⛽ |
| `lock` | LOCKED IN | Two hits in a row with one hitter | 🔥 |
| `cove` | MELTDOWN | Homer into the lava in the Cove | 🌋 |
| `eye` | OFF THE BATTER'S EYE | Homer off the batter's eye | 👁️ |
| `send` | WHEELS | Win a showdown at the bag | 👟 |
| `jump` | PERFECT JUMP | Stop the needle on gold | 🥇 |
| `brawl` | LAST MAN STANDING | Win a brawl | 🥊 |
| `wore` | WORE IT | Get hit by a pitch | 🩹 |
| `ft1` | FIRST THOUSAND | 1,000 career feet of home runs | 📐 |
| `ft2` | MILE HIGH | 5,280 career feet: one mile of homers | 🏔️ |
| `ft3` | CRATER HOPPER | 26,400 career feet: five miles | 🦘 |
| `ft4` | MARATHON | 138,336 career feet: a marathon of homers | 🏅 |
| `ft5` | LOW ORBIT | 250,000 career feet | 🛰️ |
| `ft6` | HUNDRED MILER | 528,000 career feet: one hundred miles | 💯 |
| `ft7` | MILLION FOOT CLUB | 1,000,000 career feet | 👑 |
| `walkoff` | WALK-OFF | Win it in your last at-bat | 🏃 |
| `win` | IN THE WIN COLUMN | Win a game | 🏆 |
| `ten` | DOUBLE DIGITS | Score ten runs in a game | 🔟 |
| `double` | TWO BAGS | Hit a double | ✌️ |
| `triple` | THREE BAGS | Hit a triple | 🔱 |
| `cycle` | TEAM CYCLE | A single, double, triple and homer in one game | 🚲 |
| `cook` | NOW YOU'RE COOKING | Three hits in a row | 🍳 |
| `parade` | HIT PARADE | Eight hits in a row | 🎺 |
| `tenhits` | TEN-HIT NIGHT | Ten hits in one game | 🔟 |
| `hat` | HAT TRICK | Three homers in one game | 🎩 |
| `hr550` | NO DOUBT ABOUT IT | Hit one 550 feet or more | 📏 |
| `hr600` | OUT OF THE ATMOSPHERE | Hit one 600 feet or more | 🚀 |
| `oppo` | OPPO TACO | Homer to the opposite field | 🌮 |
| `hop` | MOON HOP | Get a hit on a wicked hop | 🐇 |
| `ate` | ATE HIM UP | Knock an infielder off his feet | 🥴 |
| `chase` | CHASED HIM | Knock the pitcher out of the game | 🚿 |
| `bigin` | BIG INNING | Score five runs in one inning | 🖐️ |
| `rout` | BATTED AROUND | Score eight runs in one inning | 🌀 |
| `fifteen` | FIFTEEN-SPOT | Score fifteen runs in a game | 🎰 |
| `twenty` | TWENTY-BURGER | Score twenty runs in a game | 🍔 |
| `shutout` | SHUTOUT | Win without giving up a run | 🧱 |
| `blowout` | LAUGHER | Win by seven or more | 😂 |
| `comeback` | RALLY CAPS | Win after trailing by three or more | 🧢 |
| `smallball` | SMALL BALL | Win a game without a home run | 🐜 |
| `nailbiter` | NAIL-BITER | Win by exactly one run | 💅 |
| `allstar` | ALL-STAR | Win a game on All-Star or harder | ⭐ |
| `legend` | LEGEND | Win a game on Legend or harder | 👑 |
| `moonshot` | MOONSHOT | Win a game on Moonshot | 🌕 |
| `g5` | REGULAR | Play five games | 🎟️ |
| `g25` | SEASON TICKET | Play 25 games | 🎫 |
| `g100` | LIFER | Play 100 games | 🏟️ |
| `w10` | TEN WINS | Win ten games | 🔥 |
| `w50` | FIFTY WINS | Win fifty games | 🏆 |
| `chr25` | SLUGGER | 25 career home runs | 💪 |
| `chr100` | CENTURY CLUB | 100 career home runs | 💯 |
| `chr500` | FIVE HUNDRED CLUB | 500 career home runs | 🐐 |
| `ch100` | HUNDRED HITS | 100 career hits | 📈 |
| `ch1000` | A THOUSAND KNOCKS | 1,000 career hits | 🗿 |
| `cr100` | RUN PRODUCER | 100 career runs | 🏃 |
| `maxpow` | MAX POWER | Throw a pitch at full power | 💥 |
| `d1` | SHOWED UP | Play your first Daily Challenge | 📅 |
| `dwin` | NAILED IT | Beat a Daily Challenge | ✅ |
| `d3s` | THREE STARS | Three stars on a Daily Challenge | 🌟 |
| `dboss` | BOSS DAY | Beat the Saturday boss challenge | 👹 |
| `dstk3` | THREE IN A ROW | A three-day daily streak | 3️⃣ |
| `dstk7` | FULL WEEK | A seven-day daily streak | 7️⃣ |
| `dstk30` | A MONTH OF MOONSHOTS | A thirty-day daily streak | 🗓️ |
| `dstk100` | IRON MAN | A hundred-day daily streak | 🦾 |
| `dfrz` | ON ICE | Earn a streak freeze | 🧊 |
| `named` | NAME ON THE JERSEY | Give yourself a name in your profile | ✍️ |
| `cage` | IN THE CAGE | Take batting practice | 🥅 |
| `derby5` | DERBY: FIVE | Five homers in a Home Run Derby | 5️⃣ |
| `derby10` | DERBY: TEN | Ten homers in a Home Run Derby | 🔟 |
| `derby15` | DERBY KING | Fifteen homers in a Home Run Derby | 🤴 |
| `derbylong` | DERBY MOONSHOT | A 550-foot homer in the Derby | 🌙 |
| `shot3` | CALLING IT | Reach round 3 of The Gauntlet | 📣 |
| `shot5` | POINT AND SHOOT | Reach round 5 of The Gauntlet | 👉 |
| `shot10k` | TEN GRAND | Score 10,000 in The Gauntlet | 💰 |
| `lv5` | PROSPECT | Reach level 5 | 🌱 |
| `lv10` | REGULAR IN THE LINEUP | Reach level 10 | 📋 |
| `lv25` | FRANCHISE PLAYER | Reach level 25 | 💎 |
| `galactic` | GALACTIC | Win a game on Galactic | 🌌 |
| `intergalactic` | INTERGALACTIC | Win a game on Intergalactic | ☄️ |
| `derbytg` | TARGET PRACTICE | Hit a target in the Home Run Derby | 🎯 |
| `derby5k` | FIVE THOUSAND | Score 5,000 in the Home Run Derby | 💫 |

---

## Stills (in port/look)

All 440 x 956 (upright phone). The 3D ones come from the real game in headless Chromium (software rendering), forced with `DBG.sat` / `DBG.lamp` etc.; the CSS ones from a page that pastes index.html's own style sheets.

- `port/look/phone_47_badge_plate_normal.jpg`: a normal plate (SPACE JUNK), scale .82.
- `port/look/phone_48_badge_plate_lead.jpg`: the same plate as the lead call, scale .92.
- `port/look/phone_49_badge_plate_long_name.jpg`: a long name (LEAVING THE SOLAR SYSTEM) wrapping inside the same plate, marked ACHIEVEMENT (earned before).
- `port/look/phone_50_trophy_case.jpg`: the trophy case, top of the list (10 earned, the rest dimmed).
- `port/look/phone_51_callout_overdrive_cool.jpg`: WAY UP THERE! in the Overdrive callout style.
- `port/look/phone_52_callout_overdrive_long.jpg`: THE EAGLE HAS LANDED with its sub-line chip, Overdrive style.
- `port/look/phone_53_orbit_line.jpg`: the orbit line YOU HIT IT INTO ORBIT! with the IN ORBIT plate under it (HUD class `rv`).
- `port/look/phone_54_show_lights_out_side_camera.jpg`: LIGHTS OUT, .3 s after the smash, from the side camera (camera at (76.7, 26, -54.2)): the LIGHTS OUT lead plate is up and the LIGHTS OUT! / BROKE THE TOWER callout is hidden behind it (checked in the page: its text was set, its class cleared).
- `port/look/phone_55_show_satellite_camera_framing_only.jpg`: the high camera on the satellite show, the Tripo satellite against the stars with Earth below. The frame's timing is not reliable (the page kept running while the screenshot was taken: the plate seen is an older one), so use it for the framing only.

Checked in the running game (logged, no still): rev in space: camera at (20.1, -2960, 268), lens 68; earth at orb + .3 s: NEXT STOP: EARTH lead plate up; satellite at hit + .25 s: SPACE JUNK lead plate up; saucer and earth cameras about (14 to 17, 104 to 111, 8 to 14); OUTTA HERE! was the callout showing at orb + 1 to 2 s on the rev, satellite, saucer and lamp runs. No stills of the saucer, Earth, space or aerial shots: the software renderer timed out.

## Could not determine / ambiguous

- The trigger odds of an Overdrive homer itself (how often a player is in Overdrive) depend on the Juice economy, outside this sheet.
- Whether the shows fire on the visitors' homers: `flight.od` is the batting side's Overdrive; the visitors' homers go through the pitching duel (`flight.pd`), which I did not trace for orbit shows. The flyover, rocket, lasers and horn are explicitly home side only.
- OUTTA HERE! and the horn fire on the orbit shows from the original simulated flight (`tr.hrT`), so on some balls they land in the middle of the show (seen in the running game). It looks unintended; the web session should rule.
- The end-of-play call on an orbit show reports the original flight's distance (GONE! <ft> FT), not anything to do with the Moon or Earth.
- Satellite and saucer sizes come from the Tripo files' own units (scale 62 x 1.5 and 70 x 1.8); I did not measure the decoded models, so their size in meters is not stated.
- The aerial K 2 shot falls back to the K 0 picture if the rocket has no pad position; not seen in a still.
- The `#hud.odhr` class is on from contact through the trot (line 2070), so I assumed every call in sections 6 to 10 is drawn in the Overdrive blue style; the Apollo shot can in principle come off a Juice (not Overdrive) swing only through `apoWant`, which requires Overdrive, so it is always blue too.
- Camera lerps are per frame in the web build; at 120 fps on the phone the Unity port will need them turned into per-second rates (the web build was tuned at 60).
