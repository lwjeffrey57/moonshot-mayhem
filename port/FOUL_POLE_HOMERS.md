# Homers off the foul poles (web build, BUILD 1065)

> **Read from the code; key lines re-checked (3 Dec).** Worked out by a helper. The two bounce lines, the call, the tones and the trophy row were re-read in `index.html` and match. Nothing was viewed or heard in a running game. The bounce end points come from running the web build's own flight model, copied out unchanged, in node: `tools/checks/polesim.js` (28 pole hits, both poles). See `UNITY_REVIEW.md` item 279.


Short version for the owner: the web build has ONE pole case, and it is always a home run. There is no "OFF THE FOUL POLE, IN PLAY" in the code at all. The sound is two synth tones (not a sound file), there is no camera of its own, no shake, no screen flash and no buzz on the hit. On the first pole homer of a game the DOINK! badge plate goes up INSTEAD of the OFF THE POLE! call, so the call is not seen. The ball's path after the hit has real flaws (below).

## 1. What the web build does today

### A. Homer off the pole (the only case in the code)

Where it is decided: `simulate()`, lines 4767 to 4770, at the moment the ball reaches the fence line (99 m at the pole), only for a ball that has not landed yet.

1. **The measure (line 4768).** `off = |x| - (0.216 - z)`: how far outside the chalk the ball is, in meters along x. Divide by 1.41 for the distance square to the line. `LINE_TOL = 0.3` (line 4747).
2. **Height window (4769, 4770).** Above the top of the wall there and below 26 m (the pole is 26 m tall, line 2845). Wall top: left pole 11.6 m (`BIG_H`), right pole 8.6 m (`ARC_H`) for angles up to 45.06 degrees and 3.4 m (`WALL_H`) beyond that (`wallH`, line 2210). So on the right-field side the pole band proper starts at 3.4 m, not 8.6 (see "thin").
3. **Two bands, two bounces:**
   - **THE POLE (line 4769):** `off` from 0.3 to 1.0 (0.21 to 0.71 m outside the chalk, square to the line; 45.21 to 45.50 degrees). Velocity: `x × -0.35, z × 0.25, y × 0.4`. Side-to-side is turned around, so it caroms back toward center field along the wall. Speed kept: about 31 percent (worked out: 26 to 35 m/s in, 8.5 to 10.8 out).
   - **THE SCREEN (line 4770):** `off` from -3.2 to 0.3 (2.26 m inside the line to 0.21 m outside; 43.78 to 45.21 degrees). Velocity: `x × 0.12, z × -0.12, y = y × 0.3 - 1`. The screen "catches the ball and drops it" (code comment). Speed kept: about 15 percent (4.5 to 5.8 m/s out).
   - Both: `hr = true`, `hrT = poleT = t`, flight tag `'OFF THE FOUL POLE'`. It is a home run. Normal gravity (9.8) and drag carry on.
   - Above 26 m: inside 0.3 it is a plain homer, outside it is a foul fly that finishes its flight into the seats (line 4771). Outside 1.0: foul.
4. **After the hit (lines 4791 to 4804, the ordinary "down among the fans" rule).** The ball drops until it reaches seat height, takes one seat hop (up-speed `min(6.5, |vy| × 0.36 + 2.4)`, sideways × 0.16, line 4802) and the flight ends 0.85 s later (line 4789). Worked out:
   - Flight goes on 0.9 to 2.75 s after the hit (longer the higher it hit).
   - Screen, either side: ends within 1 m behind the fence, 3.5 to 5 m along from the pole.
   - Pole, left field: ends 8 to 15 m toward center from the pole and 5 to 9 m INSIDE the fence, hanging at 5.6 m up (it "hops off the seats" in mid-air in front of the Porch).
   - Pole, right field: comes back 2.4 to 4.5 m inside the fence, falls to the grass and stops dead there. No hop, no fielder.
5. **0.9 s before the hit (line 6779):** `pop('OUTTA HERE!','','hot')` and `SND.boom()` (sine 90 to 30 Hz, 0.6 s, level 0.6, plus a noise puff; line 3705). Same as any homer.
6. **At the hit, `tf >= poleT` (line 6755, comment "doink"), all in one frame, in this order:**
   - `badge('pole')`
   - `burst(fxL, ball, 16, 7, .5, [1,.9,.3], 5, 1)`: 16 gold sparks, speed up to 7, life up to 0.5 s
   - Sound: `tone('sine',1250,900,.5,.6)` and `tone('triangle',2500,1800,.4,.3)`. Two synth tones, a bell an octave apart sliding down: 0.5 s at level 0.6 and 0.4 s at level 0.3. **Not an `sfx()` file and not in the SND table.**
   - `pop('OFF THE POLE!','FAIR BALL · HOME RUN','hot')`
   - `poleFlash = now`: the light lattice on BOTH poles brightens by 0.5 and fades over 1.2 s; the cap lights hold solid red for that time (line 2146).
   - No `shake`, no `flash()`, no `buzz()` on this line.
