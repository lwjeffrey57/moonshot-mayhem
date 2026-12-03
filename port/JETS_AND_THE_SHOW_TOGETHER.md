# The jets from below, and the jets, lights, lasers and overhead shots on one homer

> **Tried in a running game (3 Dec, rig `tools/checks/jets.js`).** This page was worked out from the code by a helper. The three from-below shots were then drawn in the running game at the times given, upright and sideways (`port/look/phone_156` to `phone_164`). **One correction: Shot 1's camera at (38, 1.6, -20) is inside the stands and shows a blank wall. Use (26, 1.5, -10) with the same look-at; that is what the stills show.** Shot 3 should end by about e 3.9 (the ships are specks by 4.0). The jets' path and trigger were re-read in the code and match. The play-together timeline is a plan, not played. See `UNITY_REVIEW.md` item 278.

Read from `index.html` at BUILD 1065 plus `port/SHOW_BUILD_SHEETS.md`, `port/LIGHTS_OUT_SHOW.md`, `port/LASER_SHOW.md`, `UNITY_REVIEW.md` items 240 and 253. All angles and frame positions are the helper's arithmetic from the code's numbers.

Web axes: plate at the origin, mound z = -18.4, center field is -z, +x right field, y up, meters. "C" = the instant the ball clears the wall. "L" = the ball lands / the play ends. "e" = seconds since the jets start (`now - FLY.t`).

---

## A. What the web build does today

### A1. The jets (flyover)

| Thing | Value | Where |
|---|---|---|
| How many | 3 code-built interceptors in a vee: lead at (0, 0, 0), wingmen at (-17, -2, 15) and (17, -2, 15), group scale 1.7. So in the world the wingmen are 28.9 m out each side, 25.5 m behind, 3.4 m below; the vee is about 58 m wide. Each ship is about 22 m long with two crossed trail planes 3.4 x 90 (about 153 m long after the scale) | 2759 to 2772 |
| Path | `u = e/4.6`; `z = lerp(-680, 330, u)`; `x = sin(3.1u)*14`; `y = flyY(z)`; roll `sin(6.3u)*.16` rad; nose toward +z (toward home) | 2094 |
| Height | `flyY`: z < -200: `116 + 205*((-z-200)/480)^.8` (321 m at the start, over both ridges); -200 to 150: `116 + 8*sin((z+200)/350*pi)` (116 to 124 m over the park); z > 150: `116 + (z-150)*.62` (climbs to 228 m) | 1509 |
| Speed, length | 1010 m in 4.6 s = about 220 m/s. Over the center-field fence (z -122) at e 2.54, over the plate at e 3.10, gone at e 4.6 | 2094 (my math) |
| Trigger | Rolled the instant the ball clears the wall. Home side only (`!flight.pd`), not an Overdrive show (`!flight.orbit`), not an aerial homer (`!flight.aerial`), at least 30 s since the last (`now-FLY.t>30`), then every grand slam or `r` in [.3, .55) = 25%. `DBG.fly` forces it | 6782 |
| Start | `FLY.t = now + .5`: the pass starts .5 s after C, is over the plate at C + 3.6 s, ends at C + 5.1 s | 6782 |
| Sound | `jet` file (`sfx('jet', .95)`) started 2.7 s after C; its peak is .8 s in, so the roar peaks about C + 3.5 s, as they pass the plate. No file: two synth tones. Haptic `[30,30,30,30,150]` | 6782, review item 218 |
| Second way in | Aerial shot K 0 (straight down) launches its own pass at +.5 s after the shot starts, with a synth tone only (`tone('sawtooth',420,70,2.6,.4,.3)`), not the `jet` file, and with no 30 s check | 6854 |
| Cameras | **None of its own.** It is seen only if the homer's camera happens to face center and look up, or from above in aerial K 0: pos `(sin(a)*40, 268-5e, -62+cos(a)*40)`, a = .4 + .2e, look (0, 0, -62). A K 5 camera riding behind the ships is still in the code (line 6862) but not in the bag | 6854, 6862, 6867 |
| "Three jet shots A/B/C" | **Not in the web build.** They are a rule written for Unity: item 240 (A 1.4 s from (0, 4, 16) looking at (0, 120, -200); B 1.2 s beside and above the formation; C 1.2 s from (0, 30, -110) looking at (0, 130, 60)), trimmed by item 253 to A 1.2, B 1.0, C .85 s so they replace the 3.05 s jog | UNITY_REVIEW 240, 253 |

