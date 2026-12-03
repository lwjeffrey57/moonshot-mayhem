# The halo board's shape and the left and right field corners: build sheet

> **Checked against the code and on stills (3 Dec, BUILD 1065).** This page was worked out from the code by a helper; the fence formula, the ring's 30 m offset, its heights (25 and 32) and the outfield upper deck being off were re-read in `index.html` and match. Stills from the running game (rig `tools/checks/std.js`): `port/look/pc_75` whole park from straight above, `pc_76` and `pc_77` the LF and RF corners from above, `pc_78` and `pc_79` each corner at an angle, `pc_80` to `pc_82` from the plate (wide, LF, RF). On the stills: the ring is one closed loop, the corner in right-center shows from above, and the grandstand's upper deck and roof stop at each corner. The bend angles and the joins to the centimeter were not measured on the stills. What was confirmed is in `UNITY_REVIEW.md` items 274 and 275.

Read from `index.html` at BUILD 1065 (line numbers are for that build; search rather than trust them). Web axes: plate near the origin, center field is -z, +x is right field, y up, meters. `phi` is the angle off dead center: -45 degrees is the left-field pole, +45 the right-field pole. `pol(r, phi, y)` (line 2218) is the point `(r sin phi, y, -r cos phi)`.

All the coordinates below were worked out by a small script that copies the code's formulas: `tools/checks/halo_points.js` (run it with node to print every point).

---

# Q38. THE HALO BOARD'S SHAPE

## The short answer

The web build's ring is **one closed loop made of four separate strips** that share end points: the outfield ring (pole to pole), a curved board round each foul pole, and the ribbon behind the plate and down both lines. It is **not smooth**. In the web build it has:

- **a hard corner of about 50 degrees in right-center** (at phi = +10 degrees, the 420 ft corner of Triples Alley), because the ring simply copies the fence line 30 m further out, and the fence there is two straight walls;
- **a bend of about 6 degrees at dead center** (8 degrees measured on the true curve), where the left-field curve meets the first straight wall;
- **a bend of about 14 degrees at the left-field pole** (20 degrees on the true curve), where the ring hands over to the board round the pole;
- 36 flat panels in the outfield, so in left field every joint turns 3 to 4 degrees; the boards round the poles are 10 flat panels each that turn 7.5 degrees a joint.

So the owner is right about what he sees: the web build is not the model for "never a clear bend". Unity should keep the web build's **positions and heights** (so it sits on the same stands) and draw **its own smooth closed curve** through them, rounding the right-center corner, dead center and the left-field pole. How much to round the 420 corner is a ruling for the owner (the fence itself keeps its corner; the board does not have to).

## 1. The outfield ring (`fca` bottom edge, `fcb` top edge)

- Built at lines 2403 to 2407; drawn at line 2646 (`ribbon(fca, fcb, 1)` with `HALO.mat`, an unlit two-sided material).
- `N = 36` steps (line 2403), so **37 points, 36 flat panels**, from phi = -45 to +45 degrees in even steps of 2.5 degrees: `phi = lerp(-PI/4, PI/4, i/N)`.
- Radius: `r = fenceR(phi) + 30` (line 2407). **30 m behind the fence, measured along the ray from the origin** (not square to the wall).
- Heights: **bottom 25 m, top 32 m** (7 m tall), standing straight up.
- `fenceR(phi)` (lines 2213 to 2216), with `PORCH = PORCH2 = 0` and `ALLEY_R = 128`:
  - phi from -45 to 0 degrees (left field to center): `fenceR = 99 + 23 cos(2 phi)`. Smooth: 99 m at the pole, 122 m at center.
  - phi from 0 to +10 degrees (`ALLEY_A = 0.1745` rad): a **straight wall** from the point at (0 degrees, 122 m) to the point at (10 degrees, 128 m).
  - phi from +10 to +45 degrees: a **straight wall** from (10 degrees, 128 m) to (45 degrees, 99 m).
  - `_seg(phi, a0, r0, a1, r1)` gives the distance along the ray at `phi` to the straight line through those two points: with `A = (r0 sin a0, r0 cos a0)`, `B = (r1 sin a1, r1 cos a1)`, `D = (sin phi, cos phi)`: `r = (Ax (By - Ay) - Ay (Bx - Ax)) / (Dx (By - Ay) - Dy (Bx - Ax))`.
  - Outside the poles (`|phi| > 45`), `fenceR = 99` flat.
