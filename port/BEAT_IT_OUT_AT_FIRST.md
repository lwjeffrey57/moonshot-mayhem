# BEAT IT OUT at first: what the web build does, and the build sheet for the finished play

> **Run in the game (3 Dec, BUILD 1066, rig `tools/checks/beat.js`).** This page was read from the code by a helper. The play was then run safe and out, upright and sideways, with the camera logged at every still (`port/look/phone_165` to `phone_172`): the head-on opener, the cut to the side-on camera at about (14.8, 1.25, -21.9), the freeze short of the bag while the bar is live, and the call all match. **One correction: the suggested camera in section C (15 m out in foul ground) was tried and the men were specks. Use the camera in `UNITY_REVIEW.md` item 281 instead: from behind first base looking back up the line, tested at (23.2, 2.4, -23.2) looking at (17.5, 0.9, -17.5), stills `phone_173` and `phone_174`.** The rest of section C (three real men, the foot on the bag, the timing rule, the runner's line, the ball seen all the way, the call) stands.

Source: `index.html` BUILD 1065, read from the code. Framing numbers in this page were worked by projecting points through the cameras with a script, not by stills. Web axes throughout (home at the origin, center field is -z, +x is the first-base side, meters; flip z for Unity).

Shorthand used below, all from `qteStart` (L4406 to L4409):

- Bag B = (19.4, -19.4) (`BASES`, L4113). The bag mesh is a 0.42 m square, 0.09 m high, centered on B, turned so its sides run with the base line (L2399 to L2400). So half of it is fair and half is foul, 0.21 m each way.
- u = (-0.707, +0.707): from the bag back toward home, along the line.
- n = (-0.707, -0.707): square to the line, into fair ground (it points from first base straight at second base).
- "d" = the runner's distance short of the bag along the line (negative = past it).
- T1 = the moment the inputs are settled (`qteDone`, `QT.t1`).

---

## A. What the web build does today

### A1. When it is offered, the inputs, the win rule

| Thing | What the code does | Line |
|---|---|---|
| Which balls | A ground out (`GROUND OUT`), not a double play, fielded by an infielder (pitcher included, outfielders not), **all three bases empty**, and the event parts loaded (`qteParts`). Not in practice or the derby. | L5137, L4370 |
| Odds | 30% of those balls (`qRoll(pl) < .3`, one roll per ball), and only while fewer than 4 events of any kind have happened this game (`S.qteN < 4`). `DBG.beat` forces it. | L5137 |
| Difficulty D | `clamp((1.3 - .35*deep) / speed^1.3, .7, 1.45)`. `deep` is 0 for a ball fielded 24 m from home, 1 at 40 m (a ball in the hole is the long throw: easier). `speed` is the hitter's own, clamped .75 to 1.2. | L5138 |
| Lead-in | Mitt sound, crowd rise, the picture holds 0.9 s on the ordinary play, then `qteStart('beat1')`. | L5139 |
| Fielded by the bag | If the ball was fielded within 10 m of first, `S.beatFlip` is set: meant to show a short underhand flip. | L5139 |
| Input | Always the mash bar (`mash:true`): TAP! TAP! TAP! on a phone (tap anywhere, L7070), MASH SPACE! on PC (Space or any arrow, L5409). | L4359, L4427 |
| Taps needed | `15 * mt * D^0.7`, mt random .88 to 1.1 (1 the first time ever). About 12 taps at D .7, about 20 at D 1.45. | L4435, L4469 |
| Leak | The bar drains .07 to .15 of itself per second (.11 the first time). | L4469, L4471 |
| Clock | 3.1 s (4.3 s the first event a player ever sees). | L4469 |
| Win / lose | Fill the bar before the clock runs out: SAFE, infield single, hit credited, +1 Juice. Clock runs out: OUT, ground out. No dice after the input. | L4359, L4435, L4472 |

### A2. The timeline (offense, BEAT IT OUT)

Lead-in and inputs (event time from `qteStart`):

| Time | Runner | First baseman | Ball | Camera | On screen | Line |
|---|---|---|---|---|---|---|
| 0 to 1.15 s (heads-up) | The hitter's own body (the batter model, bat hidden), `run` clip at rate 1, from 17 m short to 9.5 m short: 6.5 m/s. | Close-up model at the bag in `f_ready`, not in shot. All real infielders, the pitcher and all real runners are hidden. | Hidden. | In front of him: 5.4 m ahead up the line, 1.3 m to the infield side, 1.3 m up, looking at him at 1.1 m. Moves with him. | Call **BEAT IT OUT!** (plain style), placed above his head (anchor 2.6 m over him). Buzz, crowd rise. | L4416, L4418, L4421, L4463, L6893 to L6894, L6797 |
| 1.15 to 2.65 s (run-in) | 9.5 m to 2.6 m short over 1.5 s: 4.6 m/s, `run` at half rate (slow motion look). | `f_ready` loop at the bag, facing second base (see A3). | Hidden. | Hard cut to side-on: from the infield side, square to the line, aimed at a point 1.5 m short of the bag. Pushes in from 6.6 m to 5.0 m. Height 1.25 m, look height 1.05 m. | The first call is cleared. | L4464, L6896 |
| 2.65 s to T1 (inputs, up to 3.1 s) | Frozen on one frame of `run`, 2.6 m short. | `f_ready`. | Hidden. | Held at 5.0 m: position (14.80, 1.25, -21.87), look (18.34, 1.05, -18.34). | The panel: title BEAT IT OUT!, the bar, the clock bar. | L4465 to L4472 |

After the inputs. Times are from T1; the last column of times is against the ball reaching the glove (0.40 s after T1 on an out, 0.56 s on safe):

**OUT (clock ran out)**

| T1 + | vs ball in glove | Runner | First baseman | Ball | Camera | On screen |
|---|---|---|---|---|---|---|
| 0 | -0.40 | Starts again at 4.08 m/s (10.6 m in 2.6 s), `run` at full rate. Slides to the foul side as he closes. | `f_stretch` starts 0.8 s into the clip at 1.75x. | Hidden. | Stays at 5.0 m. | Panel goes (0.12 s). Low buzz tone. |
| 0.35 | -0.05 | 1.17 m short. | Clip time 1.41 s. | **Appears**, already at 98% of its path: in the glove. No flight seen. | | |
| 0.40 | 0 | 0.97 m short. | Clip time 1.50 s: the lunge is about half done (see B5). | In the pocket; rides the glove from here. | | |
| 0.42 | +0.02 | 0.89 m short. | | | | Mitt pop, thump, shake, flash, spark burst at the bag. Call **OUT!** / **GROUND OUT**, cool (ice blue). Crowd drops. |
| 0.62 | +0.22 | | | | | Umpire's out voice. |
| 0.64 | +0.24 | Passes the bag (his root is 0.75 m foul of its center). | Clip time 1.92 s, near full stretch. | | | |
| 0.94 | | 1.2 m past. | Clip ends (2.45 s), holds the last frame. | | | |
| 2.4 | | 7.2 m past, still running. | Held. | | Cut away. | `afterPA(.9)`: next hitter. |

**SAFE (bar filled)**

| T1 + | vs ball in glove | Runner | First baseman | Ball | Camera | On screen |
|---|---|---|---|---|---|---|
| 0 | -0.56 | Starts again at 8.48 m/s (10.6 m in 1.25 s), `run` at full rate. | `f_stretch` from 0.8 s at 1.75x. | Hidden. | 5.0 m. | Panel goes (0.35 s). Rising tone. |
| 0.31 | -0.25 | **Passes the bag** (root 0.75 m foul of center). | Clip time 1.34 s. | Hidden. | | |
| 0.40 | -0.16 | 0.8 m past. | | Hidden. | Starts drifting back to 6.4 m and panning 1.6 m past the bag, over 0.8 s. | |
| 0.42 | -0.14 | 1.0 m past. | | **Still hidden.** | | Mitt pop, thump, shake, flash, sparks. Call **SAFE!** / **INFIELD SINGLE · +1 JUICE**, hot (orange). Crowd pump. Badges. |
| 0.49 | -0.07 | 1.6 m past. | Clip time 1.66 s. | **Appears** in the glove. | | |
| 0.56 | 0 | 2.1 m past. | Clip time 1.78 s: lunge about 90% done. | In the pocket; rides. | | |
| 0.62 | +0.06 | | | | | Umpire's safe voice. |
| 1.25 | | 8 m past: **stops dead and runs on the spot** (out of frame by then on this camera). | Held on last frame. | | Settled at (13.81, 1.25, -22.86), look (19.47, 0.85, -19.47). | |
| 2.4 | | | | Hidden again. | Cut away. | `afterPA(.9)`. |

Lines: `qteDone` L4440 to L4442; ball L4456 to L4462; runner path L4474; the call L4475 to L4478; end L4484 to L4487; camera L6896.

### A3. The pieces, with numbers

**Camera and lens.** One lens rule for the whole game: `baseFov = clamp(2*atan(tan(31 deg)/aspect), 42, 68)` (L2133). So 68 degrees upright on a phone, 42 sideways and on PC. The event has no phone/PC branch for this shot: the same positions on all three. (Only the behind-the-thrower shot on defense has a phone branch, L6895.)

**First baseman.** Root at B + u × 0.35 = (19.15, -19.15): **on the base line, 0.35 m on the home side of the bag's center**, which is 0.14 m off the bag's home-side edge, in the runner's lane (L4408). On offense there is no thrower in the event, so he faces along n: **always straight at second base**, wherever the ball was fielded (L4413). Clips: `f_ready` loop until the inputs are settled, then `f_stretch` from 0.8 s at 1.75x, held on its last frame, **safe or out** (L4442; the comment says "safe or out", and the code agrees). Clip length 2.45 s. Body: the Krakens' first baseman's own body if it is downloaded, otherwise body 0 (L4415). Always right-handed in events (L6475), glove on the left hand (`LeftHand` bone, L4460). **No code puts either foot on the bag**; the clip's feet land where they land.

**The throw.** There is none to see. The ball's hidden path starts 12 m from the bag along n at 2.7 m high (4.2 m and 1.0 m high with a 0.9 m lob when fielded by the bag) and ends at the glove pocket: 60% of the way from the left hand bone to the middle knuckle (L4457, L4460). `QT.hideBall` keeps it invisible until 98% of the way (L4457), or until 87.5% of the flight time when the runner got there first (L4461). Then it rides the glove (L4462). Flight time: 0.40 s out, 0.56 s safe (L4456). No thrower model exists in the picture.

**The runner.** The batter model itself (`MX.clip`, the current hitter's own body), bat hidden (L5861 to L5862, L6797). Path: straight down the line, then eased to the foul side by up to 0.75 m from 3.5 m short to 0.5 m short (L4474). Speeds: 6.5, 4.6, frozen, then 8.5 (safe) or 4.1 (out) m/s; the `run` clip (0.7 s long) plays at rate 1, 0.5, frozen, 1. He runs through the bag to 8 m past it.

**The call.** `pop(...)` into `#pop` (L3724). SAFE! is style `hot` (orange `#ff8a2e`, dark drop shadow, glow), OUT! is `cool` (`#7fe6ff`), both "long". Place: in a close-up the call goes in the gap between the top bar and the head of whoever is on camera: the anchor point (`pcutH`) is 2.75 m up over the spot 1.5 m short of the bag; it is shrunk to fit (down to 40%), never slid down over the players (L2105 to L2110, L6893). Time: fixed at T1 + 0.42 s both ways.

**Skip.** None found: keys return early in the event (L5409) and a tap only counts during the inputs (L7070). The result holds 2.4 s.

### A4. The same play on defense (you field, the CPU runs)

It is `dmake` (L4361): title MAKE THE PLAY! when the ball is the pitcher's own, THROW HIM OUT! for any other infielder (L4406). Offered on a ground out at an infielder while you pitch, same 30% roll (L2035); difficulty is .6 most times, 1.2 about 28% of the time. Inputs: always arrows (`arrows:true`).

| Step | What happens | Line |
|---|---|---|
| Heads-up, 1.15 s | In front of the runner, as above. The runner wears the **CPU hitter's own body** (the batter model, swapped to that Kraken hitter). | L4463, L1753 to L1755 |
| Lead-in, 1.5 s, then inputs | Cut **behind the thrower**, over his throwing shoulder, first base ahead. Phone: 9 m back, 1.2 m aside, 1.6 m up. PC: 6.4 m back, 1.1 m aside, 3.0 m up. He fields a bouncing ball, takes two shuffles, holds cocked for the inputs. The real first baseman stands at the bag in the background. | L4451 to L4455, L6895 |
| Throw | Inputs in: `throw_cap` from 0.3 s at 1.25x; the ball leaves his hand 0.56 s later and flies 0.5 s toward the bag with a trail (orange if made, white if missed). At 1.02 s the event cuts to the bag (ball 92% there). | L4440, L4447 to L4448 |
| At the bag | Same side-on shot at 5.0 m. The **same close-up model that just threw now plays the first baseman** (so the man at the bag wears the thrower's body). He faces the spot the throw came from. `f_stretch` starts at the cut. The ball vanishes at the cut and reappears in the glove: 0.35 s later on an out, 0.49 s on safe. Call at 0.42 s. | L4410, L4411, L4415, L4442 |
| Calls | Made: **OUT!** / GROUND OUT · NICE PLAY · +1 JUICE (cool). Missed: **SAFE!** / E · BOOTED IT (hot). Hold 2.4 s, or 3.2 s when you lose. | L4361, L4478, L4484 |

---

## B. Where it falls short

1. **The ball is never seen going in.** It is hidden until it is already in the pocket (98% of the path). The owner's rule (2 Dec, review 215) is that we see it go in. Review 232 already called this "the honest gap".
2. **On offense the throw would come from behind the camera.** The hidden path starts 12 m out along n, and the camera stands on n, 5 m out, 1.15 m to one side of that line. So even if the ball were switched on it would fly past the lens. And it always starts in the direction of second base, whoever fielded it.
3. **The first baseman is not squared to the thrower on offense.** With no thrower in the event he always faces second base. A throw from third or short comes in 24 to 40 degrees off his chest. That breaks the one-line rule at the catching end.
4. **Nobody throws it.** On offense every infielder and the pitcher are hidden; there is no fielder, no arm, no release.
5. **The catch frame and the stretch are not lined up.** The clip's lunge (hips travel 0.60 m forward and drop 0.25 m between 0.8 s and about 2.0 s of the clip) is only about half done when the ball is in the glove on an out (clip time 1.50 s) and about 90% done on safe (1.78 s). On an out he "catches" it standing tall and then lunges another third of a second with the ball already in the mitt.
6. **On SAFE the call beats the ball.** The mitt pop, flash, sparks and SAFE! all fire at 0.42 s; the ball does not show up in the glove until 0.49 s. So the mitt sounds before there is a ball.
7. **The runner misses the bag.** His body is carried 0.75 m to the foul side of the bag's center as he crosses; the bag only reaches 0.21 m. No foot is ever placed on it. The "foot on the bag" moment is really "his hips pass the bag".
8. **The first baseman is not on the bag either.** He stands on the line 0.35 m toward home from the bag's center, in the runner's lane (which is why the runner is pushed so far foul), and no foot is pinned to the bag.
9. **The runner's speed jumps around.** 6.5 m/s, then 4.6 in slow motion, frozen, then 8.5 if safe or 4.1 if out, with the run clip at full rate both ways. On an out he is jogging at half speed with his legs going full tilt (feet sliding). The out is sold by slowing him down, not by the throw beating him.
10. **The gap is wide, not bang-bang.** Out: ball 0.24 to 0.29 s ahead of him. Safe: he is 0.18 to 0.25 s ahead of the ball. That is 7 to 9 animation frames at 30 a second, against the 2 to 4 asked for.
11. **Safe: he stops dead 8 m past the bag and runs on the spot** for the last 1.15 s (off this camera, but it is there). Out: he is still running flat out when the picture cuts.
12. **Upright framing is tight.** At 5.0 m with the 68 degree lens the phone held upright sees only about 3.1 m across. Worked by projection: the bag sits at 96% of the way to the left edge, the stretched glove on a throw from second is off the edge, and the runner is in frame only for his last 2.6 m. Sideways it fits.
13. **Defense: the man at the bag is the wrong body.** The close-up model plays the thrower and then the first baseman, so after the cut the first baseman wears the shortstop's (or whoever fielded it) body.
14. **Defense: the ball blinks out.** It is in flight with a trail, the picture cuts to the bag, and it is gone for 0.35 to 0.49 s before appearing in the glove.
15. **The flip by the bag is never seen.** `beatFlip` only changes the hidden ball's start; the same stretch plays and no one flips anything.
16. **No skip** on the 2.4 s result hold.

---

## C. SUGGESTION: the finished play

This is a suggestion, not something the web build does. The camera numbers were checked by projection only.

**The owner's standing rule, first: every throw follows one line: the thrower's feet (stride), his shoulders, the ball's flight, the target.** Here the target is the first baseman's glove out in front of the bag, and the catching end sits on the same line: his chest and his stretch leg point back up that line at the thrower.

### C1. Who is in it

| Half | Runner | Thrower | First baseman |
|---|---|---|---|
| You bat (BEAT IT OUT) | The hitter's own body, the same model that just swung. Helmet on, no bat. | The Kraken infielder who really fielded it, in his own body, at the spot he fielded it. | The Krakens' real first baseman, his own body. |
| You pitch (THROW HIM OUT / MAKE THE PLAY) | The CPU hitter's own body (that Kraken hitter). | The Comet who fielded it (the pitcher only when it is his ball). | The Comets' real first baseman (BRICKHOUSE), his own body, never the thrower's. If the first baseman fielded it himself, the pitcher covers and takes the flip. |

No stand-in close-up model that changes jobs at the cut. Three separate men.

### C2. The first baseman

- **Foot on the bag: the throwing-hand-side foot.** Right-handed thrower (glove on the left): right foot on the bag, stride with the left leg. Left-handed first baseman: mirror it.
- **Where on the bag:** the ball of that foot against the **inside (infield-side) edge**, toward the corner nearest the thrower. Web spot of the edge's middle: (19.25, 0, -19.55). The foul half of the bag is left clear for the runner.
- **Facing:** chest square to the thrower's release point (his real spot, not second base).
- **Clips:** `f_ready` beside the bag while the ball is being fielded, a step to the bag, then `f_stretch` (until the owner films a real first-base catch: capture list #11 and #24). Pin the bag foot by the foot bone, not the root: solve the root so the foot stays on the edge all through the stretch.
- **Catch frame:** the frame of full reach in `f_stretch`. From the hips track that is about 1.9 s into the clip (travel finished by about 2.0 s); confirm by eye on the glove arm. **Time the stretch to the ball:** play the clip from 0.8 s so that its catch frame lands on the ball's arrival (rate = 1.1 s of clip / the flight time: 2.0x for a 0.55 s flight, 1.47x for 0.75 s).
- **The stretch and catch play both ways, safe and out.** After the catch he holds the reach a beat (0.3 s), then comes up with the ball in the glove.

### C3. The throw and the ball

- The thrower holds cocked through the inputs (as the web's defense event does), and lets it go the instant they are settled (T1). Feet, shoulders, flight and target on one line.
- The ball is drawn from his hand to the pocket, **the whole flight**, white, the same size as every other ball, a light trail allowed (orange when you made the play on defense, as now).
- It ends at the glove pocket (60% from the hand bone to the middle knuckle, as the web does) and rides there.
- Flight time is set by the result (C5).

### C4. The runner

- **Line:** inside the lane, his landing foot on the **foul half of the bag, front edge** (web spot about (19.47, 0, -19.33), 0.10 m foul of center). His body passes about 0.12 m foul of the bag's center, not 0.75 m: with the first baseman on the infield edge they do not touch.
- **Speed:** one speed, 8 m/s, with the run clip's rate matched to it (no sliding feet). He never slows before the bag, safe or out.
- **Through the bag:** straight on down the line 5 m (4 to 6), slowing to a jog over about 1 s. Safe: he peels to the foul side and turns back. Out: he runs it out the same way, then drops his head. He never stops on the bag and never runs on the spot.
- **Foot frame:** pick the stride so a foot lands on the bag on the frame the timing rule gives; set it by working back from that frame.

### C5. The timing rule (both moments come from the result)

T1 = inputs settled. Runner held 5.2 m short during the inputs (frozen, as now), then 8 m/s: **his foot hits the bag at T1 + 0.65 s, every time.** The throw is what changes:

| Result | Ball in the mitt | Foot on the bag | Gap | Flight time |
|---|---|---|---|---|
| OUT | T1 + 0.55 s | T1 + 0.65 s | ball first by 0.10 s (3 frames at 30 a second; keep it between 2 and 4) | 0.55 s |
| SAFE | T1 + 0.75 s | T1 + 0.65 s | foot first by 0.10 s (2 to 4 frames) | 0.75 s |

- Mitt pop on the catch frame. Foot thud on the bag on the foot frame. They are two sounds, in the right order.
- No slow motion (none was agreed; review 232). If the owner wants the 3 frames easier to read, that is his call to make.
- On defense the same table applies, with the thrower shot before it as now; the ball stays on screen across the cut to the bag (cut while it is no more than a third of the way there, and pick it up on the same line).

### C6. The camera

Why it moves: the runner comes from one side of the bag and the throw from the other, so a camera square to the line (today's) cannot hold both. Put it **past the bag in foul ground, looking back up the line**: the runner comes at the lens with his last strides stacked in depth, the throw comes across from the right of the picture into the glove, the first baseman's stretch reads in profile, and the runner runs through the bag toward the camera. It is the same family as the race camera Unity already has (review 112).

One hard cut to it when the run-in starts (where the web cuts to its side-on shot); hold it through the inputs, the play and the call. No second cut.

| Lens | Position (web) | Look-at (web) | In frame (worked by projection) |
|---|---|---|---|
| 42, sideways phone and PC | **(27.9, 1.7, -25.1)**: 10 m past the bag, 2 m foul, 1.7 m up | **(17.4, 1.0, -20.0)**: 1 m short of the bag, 1.8 m to the infield side | Bag, the stretch and glove, runner from 6 m short to 5 m past. Ball in frame for its last 10 m from short, third and the mound; from second base its last 8 m on a sideways phone and 6 m on PC. |
| 68, upright phone | **(30.7, 2.2, -26.5)**: 13 m past, 3 m foul, 2.2 m up | **(17.1, 1.0, -20.2)**: 1 m short, 2.2 m to the infield side | Bag, stretch and glove, runner from 6 m short to 5 m past. Ball in frame for its last 10 m from third and the mound, 6 to 8 m from short, **only the last 4 m from second base** (the upright frame is narrow; say if you find better). |

Notes for the build:
- The runner stays to the left of the first baseman in the picture all the way in (the camera is on the foul side so the fielder does not hide him).
- A push-in of about 1.5 m over the last half second (as the web does, 6.6 to 5.0 m) is fine if it keeps the ball in frame.
- For a left-handed first baseman, or if the glove reads badly from here, try the mirror spot 2 m fair of the line and check that the runner is not hidden behind the fielder.
- During the heads-up (1.15 s) keep the web's shot in front of the runner: 5.4 m ahead, 1.3 m to the infield side, 1.3 m up.

### C7. The call

- Words and styles as now: **SAFE!** / INFIELD SINGLE (hot, orange) or **OUT!** / GROUND OUT (cool, ice) when you bat; **OUT!** / GROUND OUT · NICE PLAY (cool) or **SAFE!** / E · BOOTED IT (hot) when you field. A player who wins must never get the wrong word.
- **When:** 0.05 s after the later of the two moments: T1 + 0.70 s on an out, T1 + 0.80 s on safe. Never before the ball is in the mitt or before the foot is down.
- **Where:** above the play, in the gap between the top bar and the heads. Anchor it 2.9 m above the bag; shrink to fit, never slide it down over the men, the ball's line or the controls.
- Umpire's voice 0.2 s after the call (as now). The base umpire's captured out call (`k_ump_out`, review 205) can go here if he is in frame.
- **Hold and skip:** hold to T1 + 2.4 s (as now; 3.2 s when you lose on defense), and a tap or key skips it any time from 0.4 s after the call is up.

### C8. Kept from the web build

When it is offered and the odds (A1), the mash bar and its numbers, the heads-up call BEAT IT OUT!, the crowd held up through the event, Juice and badges, real players hidden only if they would be doubled.

---

## D. Not confirmed

- **Nothing was viewed in a running game, and no stills were taken.** Every time, distance and position above is read from the code or worked out from it.
- The suggested cameras (C6) were checked only by projecting points (bag, head, glove, ball, runner) through a camera at aspect 0.46 (upright), 2.16 (sideways phone) and 1.78 (PC). They have not been seen with real models, the park behind them, or the HUD on top. Whether the glove reads well from the foul side, and whether the thrower himself is in frame, need stills in Unity.
- The fielders' spots used for the throw lines were their home spots (`FIELD`, L3248: 2B (9, -34), SS (-10, -34), 3B (-16, -23), mound (0, -18.4)), not real fielded-ball spots.
- **Which foot `f_stretch` plants and which it strides with was not confirmed.** Only the hips track and joint rotations were read (hips move 0.60 m forward and drop 0.25 m; the left knee bends late, which suggests a left-leg stride for a glove-on-left man). No skeleton was posed. The "full reach at about 1.9 s" catch frame is from the hips track, not from the glove.
- The web's today-numbers for the upright frame (B12) are projections too.
- Whether the Krakens' first baseman's own body is always downloaded in time on offense (else body 0 shows) was not checked.
- The run clip's natural ground speed was not measured, so "feet sliding at 4.1 m/s" is inferred from the same clip rate being used at 8.5 and 4.1 m/s.
- The timing table in C5 (0.55 / 0.65 / 0.75 s, 0.10 s gap, runner held at 5.2 m) is a proposal built to meet "2 to 4 frames"; it has not been tried. The web's own gaps are 0.18 to 0.29 s.
- No skip was found for the result hold; touch handlers other than L7070 were not read end to end.
- Review 232 advised shooting from the home-plate side so the pocket faces the lens. The camera in C6 is on the other side, because from the home-plate side the runner and the ball need opposite edges of the frame (worked by projection: a fair-side camera lost either the runner's third stride or all but the last 2 to 4 m of the ball). That is a change from 232 and wants the owner's eye on a still.