Where the lead ship is (my math from the path):

| e (s) | x | y | z | Note |
|---|---|---|---|---|
| 0 | 0 | 321 | -680 | start, beyond the far ridge |
| 1.0 | 8.7 | 242 | -460 | |
| 1.3 | 10.8 | 216 | -395 | |
| 1.5 | 11.9 | 197 | -351 | |
| 2.0 | 13.7 | 145 | -241 | |
| 2.19 | 13.9 | 116 | -200 | lowest point |
| 2.5 | 13.9 | 121 | -131 | just short of the center-field fence |
| 3.0 | 12.6 | 124 | -21 | over the mound |
| 3.10 | 12.2 | 124 | 0 | over the plate |
| 3.5 | 9.9 | 120 | 89 | over the grandstand |
| 4.0 | 6.0 | 146 | 198 | climbing out |
| 4.6 | 0.6 | 228 | 330 | gone |

### A2. Lights: the power surge flicker and LIGHTS OUT

| Effect | Trigger | Start | Length | Cameras |
|---|---|---|---|---|
| Power surge (`zapStart`, line 3068) | Homer off the batter's eye (every time); off the scoreboard (skipped 92% of the time right after another scoreboard homer); every aerial shot; every tower smash | At the hit; aerial: +3.1 s into the shot | 3.4 s (whole-park brownout jumps every .05 s for the first 2.6 s; black `#surge` layer up to .6); loops in 1.2 s cycles up to 16 s while the trot is on screen | None of its own |
| LIGHTS OUT (`lamp`), from `port/LIGHTS_OUT_SHOW.md` | Overdrive homer, 65% x power roll, then 2 in 10 from the bag; once a game | Picked at contact | 4.7 s from contact (up to 7.5 s with a bat-flip hold) | Ball camera to 1.1 s, then one fixed side camera 26 m up |

LIGHTS OUT in six lines: (1) 0 to 1.1 s the ordinary ball camera while the ball starts up a rope straight at the nearest tower's lamp bank (towers at -58, -24, 24, 58 degrees, 66 m behind the fence, bank 87 m up). (2) 1.1 s: hard cut to the side camera, boom and zap. (3) 3.0 s: the smash: bank dark, flash, shake, three spark bursts, six zaps, the LIGHTS OUT plate, lasers killed, surge starts. (4) 3.0 to 5.6 s the whole park flickers; 3.7 to 4.15 s a dark blue veil comes down to 42%. (5) 4.7 s the play ends: GONE!, celebration, trot. (6) The tower stays dark and spitting, no lasers, until the next hitter (`lampFix`).

### A3. The laser show (from `port/LASER_SHOW.md`)

| Thing | Value |
|---|---|
| Triggers | (1) `lasWant`: set at contact on an admired homer only (`kind` is admire or show): 45% (line 5046); turns on the instant the ball clears (line 6783). (2) At the end of every home-side homer: 12%, or 40% in Overdrive (line 5173). (3) Every aerial shot (line 6856). Never for the visitors; never while a tower is dark |
| On and off | Fades in at 3 per second (.33 s), out at 1.6 per second (.625 s). Stays on while less than 5.5 s old, or during the trot, the celebration, or a homer in flight. Rig: about 9.7 s with a trot; 6.1 s with no trot (2.4 s of that over the next walk-up) |
| What it is | 12 beams from behind the fence (34 to 50 m up), each sweeping on its own rhythm and blinking; a dark veil at .62 in front of the camera; one zap at the start |
| Cameras | **None of its own.** It rides on whatever camera the homer has |

