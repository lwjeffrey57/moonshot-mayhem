# Hit by pitch, the cameras: shot list (web build, BUILD 1065)

> **Checked in a running game (3 Dec, rigs `tools/checks/hbq.js` and `hba.js`).** This page was read from the code by a helper. The sequence was then run at 440x956 and 956x440, plain and with the brawl, with the camera's place, aim and lens logged at every still: the cut on the plunk, the low camera in front of him (4.23 s), the camera ahead of him on the line (3.25 s), lens 68 upright and 42 sideways, and the brawl's lengths all match. Stills: `port/look/phone_136` to `phone_153`; this session's two trial cameras for the hit: `phone_154`, `phone_155`. What the web build does poorly and the recommendation are in `UNITY_REVIEW.md` item 277. Not seen on a still: the PLUNKED! / WORE IT! call under him.

Line numbers are `index.html` at BUILD 1065. Web axes: plate at the origin, mound at z = -18.4, center field is -z, +x is the first-base side, y up, meters. Arithmetic of the helper's is marked "(my math)".

Short version: there are only **three camera setups** in the plain hit-by-pitch (the batting camera, one low camera on the man down, one camera in front of him on the line), all hard cuts, none eased. The brawl adds three more. The lens never changes: it is the normal game lens in every shot.

## 0. The lens (same in every shot)

`baseFov = clamp(2 * atan(tan(31 deg) / aspect), 42, 68)` vertical degrees (line 2133). No push-in, no `fovKick`, no walk-up lens trick in any hit-by-pitch shot (line 6941: fov = baseFov + fovKick + wkFov; neither extra is set by this sequence).

| Screen | aspect | vertical fov |
|---|---|---|
| Phone upright (390 x 844) | 0.46 | 68 (formula gives 105, clamped) (my math) |
| Phone sideways (844 x 390) | 2.16 | 42 (formula gives 31, clamped) (my math) |
| PC 16:9 | 1.78 | 42 (formula gives 37, clamped) (my math) |
| 4:3 window | 1.33 | 48.5 (my math) |

## 1. Shot list, no brawl (times in seconds from the plunk = 0)