- Because 30 m is added along the ray, the ring behind a straight wall is very slightly bowed, not dead straight (the joints there turn 0.0 to 0.6 degrees).
- A flat dark cap runs from the top edge back 4 m (`r+30` to `r+34` at y 32, line 2668). A glow sprite sits on the rim at every second point (`r+30.5`, y 33.2), and dishes and masts at `r+31`, y 33 (lines 2652 to 2659).
- Picture: one strip 2048 x 128, repeated 2.6 times round this ring's length (`ht.repeat.set(2.6/HL, 1)`, line 2611; HL works out to 234.06 m, so one picture is 90.0 m long).

**All 37 points of the ring** (bottom edge y 25; the top edge is the same x and z at y 32). "Bend here" is how much the line turns at that point, seen from above; minus is the normal way round.

| i | phi deg | fenceR | ring r | x | z | panel length to next | bend here deg |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | -45.0 | 99.00 | 129.00 | -91.22 | -91.22 | 6.02 |  |
| 1 | -42.5 | 101.00 | 131.00 | -88.51 | -96.59 | 6.09 | -2.91 |
| 2 | -40.0 | 102.99 | 132.99 | -85.49 | -101.88 | 6.16 | -3.03 |
| 3 | -37.5 | 104.95 | 134.95 | -82.15 | -107.07 | 6.23 | -3.14 |
| 4 | -35.0 | 106.87 | 136.87 | -78.50 | -112.11 | 6.29 | -3.25 |
| 5 | -32.5 | 108.72 | 138.72 | -74.53 | -117.00 | 6.35 | -3.35 |
| 6 | -30.0 | 110.50 | 140.50 | -70.25 | -121.68 | 6.39 | -3.44 |
| 7 | -27.5 | 112.19 | 142.19 | -65.66 | -126.13 | 6.44 | -3.53 |
| 8 | -25.0 | 113.78 | 143.78 | -60.77 | -130.31 | 6.48 | -3.61 |
| 9 | -22.5 | 115.26 | 145.26 | -55.59 | -134.21 | 6.51 | -3.68 |
| 10 | -20.0 | 116.62 | 146.62 | -50.15 | -137.78 | 6.54 | -3.75 |
| 11 | -17.5 | 117.84 | 147.84 | -44.46 | -141.00 | 6.56 | -3.81 |
| 12 | -15.0 | 118.92 | 148.92 | -38.54 | -143.84 | 6.58 | -3.86 |
| 13 | -12.5 | 119.85 | 149.85 | -32.43 | -146.29 | 6.60 | -3.91 |
| 14 | -10.0 | 120.61 | 150.61 | -26.15 | -148.32 | 6.61 | -3.95 |
| 15 | -7.5 | 121.22 | 151.22 | -19.74 | -149.92 | 6.62 | -3.97 |
| 16 | -5.0 | 121.65 | 151.65 | -13.22 | -151.07 | 6.63 | -4.00 |
| 17 | -2.5 | 121.91 | 151.91 | -6.63 | -151.77 | 6.63 | -4.01 |
| 18 | 0.0 | 122.00 | 152.00 | 0.00 | -152.00 | 6.75 | 6.10 |
| 19 | 2.5 | 123.10 | 153.10 | 6.68 | -152.95 | 6.84 | -0.43 |
| 20 | 5.0 | 124.45 | 154.45 | 13.46 | -153.87 | 6.97 | -0.41 |
| 21 | 7.5 | 126.08 | 156.08 | 20.37 | -154.75 | 7.11 | -0.41 |
| 22 | 10.0 | 128.00 | 158.00 | 27.44 | -155.60 | 8.06 | -50.64 |
| 23 | 12.5 | 123.66 | 153.66 | 33.26 | -150.02 | 7.65 | -0.03 |
| 24 | 15.0 | 119.83 | 149.83 | 38.78 | -144.72 | 7.30 | -0.09 |
| 25 | 17.5 | 116.44 | 146.44 | 44.04 | -139.66 | 7.00 | -0.15 |
| 26 | 20.0 | 113.45 | 143.45 | 49.06 | -134.80 | 6.74 | -0.21 |
| 27 | 22.5 | 110.81 | 140.81 | 53.89 | -130.09 | 6.52 | -0.27 |
| 28 | 25.0 | 108.50 | 138.50 | 58.53 | -125.52 | 6.33 | -0.32 |
| 29 | 27.5 | 106.48 | 136.48 | 63.02 | -121.06 | 6.17 | -0.37 |
| 30 | 30.0 | 104.73 | 134.73 | 67.36 | -116.68 | 6.03 | -0.42 |
| 31 | 32.5 | 103.23 | 133.23 | 71.58 | -112.36 | 5.92 | -0.45 |
| 32 | 35.0 | 101.96 | 131.96 | 75.69 | -108.09 | 5.83 | -0.49 |
| 33 | 37.5 | 100.91 | 130.91 | 79.69 | -103.86 | 5.75 | -0.52 |
| 34 | 40.0 | 100.08 | 130.08 | 83.61 | -99.64 | 5.70 | -0.54 |
| 35 | 42.5 | 99.44 | 129.44 | 87.45 | -95.43 | 5.65 | -0.56 |
| 36 | 45.0 | 99.00 | 129.00 | 91.22 | -91.22 |  |  |