### A4. The overhead / aerial homer shots

| Shot | Trigger | Start | Length | Camera |
|---|---|---|---|---|
| Aerial (five from the air, K 0 to K 4) | No bat-flip hold (`!kind`), not an Overdrive show, not a Cove ball, under 600 ft, last homer's camera not aerial: 45% (line 5043) | The instant the ball clears | Play held at least 5.2 s more | K 0 straight down from 268 m with the jets underneath; K 1 the blimp circling at 150 m radius, 128 m up; K 2 the rocket going up from (78, 124, 72); K 3 the crane rising behind home from (0, 72, 78); K 4 high above the ball. Bag `[0,0,0,1,2,3,4]`, never the same twice running (lines 6854 to 6867). Comes with lasers, 14 fireworks, a surge at +3.1 s |
| Blimp cut (`flight.sky`) | No hold, not a show, not aerial, stays in the building, 400 to 570 ft, last camera not sky: 30% (line 5043) | .22 s after contact | The whole flight | `(ball.x*.3, 150 to 132, 48 to 36)` looking down at the field (line 6869) |
| Trail cam with the tape measure (`flight.trailCam`) | No hold, not a show, 385 ft or more: 82% (always at 600 ft and up, and on Cove balls). Aerial and the blimp cut switch it off (lines 5042, 5043) | Contact | The whole flight | 7 m behind the ball, 1.7 m up, the distance running up above it (line 1487) |
| Bat-flip hold (`flight.admire`) | `kind`: 500 ft or a tape-measure ball: show 34%, admire 16%; 440 ft and up: admire 30%; early homers of a game: show (line 5040) | Contact | `flight.A` 1.2 to 2.5 s (3.9 s with no trot), then the ball camera | Low, close on the hitter. Only these homers get the trot (3.05 s jog, or 2.5 s pitcher cut, plus 3.3 s moonwalk on some, then 2.8 s at the plate; line 4159) |

Tap: after .45 s any homer camera ends at once; the celebration skips after .25 s (lines 5343, 5344).

### A5. What can happen on the same homer today

| Pair | Today | Why (code) |
|---|---|---|
| Jets + lasers | **Yes** | No check either way. Most likely on an admired no-doubter (lasers at C, jets at C + .5) |
| Jets + aerial shot | **Only in K 0**, which launches its own pass | `!flight.aerial` at 6782; K 0 at 6854 |
| Jets + blimp cut or trail cam | **Yes** (seen only by luck) | No check on `flight.sky` or `flight.trailCam` |
| Jets + bat flip and trot | **Yes**, but the last 1.3 s or so of the pass falls on the jog, whose camera looks at the runner | No check on `flight.admire` |
| Jets + power surge (eye or scoreboard homer) | **Yes** | No check |
| Jets + any Overdrive show (`rev`, `sat`, `lamp`, `earth`) | **Never** | `!flight.orbit` at 6782 |
| Jets + rocket | **Only on a grand slam** (or by aerial K 2 / K 0 timing) | Rocket is `r < .3`, jets `r` in [.3, .55): the same roll |
| Lasers + aerial shot | **Always** | 6856 |
| Lasers + LIGHTS OUT | **Never** | `!LAMP.on`, `!flight.lamp`, and `lampSmash` kills them |
| Lasers + the other Overdrive shows | **Can**, at the end of the play (40% roll in Overdrive) | 5173 has no show check |
| Lasers + surge | **Yes** (every aerial shot does both; the two darks stack) | 6856 |
| Aerial + bat flip / trot | **Never** | `!kind` at 5043 |
| Aerial + Overdrive show, blimp cut, trail cam | **Never** | 5043 |
| LIGHTS OUT + aerial or jets | **Never** | `flight.orbit` |
| Anything here on a visitors' homer | **Never** (no horn, jets, rocket, lasers) | 6781, 6782 |