7. **Same frame, ordinary homer business:** crowd roar steps up `roar(level, .35)` (line 6760); `sfx('horn',1.5)` the home-run horn, with the flyover / rocket / lasers on their usual odds (lines 6780 to 6783). Not when the visitors hit it.
8. **The badge and the call (lines 3725 to 3731, 5284 to 5294).** Because `badge('pole')` runs under 80 ms before the `pop`, the callout is **not shown at all**: `#pop` is cleared (this also wipes OUTTA HERE!, 0.9 s old) and DOINK! goes up as the big "lead" plate. Plate: 3.0 s up, nothing else for 3.3 s, its own four-note jingle (660, 880, 1100, 1320 Hz triangle, 0.12 s each, level 0.4, 70 ms apart) and `buzz([20,40,20,40,90])`. Label reads ACHIEVEMENT UNLOCKED the first time ever, ACHIEVEMENT after that.
   - The plate is made once per game (`S.bdgGame`). So: first pole homer of a game = plate, no call. Second pole homer in the same game = OFF THE POLE! call (hot, 1.5 s animation, 1.7 s hold timer), no plate.
   - While the player is pitching, `pole` is not a pitching badge (line 5283): no plate, the call shows.
9. **Seat hop (line 6761):** sparks (34 + 14), `SND.mitt()` thud, `buzz(20)`, and the floating distance number. In right field off the pole proper there is no seat hop, so none of this fires.
10. **Result (lines 5170 to 5172), at the end of the flight:** `buzz([40,50,90])`, `pop('GONE!' or the feat, 'PROJECTED <ft> FT · +<n> RUN(S) · OFF THE FOUL POLE', 'hot', long)` (3.3 s), scoreboard `HOME RUN / PROJ. <ft> FT`. A callout always wins, so if the DOINK! plate is still up it is taken down (and put back once only if it had been up under 1.1 s). `hrShowLast = 'pole'`.
11. **Distance called.** Unlike the tower and the batter's eye, no distance is saved at the hit. It is worked out from where the ball ends up after the carom (line 4818). Worked out: every pole homer reads **320 to 328 FT** no matter how hard it was hit, some under the 325 on the wall.
12. **Camera.** No pole camera. The blimp cut is ruled out by name (`!tr.poleT`, line 5043). The chase camera needs 385 ft (line 5042), so with the distance above it never comes on. What is left: the high aerial sweep (45 percent, not twice running) or the ordinary batted-ball camera.
13. **Scoring.** A normal home run: batter and runners score, `hr` badges and counts as usual.

### B. Off the pole below the top of the wall, in play

**This case is not in the web build.** The words "OFF THE FOUL POLE - IN PLAY" (or any IN PLAY callout) are nowhere in `index.html`. The light lattice is drawn from the top of the wall up (line 2851: "the lattice starts at the top of the wall on each side"), and both pole tests need `y > wall top`. What a ball at the pole below the wall top does today:

1. Inside the chalk plus 0.3 (line 4776): an ordinary ball off the wall. Bounce `v -= 1.35 × (v·n) × n`, then speed × 0.7; ball set back 0.15 m inside the wall; `wall = true`. Tag OFF THE PORCH (left) or OFF THE ARCADE (right) if it hit above 3.4 m on a tall wall. Fair, live, fielded as a hit.
2. Outside the chalk plus 0.3, not yet landed (line 4771): **foul ball.** Below wall top + 1 m the flight stops there; higher, it carries on into the seats.
3. Outside, after landing fair: treated as off the wall, flight stops there (line 4771, `wall = true; break`).
4. No pole sound, call, sparks or badge in any of these.

### C. Light towers (separate code, same idea)

- Hit test, lines 4784 to 4787: four towers at -58, -24, 24, 58 degrees, 66 m behind the fence; mast half-width 5.6 m at the ground narrowing to 2.6 m at 79 m, lamp bank 10.5 m above 79 m, up to 95 m.
- Bounce: `v -= 1.55 × (v·n) × n`, then speed × 0.55. Distance IS saved as where it would have come down. Tag OFF THE LIGHT TOWER.
- At the hit (line 6754, "clang"): 22 sparks, `tone('sine',980,620,.5,.6)` + `tone('triangle',1960,1300,.4,.3)` (same bell, lower), `buzz([30,30,60])`, `pop('OFF THE LIGHT TOWER!','','hot')`. The chase camera stops 20 m short and watches it drop (line 6874). No badge here (`lamp`, LIGHTS OUT, belongs to the tower-smash show).

## 2. Table