Ring length HL = 234.06 m

**Every 15 degrees:**

| phi deg | ring r | bottom (x, y, z) | top (x, y, z) |
| --- | --- | --- | --- |
| -45 | 129.00 | (-91.22, 25, -91.22) | (-91.22, 32, -91.22) |
| -30 | 140.50 | (-70.25, 25, -121.68) | (-70.25, 32, -121.68) |
| -15 | 148.92 | (-38.54, 25, -143.84) | (-38.54, 32, -143.84) |
| 0 | 152.00 | (0.00, 25, -152.00) | (0.00, 32, -152.00) |
| 15 | 149.83 | (38.78, 25, -144.72) | (38.78, 32, -144.72) |
| 30 | 134.73 | (67.36, 25, -116.68) | (67.36, 32, -116.68) |
| 45 | 129.00 | (91.22, 25, -91.22) | (91.22, 32, -91.22) |

**Where the bends are (worked out, plan view):** left field turns smoothly 2.9 to 4.0 degrees a joint. Point 18 (dead center) turns 6.1 degrees the other way. Point 22 (phi +10) turns **50.6 degrees**. Points 23 to 35 are nearly straight.

## 2. How it passes the poles, the batter's eye, the scoreboard, the Cove

- **Foul poles** (lines 2845 and 2851): each pole stands at `pol(fenceR + 0.3, +/-45 degrees)`, that is (+/-70.22, -70.22), 26 m tall, 0.3 m radius, with a 2.3 m wide light lattice on its fair side from the wall top to y 26. The ring's end is on the same ray **29.7 m straight behind the pole**, at (+/-91.22, -91.22), and its bottom edge (25) is just under the pole's top (26). So from the plate each pole stands in front of the exact spot where the outfield ring hands over to the corner board.
- **Batter's eye** (line 2673): from phi -8 to +8 degrees, 3.2 to 10.9 m behind the fence, top at y 20.25 (frame to about 21.75). It is about 19 m in front of the ring and its top is 3 m below the ring's bottom edge: the ring runs clear above and behind it.
- **Scoreboard** (lines 2989, 3043, 3045): 48 x 18 m, centered (22, 39, -135), which is 13 m behind the fence at center, tilted to face the plate; four legs at x = -4, 13, 29, 39, z = -136. It spans about y 30 to 48 and x -2 to 46, and it stands **about 17 to 20 m in front of the ring**. From the plate it hides the top part of the ring between roughly x 0 and 45; the ring passes behind it, not through it. (A code comment says the legs were moved so they no longer stood through the board.)
- **The second board in left** (line 4573): at phi -36 degrees, 52 m behind the fence, y 27: behind the ring.
- **Over the Cove** (right field, phi +10 to +45): there are no seats behind the ring here, only the Arcade deck below it (back rail at `r+30`, y 8.6 to 10.9). The ring is held up by **four plain dark posts** (line 2564): 0.9 x 0.9 m, from the ground to y 25.5, at points i = 24, 27, 30, 33 (phi 15, 22.5, 30, 37.5 degrees), 0.6 m behind the ring: (38.93, -145.30), (54.12, -130.65), (67.66, -117.20), (80.06, -104.34).
- **Outfield seats under it** (lines 2406, 2473): the seat bank runs from `r+1.5`, y 3.7 up to `r+34`, y 25, from the left-field pole round to phi +10 only. The ring stands at `r+30`, so the last 4 m of seats are behind it, and its bottom edge is about 2.6 m above the seats at that spot.

## 3. The board round each foul pole (the corner boards)