So the build cannot today play the full set (flip, jets with cuts, lasers, a flicker and an overhead shot) on one homer. The nearest it gets: the aerial K 0 homer (overhead + jets + lasers + fireworks + surge, but no flip and no trot), or an admired no-doubter with lasers and an unseen flyover.

---

## B. PROPOSAL (a suggestion, not in the code)

Lens: the base lens only. Upright phone: 68 degrees tall, about 34.5 wide (17 either side). Sideways / PC: 42 tall, about 69 wide at 16:9. Elevation = angle above level from the camera.

### B(a). Three from-below shots at stadium level

They are cut in this order and together fill the 3.05 s jog (item 253's 1.2 / 1.0 / .85), so the homer is no longer than today. The jets must be started **1.3 s before the first cut** (item 240 said .9 s; 1.3 s is what the path numbers need for this first shot).

**Shot 1. First-base dugout rail, looking up over center as they come in. Jets' clock e 1.3 to 2.5 (1.2 s).**

| | Upright phone (fov 68) | Sideways / PC (fov 42) |
|---|---|---|
| Camera | (38, 1.6, -20), fixed (the dugout's center is (40.4, 0, -21.2), line 2841; this is the rail on the field side) | same |
| Look-at | (10, 75, -150): 12 degrees left of straight out, 29 degrees up | (10, 85, -150): 32 degrees up |
| Frame covers | 5 below level to 63 up: the rail and grass at the bottom, the halo ring (10 to 13 degrees up) in the lower third | 11 to 53 up: the top of the halo ring on the bottom edge |

Where the jets are (lead ship, from this camera): e 1.3: 30 degrees up, 430 m away, dead center of the frame, small. e 2.0: 33 up, 264 m, the vee is 58 m wide = 12.5 degrees, about a third of the phone's width. e 2.5: 46 up, 165 m away, the vee 20 degrees wide (over half the phone's width), climbing toward the top of the frame. They would leave the top at about e 2.75 (phone) or 2.62 (PC), so the cut at 2.5 comes with them big and still inside. The fireworks (x -65 to 65, y 50 to 88, z -165 to -115) burst 20 to 33 degrees up in this same picture, so the ships come through them.

**Shot 2. Behind home plate at field level, looking up past a light tower. Jets' clock e 2.5 to 3.5 (1.0 s). The roar peaks in this shot.**

| | Upright phone (fov 68) | Sideways / PC (fov 42) |
|---|---|---|
| Camera | (0, 1.2, 9), fixed, behind the catcher's box | same |
| Look-at | (18, 98, -104): 9 degrees right, 40 up | (0, 94, -109): straight out, 38 up |
| Frame covers | 6 to 74 up. The right-center tower's lamp bank (72, 87, -162) is 23 degrees right and 25 up from here: it sits low on the right edge. (Both inner towers are 23 degrees either side, wider than the phone's 17, so the phone takes one tower) | 17 to 59 up, 34 either side: both inner towers in, low left and right |

Where the jets are: e 2.5: 40 up, 185 m away, 3 degrees left of center, all three ships inside (the left wingman 14 degrees left on the phone). e 2.8: 58 up, 144 m. e 3.0: 75 up: the lead goes out the top of the phone frame at about e 2.98 (PC: about e 2.8) at 125 m, the closest they get, which is the moment the `jet` sound peaks (started at e 2.2, peak .8 s in). The last half second holds on the trails streaming through (each about 153 m long, .7 s at this speed), with a camera shake of about .3 and the lights dipping once (see the timeline). Do not tilt to follow: the hold on the sky they just left is the point.

**Shot 3. Center-field warning track, looking back toward home as they climb out over the grandstand. Jets' clock e 3.45 to 4.3 (.85 s).**

