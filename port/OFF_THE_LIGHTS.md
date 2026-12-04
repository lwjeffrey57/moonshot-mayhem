# Homer off the lights: the build sheet (Q54)

Checked 4 Dec against BUILD 1066 by the web session. Verified in the code: the tower hit test (homer only, 48 to 84 past the fence, under 95 high, head radius 10.5 above 79, mast 5.6 narrowing to 2.6, bounce 1.55 and speed x0.55, towers at 24 and 58 degrees each side), the second hit test that writes OFF THE IRONWORK! and ends the flight 0.65 s later, and the halo board rule on line 2099. Seen in the game: the plain clang (section 8, stills 189 and 190). Not viewed this pass: the Overdrive LIGHTS OUT show frame by frame, the sideways phone, and every line marked "my math".

Covers the Overdrive show LIGHTS OUT (code name `lamp`) and the plain OFF THE LIGHT TOWER! clang. Read from `index.html` at BUILD 1066. **Nothing was run, viewed or measured in a game.** Numbers marked "(my math)" are arithmetic on the code's formulas at the base lens (68 degrees tall on an upright 440x956 phone, 42 degrees on 16:9), with the contact point taken as (0, 1, -0.5). Web axes: center field is -z, +x is right field, meters, seconds after contact with no bat-flip hold.

Tags on every line: **as-is** = the web build does this today, copy it. **fix** = the web build does it wrong or badly, build the corrected version. **new** = not in the web build, recommended.

Not repeated here: everything in `port/LIGHTS_OUT_SHOW.md`, review 272, D34, D7 and the plain-clang facts the question lists.

## What the code has that the question did not list (found this pass)

| # | Fact | Line |
|---|---|---|
| a | **The halo board says INTO ORBIT / MOONSHOT during LIGHTS OUT.** The board's program is picked by `F.orbit && F.orb`, which is true for every Overdrive show, so from the cut it runs the `orbit` program. Flaw, do not copy | 2099, `MSG.orbit` 2634 |
| b | **Nine fireworks still go off** at the payoff (4.7 s) on a LIGHTS OUT homer, in the dark. Nothing switches them off | 5178 |
| c | The rocket lift-off and the jets are both off (`!flight.orbit`). Lasers: none can start (`!flight.lamp`, `!LAMP.on`) and the smash kills any already on | 6782, 6783, 5173, 3562 |
| d | **The web build has two separate tower hit tests.** (1) The flight sim (`twT`): a round post at each tower. (2) The model boxes (`propBounce`), live once the Tripo tower has loaded: in a normal game it shows the yellow read-out **OFF THE IRONWORK!** and ends the flight 0.65 s after the hit; in the Derby it scores the target. One homer can trip both. Build ONE test in Unity | 4784 to 4787, 4563 to 4569 |
| e | Sim test, exact: only once the ball is already a homer, 48 to 84 m beyond the fence line, under 95 m high. Head: above 79 m, radius 10.5 m. Mast: radius 5.6 m at the ground narrowing to 2.6 m at 79 m. Only when the ball is moving toward the tower's center line. Towers at -58, -24, 24, 58 degrees, 66 m behind the fence | 4784, 4785 |
| f | Off the steel: the sideways speed into the tower is turned back (factor 1.55), then all speed x 0.55. The up and down speed is not turned back. Flight then carries on to the ground | 4787 |
| g | The plain clang adds a tag to the payoff call: `GONE!` / `512 FT · +1 RUN · OFF THE LIGHT TOWER`. The feet are the projected distance but are NOT marked PROJECTED (only scoreboard and pole hits are) | 4787, 4848, 5171, 5172 |
| h | The plain clang has no crowd call, no shake, no flash, no surge, no badge, no lamp going out. Mast and head are the same call | 6754 |
| i | Cameras on a tower-bound homer: the blimp cut is ruled out (`!tr.twT`), the aerial shot is NOT, and the stop-short only exists on the chase camera. On an aerial or a bat-flip homer the clang plays under whatever camera is up | 5043, 6870, 6874 |
| j | Derby: mast (lower 66% of the model, a box 28% as wide) = `OFF THE TOWER!` / `LIGHT TOWER · +400 BONUS`. Head (top 34%) = `LIGHTS OUT!` / `TOWER LAMPS · +750 BONUS`. Both hot and long, with `cheer(.3,2)`. No sparks, no dark, no lamp goes out | 4564, 7194, 7196 |
| k | **A tap before the smash:** no smash and no dark, but `badge('lamp')` runs at the payoff and, because `lamp` outranks `odhr` and `hr`, the LIGHTS OUT plate goes up **in place of GONE!** over a fully lit park | 5163, 3730 |
| l | The show is once a game (`S.odUsed`), so in real play the plate is the call every single time. The big words LIGHTS OUT! are only ever seen in a rig | 5263, 5284 |
| m | The smash calls `flash(.8)`: a white layer over the whole screen at 80%. A full-screen white flash is on the owner's hate list | 3564, 3871 |
| n | The crowd's roar step is tied to the hidden sim flight clearing the wall (`tr.hrT`), same as OUTTA HERE! and the horn | 6760 |