| # | Shot | Starts | Camera position | Look-at | Cut or move | Length | What is seen | Line |
|---|---|---|---|---|---|---|---|---|
| A | Batting camera (windup and pitch) | Windup 1.0 s before release, then the pitch | The player's chosen batting camera. Default STRIKE ZONE: (0, 1.3, 2.9). Others: CLASSIC (-0.15, 1.85, 4.5), OFF-CENTER (1.9, 1.8, 5.7) mirrored for a lefty, HIGH (0, 3.4, 6.2), FAR (0, 2.6, 8.2) | STRIKE ZONE (0, 0.95, -18); CLASSIC (0.3, 1, -18); OFF-CENTER (-1.6, 1, -12); HIGH (0, 0.7, -18); FAR (0, 1, -18). On a phone with a lefty up, look-at x + 1.0 on the centered cameras | Fixed, no move | Windup 1.0 (line 6681) + pitch time x 0.985 | The ordinary pitch, with the timing ring, coming at the hitter instead of the zone. No warning, no special camera | 6830-6841, 6921 |
| B | Man down (the fall and the get-up, one shot) | 0 (pitch at 98.5% of its flight, line 6711) | hips + (sd x 1.9, y fixed 0.95, z - 2.5), where sd = +1 if his hips are at x < 0, else -1. So: 1.9 m to the plate side of him, 0.95 m off the ground, 2.5 m toward the mound | (hips x, max(0.4, hips y x 0.8), hips z) | **Hard cut in.** Then re-set from his hips every frame with no easing: the only movement is the picture following his hips down and back up | 4.25 (`HB1 + 1.25`, line 6691). 5.0 if a brawl follows | Him from the front (pitcher's side), low, a bit from the plate side: goes down 0 to 3.0, starts getting up at 3.0, cut away at 4.25 "as he gets to his feet, before he can look like he is squaring up" | 6901, 4272, 6689-6691 |
| C | Trip to first | 4.25 (`hbpEnd`, line 4336) | runner + (5.2, y fixed 1.25, z - 4.15) upright; runner + (5.4, 1.25, z - 4.3) when aspect > 1 | (runner x, 2.25 upright or 2.5 wide, runner z), then + 0.42 on a phone or + 0.24 on PC (the close-up headroom bump, line 6935). So 2.67 phone upright, 2.92 phone sideways, 2.74 PC wide (my math) | **Hard cut.** Then rigidly locked to the runner every frame, no easing: it backs up the line ahead of him | 3.2 (`HBR`, line 4337) | Him coming at the camera up the first-base line, low in the picture, sky and stands above him for the call and card | 6891-6892 |
| D | Back to the game | 7.45 | Batting camera | | Cut | result 0.5, then the next hitter | See section 7 | 4489, 5116 |

Worked example for shot B, right-handed hitter (hips near x = -1, z = 0; his box x is between -1.5 and -0.5, line 5784): camera about (0.9, 0.95, -2.5), looking at about (-1, 0.7, 0) at the start (my math, hips height assumed about 0.9). For a lefty it mirrors: camera at about (-0.9, 0.95, -2.5).

Worked example for shot C: the runner is put at the halfway point of the line, (9.7, 0, -9.7) (`R.s = .5`, line 4323, `BASES` line 4113), so the camera starts at (14.9, 1.25, -13.85) upright or (15.1, 1.25, -14.0) wide. That is 6.6 m ahead of him along the line and 0.74 m to the foul side upright; 6.9 m and 0.78 m wide (my math).

## 2. The hit itself

- **How it is decided** (line 4723, in `choosePitch`): only in the regular game (no special mode), only on the first pitch of an at-bat (0-0), never to a hitter in Overdrive. Either forced: the hitter after the game's first homer wears the first pitch (`S.forceHbpBi = S.bi + 1`, line 5175, only if nobody has been hit yet). Or by chance: not the leadoff man (`S.bi > 0`), not the first three hitters in a player's first three games, fewer than 3 so far, then **5%**, or **14%** if the pitcher is in his Overdrive, or **30%** for the retaliation hitter (`S.retalBi`: the man after an admired homer or one of 470 ft or more, line 5176; also set at a celebration on the bag after a double or triple, line 5211). `DBG.hbp` makes the chance 100% but keeps every other condition.
- **Where the pitch goes** (line 4724): target x = 0.68 m toward the hitter (-0.68 for a righty, +0.68 for a lefty), height random 1.05 to 1.3 m. It is an ordinary pitch otherwise (same release from the pitcher's hand, same break math, lines 4729-4734), so it arrives at ribs to upper-arm height on his plate side. The player can still swing; the swing just misses (line 4912).
- **Where the ball is seen hitting him: it is not.** `hbpStart` fires at 98.5% of the flight (line 6711), when the ball is still about 0.26 m in front of the plate (my math, release near z = -17.2), and the same call hides the ball, its shadow and the timing ring (line 4311). So the ball is watched coming in from the batting camera (behind the plate, catcher's side) and vanishes on the cut. The low camera never shows a ball. There is no ball bouncing away.
- **Effects at 0** (lines 4313-4316): no freeze-frame and no slow motion (no `hitstop`, no `timeScale`). Camera shake 0.4 x FX (decays at e^-7t, line 6934). White flash 0.5 (fades in 0.35 s, line 3871). Haptic 60 on, 40 off, 120 on ms. Sound: a built thump, not the mitt pop (a 35 ms high click, a 160 ms low band thud, a 92 to 38 Hz sine drop over 0.26 s, a triangle 150 to 60 Hz, then a quiet saw 210 to 120 Hz and a soft band noise 0.09 to 0.1 s later: "the air going out of him"). Crowd: roar faded in 0.5 s, boo at 0.75.
- **Later in shot B**: at 1.5 s the crowd buzz comes up (`roar(.42, 1.2)`); at 3.0 s a 0.35 flash and `roar(.62, .9)` as he starts up (lines 6689-6690). At 1.0 s the pitcher plays a clap or threat taunt for 2.2 s (line 4316), but the camera is on the hitter.
- Trophy `wore` is awarded at the plunk (line 4311).

## 3. The body

| When | Clip | Rate | Clip length | Notes | Line |
|---|---|---|---|---|---|
| 0 to 3.0 | `c_hbpfall` | 1.0, from its start, held on its last frame | 3.00 s | In the batter's box where he stood. The bat disappears 0.45 s in (line 6797) | 5857-5858 |
| 3.0 on (55% of the time) | `c_hbpup` | 1.55 | 3.10 s | No brawl: only 1.25 s is shown, so the first 1.94 s of the clip (my math). Brawl: 2.0 s shown, which is exactly the whole clip (my math) | 5858 |
| 3.0 on (45%, `S.hbpKip`, rolled at the plunk) | `c_kipup` | 1.2 | 2.03 s | The model is pushed 0.89 (x model scale) forward so the kip-up starts where the fall left him lying. No brawl: first 1.5 s of the clip. Brawl: the clip ends at 4.69 s and holds (my math) | 5858, 4311 |

Clip lengths are from `port/data/ASSETS.md`. The fall to get-up change is a straight swap at 3.0 s (weight 1, no cross-fade in this code).

## 4. The trip to first

- **He does not walk from the plate.** At 4.25 s `hbpEnd` puts the runner figure at the halfway point of the first-base line (`R.s = .5`) and hides the batter's model (line 6797). The comment says this is for after a brawl, but the code does it every time (line 4323). So the cut is: getting up at the plate, then already halfway down the line.
- **The roll** (line 4321): 35% FIRED UP (all three ratings x 1.1, +2 bars of Juice), 40% SHAKEN UP (x 0.9, +1 bar), 25% SHOOK IT OFF (no change, +1 bar). Ratings are clamped 0.7 to 1.25 and last the game.
- **How he moves:**

| Outcome | Speed | Clip and rate | Line |
|---|---|---|---|
| Fired up | 0.12 of a base per second = 3.3 m/s (my math) | `jog` at 1.25 | 4323, 4216, 4221 |
| Shaken up or shook it off | 0.085 of a base per second = 2.3 m/s (my math) | half the time `x_limp` (0.63 s loop), half `x_stumble`, at 1.0 | 4217-4218 |
| Shaken up or shook it off, 30% of those (and the first time each game in a non-release build) | same 0.085 | `x_crawl` at 1.15 (1.80 s loop): hands and knees | 4323, 4219 |

  Note SHOOK IT OFF still limps, stumbles or crawls (`R.hurt = k <= 0`).
- **He never reaches the bag on camera.** In 3.2 s he covers 7.5 m hurt or 10.5 m fired up, ending at 77% or 88% of the way (my math). After the shot there is a 0.5 s result beat, then `toReady` snaps every runner onto his base (`syncRunners`, line 4187).
- **Other runners**: only forced men move up one base, at a jog (`walkRunners`, lines 4192-4194). Bases loaded scores a run and the call's second line starts "+1 RUN · " (line 4324). They are not in this camera's view by design.
- The runner figure is drawn at 1.25 scale (line 4185).

## 5. On-screen text and cards

**Shot B (man down):**
- Call: `PLUNKED!` or `WORE IT!` (50/50), second line `HIT BY PITCH`, style `hot` (orange), long (3.2 s slam animation) (line 4315). If the `wore` trophy is brand new, the trophy plate is shown instead of the call (lines 3729-3731) and sits at 70% down the screen (line 459).
- Where: **under him.** Every frame `hbpPop` (lines 1476-1477) projects the ground point 0.12 m below his hips' x and z, and sets the call's top to `min(H - callHeight - 10, max(thatY + 14, 0.4 x H))` px. Same rule upright, sideways and PC.
- Nothing else: the batter card is off (`#hud.ttl > #card {display:none}`, lines 1471, 499: "no ratings on screen while he is down or fighting").

**Shot C (trip to first):** HUD classes `hbr`, `wk`, `cel` and `pcut` are on.
- Result call, long, 3.2 s (lines 4326-4328):

| Outcome | Top line | Second line | Style |
|---|---|---|---|
| Fired up | `FIRED UP!` | `▲ RATINGS UP · +2 JUICE` | `sup` green, black outline |
| Shaken up | `SHAKEN UP` | `▼ RATINGS DOWN` | `sdn` red |
| Shook it off | `SHOOK IT OFF!` | `NO CHANGE · +1 JUICE` | `sup sn` yellow |

  Position: top at **22% of screen height on PC, 26% on a phone** (both phone orientations; the `!important` rule on line 458 beats the sideways-phone 16% rule on line 1076). Type: top line clamp(40px, 5.6vw, 72px) PC, clamp(30px, 9.6vw, 44px) phone; second line clamp(18px, 2.6vw, 32px) PC, clamp(14px, 4.4vw, 20px) phone.
- Ratings card (`#walk` with classes `pc pc3`, lines 4332-4334): his picture, number, overall gem and name, then PWR / CON / SPD on a phone (POWER / CONTACT / SPEED on PC) each showing only the NEW grade, green with ▲▲ or red with ▼▼ (no arrows on no change), and a foot line `RATINGS UP · +2 JUICE`, `RATINGS DOWN FOR THE GAME` or `NO HARM DONE`. Position: centered, its top set every frame to **10 px under the bottom of the call's second line** (line 6892). Width at least min(340px, 92vw); on a window at least 900 x 560 it is scaled to 0.76 (line 219). Phone upright and sideways use the same rule; sideways just has less height above him.
- Screen-edge effect (`#statfx`, line 4335, CSS 283-290): on a rating change, a green or red glow round the edge of the screen and 12 arrows (▲ or ▼, 26 to 50 px) streaming up or down in two side columns (2 to 17% and 83 to 96% across), so none cross the middle where he is. None on SHOOK IT OFF.
- Hidden: the regular batter card, pitch info, touch buttons, timing bar (`wk`, `pcut`, `cel` rules, lines 163-220, 293).
- Sound: fired up `cheer(.5,3)`, `roar(.9,.3)`, buzz 30-40-80; shaken up `crowdDrop()`; shook it off `cheer(.3,2)`; the roar tails off over 3 s unless fired up (lines 4326-4329).

How "nothing covers him" is done: the camera aims well above his head (look-at 2.67 to 2.92 m), which drops him into the lower half; call and card are stacked in the upper part.

## 6. The charge and the brawl (shorter)

**When** (`brawlNeed`, line 4280, rolled once as he goes down, line 6690): needs both models and their clips loaded; never with `DBG.nobrawl`; always with `DBG.brawl`; otherwise **the first hit-by-pitch is always a brawl, after that 30%**. If yes, shot B runs to 5.0 s instead of 4.25, then `brawlStart`.

Brawl clock (seconds from `brawlStart`; lines 4276, 4293): charge 1.7; first blow starts at 1.36 (pitcher swings first) or 1.58; three rounds of 1.2; then a 2.3 hold. Total **7.26 or 7.48** (my math).

| # | Shot | When | Camera position | Look-at | Cut or move | Seen | Line |
|---|---|---|---|---|---|---|---|
| E | Behind him, charging | 0 to 1.7 (minus the cutaway) | (his x + 1.5, 1.55, his z + 3.4) | (0, 1.2, -18.4) fixed on the mound | Cut in; follows him rigidly. He runs plate to (0, -17.2) on `ease(t/1.7)` (smoothstep) | His back, the pitcher ahead. Clip `run`, or `b_sprint` half the time | 6899, 4299, 4294 |
| F | Cutaway to the pitcher (65% of brawls) | 0.2 to 1.2 | (-1.6, 1.55, -14.0) | (0, 1.25, -17.6) | Cut in, cut back to E for the last strides | Pitcher waving him on: `b_ready` loop, `p_mound` at 1.35, or `p_step` held; never the same one twice running | 6898, 4294 |
| G | The fight, side-on | 1.7 to the end | (d cos a, 1.45 + 0.4 ko, cz + d sin a); d starts 4.1 and closes by 0.27 per landed blow (eased 12% a frame), + 3.4 x ko; a = 0.25 sin((t - firstBlow) x 0.5) rad, a slow drift; cz = -17.8, sliding 1.1 toward the loser's side with ko | (0, 1.42 - 0.5 ko, cz) | One cut from E. ko is a smoothstep over 1.2 s starting 0.6 s before the last round ends: the pull-back that keeps the man on the ground in the picture | Three blows (some blocked), the knockout, the winner straight into `p_fist` 0.38 s after it | 6900, 4298-4310 |

- On screen: `CHARGING THE MOUND!` (hot, long) along the bottom (3% from the bottom, close-up rule line 292), cleared when the first blow word appears. Blow words in `#shout` (`POW! WHAM! BAM! OOF! CRACK!`, `BLOCKED!`, last blow `MURKED HIM!` or `LOST THE BRAWL!`): centered, bottom edge above both heads, placed by `brawlShoutPos` (line 4297) at `max((phone 150, PC 58) + burstHeight, min(headsY - 8, 0.46 x H))`. No card, no meters.
- Each blow: mitt pop plus low thump, shake 0.3 + 0.17 per hit, rumble, flash 0.25 (0.6 on the last), a spark burst at (0, 1.35, -17.8), buzz (line 4306).
- Result: 50/50 who wins (line 4287). Win: `WON THE BRAWL!` and ratings up. Loss: `LOST THE BRAWL!` with ratings down (60%) or no change (40%) (line 4310). Then the same shot C trip to first, 3.2 s.
- When the player is pitching and drills a Kraken (lines 1989-1991): same fall and get-up clips, but the picture stays on the pitching camera, the call is `PLUNKED HIM!`, and a brawl (first of the game always, then 30%) starts 1.35 s later with these same E, F, G cameras. Not walked through further here.

## 7. Skips and totals

- A tap (anywhere on a phone, line 5432; swing key on PC) skips one shot at a time (lines 5335-5337): during B it jumps straight to the result and shot C (or to the charge if a brawl was rolled); during the brawl to its end (the winner was already decided); during C to the end.
- Totals from the plunk (my math):

| Path | To the end of the trip to first | To the next pitch leaving the hand |
|---|---|---|
| No brawl, no taps | 4.25 + 3.2 = **7.45** | + 0.5 result + 3.4 walk-up + 1.5 set + 1.0 windup = **13.85** (walk-ups off: + 0.5 + 2.9 + 1.0 = **11.85**) |
| Brawl, no taps | 5.0 + 7.26 or 7.48 + 3.2 = **15.46 or 15.68** | **21.86 or 22.08** (walk-ups off: 19.86 or 20.08) |
| Tapping through (2 taps, 3 with a brawl) | about 0 | 0.5 + the next hitter's walk-up and windup |

  Numbers used: `HB1 = 3.0`, `HBD = 5.0` (4272), `HBR = 3.2` (4337), `afterPA(.5)` (4489), `WALK.dur = 3.4` (4028), ready 1.5 after a walk-up (4110), `PACE.newBatter = 2.9` (3714), windup 1.0 (6681).

## 8. Not confirmed

- **Nothing was viewed in a running game.** No stills were taken; every framing statement is from the formulas.
- The batter's exact box position and hips height: his x is computed per model (between -1.5 and -0.5 for a righty, line 5784), so the worked camera positions in section 1 are estimates.
- Whether the cut to shot B lands on the same frame as the plunk or one frame later (depends on the order of the state step and the camera update in the frame loop; not traced).
- `FX` (the effects strength multiplier on shake and flash) was not looked up.
- `x_stumble`'s length is not in `port/data/ASSETS.md`.
- Whether the next hitter's walk-up can be tapped away was not checked, so the tapped-through total is left open.
- The first-time trophy plate replacing the PLUNKED! call: read from `pop` (lines 3729-3731), exact conditions not traced.
- **Things in the code that look off, for the web session to judge:**
  1. The comment on line 4722 says "at most twice a game"; the code allows a third (`(S.hbpN||0) < 3`).
  2. `S.hbpN` is only ever written in `hbpStart`; I found no reset in `newGame`. If that is right, "the first hit-by-pitch of every game is a brawl", the forced plunk after the first homer and the cap all count per page load, not per game.
  3. With no brawl he jumps from the plate to halfway down the line at the cut (section 4). The comment only describes the after-brawl case.
  4. SHOOK IT OFF (no harm done) still limps, stumbles or crawls.