- Lines 2929 to 2933, inside "THE CORNERS ARE CLOSED". Drawn with `ledM` (the same picture as the ring).
- An **arc of a circle, radius 30 m, centered on (+/-70, -70)** (the point where the foul line meets the fence; the pole is 0.3 m from it). `K = 10` panels, 11 points.
- It sweeps 75 degrees: from the direction `(0.866 s, 0.5)` (the grandstand's "back" direction, s = +1 right, -1 left) round to the direction pointing straight out along the foul line `(0.707 s, -0.707)`. In the code's angles: right side from 30 to -45 degrees, left side from 150 to 225 degrees, with the point at `center + 30 (cos a, sin a)`.
- Heights climb evenly along it: **bottom 23 to 25, top 30 to 32**. That is how the 2 m step between the ribbon (23 to 30) and the outfield ring (25 to 32) is taken up.
- All 11 points of each are in the tables under Q37 (columns `f0` and `f1`).

## 4. The ribbon behind the plate and down both lines (`HALO.mat2`, `ledM`)

- Lines 2916 to 2926. Material at 2916: if the halo picture exists, `HALO.mat2` is a new unlit two-sided material using the same texture `HALO.t`, so it shows the same program. Line 2103 brightens it with the same hype pulse.
- **Heights: bottom 23, top 30** (7 m tall), straight up.
- How the line is made:
  1. Start from the face of the grandstand's upper deck. Down each line that is the grandstand's wall line moved back 29.85 m along `n = (0.866 s, 0, 0.5)`: the three points (70 s, -70), (30 s, -4), (15.36 s, 10.64) become (95.85 s, -55.08), (55.85 s, 10.93), (41.21 s, 25.56). Behind the plate it is `arc(30, 23)`: 43 points of `Bp(t, 30, 23)` for t from +1 to -1, where `Bp(t, o, y) = (BK_R sin(t 45deg) + o sin(t 60deg), y, BK_Z + BK_R cos(t 45deg) + o cos(t 60deg))`, `BK_R = 21.728`, `BK_Z = -4.728` (line 2789).
  2. Join them into one line (right-field end first, round behind the plate, to the left-field end) and **re-step it every 3 m** (`ST = 3`).
  3. **Smooth it 9 times** (each inside point becomes a quarter of each neighbor plus half of itself; the two end points never move).
  4. **Push every point toward (0, -22)** by up to 1.9 m, so it hangs proud of the deck face; the push fades to nothing over the last 10 points at each end, so the ends land back on the deck face.
- Result (worked out): **99 points, 98 panels, 287.7 m long**. The biggest turn at any joint is 3.4 degrees (behind the plate), so this piece is the smoothest of the four. Its picture uses the same repeat as the ring (one picture per 90 m), starting from zero at its right-field end.

**Sample points of the ribbon** (every fifth point and the ends; bottom y 23, top y 30; point 0 is the right-field end):

| point | x | z | bend here deg |
| --- | --- | --- | --- |
| 0 | 95.85 | -55.08 |  |
| 1 | 94.11 | -52.45 | -0.11 |
| 2 | 92.38 | -49.83 | -0.11 |
| 5 | 87.15 | -42.03 | -0.13 |
| 10 | 78.41 | -29.24 | 2.75 |
| 15 | 70.63 | -16.73 | 0.02 |
| 20 | 62.92 | -4.28 | -0.02 |
| 25 | 55.01 | 7.93 | -2.30 |
| 30 | 45.45 | 18.81 | 0.17 |
| 35 | 35.50 | 29.39 | -1.97 |
| 40 | 24.13 | 38.27 | -3.42 |
| 45 | 10.70 | 43.50 | -3.41 |
| 50 | -3.68 | 44.55 | -3.41 |
| 55 | -17.73 | 41.34 | -3.42 |
| 60 | -30.22 | 34.15 | -3.24 |
| 65 | -40.56 | 24.01 | 0.16 |
| 70 | -50.51 | 13.43 | -1.69 |
| 75 | -59.14 | 1.81 | -0.76 |
| 80 | -66.83 | -10.61 | 0.04 |
| 85 | -74.58 | -23.09 | 0.01 |
| 90 | -82.76 | -35.70 | -0.14 |
| 95 | -91.34 | -48.38 | 0.01 |
| 96 | -92.92 | -50.72 | 0.04 |
| 97 | -94.41 | -52.94 | 0.00 |
| 98 | -95.85 | -55.08 |  |

## 5. Do the pieces join? Yes: one closed loop, with small steps

Going round: ribbon (right-field end to left-field end), left corner board, outfield ring, right corner board, back to the ribbon.


| join | end of piece A | start of piece B | gap m | height A (bottom/top) | height B | heading change deg |
| --- | --- | --- | --- | --- | --- | --- |
| ribbon (LF end) to LF corner board | (-95.85, 23.00, -55.08) | (-95.98, 23.00, -55.00) | 0.15 | 23/30 | 23/30 | -7.72 |
| LF corner board to halo ring (LF pole) | (-91.21, 25.00, -91.21) | (-91.22, 25.00, -91.22) | 0.01 | 25/32 | 25/32 | 14.46 |
| halo ring to RF corner board (RF pole) | (91.22, 25.00, -91.22) | (91.21, 25.00, -91.21) | 0.01 | 25/32 | 25/32 | -0.54 |
| RF corner board to ribbon (RF end) | (95.98, 23.00, -55.00) | (95.85, 23.00, -55.08) | 0.15 | 23/30 | 23/30 | -7.23 |

- **No gaps to speak of and no overlaps.** The ribbon's ends sit 0.15 m in front of the corner boards' ends (29.85 m against 30 m): a tiny step, the same height. The corner boards meet the outfield ring within 1 cm at the same heights (25 and 32). The four strips are separate meshes whose ends touch; they are not one welded mesh.
- **The picture does not carry across the joins.** Each strip starts its picture from zero at its own first point, so the words jump at each of the four joins. (Read from the code; not looked at on a still.)
- **Is the tangent continuous at the corners? No, not everywhere:**
  - Ribbon to corner board: nearly. The straight run and the arc meet about 1 degree off true, plus half an arc panel (the 7.7 degrees in the table is mostly the first flat panel of the arc turning).
  - **Left-field pole: no.** The fence formula has `r` still growing at the pole (`dr/dphi = 46 m per radian` at -45 degrees) while the corner board is a circle about the pole, so the two lines meet at **19.6 degrees** (14.5 degrees measured panel to panel).
  - Right-field pole: nearly (about 3.5 degrees on the true lines, 0.5 panel to panel), only because the straight Arcade wall happens to arrive almost square to the foul line.
  - **Dead center: no** (8.3 degrees). **Right-center at +10 degrees: no** (50.5 degrees).
- Why it is not smooth: `fenceR` is smooth only in left field. It is built from a cosine curve plus two straight walls, with a corner where each pair meets, and the ring is a plain copy of it 30 m out with 36 flat panels. The only piece that was deliberately smoothed is the ribbon (re-stepped and eased, lines 2921 to 2926).

## 6. For Unity: what to keep and what to change

Keep: bottom/top heights (25/32 in the outfield, 23/30 behind the plate and down the lines, climbing 2 m evenly round each pole), 30 m behind the fence in the outfield, radius 30 about each pole, the ribbon about 2 m proud of the upper-deck face. Change: make it one closed spline through the sample points with enough steps that no joint turns more than a degree or two, and round off the three bends (right-center, dead center, left-field pole). Suggested, **not from the code and needing the owner's nod**: a fillet of 25 to 40 m radius at the +10 corner (the ring then leaves the fence line there and no longer sits exactly 30 m behind it; the four posts and the scoreboard legs need checking against the new line).

## Not confirmed

- Nothing was viewed in a running build; the bends and joins are worked out from the formulas.
- The scoreboard's exact tilt and so how much of the ring it hides from the plate.
- Whether the picture jump at the joins is visible in play.
- `ALLEY_R` can be overridden by `window.__alley` (a test switch); the numbers assume the default 128.

---

# Q37. WRAPPING THE STADIUM ROUND THE LF AND RF CORNERS

## The short answer

Each corner is closed by **one curved wedge of lower-deck seats** (lines 2927 to 2937) that swings 75 degrees round the point where the foul line meets the fence (the foul pole is 0.3 m from that point). One end matches the end of the grandstand down the line; the other end matches the end of the outfield bowl on the foul line. It carries the halo board on its face and has solid dark walls behind and underneath.

Said plainly, the web build **closes the gap but does not make it seamless**:

- **The upper deck and the roof stop dead at the end of the grandstand** (at the line point (+/-70, -70)), with a flat end wall. Round the corner there is only the lower deck and a dark sloping lid behind the board. That is a hard step in the skyline at both corners.
- **In right field the seats end at the pole** with a solid end wall facing the lava: beyond it is the Arcade deck (a brick wall with a standing deck), not seats. That is by design (the Cove), but it is a hard end.
- **In left field the seat slope is continuous** into the outfield bowl (same front row, same top row, same heights), but the **back line kinks about 20 degrees at the pole** (the same kink as the halo ring), and the wall under the front row changes from the 1.9 m side wall to the 11.6 m Porch right at the pole.
- The corner wedge is 10 flat panels (7.5 degrees a joint), and the grandstand's "back" direction is 1.2 degrees off square to its wall line, so there is a very small twist where the grandstand meets the wedge.
- All seats everywhere are **flat sloped sheets with a painted crowd**, not modeled rows.

## 1. The pieces, from the plate out to the corner

**(a) The grandstand down each line** (lines 2816 to 2843; s = +1 right side, -1 left).
- Wall line (the low side wall along foul ground): three points, **(70 s, -70)**, **(30 s, -4)**, **(15.36 s, 10.64)**. The first is on the foul line at the fence (99 m from the plate); the last is where the curved backstop behind the plate begins.
- Everything is that line moved back by an offset `o` along the fixed direction **n = (0.866 s, 0, 0.5)**:
  - side wall: o 0, y 0 to 1.75 (padded), yellow cap 1.75 to 1.9; a 1.5 m thick blue top from o 0 to 1.5 at y 1.9, dark back edge to o 1.72.
  - **lower deck**: one sloped sheet from (o 1.72, y 1.9) to (o 34, y 23).
  - **deck face**: upright at o 30 from y 23 to 30 (the ribbon hangs here), and a flat walkway at y 23 from o 30 to 34.
  - **upper deck**: one sloped sheet from (o 30, y 30) to (o 58, y 52).
  - back wall at o 58 from y 52 to the ground; **roof**: wall o 58 from 52 to 61, canopy from (o 58.2, y 61) forward and down to (o 44, y 58.2), white fascia at o 43.95 (y 57.3 to 58.6), lamps under the lip (`roofAdd`, lines 2808 to 2811).
  - **closed end walls** at both ends of the line (lines 2839 to 2841): the stepped side profile filled in to the ground, lower (o 1 to 34) and upper (o 30 to 58).
- Painted rows: the crowd picture has 24 rows a tile and repeats 1.92 times up each deck, so about **46 painted rows per deck**, with an aisle every 9.6 m along and a cross-walkway half-way up (lines 2777 to 2784).

**(b) The corner wedge** (lines 2929 to 2937), center `c = (70 s, 0, -70)`, 11 points (`K = 10`), angle `a` from 30 to -45 degrees (right) or 150 to 225 degrees (left), each point `c + offset x (cos a, sin a)`, `u` running 0 (grandstand end) to 1 (pole end):
- **front row** `in_`: offset 1 to 1.5, y 1.9 to 3.7 (so it climbs from the side-wall height to the outfield's first-row height, `WALL_H + 0.3`).
- **top row** `out`: offset 34, y 23 to 25.
- **seats**: one sloped sheet between them, same painted crowd as the grandstand (`fm`), with the same painted floodlight layer.
- **board**: offset 30, bottom y 23 to 25, top y 30 to 32.
- **lid and back** (dark, `0x14183a`): from the board's top edge back to `bk`, which starts at offset 58, y 52 (the grandstand's upper-deck top) and shrinks to offset 34, y 32 by `u = 0.45` (about 34 degrees round), then stays there. A wall drops from `bk` to the ground. Another wall drops from the front row to the ground.
- **There is no upper deck and no roof on the wedge.**
- Right field only (line 2937): a solid **end wall** at the pole end, through the points front row, top row, board top, back, down to the ground (color `0x1d2250`), facing the lava.

**(c) The outfield bowl** (lines 2403 to 2408, 2472 to 2473).
- Seats: one sloped sheet from `s1a` = (`fenceR + 1.5`, y 3.7) to `s1b` = (`fenceR + 34`, y 25), from the left-field pole (phi -45) round to phi +10 degrees (point 22) only: `cvs()` cuts out points 22 to 36, the Cove. About 45 painted rows.
- A dark strip joins the wall top to the first row (line 2472), all the way round.
- The upper deck (`s2a`/`s2b`, `fenceR + 30`, y 32 to `fenceR + 54`, y 48) is **switched off**: `UPPER = false` (line 2471). `split()`, `GAP0 = 8`, `GAP1 = 24` only matter when it is on. The outfield is one low bowl with the halo board on its rim.
- A closed end wall at the Cove end of the seats (phi +10, line 2563).
- **I found no back wall behind the outfield bowl** from the rim down to the ground (only the flat cap at y 32 from `r+30` to `r+34`). From behind or from high above and outside, the bowl may show as an open sheet. Not confirmed on a still.

**(d) Right field beyond the pole: the Arcade** (lines 2489, 2519 to 2529). From phi +10 to +45: a brick wall 8.6 m high on the fence line with a deck 30 m deep behind it (a bank of seats in the first 6.5 m climbing 2.3 m, then open patio, rails front and back). No stand behind the halo ring here; the four posts carry it.

**(e) Left field: the Porch** (lines 2445 to 2456). From the pole to point 7 (phi -27.5): one tall wall, 11.6 m, on the normal fence line; the seats behind still start at y 3.7 behind it (so the first rows are hidden behind the tall wall from the field).

## 2. How the pieces meet at each corner (worked out)

At the **grandstand end** (u = 0), the wedge's edges are exactly the grandstand's end profile: top row (99.44 s, 23, -53.00), board (95.98 s, 23 to 30, -55.00), back (120.23 s, 52, -41.00). The front row is 0.72 m further in than the grandstand's seat edge (offset 1 against 1.72): (70.87 s, 1.9, -69.50) against (71.49 s, 1.9, -69.14); the grandstand's end wall (which starts at offset 1) covers it.

At the **pole end** (u = 1), the wedge's edges land on the outfield bowl's end points on the foul line: front row (71.06 s, 3.7, -71.06) and top row (94.04 s, 25, -94.04), against the bowl's (71.06 s, 3.7, -71.06) and (94.05 s, 25, -94.05). Board (91.21 s, 25 to 32, -91.21) against the ring's (91.22 s, 25 to 32, -91.22). Within 1 cm.

**The foul pole** stands at (70.22 s, -70.22), y 0 to 26: 0.3 m outside the wedge's center, 1.2 m in front of the wedge's front row at the pole end, right at the end of the fence. So the wedge's inner wall curls round just behind the pole, and the pole stands clear in front of the seats.

**The outfield wall** ends at the pole at (70.00 s, -70.00) (99 m). The grandstand's side wall starts at the same point. Left: the Porch (11.6 m) meets the 1.9 m side wall there. Right: the Arcade brick (8.6 m) meets the 1.9 m side wall there. The wedge's inner wall (front row down to the ground, 1 to 1.5 m behind that point) stands behind the join. The step in wall height at the pole is plain and unsoftened.

## 3. The tables

### Grandstand down the lines (s = +1 right side; mirror x for left). line points and offsets along n = (0.866 s, 0, 0.5)

| line point | wall foot (o 0) | front row (o 1.72, y 1.9) | lower deck top (o 34, y 23) | deck face (o 30, y 23 to 30) | upper deck top (o 58, y 52) |
| --- | --- | --- | --- | --- | --- |
| (70.00, -70.00) | (70.00, 0.00, -70.00) | (71.49, 1.90, -69.14) | (99.44, 23.00, -53.00) | (95.98, 23.00, -55.00) | (120.23, 52.00, -41.00) |
| (30.00, -4.00) | (30.00, 0.00, -4.00) | (31.49, 1.90, -3.14) | (59.44, 23.00, 13.00) | (55.98, 23.00, 11.00) | (80.23, 52.00, 25.00) |
| (15.36, 10.64) | (15.36, 0.00, 10.64) | (16.85, 1.90, 11.50) | (44.81, 23.00, 27.64) | (41.34, 23.00, 25.64) | (65.59, 52.00, 39.64) |

### LEFT-field corner section (center (-70, -70), i = 0 at the grandstand end, 10 at the pole)

| i | angle deg | front row in_ | top row out (offset 34) | board bottom f0 (offset 30) | board top f1 | back/lid edge bk |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 150.0 | (-70.87, 1.90, -69.50) | (-99.44, 23.00, -53.00) | (-95.98, 23.00, -55.00) | (-95.98, 30.00, -55.00) | (-120.23, 52.00, -41.00) |
| 1 | 157.5 | (-70.97, 2.08, -69.60) | (-101.41, 23.20, -56.99) | (-97.72, 23.20, -58.52) | (-97.72, 30.20, -58.52) | (-118.71, 47.60, -49.82) |
| 2 | 165.0 | (-71.06, 2.26, -69.72) | (-102.84, 23.40, -61.20) | (-98.98, 23.40, -62.24) | (-98.98, 30.40, -62.24) | (-115.82, 43.20, -57.72) |
| 3 | 172.5 | (-71.14, 2.44, -69.85) | (-103.71, 23.60, -65.56) | (-99.74, 23.60, -66.08) | (-99.74, 30.60, -66.08) | (-111.80, 38.80, -64.50) |
| 4 | 180.0 | (-71.20, 2.62, -70.00) | (-104.00, 23.80, -70.00) | (-100.00, 23.80, -70.00) | (-100.00, 30.80, -70.00) | (-106.88, 34.40, -70.00) |
| 5 | 187.5 | (-71.24, 2.80, -70.16) | (-103.71, 24.00, -74.44) | (-99.74, 24.00, -73.92) | (-99.74, 31.00, -73.92) | (-103.71, 32.00, -74.44) |
| 6 | 195.0 | (-71.26, 2.98, -70.34) | (-102.84, 24.20, -78.80) | (-98.98, 24.20, -77.76) | (-98.98, 31.20, -77.76) | (-102.84, 32.00, -78.80) |
| 7 | 202.5 | (-71.25, 3.16, -70.52) | (-101.41, 24.40, -83.01) | (-97.72, 24.40, -81.48) | (-97.72, 31.40, -81.48) | (-101.41, 32.00, -83.01) |
| 8 | 210.0 | (-71.21, 3.34, -70.70) | (-99.44, 24.60, -87.00) | (-95.98, 24.60, -85.00) | (-95.98, 31.60, -85.00) | (-99.44, 32.00, -87.00) |
| 9 | 217.5 | (-71.15, 3.52, -70.88) | (-96.97, 24.80, -90.70) | (-93.80, 24.80, -88.26) | (-93.80, 31.80, -88.26) | (-96.97, 32.00, -90.70) |
| 10 | 225.0 | (-71.06, 3.70, -71.06) | (-94.04, 25.00, -94.04) | (-91.21, 25.00, -91.21) | (-91.21, 32.00, -91.21) | (-94.04, 32.00, -94.04) |

### RIGHT-field corner section (center (70, -70), i = 0 at the grandstand end, 10 at the pole)

| i | angle deg | front row in_ | top row out (offset 34) | board bottom f0 (offset 30) | board top f1 | back/lid edge bk |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 30.0 | (70.87, 1.90, -69.50) | (99.44, 23.00, -53.00) | (95.98, 23.00, -55.00) | (95.98, 30.00, -55.00) | (120.23, 52.00, -41.00) |
| 1 | 22.5 | (70.97, 2.08, -69.60) | (101.41, 23.20, -56.99) | (97.72, 23.20, -58.52) | (97.72, 30.20, -58.52) | (118.71, 47.60, -49.82) |
| 2 | 15.0 | (71.06, 2.26, -69.72) | (102.84, 23.40, -61.20) | (98.98, 23.40, -62.24) | (98.98, 30.40, -62.24) | (115.82, 43.20, -57.72) |
| 3 | 7.5 | (71.14, 2.44, -69.85) | (103.71, 23.60, -65.56) | (99.74, 23.60, -66.08) | (99.74, 30.60, -66.08) | (111.80, 38.80, -64.50) |
| 4 | 0.0 | (71.20, 2.62, -70.00) | (104.00, 23.80, -70.00) | (100.00, 23.80, -70.00) | (100.00, 30.80, -70.00) | (106.88, 34.40, -70.00) |
| 5 | -7.5 | (71.24, 2.80, -70.16) | (103.71, 24.00, -74.44) | (99.74, 24.00, -73.92) | (99.74, 31.00, -73.92) | (103.71, 32.00, -74.44) |
| 6 | -15.0 | (71.26, 2.98, -70.34) | (102.84, 24.20, -78.80) | (98.98, 24.20, -77.76) | (98.98, 31.20, -77.76) | (102.84, 32.00, -78.80) |
| 7 | -22.5 | (71.25, 3.16, -70.52) | (101.41, 24.40, -83.01) | (97.72, 24.40, -81.48) | (97.72, 31.40, -81.48) | (101.41, 32.00, -83.01) |
| 8 | -30.0 | (71.21, 3.34, -70.70) | (99.44, 24.60, -87.00) | (95.98, 24.60, -85.00) | (95.98, 31.60, -85.00) | (99.44, 32.00, -87.00) |
| 9 | -37.5 | (71.15, 3.52, -70.88) | (96.97, 24.80, -90.70) | (93.80, 24.80, -88.26) | (93.80, 31.80, -88.26) | (96.97, 32.00, -90.70) |
| 10 | -45.0 | (71.06, 3.70, -71.06) | (94.04, 25.00, -94.04) | (91.21, 25.00, -91.21) | (91.21, 32.00, -91.21) | (94.04, 32.00, -94.04) |

## Not confirmed

- Nothing was viewed in a running build or a still; all points are worked out from the code's formulas.
- Whether the outfield bowl really has no back wall (I searched for one and found only the cap).
- How the step where the upper deck and roof stop looks from the usual cameras (it may be hidden or plain to see; a still from above each corner will show it).
- The row counts are counts of painted rows in the crowd pictures, not real rows.