| | Upright phone and PC |
|---|---|
| Camera | (0, 1.6, -112), fixed, on the track in front of the center-field wall |
| Look-at | (5, 100, 80): 27 degrees up, toward the plate |
| Frame covers | Phone: 7 below level to 61 up (grass, the infield, the grandstand roof at about 18 to 20 degrees up, sky). PC: 6 to 48 up |

Where the jets are: e 3.45: 32 up, 224 m away, the vee 15 degrees wide. e 4.0: 25 up, 342 m. e 4.3: 26 up, 419 m, 8 degrees wide. So they hold almost still in the upper middle of the picture, getting smaller, trails hanging back toward the camera, the ballpark lit underneath. The laser beams start behind this camera and sweep overhead into the frame.

Why not "looking back over the scoreboard" from the track: the scoreboard (22, 39, -135) is behind the warning track. A camera on the track facing it has the board filling the sky to about 50 degrees up, and the jets would only be clear of it from about e 2.25 to 2.6: a third of a second. If he wants the board in a jets picture, use Shot 1 and aim it 8 degrees further right so the board's top edge is under the ships.

**So it is not the same three every time:** a second set swaps Shot 2 for the overhead: Shot 1, then **aerial K 0** for the same 1.0 s (camera about (19, 255, -25) looking at (0, 0, -62), the ships crossing underneath from z -131 to z 89 with the beams sweeping below them), then Shot 3. Alternate the two sets; never the same set on two flyovers running.

### B(b). One homer with everything: the timeline

The biggest case: a no-doubter the hitter admires, with a trot (grand slam or the 25% roll for the jets, lasers picked). Rig times from the laser sheet: flip hold ends about 2.5 s, C about 3.8 s, L about 7.5 s after contact on that run; the jog is 3.05 s and the plate 2.8 s as today.

