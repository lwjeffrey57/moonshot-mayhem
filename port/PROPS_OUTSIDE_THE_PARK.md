# Every model prop outside the park: place, turn, scale and hit box

> **Checked in a running game (3 Dec, BUILD 1064, rig `tools/checks/prp.js`).** The rest of this page was read from the code by a helper, with positions worked out by a script copying the code's formulas. The 19 hit boxes were then read out of the running game and are tabled in `UNITY_REVIEW.md` item 266; the rocket has no box there, as this page says. Stills: `port/look/pc_63` to `pc_67`.

Source: `index.html` at BUILD 1063. Line numbers are from that file (the older notes in `port/16-stadium-and-other.md` are about 110 lines behind now). Web axes: plate near the origin, center field is -z, +x is right field, y up, meters.

How this was checked: every placement number was read from the code. The x, y, z values and the hit boxes were worked out by a small script that copies the code's own formulas (`pol`, `fenceR`, `propBoxes`) and reads each model's bounds straight out of its file. **Nothing here was measured in the running game**, so treat the worked-out boxes as "what the code will produce", good to a few centimeters, not as a screenshot-proven fact.

## How the models get in

- There is no GLTF loader library. A tiny reader, `glbMesh` (L4555 to L4559), takes mesh 0, primitive 0 and image 0 of each file. `glbLoad` (L4560 to L4561) fetches it, makes one unlit material (`MeshBasicMaterial`, double sided, tint `0xd8dbe6` unless the prop resets it to white).
- The files are GLB stored as base64 text: `tower.txt`, `rocket.txt`, `sat.txt`, `mc.txt`, `soda.txt`, `fuel.txt`, `ufo.txt`, `dome.txt`, `dugout.txt`, `dish.txt`, `lander.txt`, `vboard.txt` (repo root). Twelve files, all loaded in `propsLoad` (L4583 to L4612).
- `propsLoad` runs once, 2.5 s after the players are built (`playersDone`, L4618). Until a model arrives the park shows its older code-built stand-in (lattice masts, lathe rocket, box lander, box press box, box dugouts).
- Helpers: `pol(r, phi, y) = (r*sin(phi), y, -r*cos(phi))` (L2218). `DEG = PI/180` (L1356). `fenceR(phi)` is the fence distance at that angle (L2213 to L2216). Angles: negative is left field.
- Every model is normalized so its biggest side is 1.0 unit and its feet are at y = 0. So **the scale number is the prop's biggest dimension in meters**. Nothing is "fitted to a target size" at run time; the scale is a hand-picked constant in each case.
- "Faces the plate" below means `rotation.y = atan2(-x, -z)` (model's +z turned toward the origin).

## Table 1: placement

| # | Prop | File | Polar inputs (code) | Position x, y, z (m) | Turn (rotation.y) | Scale and resulting size | Device tier |
|---|---|---|---|---|---|---|---|
| 1 | Light tower, left-field line | `tower.txt` | `pol(fenceR(phi)+66, phi, 0)`, phi = -58 deg, fenceR = 99.00, r = 165.00 (L2976) | -139.93, 0, -87.44 | faces plate = 58 deg | `setScalar(96)` (L4584): 96 m tall, about 34.5 m wide at the head | all devices |
| 2 | Light tower, left-center | `tower.txt` | phi = -24 deg, fenceR = 114.39, r = 180.39 | -73.37, 0, -164.79 | 24 deg | 96 | all |
| 3 | Light tower, right-center | `tower.txt` | phi = 24 deg, fenceR = 109.39, r = 175.39 | 71.34, 0, -160.23 | -24 deg | 96 | all |
| 4 | Light tower, right-field line | `tower.txt` | phi = 58 deg, fenceR = 99.00, r = 165.00 | 139.93, 0, -87.44 | -58 deg | 96 | all |
| 5 | Video board on its gantry ("the big board", left) | `vboard.txt` | `pol(fenceR(phi)+52, phi, 0)`, phi = -36 deg, fenceR = 106.11, r = 158.11; then y set to `VB.y = 27` (L4573) | -92.93, 27, -127.91 (the model's base is 27 m up; a code-built steel gantry runs from there to the ground, L4607 to L4611) | faces plate = 36 deg (L4612) | `VB.s = 50` (L4573, L4604): 50 m wide, 38.1 m tall, top at y = 65.1 | all |
| 6 | Rocket on its pad | `rocket.txt` | group at `pol(318, -26.5 deg, -1)` (L2758) | -141.89, -1, -284.59. The model sits in the group at local (3.12, 0, -5.2) = `(.03*S, 0, -.05*S)`, S = 104 (L4588, L4589) | group: `atan2(-x,-z) - PI/2` = -63.5 deg (L2758) | mesh `setScalar(104)` inside a group scaled 1.55 (L2758): 161.2 m tall, about 100 m across with the pad | all |
| 7 | Soda can (Zapp Cola) | `soda.txt` | `pol(236, -10 deg, 0)`: `DBG.sodaR||236`, `DBG.sodaA` default -10 (L4596) | -40.98, 0, -232.41 | faces plate = 10 deg | `DBG.sodaS||62`: 62 m tall, about 41 m wide | all |
| 8 | Fuel collectors (in the Cove's lava) | `fuel.txt` | `pol(238, 37 deg, 0)`: `DBG.fuR||238`, `DBG.fuA` default 37 (L4596) | 143.23, 0, -190.08 | faces plate = -37 deg | `DBG.fuS||36`: 36 m across, 29.4 m tall | all |
| 9 | Dome A | `dome.txt` | `pol(352, -57 deg, 0)`, list entry `[352,-57,44]` (L4600) | -295.21, 0, -191.71 | see the note on domes: 65.1 deg | 44: 44 m long, 35.3 m tall | all |
| 10 | Dome B | `dome.txt` | `[372,-46,30]` | -267.59, 0, -258.41 | 120.0 deg | 30: 30 m long, 24.1 m tall | **PC only** (skipped when `MOB`) |
| 11 | Dome C | `dome.txt` | `[300,12,38]` | 62.37, 0, -293.44 | 256.7 deg | 38: 38 m long, 30.5 m tall | all |
| 12 | Dome D | `dome.txt` | `[312,-84,46]` | -310.29, 0, -32.61 | 320.3 deg | 46: 46 m long, 36.9 m tall | **PC only** |
| 13 | Dish 1 | `dish.txt` | `pol(262, 9 deg, 0)`, `[262,9,46]` (L4602) | 40.99, 0, -258.77 | faces plate = -9 deg | 46: 46 m tall | all |
| 14 | Dish 2 | `dish.txt` | `[290,-44,54]` | -201.45, 0, -208.61 | 44 deg | 54: 54 m tall | all |
| 15 | Dish 3 | `dish.txt` | `[252,-72,40]` | -239.67, 0, -77.87 | 72 deg | 40: 40 m tall | **PC only** |
| 16 | Lander (Tranquility Base) | `lander.txt` | `APO = {r:334, phi:-.13 rad}` (L2222). `c = pol(APO.r+9, APO.phi)` = (-44.46, 0, -340.11), then shifted 17 m: `x + cos(phi)*17, z + sin(phi)*17` (L2241) | -27.61, 0, -342.31 (343.4 m out, 4.6 deg left of center) | group `rotation.y = -APO.phi` = +0.13 rad = 7.45 deg (L2241) | mesh `setScalar(9.5)` in a group scaled 1.7 (L4603, L2241): 16.15 m across, 14.7 m tall | all |
| 17 | Mission control (press box behind the plate) | `mc.txt` | none. Takes the old box's spot `(0, 16.4, BK_A+24)`, `BK_A = 17` (L2956, L2789), lowered 4.3 (L4595) | 0, 12.1, 41 | `DBG.mcR||0` = 0 | `DBG.mcS||17`: 17 m wide and deep, 9.8 m tall (y 12.1 to 21.9) | all |
| 18 | Dugout, third-base side | `dugout.txt` | none. `c` = 26% of the way from (30s, 0, -4) to (70s, 0, -70), then 1.8 m back along `n = (.866s, 0, .5)`, s = -1 (L2841, L2842, L4601) | -38.84, 0, -22.06 | `ry = -atan2(dir.z, dir.x)` = 121.22 deg | `scale.set(24, 8.6, 8)` (not uniform): 24 m long, 4.2 m tall, 3.5 m deep | all |
| 19 | Dugout, first-base side | `dugout.txt` | same, s = +1 | 38.84, 0, -22.06 | 58.78 deg | same | all |
| 20 | Satellite (only during the Overdrive satellite homer) | `sat.txt` | none. Placed by `satPlace` at `T0 = (p0.x + dx*430, 500, p0.z + dz*430)`: 430 m along the ball's line from where it was hit, 500 m up (L5004, L5225) | changes every time | `rotation.set(.35, yaw+.6, .25)` rad, yaw = `atan2(dx, dz)` | three pieces at `setScalar(62)` in a group scaled 1.5 (L4591 to L4594, L5224): 93 m wingtip to wingtip | all. Hidden except in that show |
| 21 | Flying saucer (same show, a coin flip against the satellite) | `ufo.txt` | none. `ufoPlace(T0)`, same spot as the satellite (L5004, L5233) | changes every time | `rotation.set(.16, 0, .1)`; the body spins at 1.5 rad/s (L5234) | mesh `setScalar(70)`, y -8, in a group scaled 1.8 (L4599, L5233): 126 m across. Re-skinned as chrome with a green rim by a shader (L4597, L4598) | all. Hidden except in that show |

Notes on Table 1:

- **Device tier.** The only tier switch on props is `MOB` (L3734: a touch pointer, or a window 560 px wide or less). On `MOB` the dome list is 2 instead of 4 and the dish list is 2 instead of 3 (L4600, L4602; the code's own comment says 25,000 fewer triangles). Every other prop loads on every device. I found no quality-tier or low-end switch around `propsLoad`.
- **Domes turn oddly.** L4600 sets `rotation.y = atan2(-p.x, -p.z) + q[0]`, which adds the radius (352, 372, 300, 312) as radians. It reads like a cheap way to give each dome a different turn. The degrees in the table are that sum taken mod 360. Unity can use those four angles or pick its own; a dome is nearly round.
- **Light towers: what else is on them.** Each tower group also carries the lamp glow: one quad 21.5 by 12.75 m at local (1.2, 87.9, 7) (`TWL`, L2963, L4587), which is what goes dark on LIGHTS OUT, plus two glow sprites at 97.5% of the tower's x, z and y = 87 (L2983, L2984). `TOWERS[i].p` (the lamp point used by the show) is (x, 87, z) (L2981).
- **Rocket: two parts.** The first 1726 triangles are the ship (it lifts off on some homers), the rest are the pad and gantry, which stay (L4588 to L4590). `ROCKET.at = pol(318, -26.5 deg, 4)` = (-141.89, 4, -284.59) is the point the smoke and the lift-off camera use (L2737).
- **Video board screen.** A flat screen 23.75 by 19.375 m (`.475*s`, `.3875*s`) sits on the model's face at local y = 18.45 (`.369*s`), showing the man at the plate (L4606, `vbDraw` L4574).
- **Lander site extras** (code-built, not a model, they stay): flag, two work-light poles, a 44 m pool of light, a thin beacon (L2233 to L2240).
- **Model sizes** (each file is one mesh, one texture): tower 4,077 triangles; rocket 7,501; sat 5,314; mc 5,901; soda 5,712; fuel 6,390; ufo 6,285; dome 8,882; dugout 7,520; dish 7,215; lander 7,651; vboard 3,955. Read from the files.

### Props out there that are NOT model files (code-built, for completeness)

| Thing | Where | Line |
|---|---|---|
| Five plain half-sphere domes (older than the Tripo domes) | `pol(r, d deg, -1)` for [d, r, radius] = [-62, 330, 26], [-50, 372, 17], [47, 345, 22], [60, 380, 30], [72, 335, 15]: about (-291.4, -1, -154.9), (-285.0, -1, -239.1), (252.3, -1, -235.3), (329.1, -1, -190.0), (318.6, -1, -103.5) | L2719 |
| Main scoreboard, center field | box 48 by 18 by 2.5 m at (`SBX` = 22, 39, -(fenceR(0)+13) = -135), plus wings | L2989, L3031, L3043 |
| Batter's eye | slanted panel behind the center-field fence, within 8 deg of center | L2690, L4778 |
| Crater-rim ridges | two rings at about 420 m and 640 m | L2700 |

**Could not confirm:** whether the five old half-sphere domes are still drawn once the Tripo domes arrive. The `dome.txt` callback (L4600) does not remove them, so by my reading both sets are in the scene (the old one at (-285, -239) stands close to Tripo dome B at (-268, -258)). Worth a look in a still before copying.

## Table 2: hit boxes

### The one system all model props share (L4562 to L4571)

- **Who gets a box.** `propReg` (L4563) lists every mesh that uses a loaded model's geometry, except files named `ufo`, `sat`, `dugout`. `propBoxes` (L4564) then makes one **axis-aligned box** per listed mesh: the model's bounding box in world space, with its x and z half-widths shrunk to 84% (`k = .84`), its top left alone, and its bottom pushed down to y = -1. Any box whose center is less than 60 m from the plate is thrown out. The box is NOT turned with the model: it is square to the world axes, so a turned prop gets a slightly fat box.
- **Tall thin props are split in two** (when height is more than twice the width, in practice only the light towers): a narrow lower box (28% of the half-widths, from y = -1 to 66% of the height) and a full-width upper box (from 66% of the height to the top). On a tower the upper box is named `lamp`.
- **When it is tested.** Only on a home run, only while the ball is below y = 120, and never during the special shows (orbit, round the Moon, the Apollo landing, satellite, saucer, LIGHTS OUT) (L6739). Balls in play never touch it.
- **What the ball does** (`propBounce` L4566 to L4569, `propReflect` L4570):
  - First touch: the ball's speed is taken from its last 4 flight points, turned back off the nearest face (the part going into the face is fully reversed), then **all of it is cut to 34%** (`first ? .34 : .5`). The ball is pushed 0.35 m clear of the face.
  - After that it falls under its own gravity of 7.5 m/s per second (`B.v.y -= 7.5*st`), and each later touch of a box keeps 50%, up to 6 touches.
  - On the ground (y = 0.25): the up-and-down speed keeps 32% (`*= -.32`), the sideways speed keeps 70% each frame it is down.
  - The play ends 0.65 s after the first touch (`endT = tf + .65`). It is still a home run with its full distance.
- **Callout.** Normal game: the small timing line, `timing('OFF THE IRONWORK!', '#ffd23b', 3)`, the same words for every prop (L4567). Home Run Derby mode: a big `pop` from the `DERBY_T` table (L7194, L7196) with bonus points, plus `cheer(.3, 2)`.
- **Sound and feel** (L4571): `SND.mitt()` and a square-wave tone 620 to 310 Hz, 0.14 s, volume 0.3 on the first touch (420 to 210 Hz on later ones). First touch also: 26 sparks in warm yellow, `shake` at least `.3*FX`, `buzz([20,20,40])`.
- **Trophy.** None. `propBounce` awards no badge for any prop.

### Per prop

Boxes are min to max in web axes, worked out as described at the top.

| Prop | Has a hit box? | Shape and size | Offset from the model | Derby callout and bonus (`DERBY_T`, L7194) |
|---|---|---|---|---|
| Light tower, left line (-58) | Yes, two boxes | mast: 10.66 by 64.33 by 10.82 m, x -145.26 to -134.60, y -1 to 63.33, z -92.85 to -82.03. Head: 38.08 by 32.62 by 38.64 m, x -158.97 to -120.89, y 63.33 to 95.95, z -106.75 to -68.12 | both centered on the tower's foot | mast: OFF THE TOWER! +400. Head: LIGHTS OUT! +750 (words only, the lamps do not go dark) |
| Light tower, left-center (-24) | Yes, two boxes | mast: 10.41 by 64.33 by 10.17, x -78.58 to -68.16, z -169.88 to -159.71. Head: 37.19 by 32.62 by 36.32, x -91.97 to -54.77, y 63.33 to 95.95, z -182.95 to -146.64 | centered | same |
| Light tower, right-center (24) | Yes, two boxes | mast: x 66.13 to 76.54, z -165.31 to -155.14. Head: x 52.74 to 89.93, y 63.33 to 95.95, z -178.38 to -142.07 | centered | same |
| Light tower, right line (58) | Yes, two boxes | mirror of the left-line tower: mast x 134.60 to 145.26, z -92.85 to -82.03; head x 120.89 to 158.97, z -106.75 to -68.12 | centered | same |
| Video board | Yes, one box | 44.63 by 66.11 by 39.36 m: x -115.25 to -70.62, y -1 to 65.11, z -147.59 to -108.23 | centered on the board in x, z. It runs from the ground to the top, so it covers the open gantry under the board too | OFF THE BIG BOARD! +400 |
| Soda can | Yes, one box | 38.08 by 62.97 by 28.97 m: x -60.02 to -21.94, y -1 to 61.97, z -246.90 to -217.93 | centered | OFF THE COLA CAN! +250 |
| Fuel collectors | Yes, one box | 42.33 by 30.41 by 42.33 m: x 122.07 to 164.40, y -1 to 29.41, z -211.24 to -168.91 | centered | FUEL LEAK! +1000 |
| Dome A | Yes | 47.90 by 36.30 by 46.57: x -319.16 to -271.26, y -1 to 35.30, z -215.00 to -168.43 | centered | ANYBODY HOME? +600 |
| Dome B (PC only) | Yes | 33.48 by 25.07 by 32.79: x -284.33 to -250.86, y -1 to 24.07, z -274.81 to -242.02 | centered | same |
| Dome C | Yes | 37.83 by 31.49 by 36.07: x 43.46 to 81.29, y -1 to 30.49, z -311.48 to -275.41 | centered | same |
| Dome D (PC only) | Yes | 52.18 by 37.90 by 52.55: x -336.38 to -284.20, y -1 to 36.90, z -58.89 to -6.34 | centered | same |
| Dish 1 | Yes | 28.99 by 46.98 by 24.85: x 26.49 to 55.48, y -1 to 45.98, z -271.20 to -246.35 | centered | SIGNAL LOST! +750 |
| Dish 2 | Yes | 39.13 by 54.97 by 38.98: x -221.01 to -181.89, y -1 to 53.97, z -228.10 to -189.12 | centered | same |
| Dish 3 (PC only) | Yes | 24.39 by 40.98 by 27.17: x -251.86 to -227.47, y -1 to 39.98, z -91.46 to -64.29 | centered | same |
| Lander | Yes (but not during the Apollo-landing show, which skips the test) | 15.15 by 15.68 by 14.81: x -35.18 to -20.03, y -1 to 14.68, z -349.71 to -334.91 | centered | THE EAGLE HAS BEEN HIT! +1500 |
| **Rocket** | **NO hit box** | none | n/a | `DERBY_T` has a row (SCRUB THE LAUNCH! +1000) but it can never fire |
| **Mission control** | **NO hit box** | none (its box is thrown out by the 60 m rule: it is 41 m behind the plate) | n/a | `DERBY_T` has a row (HOUSTON, WE HAVE A PROBLEM! +250) but it can never fire |
| **Dugouts (both)** | **NO hit box** from this system (left out by name, L4563) | none | n/a | none |
| **Satellite** | **NO hit box** (left out by name). The hit is a scripted show | none | n/a | none |
| **Saucer** | **NO hit box** (left out by name). Scripted show | none | n/a | none |

Why the rocket has none: `propReg` only lists meshes that use the loaded geometry object itself, and the rocket's two parts are built on new geometry objects that share its points (`part`, L4589). So nothing matches and the rocket never gets a box. This is from reading the code, **not from a test in the running game**; it looks like an oversight, since the comment at L4562 says nothing a homer can hit is hollow and the Derby table expects a rocket hit. If the rocket were listed, its box would be about 114 by 161 by 114 m centered near (-132.5, -283.9). One for the web session to rule on or fix.

### Other ball-versus-prop rules that sit beside the boxes

| What | Shape and size | What the ball does | Callout, sound, trophy | Line |
|---|---|---|---|---|
| Light towers, the older rule inside the flight path itself (`TWP`) | an upright cylinder at each tower's foot: radius 10.5 m above y = 79, and below that `lerp(5.6, 2.6, y/79)` (5.6 m at the ground, 2.6 m at y = 79). Tested only on a homer, between 48 and 84 m past the fence, below y = 95 | sideways speed into the tower is turned back with a factor of 1.55 (bounce of 0.55), then all speed is cut to 55% (`multiplyScalar(.55)`). The distance called is where it would have landed | big `pop('OFF THE LIGHT TOWER!', '', 'hot')`, sparks (22), tones 980 to 620 Hz and 1960 to 1300 Hz, `buzz([30,30,60])`; the chase camera stops 20 m short and watches it drop (L6874). No trophy | L4750, L4784 to L4787, L6754 |
| LIGHTS OUT (Overdrive homer show) | no box: scripted. The nearest tower by angle is picked (L5006) and smashed 1.9 s into the show | ball vanishes into the lamps | `lampSmash` (L3562 to L3564): `pop('LIGHTS OUT!', 'BROKE THE TOWER', 'hot', long)`, `SND.boom()`, two noise bursts, flash 0.8, shake 0.5, `buzz([60,40,60,40,200])`, 250 sparks, the park dims. **Trophy `lamp` (LIGHTS OUT)** (L6776, L5163, L5270) | |
| Satellite / saucer (Overdrive homer show) | no box: scripted | satellite breaks into its three pieces; or the ball goes up the saucer's beam | `pop('DIRECT HIT!', '', 'hot')` and **trophy `sat` (SPACE JUNK)**; or `pop('ABDUCTED!', 'YOU CAUSED AN ALIEN INVASION', 'cool', long)` and **trophy `ufo` (FIRST CONTACT)** | L6777, L5270 |
| Main scoreboard (code-built, center field) | a zone, not a solid: within 33 m of x = 22, y from 30 to 48, z from -142 to -133 (`fenceR(0)+20` to `+11`, fenceR(0) = 122) | **passes through**, no bounce | `pop('SCOREBOARD!', '', 'hot')`, electric zap and 26 sparks. **Trophy `board` (SCOREBOARD!)** | L6806 |
| Batter's eye (code-built) | a slanted wall behind the center fence, within 8 deg of center, from 1.3 to 9 m past the fence, top at `WALL_H + (d-1.3)*2.026` (WALL_H = 3.4) | comes off the panel up and back: normal part turned with factor 1.62 (bounce 0.62), then all speed cut to 80% | `pop("OFF THE BATTER'S EYE!", '', 'hot')`, zap, `SND.mitt()`, sine tone 120 to 50 Hz. **Trophy `eye`** | L4778 to L4782, L6763 |
| Before the models have loaded | no box at all (`PROPHIT` is empty) | **passes through**: a tower within 15 m of the ball (and the soda can within 26.0 m, the fuel collectors within 15.1 m, `q[3]*.42`) is hidden while a homer below y = 70 goes by | none | L6805 |

**Could not confirm (needs a run, not a read):**
1. Which tower rule wins once the models are in. The box on a tower's head (about 38 m square from y = 63) is far bigger than the older cylinder (10.5 m radius), so by my reading the box catches the ball first and the small OFF THE IRONWORK! line shows. Whether the big OFF THE LIGHT TOWER! pop then also fires (it is timed from the older rule and the play is cut short 0.65 s after the box hit) I could not tell from the code alone.
2. That the rocket really is hollow in play (see above).
3. The exact boxes, to the centimeter, since they come from the models' bounds as I read them from the files, not from `window.__prop.boxes()` in a running game (that hook exists, L7080, and is the quick way to check).

## Cameras for two stills

Neither was rendered; both were worked out from the positions above. The game camera is `PerspectiveCamera(42, 16/9, 0.1, 1600)` (L2123), fog from 320 to 1500 m (L2122; most props have fog off).

**Still A, from home plate looking out.** Position (0, 12, 8), look-at (-25, 40, -240), vertical field of view 60 degrees, 16:9 landscape. That sees roughly 51 degrees left to 40 degrees right of center: both center towers, the video board, the soda can, the rocket, dishes 1 and 2, domes B and C, the lander and the fuel collectors. It will NOT hold the two line towers (58 degrees each side), dome A (57 left, on the edge), dish 3 (72 left), dome D (84 left), mission control (behind the camera) or the dugouts (off both sides). The 12 m height is there so the outfield wall and seats do not hide the low props (lander 14.7 m, fuel 29 m, domes 24 to 37 m). For those left out, a second plate still turned left: same position, look-at (-250, 30, -100).

**Still B, from above.** Straight down: position (-85, 600, -150), look-at (-85, 0, -150), camera up set to (0, 0, -1) so center field is at the top of the picture, field of view 42 degrees, 16:9. At 600 m that covers about 818 m across and 460 m deep, which holds everything from mission control (z = +41) to the rocket and lander (z = -350) and from dome D (x = -340) to the fuel collectors (x = +165). An angled alternative that shows heights: position (90, 330, 190), look-at (-70, 20, -190), field of view 50; this one is a guess at a good angle and needs an eye on the result. For reference, the game's own blimp shot is at (ball x * 0.3, 150 down to 132, 48 in to 36) looking at (ball x * 0.5, 0, -62 or beyond) (L6869).