| Thing | Web build today | Line |
|---|---|---|
| Sound at the hit | Two synth tones: sine 1250 to 900 Hz, 0.5 s, level 0.6; triangle 2500 to 1800 Hz, 0.4 s, level 0.3. No file. Horn `sfx('horn',1.5)` and the roar step land the same frame; the plate jingle too when the plate shows | 6755, 6782, 6760, 5294 |
| Bounce, pole | x × -0.35, z × 0.25, y × 0.4 (about 31 percent of speed kept), back toward center along the wall; flight runs 0.9 to 2.75 s more | 4769 |
| Bounce, screen | x × 0.12, z × -0.12, y × 0.3 then -1 (about 15 percent kept), drops just behind the wall | 4770 |
| Ruling | Home run, always. Tag OFF THE FOUL POLE. Distance reads PROJECTED 320 to 328 FT | 4769, 5171 |
| Call | `OFF THE POLE!` / `FAIR BALL · HOME RUN`, style `hot`, 1.5 s (1.7 s timer), at the hit. Swallowed by the plate on the first one of a game | 6755, 3730 |
| Camera | None of its own. Blimp cut off; chase cam never qualifies; aerial sweep or the ordinary camera | 5042, 5043 |
| Effects | 16 gold sparks; both poles' lattice flares for 1.2 s, caps red. No shake, no flash, no buzz on the hit | 6755, 2146 |
| Badge | id `pole`, DOINK!, "Homer off the foul pole", bell emoji. Queued just before the call, so it shows as the lead plate in place of the call: 3.0 s, buzz 20,40,20,40,90, once per game, batting only | 5270, 5284, 5294 |
| Below the wall, in play | Does not exist. Wall ball if fair, foul if outside | 4771, 4776 |

## 3. Where the web build is thin

1. **No in-play case** (B above).
2. **The first DOINK of a game never shows OFF THE POLE!** The plate replaces it, and also wipes OUTTA HERE! after 0.9 s.
3. **The sound is a soft synth bell**, close to the light-tower one, with the horn on top of it the same frame. No metal clang.
4. **No haptic, shake or flash on the hit** (the tower has a buzz; the pole has none).
5. **Where the ball goes is wrong off the pole proper:** left field it ends in mid-air 5 to 9 m inside the Porch; right field it lands on the grass inside the fence and just stops. The seat-height rule by the left pole uses the 3.4 m wall, not the 11.6 m Porch, so screen balls drop behind the tall wall.
6. **One edge glitch:** right-field pole hit between 3.4 and 8.6 m up; in the one case run (4.8 m) the ball was lifted to 9.8 m (the Arcade deck) in one step.
7. **The "pole" band sits beside the drawn pole.** The mast is drawn 0.45 m inside to 0.15 m outside the chalk; the pole bounce is for 0.21 to 0.71 m outside. A ball square on the drawn mast gets the screen's soft drop.
8. **PROJECTED distance is not a projection:** 320 to 328 ft every time.
9. **No camera beat:** nothing holds on the pole.
10. **Both poles flare**, not just the one that was hit.

### SUGGESTION for the finished version (not from the code; for the owner to rule)

- **Sound:** a real metal clang with a ring-out (about 1 s), clearly different from the wall thud and the tower. Hold the horn about 0.4 s so the clang reads first.
- **Bounce:** pole = hard carom, keep about 30 percent of speed, kicked back toward the field or into the fair seats, and let it land and be seen (seats, or the grass with a hop). Screen = soft catch and a straight drop behind the wall. Never end in mid-air.
- **Hold:** 3 to 4 frames of freeze or slow motion at the hit, a short buzz (for example 30,30,60 like the tower) and a small shake.
- **Camera:** stay with the ball to the pole from the field side, hold on the pole about 0.6 s, then follow the drop.
- **Call and plate apart:** OFF THE POLE! / FAIR BALL · HOME RUN at the hit; the DOINK! plate after the call clears (about 1.7 s later) or with the trot; GONE! line last.
- **Distance:** save where it would have come down at the moment of the hit, as the tower does, and call that as PROJECTED.
- **Flare only the pole that was hit.**
- **In-play case:** needs an owner ruling first. By the rule book a fair ball off the pole above the wall is a homer; the pole below the wall top is the wall. If he wants OFF THE FOUL POLE - IN PLAY, it is new design in both builds: suggest same clang at a lower level, a wall-style carom (about 0.7 speed kept), ball live, no badge.

## 4. Not confirmed

- Nothing was viewed in a running game: no still, no sound heard, no plate timing watched.
- The carom end points and the 320 to 328 ft come from a node copy of `simulate()` with straight (no spin) hits at 22 to 34 degrees and 46 to 58 m/s. Spin, other angles and the live game were not run. The mid-air ending in left field and the dead stop on the grass in right are what the path data says; how they look on screen (the camera may have cut by then) was not seen.
- Which camera a pole homer actually gets was read from the odds, not watched.
- Whether the plate fires in Derby / other modes was not checked (only that it is blocked while pitching).
- How loud the tones are against the horn and crowd was not measured.
- Whether Unity already has anything for the pole: `UNITY_FIRST.md` has no pole entry; the Unity repo was not read.
- `port/CALLOUTS_AUDIT.md` line 151 lists the call at 1.5 s; `port/BALL_FLIGHT.md` lines 45, 111, 133 say "clang and a drop" / "DOINK!, home run" with no numbers. Neither mentions that the plate swallows the call or the path flaws.