| Lane | Contact to flip end (0 to A) | Ball camera (A to L) | Jog slot, 3.05 s (L to L + 3.05) | Plate, 2.8 s |
|---|---|---|---|---|
| **Camera** | Hold on the hitter and his bat flip | The ball, all the way down. No cut for anything | Shot 1 (1.2), Shot 2 or overhead K 0 (1.0), Shot 3 (.85), hard cuts | Plate celebration camera, as today |
| **Jets** | Not started | Started at L - 1.3 s (still beyond the ridge, not in the ball's picture) | In all three shots; over the plate at L + 1.8; gone by L + 3.3 | Gone |
| **Lights** | Normal | One short dip at C (.4 s) as the house lights go down for the lasers | One hard flicker at L + 1.7 to L + 2.1 as the ships pass over (lights to about .3, then a flare to 1.25, then back): the park "rattles" | Steady (dimmed for the lasers) |
| **Lasers** | Off (never before the ball clears) | On at C, as today | On, behind the ships. Veil eased from .62 to about .35 so the ships read | Full again, behind him |
| **Fireworks** | None | None | The 9 shells from L + .1 as today: they are in Shot 1's sky | The last of them |
| **Sound** | Crack, crowd | OUTTA HERE! window, horn and laser zap at C | Jet roar: start L + .9, peak L + 1.7; one zap on the flicker; booms | Crowd, plate shouts |
| **Calls** | No-doubter word (PIMPED IT! waits 1 s as today) | OUTTA HERE! at C - .9; GONE! and the feet at L | **None.** The glass is clear over the jets | Plate shouts, only once the picture is on him |

Total: the same as today's admired homer. Nothing is added to the length; the jets take the jog (item 253, rule 2).

The other cases, same rules:

| Homer | What plays |
|---|---|
| Admired, with moonwalk | Shots over the first 3.05 s, then the moonwalk in full, then the plate (item 253, rule 3) |
| No flip, aerial shot (5.2 s from C) | The aerial shot is the overhead. If the jets are up, cut down to Shot 2 for 1.0 s at the pass (jets started so e 2.5 lands 2.0 s into the aerial shot), then back up. Lasers on, the surge at +3.1 s is the flicker |
| No flip, ball camera or trail cam to the landing | Jets started at L - 1.3; Shot 1 and Shot 2 play inside the 3.1 s celebration, then the fireworks camera for the rest |
| Overdrive show (`rev`, `sat`, `earth`) | No jets, as today. Lasers may come on at the celebration, as today |
| LIGHTS OUT | No jets, no lasers, as today. The dark tower is the show |
| Visitors' homer | Nothing |

**What may overlap**

- Jets + lasers + fireworks: yes, layered. The jets are the lead act while their shots are up; lasers and fireworks are the backdrop.
- Jets + one flicker: yes, timed to the pass (it reads as the ships shaking the lights). On an eye or scoreboard homer the surge already running counts as that flicker; do not add a second.
- Overhead K 0 + jets + lasers: yes (that is today's aerial K 0, kept).

**What never does**

1. Never cut away from the ball before it lands (or, on the aerial homer, before it clears: today's rule). No jets cut during the flight.
2. Never cover the bat flip or the plate celebration, and no shouts over the jets' shots (item 253, rule 1).
3. Never jets or lasers with LIGHTS OUT; never jets on an Overdrive show; never any of it for the visitors.
4. Never two darks stacked: the laser veil and the surge's black layer share one cap (.62 at most, .35 while a jets shot is up). Today they can stack on an aerial homer.
5. Never two sets of show cuts on one homer: if the jets have the jog, the lasers get no shots of their own (item 253, rule 5), and the pitcher cut is dropped for that homer.
6. Never the same jets set, or the same aerial shot, twice running. Keep the 30 s gap between flyovers.

**Which camera wins (highest first)**

1. The ball, until it lands or clears.
2. The bat-flip hold.
3. An Overdrive show's own cameras (no jets cuts at all).
4. The plate celebration.
5. The moonwalk leg.
6. The jets' shots (they take the jog and nothing else).
7. An aerial shot.
8. The pitcher cut.

**Skips:** during the ball camera a tap ends the homer, as today. A tap during the jets' shots goes straight to the plate; a second tap skips the celebration. The jets keep flying behind the plate picture; nothing waits on them.

**Roll for it:** keep the odds (every grand slam, 25% of other home-side homers, 30 s apart), but roll at contact instead of at the wall, so the camera plan is known before the ball lands.

---

## C. Not confirmed

- **Nothing was viewed in a running game.** No stills. Every angle, size in frame and exit time in B is arithmetic from the path at line 2094 and `flyY` at line 1509, for the lead ship; the wingmen were checked only at e 2.5.
- The ridge beyond center field (the comment says about 190 m and 235 m high) was not located. If the near ridge stands tall in Shot 1's sky, the ships would first show just above its line at about 30 degrees up; check in a still.
- Whether anything stands in the way of the three cameras (the dugout roof lip at Shot 1, the backstop net at Shot 2, the wall padding at Shot 3) was not checked. The grandstand roof height in Shot 3 (about 52 to 55 m) is read from one line of deck geometry (2839), not measured.
- Whether the ships and their additive trails are drawn under or over the laser veil (render order 3.5, no depth test) was not traced. If under, the ships are dimmed 62% whenever the lasers are on; that is why B asks for the veil to ease to .35.
- The trail length (about 153 m) assumes the 1.7 group scale applies to the 90-unit planes; not seen.
- Aerial K 0's own flyover uses a synth tone, not the owner's `jet` file, and skips the 30 s check. It looks like an oversight; not confirmed as intended.
- Whether `flight.orbit` is also set on the Apollo lander homer was not traced, so "jets + Apollo" is not in the table.
- The times "C about 3.8 s, L about 7.5 s" come from one rig run quoted in `port/LASER_SHOW.md`; they change with every ball.
- Shots A/B/C from items 240 and 253 exist only as rules for Unity; whether Unity has built them, and with what numbers, was not checked (`UNITY_FIRST.md` not read for this).
- The fireworks' place in Shot 1 is from their spawn box; not seen.