## 1. Which moment

- **new** Build both, as one family. The owner's words "off the lights!" match neither string in the game: the plain clang says `OFF THE LIGHT TOWER!`, the show and the Derby say `LIGHTS OUT!`. So the phrase does not settle it.
- Nothing was agreed with the owner in the web chat beyond review 272, D34 and D7. There is no other note in the repo.
- Recommended reading: the LIGHTS OUT show is the headline (Overdrive, once a game at most). The plain clang is the everyday version any homer can earn. Unity is missing both pictures, so both get built. Owner to confirm (choice 1).

## 2. Ball off the bat (0 to 1.1 s, the hold, and the D34 fix)

**0 to 1.1 s, follow camera**

| Line | Tag |
|---|---|
| The ball is on its curve at the lamp bank and covers 22% of it. At 1.1 s it is about 37 m out and 24 m up, still climbing (right-center tower: (15, 24, -34)) (my math) | as-is |
| Keep the ball and its blue fire on screen from the bat to the cut: yes, keep. The web shows the blue trail in Overdrive and the glow at 0.8 on a Juice swing | as-is |
| Aim the follow camera so the target tower's head is in the top third of the picture before the cut. That is what makes it read as a rope at the lights and sets up the cut | new, launch |
| No park brown-out as this ball clears the wall (Unity's every-homer brown-out). The lights must be at full when the ball hits them | new, launch |
| Clear any timing read-out (the old PERFECT!) and the feet counter at the cut | fix |

**Bat-flip hold**

| Line | Tag |
|---|---|
| Web: the 1.1 s start waits for the hold (1.2 to 3.9 s) and the ball sits parked at 22% of the curve | as-is, do not copy the parked ball |
| Finished: cap the hold at 1.2 s on this homer and never show the ball standing still. Cut from the hitter straight to the side camera with the ball already moving | fix, launch |

**The D34 fix, as numbers (all my math)**

What is wrong today: the camera aims 60% of the way from the ball to the bank, but at the cut the ball is about 65 m off to one side and behind the aim. On an upright phone the ball is out of the picture for about 1.1 s after the cut (matches the stills) and the tower is off the other edge at the cut. On 16:9 the ball is also out, for about 0.85 s.

The fix: **keep the camera where it is, change only where it looks.**

- Position: unchanged from 272: (T.x x 0.46 + perp x 48, 26, T.z x 0.46 + perp x 48). Hard cut, no move, no zoom. **as-is**
- Aim point = ball + (bank - ball) x k. **k is the largest value up to 0.6 that keeps the ball inside 60% of the half-width and 60% of the half-height from the center of the screen.** Work k out every frame, then smooth the aim (about 0.12 s) so it never steps. From the smash, aim at the bank. **fix**
- This one rule covers upright and sideways: it reads the screen shape.

| | Upright phone | 16:9 |
|---|---|---|
| k at the cut | 0.10 | 0.18 |
| k at +0.5 s | 0.08 | 0.18 |
| k at +1.0 s | 0.21 | 0.57 |
| k reaches 0.6 | about +1.4 s | about +1.05 s |
| Ball on screen at the cut | 60% of the way from center to the trailing edge, 16% below center | 57% toward the trailing edge, 56% below center |
| Bank comes into the picture | +1.10 s (2.2 s after contact), 0.8 s before the smash | +0.70 s (1.8 s after contact) |
| Fastest pan | about 105 degrees a second | about 94 |
| Ball and bank at the smash | dead center | dead center |

(Right-center tower. The outer tower gives the same within a few percent: 96 and 88 degrees a second. Left-field towers mirror.)

- Trailing edge = the home-plate side of the picture. The ball leads across the screen and the tower slides in from the far side.
- Tried and dropped: moving the camera farther out to slow the pan. Any spot that helps is in the stands along the foul line.

**Ball and glow size**

| | Upright phone | 16:9 | Tag |
|---|---|---|---|
| Ball, web rule (0.1 m ball x 0.075 x distance) | 0.56% of screen height (5 px of 956) | 0.98% | as-is |
| Glow sprite, web rule (0.11 x distance) | 8.2% of screen height | 14.3% | as-is |
| Finished: ball never under 1.0% of screen height on a phone (about 10 px), glow 8 to 10%, ball drawn on top of its glow | | | fix, launch |

The rig measured 3.6 to 4.3 px with its wider lens. Too small to be "the clearest thing on screen".

## 3. The hit

| Line | Tag | Launch? |
|---|---|---|
| All 15 lamps on that tower go dark in one frame, plus the three spark bursts, arcs and spitting from 272 | as-is | yes |
| **Recommendation: stay with all dark in one frame for launch.** Reason: the instant blackout IS the call LIGHTS OUT; a staged failure delays the payoff | | |
| After launch: the lamps fail in a ripple outward from the lamp the ball hit, over 0.25 s, with a short fall of glass | new | after launch |
| **Where the sparks center:** on the middle of the Tripo head's 15-lamp panel, not the old bank point. In the web the panel sits at tower-local (1.2, 87.9) and 7 m forward of the old point (toward the field); the web still fires everything from the old point (x, 87, z), 7 m behind the panel face | fix | yes |
| The ball's curve must end on the panel face too, or it passes through the glass before it "hits" | fix | yes |
| Throw the bursts into the half of space on the field side of the panel | new | yes |
| **Slow motion: no. A hit-stop: yes, 0.1 s on the smash frame** (ball on the glass, sparks just born), then full speed. Reason: slow motion kills a rope; three frames of stop gives the punch and costs no time. Later times slip by 0.1 s | new | yes, cheap |
| **No full-screen white flash.** Replace `flash(.8)` with a bright bloom at the bank only | fix | yes |
| Shake 0.5, rumble 1 | as-is | yes |

## 4. Callouts

The show is once a game, so "first time this game" is every time in real play.

| When | Words | Tag |
|---|---|---|
| Contact | Whatever the ordinary homer gives (a no-doubter word on a bat-flip homer) | as-is |
| 1.1 s, the cut | Nothing | as-is |
| Before the smash | **OUTTA HERE! is not fired on this homer.** The web fires it from the hidden sim flight (0.9 s before that flight clears the wall), which the rig logged at 1 to 2 s after the cut | fix (D7) |
| 3.0 s, first time ever | The LIGHTS OUT plate is the call: bulb, `LIGHTS OUT`, `Smash a light tower`, header `ACHIEVEMENT UNLOCKED`. No words | as-is |
| 3.0 s, any later game | The same plate, header `ACHIEVEMENT` | as-is |
| 3.0 s, only if the owner picks words after the first time (choice 9) | `LIGHTS OUT!` over `BROKE THE TOWER`, hot. Yes, BROKE THE TOWER was meant as the second line: `lampSmash` writes exactly that pair, long. A second `pop` on the same frame wipes it, so the web never shows it | fix |
| 4.7 s | `GONE!` over `+N RUNS`, hot, long. **No feet** on this homer (the number belongs to a flight nobody saw; same rule as review 230 for the orbit shows) | fix |
| 4.7 s | The horn, once, here. The web's flaw is the timing, not the horn | fix (D7) |
| 4.7 s | If a new plate is earned at the payoff (first homer of the game and so on), it goes up in place of GONE! as on any homer | as-is |

**Do the feet show?** No. The live feet counter is already off for this show (`hrFtShow` skips `F.lamp`, line 7256). The web does print the sim's feet under GONE! and adds them to the career total; drop them from the call.

**Where the call sits on a phone**

| Line | Tag |
|---|---|
| Words: bottom edge on a point 11 m over the bank. With the camera on the bank that point is 7 to 8% of the screen height above center, so the words sit between the top bar (112 px) and about 42% down (my math). They never cross the bank | as-is |
| Plate, upright phone: top edge 172 px (18% down), 269 x 92 px, so it ends at 28% down. The bank is at 50%. Clear | as-is |
| Plate, sideways phone: the same 172 px on a 440 px tall screen puts it from 39% to 60% down, **across the bank and the smash** (my math, not seen). In Unity put it in the top 8% when sideways | fix |

## 5. After

| Thing | Web today | Finished | Tag |
|---|---|---|---|
| Every-homer brown-out (Unity) | not in the web | OFF on this homer; the smash's own surge replaces it | new |
| Lasers | off from the smash to the next hitter, none can start | same | as-is |
| Jets | off | off | as-is |
| Rocket lift-off | off | off | as-is |
| Aerial shots, blimp, chase camera | off | off | as-is |
| Nine fireworks at the payoff | ON | keep: they are the only light in a dark park | as-is |
| Surge flicker, 2.6 s; scoreboard flicker 1.8 s | as 272 | same | as-is |
| The dark, 42%, from 3.7 s | stays through the plate celebration and the trot | same | as-is |
| Arcs and flicker during the trot | loop while the runner is shown, up to 16 s after the smash; not during the plate celebration | same | as-is |
| What the dark covers | everything in the 3D picture alike | the boards, the sparks and the fireworks stay at full brightness; only what the floodlights lit goes dark | new, launch if cheap |
| Crowd | roar steps up when the hidden sim flight clears the wall; `crowdPump(1)` at the smash; `cheer(.5,3.5)` at the payoff | roar steps up at the cut (1.1 s); the other two unchanged | fix |
| Haptic at the smash | the plate's buzz replaces the smash's on the same frame | smash buzz `[60,40,60,40,200]`, plate buzz 0.25 s later | fix |

**Halo board.** Web today: `HOME RUN!` / `GONE!` / `HOME RUN!` / `SEE YA!` (or `NO DOUBTER`) until the cut, then the wrong program `INTO ORBIT` / `MOONSHOT`, then back to `OVERDRIVE` or idle. Finished, all words from the game's own tables:

| When | Program (four slots, the board's own format) | Tag |
|---|---|---|
| Contact to the smash | `HOME RUN!` / `GONE!` / `HOME RUN!` / `SEE YA!` | fix |
| Smash to the next hitter | `LIGHTS OUT` / `BROKE THE TOWER` / `LIGHTS OUT` / `TRANQUILITY BASE: 0 DAYS SINCE LAST INCIDENT` | new |

Sources: `LIGHTS OUT` is the trophy name (5270), `BROKE THE TOWER` is the show's second line (3564), the incident line is in `MSG.idle8` (2629), where the game fills in a number from 0 to 2; here it is 0. Spare lines from the same tables if he wants a different joke: `KISS CAM IS BROKEN AGAIN` (idle5), `QUIET FANS WILL BE BILLED` (idle7), `ONE MOON. ONE LEAGUE. ONE INVOICE.` (idle8).

**Scoreboard.** Web: `HOME RUN` over the feet at 4.7 s, held 4.5 s, then the normal board. Finished: `HOME RUN` over `LIGHTS OUT`. **fix**

**How the lights come back**

| Line | Tag | Launch? |
|---|---|---|
| When the next hitter is set (`lampFix` in `toReady`): the dead bank is white again in one frame, its glow back the same frame, the dark fades in 0.67 s | as-is | yes |
| **Recommendation: no tower-by-tower relight.** Only one tower is ever out; the other three never went dark, so there is nothing to sequence | | |
| Cheap touch: the dead bank blinks twice (0.4 s) as it comes back, with one zap | new | optional for launch |

## 6. The badge

| Case | What happens | Tag |
|---|---|---|
| First time ever | Lead plate at 3.0 s, on the smash frame, `ACHIEVEMENT UNLOCKED`. Four rising notes. It is the call | as-is |
| First time this game, earned before | Same plate, `ACHIEVEMENT` | as-is |
| Later in the same game | Cannot happen in real play (the show is once a game). In a rig: the words LIGHTS OUT!, no plate | as-is |
| How long it is up | Up to 3.0 s, but GONE! at 4.7 s takes it down after 1.7 s and it does not come back | as-is |
| OUTTA HERE! arrives while it is up | Web: takes the plate down; it comes back once only if it had been up under 1.1 s. Finished: OUTTA HERE! is never fired on this homer, so nothing touches the plate before GONE! | fix |
| Another plate arrives | They queue, one at a time, 3.3 s apart, proudest first (`lamp` ranks above `odhr`, `hr450`, `hr`) | as-is |
| A tap before the smash | Web: no smash, lights stay on, trophy earned anyway and its plate replaces GONE!. **Finished: the tap jumps straight to the smash** (ball at the glass, blackout, sparks, plate), payoff 0.6 s later; a second tap ends that too. Reason: still one tap to skip, and the player never gets a LIGHTS OUT plate in a lit park | fix, launch |
| A tap after the smash | Ends the show; the dark stays | as-is |

**Should a plain clang earn `lamp`?** Web: no, only the show (`f.lamp`, line 5163). Unity today: any tower touch.

- **Recommendation: yes for a plain clang off the lamp head, no for the mast,** and only together with section 7's rule that a head hit puts that bank out. Reason: the trophy says "Smash a light tower"; a hitter who does it without Overdrive did the feat, and a ball off the mast did not.
- Launch: needs only a height test on the hit (head = above 79 m). If that is not ready, fall back to the web rule (show only) and take the award off `Flight.OffTower`.

## 7. The plain clang, finished

Two cases, two calls. Split by height: head above 79 m (radius 10.5 m), mast below.

**Mast: OFF THE LIGHT TOWER!**

| Time | Camera | Ball | Crowd and sound | Shake, haptic | Words | Tag |
|---|---|---|---|---|---|---|
| 0.05 s before the hit | Chase camera stops: 20 m back along the ball's line, 3 m up, looking at the ball. **Upright phone: 30 m back, 4 m up** so the steel is not wider than the screen (at 20 m a phone sees only 12 m across) (my math) | On its true flight | | | | as-is; phone distance new |
| The hit | Holds | Off the steel at 55% speed, turned back sideways, then drops. It must be seen to hit the steel: no pass-through | Two tones, 980 to 620 Hz and 1960 to 1300 Hz (the clang) | `buzz([30,30,60])`, plus shake 0.25 | `OFF THE LIGHT TOWER!`, hot, 1.7 s | as-is; shake new |
| The hit | | 22 gold sparks at the ball | | | | as-is |
| +0.75 s | Cut to the payoff. Do not follow it all the way down | Seen dropping, never hung in the air | Ordinary homer cheer | `buzz([40,50,90])` | `GONE!` / `PROJECTED 512 FT · +1 RUN` | fix: mark it PROJECTED, drop the repeat of the tag |

**Lamp head: LIGHTS OUT!**

| Time | Camera | Ball | Crowd and sound | Shake, haptic | Words | Tag |
|---|---|---|---|---|---|---|
| 0.05 s before the hit | As the mast, **upright phone 42 m back and 4 m up** so the 21.5 m head fits in about 80% of the width (my math) | On its true flight | | | | new |
| The hit | Holds | Off the glass at 55% speed and drops | The clang tones plus `SND.zap()` and the glass noise from the show | `buzz([60,40,60,40,200])`, shake 0.4 | `LIGHTS OUT!`, hot. The trophy plate in its place the first time each game | new |
| The hit | | 60 gold and 30 blue-white sparks from the panel face | `crowdPump(1)` | | | new |
| The hit | | | That bank goes dark in one frame and spits sparks. That tower's glow off. A 0.6 s flicker on that tower only | | | new |
| +0.75 s | Cut to the payoff | | | | `GONE!` / `PROJECTED 512 FT · +1 RUN` | fix |
| Next hitter | | | The bank is back, as the show | | | new |

Rules for both:

- **No park-wide dark and no surge on a plain clang.** The 42% dark stays the show's own. **new**
- The same two calls as the Derby, so the words always match what was hit: mast = tower, head = lights. Derby words stay `OFF THE TOWER!` and `LIGHTS OUT!` with their bonus lines. **as-is**
- A tower-bound homer always takes the chase camera: no aerial shot, no camera left on the hitter. **fix**
- One hit test only. Never show OFF THE IRONWORK! for a tower. **fix**
- OUTTA HERE! and the clang do not collide: the tower is at least 48 m past the fence, about 1.5 s of flight after the wall, and OUTTA HERE! is 0.9 s before the wall with a 1.7 s life (my math, rough). **as-is**
- Launch: the mast case is nearly all as-is and cheap. The head case is new; it reuses the show's pieces. If time is short, ship the mast case for every tower hit and add the head case after launch.

## 8. Stills of the plain clang

**Taken 4 Dec at BUILD 1066, 440x956** (rig `tools/checks/tower.js`; a rig-only patch searches spray, launch angle and speed through the game's own launch until the flight has `twT`. The build itself still has no switch for it).

- `port/look/phone_189.jpg`: the clang, 0.4 s after the hit.
- `port/look/phone_190.jpg`: six frames 0.83 s apart, from OUTTA HERE! to the scoreboard.

The take: spray 23 degrees to left, launch 24 degrees, hit the left tower 4.2 s after contact. What the stills show, all of it web as-is and none of it to copy:

1. **Two calls at once.** OFF THE LIGHT TOWER! and OFF THE IRONWORK! are both on screen, one on top of the other. Both hit tests fired on one ball. Unity: one hit test, one call.
2. **The camera is inside the tower.** For about 1.5 s before the hit the chase camera has the tower's blue and orange panels filling the phone and the ball is a small dot against them. No view of the lamps, no view of the park.
3. **Three distances for one homer.** The number riding with the ball stops at 603 FT, the chip top left says 611 FT, the scoreboard says HOME RUN 629 FT. Unity: one number, marked PROJECTED.
4. **No GONE! and no tag line.** First homer of a new game, so a trophy plate (5 HUNNID) took the payoff slot. The `512 FT · +1 RUN · OFF THE LIGHT TOWER` line was not seen.
5. **No sparks, no flicker, no sound cue seen** at the hit, and the bank stays lit.
6. OUTTA HERE! went up 2.75 s before the clang, same as any homer.

The first two tries are worth knowing: a ball aimed at the right tower was bent past it by THE BIG SLICE (opposite-field sidespin) and went in the Cove. With the game's spin on, most lines at a tower miss it; this is a rare homer.

Recipe for the show, for comparison (already proven in the rig):

1. `__mm.DBG.lamp=true; __mm.DBG.auto=true; __mm.DBG.shot='hr'; __mm.DBG.trail=true`
2. `__mm.S.over=true; __mm.S.overOn=true; __mm.S.juice=1; __mm.S.apoG=true`
3. Step until `__mm.flight.lamp`; `__mm.flight.orb` is set at the cut, `__mm.flight.lampHit` at the smash.
4. `__mm.newGame()` before each take to get the plate.

Other hooks: the test-scene list has `OVERDRIVE HOMER: OFF THE LIGHT TOWER` (`{auto:true,shot:'hr',lamp:true}`, line 5508). `window.__bdg('lamp')` puts up a fresh LIGHTS OUT plate over a dummy GONE! for the plate's look (7352). `window.__twl=[x,y,w,h,forward]` set before load moves the lamp panel (2963). `__mm.zapStart` is exposed; `LAMP`, `ZAP` and `TOWERS` are not.

## Choices that need the owner

| # | Choice | Recommended | Launch build? |
|---|---|---|---|
| 1 | "Off the lights": the show, the plain clang, or both? | Both | yes |
| 2 | D34: keep the side camera and make it follow the ball in from the cut | Yes | yes |
| 3 | D7 on this homer: no OUTTA HERE!, the horn moves to GONE! | Yes | yes |
| 4 | The hit: all dark at once, or lamps failing one by one with glass | All at once now; ripple and glass after launch | after |
| 5 | A 0.1 s hit-stop at the smash, no slow motion | Yes | yes |
| 6 | Drop the full-screen white flash at the smash | Yes | yes |
| 7 | Board words after the smash: `LIGHTS OUT` / `BROKE THE TOWER` / `TRANQUILITY BASE: 0 DAYS SINCE LAST INCIDENT` | Yes, or pick another of his own lines | yes |
| 8 | Lights back: at the next hitter with a double blink, no tower-by-tower relight | Yes | blink optional |
| 9 | After the first time ever: keep the plate as the call each game, or the big words LIGHTS OUT! / BROKE THE TOWER | Keep the plate (one rule for every trophy) | yes |
| 10 | A plain clang off the lamp head earns the trophy and puts that bank out; the mast does not | Yes | head case can wait |
| 11 | A tap before the smash jumps to the smash instead of skipping it | Yes | yes |
| 12 | No feet under GONE! on the show; PROJECTED on a plain clang | Yes | yes |
| 13 | Fireworks in the dark stay; Unity's every-homer brown-out is off on this homer | Yes | yes |

## Not confirmed

- Nothing in this draft was run or seen. Every line is from the code or my arithmetic.
- The D34 table: worked out with the contact point guessed at (0, 1, -0.5) and the base lens. The pan speeds and the 0.6 limit have not been tried on a screen; 105 degrees a second may want easing.
- The tower positions and camera spots are carried over from `port/LIGHTS_OUT_SHOW.md`, not rechecked.
- Whether the sim post and the model box hit on the same homer, in which order, and whether the player sees OFF THE LIGHT TOWER!, OFF THE IRONWORK! or both. If the box hits first, the flight may end before the clang ever fires.
- What the web shows during the bat-flip hold on this show (whether the parked ball is on camera).
- Where the hidden sim flight puts OUTTA HERE! and the horn on a given take (depends on `tr.hrT`; the rig logged OUTTA HERE! at 1 to 2 s after the cut).
- The sideways-phone plate over the bank: arithmetic only, no still exists.
- Whether sparks, glows and fireworks draw over or under the dark panel in the web build.
- The sparks' offset from the Tripo panel face (7 m) is read from `TWL`, not seen.
- The halo board's INTO ORBIT program during this show is read from line 2099, not seen in the stills.
- The plain-clang phone distances (30 m and 42 m), the head-case spark counts and the shake values are my proposals, not from the code.
- The `simulate` arguments a `DBG.shot='tower'` search would need (`p0`, the spin and the options) were not traced.
- I did not open the Unity repo; what Unity does today is taken from the question.
