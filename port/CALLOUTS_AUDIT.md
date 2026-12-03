# Callout audit: Moonshot Mayhem web build (BUILD 1062, `index.html`)

Read from the code, not from play. Line numbers are lines of `index.html`. Words are copied character for character; `<…>` marks a value filled in at run time. The middle dot is `·` (U+00B7).

## Counts

- `pop(` call sites: 77 (plus the definition at line 3724). 75 are real play; 2 are test-only (line 5613 replays any callout from the test menu, line 7352 is a debug hook).
- `timing(` call sites: 45 (plus the definition at line 3870); 4 are test-menu only (5563, 5614, 5615, 5617).
- Part B has 192 rows (families) under 12 headings; part C has the distinct strings and templates.

## A. The mechanics

### A.1 `pop(t, s, cls, long)`, lines 3724 to 3733

The big callout. One element, `#pop`, with two lines inside: `.t` (main) and `.s` (second line, a dark pill; hidden when empty, line 455).

- **`t`**: the main line. If it is wider than 90% of the HUD it is shrunk to fit (line 3732): no callout ever runs off the edge.
- **`s`**: the second line. Empty string = no pill.
- **`cls`**: class names, set on `#pop` after `go`. Exactly these occur as arguments in the code:
  - `''` (no class): yellow `#ffe53b` (line 451).
  - `'hot'`: orange `#ff8a2e` (452). A hot call that is not `sharp` or `logo` also sits 2vh lower when no close-up, walk-up or mound view is on (483).
  - `'cool'`: ice blue `#7fe6ff` (453).
  - `'plain'`: white, no glow (446). Used for FOUL, WHIFF!, BALL, STRIKE, WALK.
  - `'sharp'` (as `' sharp'` or `'hot sharp'`, line 5049): .8 s, higher (top 8.5%, 17.5% on phones), smaller letters (482).
  - `'sharp grn'` (lines 1797, 1813): sharp, and green `#39ff6a` (483).
  - `'perf'` (as `' perf'` or `'hot perf'`, line 5048): PERFECT! sits higher (top 8%, 16.5% on phones).
  - `'logo'` (lines 4640, 5079): PLAY BALL! and WALK-OFF!: volt yellow, turned −4°, own position (13% / 16% phones; 10% / 20% during a walk-up, line 651). With `s === 'MOONSHOT MAYHEM'` the second line is replaced by the game's logo drawing (3733). A `logo` call is never replaced by a badge plate.
  - `'hot pod'` (line 4495): PITCHER OVERDRIVE!: hot, smaller letters (445).
  - `'sup'`, `'sdn'`, `'sup sn'` (lines 4283, 4326 to 4328): the hit-by-pitch results. `sup` green, `sdn` red, `sup sn` yellow; one size, no wrap, second line in an outlined pill of the same color (475 to 479).
  - `bdgp` is NOT an argument: it is the style a badge plate uses when it stands in for the callout (467 to 473). `od*` is not an argument either: while an Overdrive homer is live the HUD gets class `odhr` and every callout and shout burns Overdrive blue (line 522, set at 2070).
  - Only in the test-menu table (line 5554), never passed in play: none beyond the above.
- **`long`**: `true` adds class `long`: 3.2 s instead of 1.5 s.
- **How long**: `#pop.go{animation:slam 1.5s}`, `.sharp` .8 s, `.long` 3.2 s (lines 482, 483). The code's own clocks for "a callout is up" are 1,700 ms and 3,300 ms for long (lines 3729, 3733); there is no separate clock for sharp.
- **The slam** (keyframes at 484): in from 2.6× and −4° to full size by 9%, a small bounce (.94 → 1.04 → 1) by 20%, holds at −2° until 80%, fades out to 1.08× by 100%. Reduced-motion setting: ease-out instead of the overshoot (1055).
- **Where it sits**: across the screen, top 12.5% (line 223). On phones 21.5% (line 300 comes after and beats the 15% at 224); 16% in short landscape (1076). Special places:
  - Close-up cuts (`#hud.pcut`, set every frame a close-up camera is on, line 2105): the call moves to the gap above the man's head; base rule bottom 3%, narrower, smaller (292 to 295).
  - Hit by pitch (`hbps`, state `hbp`): placed under the man on the ground by `hbpPop` (1476).
  - Taking his base after a hit by pitch (`hbr`): top 22% (26% phones), bigger (458).
  - Events (`qs`, state `qte`): wider, bigger letters (297).
  - Walk-up (`wk`): top 9% (15% phones), smaller (653).
  - Pitching on a phone or narrow view: top 27%, small (596).
- **What a new pop does**: it replaces whatever pop is up (the class is wiped and the animation restarts). It re-places the read-out line (`timPlace(true)`): the read-out goes under the lowest callout, and if a later callout lands on it the read-out is taken off for good (lines 1516 to 1519).
- **Badge plates** (`badge(id)` queues, `bdgShow` shows `#bdg` for 3.1 s): a callout and a plate never share the screen.
  - A plate that is up when a pop arrives is taken down. It comes back once, afterwards, only if it had been up under 1.1 s (3729).
  - If a badge was earned within 80 ms before the pop (and the pop is not `logo`), **the plate is the call**: the proudest fresh badge (order at line 3730: slam, b2b, five, hr500, rev, earth, sat, lamp, pole, board, eye, aura, duel, showboat, charge, juicehr, ambush, odhr, hr450, hr, walkoff, jump, brawl, send, heater, ten, win, wore, hit) is shown as the lead plate and the pop's own words are **not shown at all** (3731). So the first WENT YARD, the first WORE IT, the first WHEELS and so on replace GONE!, PLUNKED!, SAFE! with the plate.
- **NOW BATTING waits for it** (3733): the banner's entrance is delayed by 1,700 ms (3,300 long). At the walk-up the wait is capped at 650 ms; if the pop still has time left then, the pop is taken down (4106).
- **What clears it** (every place `#pop` is wiped):
  - It runs out (opacity 0 at the end of the animation).
  - A new pop, or a badge plate taking its place (3731).
  - 650 ms into the next walk-up, if still up (4106).
  - The end of any close-up cut (`pcut` goes off): "the call is never carried over the cut" (2105).
  - Back to the mound after a play while you pitch, `pdBack` (2026).
  - A make-the-play showdown starts, `cqStart` (1968): pop, read-out and plate all cleared.
  - An event: `qteStart` puts its own heads-up call up (4421), and that is wiped when the heads-up ends and the inputs appear (4463). The steal clears it just before HE'S GOING! (4394).
  - LOCKED IN! over his head (`shoutLk`, 3823), MOONWALK! (4175), each brawl shout (4297).
  - The pitcher's Overdrive scene ends (6697).
  - Back to the menu (5471).
  - NOT cleared by `toReady` and not by a tap or skip as such: a skip clears it only through one of the above (the walk-up, a cut ending).

### A.2 `timing(text, color, len, big)`, line 3870, and `timeBar`, line 3863

The small read-out line `#tim` (top 60%; 41% on phones; 13% / 19% while the no-doubter camera is on; beside the zone when pitching on a phone, line 550).

- `text`, `color` as given. `len` is only stored as `data-l`: on phones 4 = 25 px, 1 = 14 px, anything else 18 px (line 202). At contact `len` is the contact level 1 to 4.
- `big` adds class `big`: bigger and forced gold `#ffd23b` (488). Only TOO EARLY! / TOO LATE!.
- Lifetime: 1.5 s (`tim` keyframes: fully up until 84%, then fades); 1.6 s on phones; 1.0 s with class `qk` (a grounder or low liner, set at 5039); while you pitch (state `pduel`) 2.6 s, and 3.4 s when `len` is 4 (488).
- Not shown at all while a make-the-play showdown is on (`CQ.on`).
- `timeBar(x, pw, jt, perfect, sk, rocket)` draws `#tbar`: EARLY … LATE with the green CONTACT band, the narrower red POWER band, gold Juice ends, a white target and your marker (green, red if it missed the window). 1.7 s (1.0 s with `qk`). Caption `#tpt` = pitch name and speed. `lateBar` (3869) pins the marker at the LATE end for a swing after the ball is caught. While you pitch, the same bar shows the hitter's swing with a BATTER · … caption (1993).
- Families: contact read-out, miss read-out, takes, Juice pitch, mound release and power, mound results, hitter-reading lines, modes scoring, a few notices (camera, goal, hit and run). All listed in B.
- Cleared by `timClear()` (4092): at the start of every walk-up (4093) and when a new hitter first stands in (`toReady`, 4257). Also by `cqStart`, by the menu, and for good when a callout lands on top of it (1519).

### A.3 Other on-screen call elements

| Element | What it is | Where | Lifetime |
|---|---|---|---|
| `#shout` (1157) | The shout over a player's head: homer shouts at the plate, shouts on the bag, hot-streak calls, LOCKED IN!, MOONWALK!, brawl bursts | Projected over the man (never off the edge; centered on phones); brawl: a comic burst above both men | `shoutIn` 1.5 s (439); LOCKED IN! stays up while he burns (305) |
| `#hopc` (1157) | MOON HOP! | Just above the ball | 1.25 s |
| `#orbc` (1169) | YOU HIT IT INTO ORBIT! | Top 8% (12.5% phones) | While the round-the-Moon show runs |
| `#dft` (made at 1490) | The tape measure: feet counting up | Above the ball on the trail camera | While that camera is on the ball |
| `#hrft` (1095, 7256) | `<ft> FT` over a homer on other cameras | At the ball | 1.9 s |
| `#pmk` (1095, 6821) | `<mph> MPH` / pitch name where a taken or missed pitch crossed | Beside the echo ball | 1.7 s (`PMK_T`) |
| `#nowbat` (1110) | NOW BATTING | Above the walk-up card | Walk-up; waits for the pop (A.1) |
| `#bdg` (1170) | Badge plate: ACHIEVEMENT UNLOCKED / name / how | Top | 3.1 s; 1.6 s in a brawl |
| `#podtag` (1174) | PITCHER / OVERDRIVE ACTIVE, or SHOWDOWN! | Over the pitcher's head (found from his joints) | While his Overdrive is live |
| `#duel` (1175) | BATTER / PITCHER halves, OVERDRIVE SHOWDOWN | Full screen | 1.9 s |
| `#podx` (1103) | One-time explainers (`infoOnce`, 4513) with GOT IT | Card | Until dismissed; stops the game |
| `#goal` (1176) | GOAL: … | Top center | Whole game |
| `#dgoal` (1157) | Mode banner (DAILY / WEEKLY / DERBY / PRACTICE / Gauntlet round) | Under the top bar | Whole mode |
| `#shotg` (1095) | Gauntlet call picture (little field, arrow, words) | Over the pitcher | While a pitch is due |
| `#gobtn`, `#gostay`, `#stealbtn` (1171) | GO?, NO, STAY, STEAL offers | Buttons | Offer window |
| `#qte` / `#qtt` (1172) | Event panel title, arrows / bar / needle | Center | While inputs are up |
| `#pdhint` (1109) | Mound hint line | Under the mound controls | While aiming |
| `#odh` (1168) | TAP IT! ▼ | Over the JUICE button (phones) | While the Overdrive hold lasts |
| `#jtoast` (1130) | JUICE READY! / tap it, then swing | Over the JUICE button | Never switched on by the code now |
| `#tags` (1158) | Fielder name tags | Over each fielder | While the ball is live |
| `#statfx` (1166) | ▲ / ▼ arrows raining at the screen edges | Edges | With the hit-by-pitch result |
| `#pdask` (1105) | CHANGE SIDES? / LET ME PITCH / KEEP HITTING | Dialog | Until answered |

Not covered here: the scoreboard in the park (`scoreboard(...)`, drawn in the world), the ribbon boards, the end-of-game screen, menus, the tutorial steps and tips, and badge names. They are in STRINGS.md.


## B. The table

Columns: **Class** is the third argument of `pop` (or the element for things that are not a `pop`). **Lifetime** for a pop is the CSS animation: 1.5 s, `sharp` .8 s, long 3.2 s. **Replaces / yields to** and **Cleared by**: `std` means the standard rules in A.1 (a new pop replaces the one that is up; a fresh badge plate takes its place; cleared by the list in A.1). For read-out lines (`timing`) `std` means A.2.


### Hitting results

| Family | Exact words (main line / second line) | Trigger | Class | Long? | Lifetime | Replaces / yields to | Cleared by | Line |
|---|---|---|---|---|---|---|---|---|
| Called strike one / two | `STRIKE ONE!` ; `STRIKE TWO!` / `<balls>-<strikes>` | You take a pitch in the zone, not strike three | plain | no | 1.5 s | std | std | 5126 |
| Swing and miss, strike one / two | `WHIFF!` / `STRIKE ONE · <balls>-<strikes>` ; `STRIKE TWO · <balls>-<strikes>` | You swing and miss, not strike three | plain | no | 1.5 s | std | std | 5126 |
| Strikeout (you) | `STRUCK OUT` / `CAUGHT LOOKING` ; `SWINGING` | Strike three on your hitter | cool | no | 1.5 s | std | std; the strikeout sulk scene follows | 5121 |
| Ball | `BALL ONE` ; `BALL TWO` ; `BALL THREE` / `<balls>-<strikes>` | You take a pitch off the plate, not ball four | plain | no | 1.5 s | std | std | 6730 |
| Walk (you) | `WALK` / `+1 RUN` ; `TAKE YOUR BASE` | Ball four (+1 RUN when it forces a run in) | plain | no | 1.5 s | std | std | 6729 |
| Foul | `FOUL` / `<balls>-<strikes>` ; `STRIKE ONE · <balls>-<strikes>` ; `STRIKE TWO · <balls>-<strikes>` | Foul ball (the strike words only when it added a strike) | plain | no | 1.5 s | std | std | 5136 |
| Hard contact, quick call (line drive, launch under 16°) | `ROPED!` ; `SCORCHED!` ; `LASER!` ; `FROZEN ROPE!` ; `STUNG IT!` ; `STROKED!` ; `LINEA!` | Ball in play at 95+ mph on a Juice swing, or a power swing with quality over .75 (but not the crushed tier below); picked at random, never the same slot twice running | sharp (hot sharp on a Juice swing) | no | 0.8 s | std; skipped if the no-doubter camera took the swing, or if a feature word (next rows) was promoted | std | 5049 |
| Hard contact, quick call (in the air, launch 16°+) | `DRIVEN!` ; `WELL STRUCK!` ; `JUMPED ON IT!` ; `STUNG IT!` ; `CRANKED!` ; `STROKED!` ; `BELTED!` | Same rule as the row above, launch 16° or higher | sharp (hot sharp on a Juice swing) | no | 0.8 s | same as above | std | 5049 |
| Crushed (power swing, quality over .82) | `CRUSHED!` ; `SMOKED!` ; `TATTOOED!` ; `OBLITERATED!` ; `MASHED!` ; `GOT ALL OF IT!` ; `TORCHED!` ; `SAT ON IT!` | Power swing squared up (q > .82), not a foul. SAT ON IT! is added to the list twice, only when the pitch was not a FASTBALL. Never the same slot twice running | '' (hot on a Juice swing) | no | 1.5 s | std; skipped when a feature word was promoted or the no-doubter camera is on | std | 5050 |
| Feature word promoted to the big call | `TOMAHAWKED!` ; `TURNED ON!` ; `PERFECT!` | TOMAHAWKED! = high pitch (top of zone −.2 or higher) hit at launch −6° to 15°, 44 m/s+; TURNED ON! = inside pitch pulled 14°+ at 40 m/s+, launch over 6°, quality over .68; PERFECT! = on time AND squared up AND not chasing, and promoted only on a homer or a crushed power swing. Never on a foul | '' or hot; PERFECT! also gets `perf` (sits higher: 8% / 16.5% on phones) | no | 1.5 s | takes the place of the random CRUSHED!/ROPED! word; the read-out line then shows the plain timing detail | std | 5048 |
| Read-out at contact (timing line `#tim`) | `<TIMING> · <CONTACT>` ; `TOMAHAWKED!` ; `TURNED ON!` ; `PERFECT!` ; `CHASED!` / `TIMING = ON TIME / EARLY / A HAIR EARLY / LATE / A HAIR LATE` ; `CONTACT = SQUARED UP / BACKSPUN IT / TOPSPUN IT / GOT UNDER IT / GOT ON TOP OF IT / GOOD WOOD / CUE SHOT / OFF THE END / JAMMED` | Every ball you put the bat on. Order: if a feature word was promoted to the big call, the plain `<TIMING> · <CONTACT>`; else TOMAHAWKED! / TURNED ON! / PERFECT! (on time, squared up, not a pop-up) / CHASED! (pitch well off the plate) / `<TIMING> · <CONTACT>`. Colors: PERFECT yellow #ffe53b, tomahawk/turn orange #ff8a2e, CHASED red #ff4d2e, weak grey #9aa3c7, else white #f2f5ff | `timing` line (size from contact level 1 to 4) | - | 1.5 s (1.6 s phone; 1.0 s on a grounder or low liner, class qk) | replaces the last read-out; taken off for good if a callout lands on it | timClear at walk-up start and when a new hitter stands in | 5035 |
| Swing and miss read-out | `TOO EARLY!` ; `TOO LATE!` ; `WAY EARLY` ; `WAY LATE` ; `BALL OUTSIDE THE RED CORE` ; `BALL OUTSIDE THE GREEN RING` | Swing that misses. TOO EARLY!/TOO LATE! (bigger, class big) = ring was on the ball, only timing was off; WAY EARLY/WAY LATE = timing off and ring off; BALL OUTSIDE THE … = on time, ring not on the ball (RED CORE for power, GREEN RING for contact) | `timing` line (big for TOO EARLY!/TOO LATE!) | - | 1.5 s (1.6 s phone) | as above | as above | 4928 |
| Swing after the ball is in the mitt | `WAY LATE` | A swing that comes after the pitch is already caught (three call sites) | `timing` line | - | 1.5 s (1.6 s phone) | as above | as above | 5349, 5351, 6706 |
| Good take | `GOOD EYE!` / `GOOD EYE! · +JUICE` | A ball taken (the +JUICE form when the take added a bar) | `timing` line | - | 1.5 s (1.6 s phone) | as above | as above | 6728 |
| Juice pitch thrown at you | `JUICE PITCH! · <pitch name>` | The pitcher throws a Juice pitch and you did not take a real swing at it | `timing` line | - | 1.5 s (1.6 s phone) | as above | as above | 4684 |
| Pitch tipped | `HE SEES IT COMING` | The tip marker is shown for this pitch (once per pitch) | `timing` line | - | 1.5 s (1.6 s phone) | as above | as above | 4235 |
| Hit-info card quality word (`#hq`) | `POPPED UP` ; `CHASED` ; `TIPPED` ; `WEAK` ; `OKAY` ; `SOLID` ; `BARRELED` / `on phones: `<word> · <mph> MPH`` | Every ball put in play; the card also shows EXIT VELO, LAUNCH, DISTANCE, TIMING, CONTACT | hitinfo | - | until the next hitter is ready (toReady hides it) | - | toReady | 5022 |
| Timing bar caption (`#tpt`) | `<pitch name> · <mph> MPH` ; `JUICE PITCH · <pitch name> · <mph> MPH` | Every swing: the EARLY … LATE bar with the pitch named under it | `#tbar` | - | 1.7 s (1.0 s with qk) | - | timClear | 3863 |
| Last pitch marker (`#pmk`) | `<mph> MPH` / `<pitch name>` | A pitch you did not put in play: where it crossed, beside the echo ball (blue when it was a Juice pitch) | `#pmk` | - | PMK_T seconds, or until the next wind-up | - | next wind-up, state change, pitching half | 6821 |

### Balls in play and outs

| Family | Exact words (main line / second line) | Trigger | Class | Long? | Lifetime | Replaces / yields to | Cleared by | Line |
|---|---|---|---|---|---|---|---|---|
| Out (you batting) | `DOUBLE PLAY!` ; `WHAT A CATCH!` ; `ROBBED!` ; `CAN OF CORN!` ; `OUT!` / `TWO FOR ONE (double play)` ; `<LABEL>` ; `<LABEL> · RUNNER MOVES UP` ; `LABEL = FLY OUT / POP OUT / LINE OUT / GROUND OUT / FOUL OUT / DIVING CATCH / ROBBED AT THE WALL / SNAGGED BY THE PITCHER` | An out on a ball in play. Order: double play; diving catch; caught in the air on a ball hit with quality over .7 (ROBBED!); fielder camped under a FLY OUT / POP OUT for 1.2 s+ (CAN OF CORN!); else OUT!. RUNNER MOVES UP on a hit-and-run ground out. On a grounder with a throw the call waits until the throw reaches the bag | cool | no | 1.5 s | std | std | 5146 |
| Comebacker with a double play on | `COMEBACKER!` / `THE PITCHER HAS IT · GOING FOR TWO` | Ground ball back to the pitcher that becomes the double-play event | cool | no | 1.5 s | std | replaced by BREAK UP THE PLAY! when the event starts | 5151 |
| Base hit | `RIPPED!` ; `SINGLE!` ; `DOUBLE!` ; `TRIPLE!` / `parts joined by " · ": [SINGLE / DOUBLE / TRIPLE (only under RIPPED!)] [+<n> RUN / +<n> RUNS] [<TAG>]` ; `TAG = the flight's own tag (BLOOP / CHOPPER / LOW-GRAVITY POCKET / BACKSPIN CARRY / TAPE-MEASURE SHOT / MOONSHOT / MOON HOP! / OFF THE BAG / OFF THE ARCADE / OFF THE PORCH / OFF THE LIGHT TOWER / ERROR · OFF THE PITCHER / ERROR · ATE HIM UP / ERROR · LOST IT IN THE LIGHTS / ERROR · MISJUDGED IT / ERROR · OFF HIS CHEST / ERROR · CLANKED IT), else GROUND-RULE DOUBLE, else BEAT THE THROW (infield hit), else OFF THE WALL` | A hit that is not a homer (not shown in the Gauntlet or the Derby). RIPPED! leads 6 times in 10 when squared up (q ≥ .85), not an infield hit or ground-rule double | '' (yellow) | no | 1.5 s | std | std | 5186 |
| Infield hit, the race to first | `SAFE!` / `BEAT THE THROW` ; `+<n> RUN · BEAT THE THROW` ; `+<n> RUNS · BEAT THE THROW` | Infield hit shown as a race: nothing is called until the throw reaches the bag | '' (yellow) | yes | 3.2 s | std | std | 4254 |
| Bad hop over the ball (`#hopc`) | `MOON HOP!` | The ball takes the wicked hop; rides just above the ball | `#hopc` | - | 1.25 s | - | runs out | 6766 |
| Ball off the ironwork | `OFF THE IRONWORK!` | A batted ball hits a stadium prop (outside the Derby) | `timing` line | - | 1.5 s (1.6 s phone) | std | std | 4567 |
| Fielder name tags (`#tags`) | `<fielder name>` | While a ball is in play (not a homer, not a cut scene): a tag over each fielder, the man making the play highlighted | `#tags` | - | while the ball is live | - | play ends | 3366 |

### Home runs and shows

| Family | Exact words (main line / second line) | Trigger | Class | Long? | Lifetime | Replaces / yields to | Cleared by | Line |
|---|---|---|---|---|---|---|---|---|
| Going, going (before it clears the wall) | `OUTTA HERE!` | A homer, .9 s before it clears the fence, you batting | hot | no | 1.5 s | std | std | 6779 |
| Homer result | `GONE!` ; `GRAND SLAM!` / `<ft> FT · +<n> RUN` ; `<ft> FT · +<n> RUNS` ; `PROJECTED <ft> FT · +<n> RUNS` ; `… · <TAG> (TAG = OFF THE FOUL POLE / OFF THE TOP OF THE WALL / OFF THE LIGHT TOWER / BACKSPIN CARRY / TAPE-MEASURE SHOT / MOONSHOT / LOW-GRAVITY POCKET)` | The homer lands. GRAND SLAM! when four score. PROJECTED when it hit the scoreboard or the pole (not an orbit shot). A first-time badge plate (WENT YARD, TAPE MEASURE, 5 HUNNID, GRAND SALAMI …) usually goes up instead of these words | hot | yes | 3.2 s | std | std | 5172 |
| No-doubter (camera stays on the hitter) | `NO DOUBTER!` ; `SEE YA!` ; `CRANKED!` ; `ABSOLUTE TANK!` ; `MOONSHOT!` ; `ABSOLUTE NUKE!` ; `ABSOLUTE BOMB!` ; `LIFT OFF!` ; `PIMPED IT!` ; `GONE FOREVER!` ; `GET OUTTA HERE, BALL!` ; `WHAT A SHOT!` ; `DINGER!` ; `ADIOS PELOTA!` ; `PLAKATA!` ; `BARRELED!` ; `BACKSPIN ROCKET!` ; `BACKSPIN LASER!` ; `BACKSPIN MISSILE!` | A homer picked for the admire / show camera. 75% of the time a promoted feature word (TOMAHAWKED! / TURNED ON! / PERFECT!) is used instead when there is one; else one of these at random (PIMPED IT! is in the list twice), never the same as the last no-doubter. PIMPED IT! waits 1 s so the bat flip is seen first | '' (hot on a Juice swing) | no | 1.5 s | std | std | 5047 |
| Off the light tower | `OFF THE LIGHT TOWER!` | A homer that hits a light tower in flight | hot | no | 1.5 s | std | std | 6754 |
| Off the foul pole | `OFF THE POLE!` / `FAIR BALL · HOME RUN` | A homer off the pole or its screen | hot | no | 1.5 s | std | std | 6755 |
| Off the batter's eye | `OFF THE BATTER'S EYE!` | A homer that hits the batter's eye | hot | no | 1.5 s | std | std | 6763 |
| Off the scoreboard | `SCOREBOARD!` | A homer that passes through the scoreboard box (skipped 92% of the time when the last show was also the scoreboard) | hot | no | 1.5 s | std | std | 6806 |
| Orbit shot leaves | `LEFT ORBIT!` / `NEXT STOP: EARTH` | An orbit shot (not the round-the-Moon, lamp, saucer or satellite versions) 1.1 s in | cool | yes | 3.2 s | std | std | 6742 |
| Satellite shot on its way | `WAY UP THERE!` | The satellite show, 1.1 s in | cool | no | 1.5 s | std | std | 6742 |
| Satellite hit | `DIRECT HIT!` | 3.1 s into the satellite show | hot | no | 1.5 s | std | std | 6777 |
| Flying saucer | `ABDUCTED!` / `YOU CAUSED AN ALIEN INVASION` | 3.1 s into the saucer show | cool | yes | 3.2 s | std | std | 6777 |
| Light tower smashed (orbit show) | `LIGHTS OUT!` | 1.9 s into the lamp show | hot | no | 1.5 s | std | std | 6776 |
| Light tower smashed (lampSmash) | `LIGHTS OUT!` / `BROKE THE TOWER` | A tower lamp is broken by a ball | hot | yes | 3.2 s | std | std | 3564 |
| Apollo site | `THE EAGLE HAS LANDED` / `<ft> FT · TRANQUILITY BASE` | The Overdrive moonshot comes down on the Apollo site | hot | yes | 3.2 s | std | std | 2242 |
| Round the Moon (`#orbc`) | `YOU HIT IT INTO ORBIT!` | The round-the-Moon show: everything else on the HUD is hidden except this and a badge plate | `#orbc` | - | while the orbit show runs (hud class rv) | hides the whole HUD | show ends | 1169 |
| Shout at the plate after a homer (`#shout`) | `GRAND SALAMI!` ; `OPPO TACO!` ; `PIMPED IT!` ; `STUNT ON 'EM!` ; `FLEX ON 'EM!` ; `SEE YA!` ; `YOU WENT YARD!` ; `BIG FLY!` ; `TATER!` ; `GOT ALL OF IT!` ; `NO DOUBTER!` ; `TOUCH 'EM ALL!` ; `ABSOLUTE TANK!` ; `GONE FOREVER!` ; `DINGER!` ; `ADIOS PELOTA!` ; `PLAKATA!` ; `BARRELED!` ; `SAYONARA!` ; `HASTA LA VISTA!` ; `SMELL YA!` ; `GET OFF ME, BALL!` ; `NUKED!` ; `SMELL YA, BALL!` ; `YOU WENT YA YA!` ; `YEETED!` ; `GO, BALL!` ; `GET OUT, BALL!` ; `BEAST MODE!` | When the trot reaches the plate (the cut). GRAND SALAMI! on 4 RBI; else OPPO TACO! 85% on an opposite-field homer (not twice running); else on 3+ hits in a row a hot-streak call half the time (see Juice section); else one of the list (PIMPED IT!, STUNT ON 'EM!, FLEX ON 'EM! are in it twice), never the same twice running, and not PIMPED IT! if the pop already said it | `#shout` | - | 1.5 s | the read-out line gives way to it | trot / celebration ends | 3833 |
| Moonwalk home (`#shout`) | `MOONWALK!` | The trot ends in the moonwalk; the callout on screen is cleared for it | `#shout` | - | 1.5 s | clears the pop | runs out | 4175 |
| Tape measure on the trail camera (`#dft`) | `<ft> FT (counting up)` | On the camera that rides behind a homer: big number above the ball, white → yellow 410 → orange 470 → red 530 → dark red 1,134; fire and shake from 530; shows the final called distance the moment it lands | `#dft` | - | while the trail camera is on the ball | - | flight ends, pause | 1489 |
| Distance over the ball on other cameras (`#hrft`) | `<ft> FT` | A homer not on the trail camera and not a show shot, set when hrFtShow is called | `#hrft` | - | 1.9 s (fades after 1.5 s), only while state is flight | - | cut away from the ball | 7256 |

### Baserunning and offers (GO/STAY, steal, tag up)

| Family | Exact words (main line / second line) | Trigger | Class | Long? | Lifetime | Replaces / yields to | Cleared by | Line |
|---|---|---|---|---|---|---|---|---|
| GO offer button (`#gobtn`) | `SEND HIM TO THIRD?` ; `SEND HIM HOME?` ; `GO FOR TWO?` ; `GO FOR THREE?` ; `TAG UP?` / `<pc>% SAFE · GOOD ODDS` ; `<pc>% SAFE · TOSS-UP` ; `<pc>% SAFE · LONG SHOT` | After a hit or deep fly that leaves a runner a base to take. Odds line: 70%+ GOOD ODDS (green), 45%+ TOSS-UP (yellow), else LONG SHOT (red); pc is rounded to 5 | button | - | 1.7 s (2.6 s for a player who has never taken one); no answer = stay | the outfielder holds the ball while it is up | tap, NO, STAY, or time | 4374, 4384 |
| Stay button (`#gostay`) | `NO, STAY` | Beside the GO button | button | - | same as GO | - | same | 1171 |
| Steal button (`#stealbtn`) | `STEAL 2ND?` ; `STEAL 3RD?` ; `GOING!` | Man on first with second open, or on second with third open, under two out, while the pitcher gets set. GOING! once armed (tap again to call it off) | button | - | while the offer holds | - | pitch result, foul, new hitter | 4391 |
| Steal, runner breaks | `HE'S GOING!` | The pitch was not put in play with the steal armed: cut to the runner, then the catcher | hot | no | 1.5 s | clears the pop first | cleared when the heads-up ends | 4394 |
| Hit and run | `HIT AND RUN!` | The steal was armed and the batter put it in play | `timing` line | - | 1.5 s (1.6 s phone) | std | std | 5008 |
| Shout on the bag after a hit (`#shout`), first | `YESSIR!` ; `BEAST MODE!` ; `LET'S GO!!` ; `LET'S GOOO!` ; `HEATING UP!` ; `YOU'RE SEEING IT!` ; `YOU'RE TEEING OFF!` | The celebration on the bag (celly2), from .2 s in. On 3+ hits in a row a hot-streak call instead | `#shout` | - | 1.5 s | std | scene ends | 3843 |
| Shout on the bag after a hit (`#shout`), second | `+<n> RBI!` ; `TWO BAGS!` ; `THREE BAGS!` ; `KEEP IT ROLLING!` ; `TWO BAGGER!` | Second half of the same celebration, in blue (class b). +<n> RBI! when runs scored; TWO BAGS! becomes THREE BAGS! on a triple | `#shout` | - | 1.5 s | std | scene ends | 3845 |

### Events/QTEs (both sides)

| Family | Exact words (main line / second line) | Trigger | Class | Long? | Lifetime | Replaces / yields to | Cleared by | Line |
|---|---|---|---|---|---|---|---|---|
| Your runner, `plate`: heads-up | `HE'S COMING HOME!` | Event `plate` starts (title on the input panel: BEAT THE THROW!) | '' | no | 1.5 s | replaces the play call | cleared when the heads-up ends and the inputs come up (1.15 s) | 4348, 4421 |
| Your runner, `plate`: won | `SAFE!` / `+1 JUICE` ; `PERFECT JUMP · +2 JUICE` ; `PERFECT JUMP` | You win the showdown at the bag. +1 JUICE (or PERFECT JUMP · +2 JUICE on gold) is left off when the bar is already full (PERFECT JUMP alone on gold) | hot | yes | 3.2 s | std | std | 4348, 4481 |
| Your runner, `plate`: lost | `OUT!` | You lose it: tagged out | cool | yes | 3.2 s | std | std | 4348, 4482 |
| Your runner, `dp`: heads-up | `BREAK UP THE PLAY!` | Event `dp` starts (title on the input panel: TAKE-OUT KICK) | '' | no | 1.5 s | replaces the play call | cleared when the heads-up ends and the inputs come up (1.15 s) | 4349, 4421 |
| Your runner, `dp`: won | `BROKE IT UP!` / `NO DOUBLE PLAY · SAFE AT FIRST · +1 JUICE` ; `NO DOUBLE PLAY · SAFE AT FIRST · PERFECT JUMP · +2 JUICE` ; `NO DOUBLE PLAY · SAFE AT FIRST · PERFECT JUMP` ; `NO DOUBLE PLAY · SAFE AT FIRST` | You win the showdown at the bag. +1 JUICE (or PERFECT JUMP · +2 JUICE on gold) is left off when the bar is already full (PERFECT JUMP alone on gold) | hot | yes | 3.2 s | std | std | 4349, 4481 |
| Your runner, `dp`: lost | `DOUBLE PLAY!` / `TWO FOR ONE` | You lose it: tagged out | cool | yes | 3.2 s | std | std | 4349, 4482 |
| Your runner, `stretch2`: heads-up | `HE'S GOING FOR TWO!` | Event `stretch2` starts (title on the input panel: GOING FOR TWO) | '' | no | 1.5 s | replaces the play call | cleared when the heads-up ends and the inputs come up (1.15 s) | 4350, 4421 |
| Your runner, `stretch2`: won | `SAFE!` / `+1 JUICE` ; `PERFECT JUMP · +2 JUICE` ; `PERFECT JUMP` | You win the showdown at the bag. +1 JUICE (or PERFECT JUMP · +2 JUICE on gold) is left off when the bar is already full (PERFECT JUMP alone on gold) | hot | yes | 3.2 s | std | std | 4350, 4481 |
| Your runner, `stretch2`: lost | `OUT!` | You lose it: tagged out | cool | yes | 3.2 s | std | std | 4350, 4482 |
| Your runner, `stretch3`: heads-up | `HE'S GOING FOR THREE!` | Event `stretch3` starts (title on the input panel: GOING FOR THREE) | '' | no | 1.5 s | replaces the play call | cleared when the heads-up ends and the inputs come up (1.15 s) | 4351, 4421 |
| Your runner, `stretch3`: won | `SAFE!` / `+1 JUICE` ; `PERFECT JUMP · +2 JUICE` ; `PERFECT JUMP` | You win the showdown at the bag. +1 JUICE (or PERFECT JUMP · +2 JUICE on gold) is left off when the bar is already full (PERFECT JUMP alone on gold) | hot | yes | 3.2 s | std | std | 4351, 4481 |
| Your runner, `stretch3`: lost | `OUT!` | You lose it: tagged out | cool | yes | 3.2 s | std | std | 4351, 4482 |
| Your runner, `adv3`: heads-up | `HE'S GOING TO THIRD!` | Event `adv3` starts (title on the input panel: FIRST TO THIRD) | '' | no | 1.5 s | replaces the play call | cleared when the heads-up ends and the inputs come up (1.15 s) | 4352, 4421 |
| Your runner, `adv3`: won | `SAFE!` / `+1 JUICE` ; `PERFECT JUMP · +2 JUICE` ; `PERFECT JUMP` | You win the showdown at the bag. +1 JUICE (or PERFECT JUMP · +2 JUICE on gold) is left off when the bar is already full (PERFECT JUMP alone on gold) | hot | yes | 3.2 s | std | std | 4352, 4481 |
| Your runner, `adv3`: lost | `OUT!` | You lose it: tagged out | cool | yes | 3.2 s | std | std | 4352, 4482 |
| Your runner, `tag2`: heads-up | `HE'S TAGGING UP!` | Event `tag2` starts (title on the input panel: TAGGING UP) | '' | no | 1.5 s | replaces the play call | cleared when the heads-up ends and the inputs come up (1.15 s) | 4353, 4421 |
| Your runner, `tag2`: won | `SAFE!` / `+1 JUICE` ; `PERFECT JUMP · +2 JUICE` ; `PERFECT JUMP` | You win the showdown at the bag. +1 JUICE (or PERFECT JUMP · +2 JUICE on gold) is left off when the bar is already full (PERFECT JUMP alone on gold) | hot | yes | 3.2 s | std | std | 4353, 4481 |
| Your runner, `tag2`: lost | `OUT!` | You lose it: tagged out | cool | yes | 3.2 s | std | std | 4353, 4482 |
| Your runner, `tag3`: heads-up | `HE'S TAGGING UP!` | Event `tag3` starts (title on the input panel: TAGGING UP) | '' | no | 1.5 s | replaces the play call | cleared when the heads-up ends and the inputs come up (1.15 s) | 4368, 4421 |
| Your runner, `tag3`: won | `SAFE!` / `+1 JUICE` ; `PERFECT JUMP · +2 JUICE` ; `PERFECT JUMP` | You win the showdown at the bag. +1 JUICE (or PERFECT JUMP · +2 JUICE on gold) is left off when the bar is already full (PERFECT JUMP alone on gold) | hot | yes | 3.2 s | std | std | 4368, 4481 |
| Your runner, `tag3`: lost | `OUT!` | You lose it: tagged out | cool | yes | 3.2 s | std | std | 4368, 4482 |
| Your runner, `steal2`: won | `SAFE!` / `STOLEN BASE · +1 JUICE` ; `STOLEN BASE · PERFECT JUMP · +2 JUICE` ; `STOLEN BASE · PERFECT JUMP` ; `STOLEN BASE` | You win the showdown at the bag. +1 JUICE (or PERFECT JUMP · +2 JUICE on gold) is left off when the bar is already full (PERFECT JUMP alone on gold) | hot | yes | 3.2 s | std | std | 4366, 4481 |
| Your runner, `steal2`: lost | `OUT!` / `CAUGHT STEALING` | You lose it: tagged out | cool | yes | 3.2 s | std | std | 4366, 4482 |
| Your runner, `steal3`: won | `SAFE!` / `STOLEN BASE · +1 JUICE` ; `STOLEN BASE · PERFECT JUMP · +2 JUICE` ; `STOLEN BASE · PERFECT JUMP` ; `STOLEN BASE` | You win the showdown at the bag. +1 JUICE (or PERFECT JUMP · +2 JUICE on gold) is left off when the bar is already full (PERFECT JUMP alone on gold) | hot | yes | 3.2 s | std | std | 4367, 4481 |
| Your runner, `steal3`: lost | `OUT!` / `CAUGHT STEALING` | You lose it: tagged out | cool | yes | 3.2 s | std | std | 4367, 4482 |
| Your runner, `beat1`: heads-up | `BEAT IT OUT!` | Routine grounder, bases empty, now and then a race to first (title BEAT IT OUT!, mash only) | '' | no | 1.5 s | replaces the play call | cleared when the heads-up ends | 4359, 4421 |
| Your runner, `beat1`: won | `SAFE!` / `INFIELD SINGLE · +1 JUICE` ; `INFIELD SINGLE` | You beat it out (no +1 JUICE when the bar is full) | hot | yes | 3.2 s | std | std | 4359, 4478 |
| Your runner, `beat1`: lost | `OUT!` / `GROUND OUT` | Thrown out at first | cool | yes | 3.2 s | std | std | 4359, 4478 |
| On defense, `dstretch2`: heads-up | `HE'S GOING FOR TWO!` | Event `dstretch2` starts while you pitch (panel title: THROW HIM OUT! / HOSE HIM! / GUN HIM DOWN!) | '' | no | 1.5 s | replaces the play call | cleared when the heads-up ends (1.15 s; 1.5 s on a steal) | 4355, 4421 |
| On defense, `dstretch2`: won | `GUNNED DOWN!` / `OUT AT SECOND · +1 JUICE` ; `OUT AT SECOND` | You win it: runner out (no +1 JUICE when the bar is full) | cool | yes | 3.2 s | std | std | 4355, 4480 |
| On defense, `dstretch2`: lost | `SAFE!` / `HE TAKES SECOND` | You lose it: he is safe; held .8 s longer | hot | yes | 3.2 s | std | std | 4355, 4479 |
| On defense, `dstretch3`: heads-up | `HE'S GOING FOR THREE!` | Event `dstretch3` starts while you pitch (panel title: THROW HIM OUT! / HOSE HIM! / GUN HIM DOWN!) | '' | no | 1.5 s | replaces the play call | cleared when the heads-up ends (1.15 s; 1.5 s on a steal) | 4357, 4421 |
| On defense, `dstretch3`: won | `GUNNED DOWN!` / `OUT AT THIRD · +1 JUICE` ; `OUT AT THIRD` | You win it: runner out (no +1 JUICE when the bar is full) | cool | yes | 3.2 s | std | std | 4357, 4480 |
| On defense, `dstretch3`: lost | `SAFE!` / `HE TAKES THIRD` | You lose it: he is safe; held .8 s longer | hot | yes | 3.2 s | std | std | 4357, 4479 |
| On defense, `dadv3`: heads-up | `HE'S GOING TO THIRD!` | Event `dadv3` starts while you pitch (panel title: THROW HIM OUT! / HOSE HIM! / GUN HIM DOWN!) | '' | no | 1.5 s | replaces the play call | cleared when the heads-up ends (1.15 s; 1.5 s on a steal) | 4364, 4421 |
| On defense, `dadv3`: won | `GUNNED DOWN!` / `OUT AT THIRD · +1 JUICE` ; `OUT AT THIRD` | You win it: runner out (no +1 JUICE when the bar is full) | cool | yes | 3.2 s | std | std | 4364, 4480 |
| On defense, `dadv3`: lost | `SAFE!` / `FIRST TO THIRD` | You lose it: he is safe; held .8 s longer | hot | yes | 3.2 s | std | std | 4364, 4479 |
| On defense, `dplate`: heads-up | `HE'S COMING HOME!` | Event `dplate` starts while you pitch (panel title: CUT HIM DOWN!) | '' | no | 1.5 s | replaces the play call | cleared when the heads-up ends (1.15 s; 1.5 s on a steal) | 4356, 4421 |
| On defense, `dplate`: won | `OUT AT THE PLATE!` / `THE RUN COMES OFF THE BOARD · +1 JUICE` ; `THE RUN COMES OFF THE BOARD` | You win it: runner out (no +1 JUICE when the bar is full) | cool | yes | 3.2 s | std | std | 4356, 4480 |
| On defense, `dplate`: lost | `SAFE!` / `THE RUN SCORES` | You lose it: he is safe; held .8 s longer | hot | yes | 3.2 s | std | std | 4356, 4479 |
| On defense, `dtag3`: heads-up | `HE'S TAGGING UP!` | Event `dtag3` starts while you pitch (panel title: GUN HIM DOWN!) | '' | no | 1.5 s | replaces the play call | cleared when the heads-up ends (1.15 s; 1.5 s on a steal) | 4363, 4421 |
| On defense, `dtag3`: won | `OUT AT THE PLATE!` / `A STRIKE FROM THE OUTFIELD · +1 JUICE` ; `A STRIKE FROM THE OUTFIELD` | You win it: runner out (no +1 JUICE when the bar is full) | cool | yes | 3.2 s | std | std | 4363, 4480 |
| On defense, `dtag3`: lost | `SAFE!` / `HE TAGS AND SCORES` | You lose it: he is safe; held .8 s longer | hot | yes | 3.2 s | std | std | 4363, 4479 |
| On defense, `dsteal2`: heads-up | `HE'S STEALING!` | Event `dsteal2` starts while you pitch (panel title: THROW HIM OUT!) | '' | no | 1.5 s | replaces the play call | cleared when the heads-up ends (1.15 s; 1.5 s on a steal) | 4362, 4421 |
| On defense, `dsteal2`: won | `CAUGHT STEALING!` / `GUNNED DOWN AT SECOND · +1 JUICE` ; `GUNNED DOWN AT SECOND` | You win it: runner out (no +1 JUICE when the bar is full) | cool | yes | 3.2 s | std | std | 4362, 4480 |
| On defense, `dsteal2`: lost | `SAFE!` / `STOLEN BASE` | You lose it: he is safe; held .8 s longer | hot | yes | 3.2 s | std | std | 4362, 4479 |
| On defense, `dcatch`: heads-up | `SCREAMER!` | Sharp liner at an infielder while you pitch (panel title: MAKE THE CATCH!) | '' | no | 1.5 s | replaces the play call | cleared at once (heads-up .02 s) | 4360, 4421 |
| On defense, `dcatch`: won | `WHAT A GRAB!` / `LINE OUT · +1 JUICE` ; `LINE OUT` | You make the catch | cool | yes | 3.2 s | std | std | 4360, 4478 |
| On defense, `dcatch`: lost | `OFF HIS CHEST!` / `BASE HIT · HE WORE IT` | It goes off him and he goes down | hot | yes | 3.2 s | std | std | 4360, 4478 |
| On defense, `dmake`: heads-up | `THROW HIM OUT!` ; `MAKE THE PLAY!` | Routine grounder to an infielder that is yours to finish. THROW HIM OUT! for an infielder's ball; MAKE THE PLAY! only when the pitcher fielded it (comebacker). Panel title the same | '' | no | 1.5 s | replaces the play call | cleared when the heads-up ends | 4361, 4421 |
| On defense, `dmake`: won | `OUT!` / `GROUND OUT · NICE PLAY · +1 JUICE` ; `GROUND OUT · NICE PLAY` | You make the play | cool | yes | 3.2 s | std | std | 4361, 4478 |
| On defense, `dmake`: lost | `SAFE!` / `E · BOOTED IT` | You boot it | hot | yes | 3.2 s | std | std | 4361, 4478 |
| Event panel title (`#qtt`) | `BEAT THE THROW!` ; `TAKE-OUT KICK` ; `GOING FOR TWO` ; `GOING FOR THREE` ; `FIRST TO THIRD` ; `TAGGING UP` ; `BEAT IT OUT!` ; `STEAL SECOND` ; `STEAL THIRD` ; `THROW HIM OUT!` ; `HOSE HIM!` ; `GUN HIM DOWN!` ; `CUT HIM DOWN!` ; `MAKE THE CATCH!` ; `MAKE THE PLAY!` | Title over the arrows / bar / needle. On defense, a THROW HIM OUT! play from the outfield is renamed HOSE HIM! 40% and GUN HIM DOWN! 30% of the time (never on a steal) | qte | - | while the inputs are up | - | event ends | 4406, 4423 |
| Event panel prompts | `TAP! TAP! TAP!` ; `MASH SPACE!` ; `GOLD = SAFE +2 JUICE · GREEN = SAFE` ; `STOP IT ON GREEN` ; `TAP!` | Mash bar label (phone / PC); needle label in a bag event; needle label in a make-the-play showdown; the `#qmash` button | qte | - | while the inputs are up | - | event ends | 1971, 4424, 4426, 1167 |
| Make-the-play showdown title (`#qtt`) | `DIVE FOR IT!` ; `ROB HIM!` ; `SNAG IT!` ; `GO GET IT!` | While you pitch, a ball on the edge of being caught stops the action: dive, homer robbery at the wall (always offered), hot liner at an infielder, foul fly just out of reach. Clears the pop, the read-out and any badge plate first | qte | - | 2.6 s mash / 3.2 s needle | has the screen to itself | ends | 1961-1970 |
| Make-the-play showdown: won | `MADE THE PLAY!` | You win it (green #39ff6a); the normal out call follows (WHAT A CATCH! / ROBBED HIM! / SNARED IT! / WHAT A GRAB!) | `timing` line | - | 1.5 s (state is flight, so not the long mound timing) | std | std | 1974 |
| Make-the-play showdown: lost | `OVER HIS GLOVE!` ; `JUST OUT OF REACH` ; `GOT BY HIM!` / `HOME RUN` ; `FOUL BALL` ; `IT DROPS IN FOR A HIT` | You lose it: homer / foul / hit. The same main words also go on the read-out line (orange #ff8a2e) | hot | yes | 3.2 s | std | std | 1975 |

### Hit by pitch and brawl

| Family | Exact words (main line / second line) | Trigger | Class | Long? | Lifetime | Replaces / yields to | Cleared by | Line |
|---|---|---|---|---|---|---|---|---|
| Hit by pitch (you) | `PLUNKED!` ; `WORE IT!` / `HIT BY PITCH` | Your hitter is hit (coin flip between the two). The call is placed under the man on the ground (hbps) | hot | yes | 3.2 s | std | std | 4315 |
| Charging the mound | `CHARGING THE MOUND!` | The brawl starts (first HBP of a game always, then 3 in 10). The BRAWLER badge plate replaces it the first time ever | hot | yes | 3.2 s | std | cleared when the first brawl shout is placed | 4295 |
| Brawl blows (`#shout`, comic burst) | `POW!` ; `WHAM!` ; `BAM!` ; `OOF!` ; `CRACK!` ; `BLOCKED!` | Each blow that lands (random word) or is blocked; gold burst for your man, blue for his | `#shout` | - | 1.5 s each (replaced by the next blow) | clears the pop | brawl ends | 4304, 4307 |
| Brawl last blow (`#shout`) | `MURKED HIM!` ; `LOST THE BRAWL!` | The knockout blow: MURKED HIM! if your side won, LOST THE BRAWL! if not | `#shout` | - | 1.5 s | std | brawl ends | 4307 |
| Taking his base: fired up | `FIRED UP!` ; `WON THE BRAWL!` / `▲ RATINGS UP · +2 JUICE` ; `+1 RUN · ▲ RATINGS UP · +2 JUICE` | After the HBP (35%) or after winning the brawl: ratings up for the game | sup (green) | yes | 3.2 s | std | std | 4326 |
| Taking his base: shaken up | `SHAKEN UP` ; `LOST THE BRAWL!` / `▼ RATINGS DOWN` ; `+1 RUN · ▼ RATINGS DOWN` | After the HBP (40%) or a lost brawl (6 in 10): ratings down | sdn (red) | yes | 3.2 s | std | std | 4327 |
| Taking his base: shook it off | `SHOOK IT OFF!` ; `LOST THE BRAWL!` / `NO CHANGE · +1 JUICE` ; `+1 RUN · NO CHANGE · +1 JUICE` | After the HBP (25%) or a lost brawl (4 in 10): no change | sup sn (yellow) | yes | 3.2 s | std | std | 4328 |
| Card line under that call (`#wspot`) | `RATINGS UP · +2 JUICE` ; `RATINGS DOWN FOR THE GAME` ; `NO HARM DONE` | On his card as he goes to first, with the three new grades and ▲▲ / ▼▼ | card | - | while he goes to first (3.2 s) | - | hbpRunEnd | 4334 |
| You drill him (pitching) | `PLUNKED HIM!` / `<name> TAKES HIS BASE · NEXT BATTER RATTLED · +1 JUICE` ; `<name> TAKES HIS BASE · KRAKENS +<n> · NEXT BATTER RATTLED · +1 JUICE` ; `(· +1 JUICE left off in Overdrive)` | Your pitch hits the Kraken (DRILL HIM) | hot | yes | 3.2 s | std | std | 1990 |
| Drill pitch on its way | `SENDING A MESSAGE...` | DRILL HIM is thrown (red #ff4d2e) | `timing` line | - | 2.6 s (pitching) | std | std | 1800 |
| Brawl while you pitch: won | `WON THE BRAWL!` / `NEXT BATTER RATTLED · OVERDRIVE READY` ; `NEXT BATTER RATTLED` | Your pitcher wins the fight (OVERDRIVE READY left off if he already had it) | sup (green) | yes | 3.2 s | std | std | 4283 |
| Brawl while you pitch: lost | `LOST THE BRAWL!` / `NOBODY IS RATTLED NOW` | Your pitcher loses the fight | hot | yes | 3.2 s | std | std | 4284 |

### Juice / Overdrive / Showdown / Locked In

| Family | Exact words (main line / second line) | Trigger | Class | Long? | Lifetime | Replaces / yields to | Cleared by | Line |
|---|---|---|---|---|---|---|---|---|
| Overdrive charged (batting) | `OVERDRIVE READY!` | The Juice bar fills. Never over a celebration: it waits until the next hitter is ready (.3 s in) | cool | yes | 3.2 s | std | std | 3886 |
| Juice meter text (`#jtxt`) | `JUICE` ; `OVERDRIVE READY` ; `OVERDRIVE ON` | The bar's own label | meter | - | always | - | - | 3896 |
| Overdrive button nudge (`#odh`) | `TAP IT! ▼` | Phones only, over the JUICE button while the game holds for Overdrive (2.4 s; 20 s for a first-timer) | `#odh` | - | while the hold lasts | - | tap or time | 6677 |
| Overdrive switched off | `OVERDRIVE OFF · STILL CHARGED` | You tap Overdrive off before the pitch (grey #9aa3c7) | `timing` line | - | 1.5 s (1.6 s phone) | std | std | 5329 |
| Your pitcher's Overdrive on | `OVERDRIVE!` / `EVERY JUICE PITCH · THIS BATTER` | You tap OVERDRIVE on the mound | hot | no | 1.5 s | std | std | 1594 |
| Pitcher Overdrive reveal | `PITCHER OVERDRIVE!` / `EVERY PITCH IS A JUICE PITCH` | The Kraken pitcher's Heat fills: cut to the mound, 2.1 s scene | hot pod | yes | 3.2 s | std | cleared when the scene ends (2.1 s) | 4495 |
| Pitcher Overdrive tag (`#podtag`) | `PITCHER OVERDRIVE ACTIVE (two lines)` ; `SHOWDOWN!` | Over the pitcher's head while his Overdrive is live and a hitter waits; SHOWDOWN! when yours is on too | `#podtag` | - | while live (ready / wind-up / pitch) | the read-out goes under it | at-bat ends | 1174, 2098 |
| Showdown banner (`#duel`) | `OVERDRIVE` ; `SHOWDOWN` / `BATTER` ; `PITCHER` | Both sides in Overdrive for the same at-bat: blue and red halves slide in with OVERDRIVE / SHOWDOWN across them; the pitch waits 2.3 s for it | `#duel` | - | 1.9 s | full screen | runs out | 1175, 3878 |
| Locked In (pop) | `LOCKED IN!` / `<name> · OVERDRIVE UNTIL AN OUT` ; `OVERDRIVE READY · EVERY AT-BAT UNTIL AN OUT` | Second hit in a row by the same man: when the fire goes up on his base (not after a homer or during the bag celebration), or after his homer celebration if the shout did not say it; and again .35 s into his next walk-up (second sub line) | '' | no | 1.5 s | std | std | 2079, 2089, 4106 |
| Locked In over his head (`#shout`) | `LOCKED IN!` | While he burns (class lk, Overdrive blue): on the bag, at the plate or on the trot; takes the pop down | `#shout` | - | stays up as long as he burns | clears the pop | fire ends | 3823 |
| Locked In read-out | `🔥 <name> IS LOCKED IN!` | When the fire could not be shown (scene skipped, event lost, play moved on) | `timing` line | - | 1.5 s (1.6 s phone) | std | std | 2077-2087 |
| Locked In on the walk-up card (`#wspot`) | `BATTING <1ST…9TH> · 🔥 LOCKED IN: OVERDRIVE UNTIL AN OUT` ; `BATTING <1ST…9TH> · 🔥 LOCKED IN` | His card line (short form on phones) | card | - | walk-up | - | - | 4106 |
| Hot-streak calls (`#shout`) | `YOU'RE COOKING!` ; `YOU'RE GOING OFF!` ; `YOU'RE ON ONE!` ; `YOU'RE RAKING!` ; `YOU'RE GOING HAM!` ; `YOU'RE UNSTOPPABLE!` ; `YOU'RE UNCONSCIOUS!` ; `HIT PARADE!` ; `RAMPAGE!` ; `YOU'RE ON A TEAR!` | Three or more hits in a row: used for the shout on the bag (always) or at the plate after a homer (half the time), never twice running | `#shout` | - | 1.5 s | std | scene ends | 3848 |

### Pitching (you on the mound)

| Family | Exact words (main line / second line) | Trigger | Class | Long? | Lifetime | Replaces / yields to | Cleared by | Line |
|---|---|---|---|---|---|---|---|---|
| First time on the mound | `YOU'RE ON THE MOUND!` / `STRIKE THEM OUT` | The first time you pitch in a game: 2.7 s on your man, his card under the call | hot | yes | 3.2 s | std | std | 1842 |
| Your pitching change | `NOW PITCHING` / `#<num> <NAME> · LEFTY / #<num> <NAME> · RIGHTY` | You bring in a new arm | hot | yes | 3.2 s | std | std | 1842 |
| Max power | `MAX POWER!` | Power tap at the top (86%+ counts as max) | sharp grn | no | 0.8 s | std | std | 1797 |
| Perfect release | `PERFECT!` | Release graded perfect | sharp grn | no | 0.8 s | std | std | 1813 |
| Power read-out | `POWER <n>%` ; `OVERTHREW IT · WILD` | Any power tap under max (yellow); late past the top (red) | `timing` line | - | 2.6 s (pitching) | std | std | 1797 |
| Release read-out | `PERFECT RELEASE!` ; `GOOD RELEASE` ; `TOO EARLY · HUNG IT` ; `TOO LATE · HUNG IT` ; `MEATBALL! · TOO EARLY` ; `MEATBALL! · TOO LATE` | Every release: perfect (yellow, big, 3.4 s), good (white), else red | `timing` line | - | 2.6 s; 3.4 s for PERFECT RELEASE! | std | std | 1817 |
| Strikeout (you pitching) | `YOU'RE SHOVING!` ; `YOU'RE DEALING!` ; `YOU'RE CARVING!` ; `FROZE HIM!` ; `GRAB SOME PINE!` ; `CAUGHT LOOKING!` ; `SIT DOWN!` ; `LOCKED HIM UP!` ; `BY YOU!` ; `GOODNIGHT!` ; `PUNCHED OUT!` ; `SAT HIM DOWN!` ; `FANNED HIM!` ; `BLEW HIS DOORS OFF!` ; `PURE GAS!` ; `CHEESE!` ; `BUCKLED HIM!` ; `MADE HIM DANCE!` ; `BROKE HIS ANKLES!` ; `FILTHY!` ; `PAINTED!` ; `ON THE BLACK!` / `<name> GOES DOWN SWINGING` ; `<name> CAUGHT LOOKING` ; `… · TUNNELED` | Strike three. Lists: from the second K of a half SHOVING / DEALING / CARVING; looking on the edge (e > .8) PAINTED! FROZE HIM! ON THE BLACK!; looking FROZE HIM! GRAB SOME PINE! CAUGHT LOOKING! SIT DOWN! LOCKED HIM UP!; ugly swing BUCKLED HIM! MADE HIM DANCE! BROKE HIS ANKLES! FILTHY!; Juice pitch or perfect heater BLEW HIS DOORS OFF! BY YOU! PURE GAS! CHEESE!; else BY YOU! GOODNIGHT! PUNCHED OUT! SIT DOWN! SAT HIM DOWN! FANNED HIM!. Never the same twice running | cool | yes | 3.2 s | std | held on his celebration; cleared on the cut back | 1954, 1995 |
| Tunneled strike | `TUNNELED!` / `STRIKE <n> · SAME LOOK, DIFFERENT PITCH` | A strike (not the third) on a pitch tunneled off the last one | cool | no | 1.5 s | std | std | 1995 |
| Strike read-out | `CALLED STRIKE <n>` ; `CALLED STRIKE <n> · PAINTED` ; `SWING AND A MISS · STRIKE <n>` ; `GOT HIM TO CHASE · STRIKE <n>` ; `BUCKLED HIM! · STRIKE <n>` ; `FOOLED HIM! · STRIKE <n>` ; `MISSED BY A FOOT! · STRIKE <n>` ; `NASTY! · STRIKE <n>` | Strike one or two (blue #58d6ff). The four ugly-swing words are picked at random when a sharp breaking ball gets a whiff | `timing` line | - | 2.6 s (pitching) | std | std | 1921, 1995 |
| Ball read-out | `BALL <n>` ; `BALL <n> · JUST MISSED` | Ball one to three (grey) | `timing` line | - | 2.6 s (pitching) | std | std | 1996 |
| Walk (you pitching) | `WALK` / `<name> TAKES HIS BASE` ; `<name> TAKES HIS BASE · KRAKENS +<n>` | Ball four | hot | no | 1.5 s | std | std | 1996 |
| Foul read-out | `FOULED OFF` ; `FOULED OFF · EARLY ON IT` ; `FOULED OFF · LATE ON IT` | The Kraken fouls it off (white) | `timing` line | - | 2.6 s (pitching) | std | std | 2002, 2032 |
| Hitter-reading lines | `HE'S SITTING ON IT · MIX IT UP` ; `HE'S SEEN ENOUGH OF THAT · HE LAID OFF` ; `HE CHASED IT AGAIN · YOU'RE READING HIM` ; `HE'S WAITING ON THE SLOW STUFF · CHANGE SPEEDS` ; `HE'S CATCHING UP TO THE HEAT · CHANGE SPEEDS` ; `HUNG IT · HE DID NOT MISS IT` ; `KEPT IT DOWN · ON THE GROUND` ; `CLIMBED THE LADDER · POPPED UP` | What your pitch did to him: repeating a pitch, a chase he laid off, a chase repeated, his timing adjusting, a hung pitch hit hard, a low pitch beaten into the ground, a high pitch popped up | `timing` line | - | 2.6 s (pitching) | std | std | 1886, 1906, 1919, 1920, 2010-2012 |
| Hitter's bar caption (`#tpt`, class cpu) | `BATTER · EARLY` ; `BATTER · LATE` ; `BATTER · WAY EARLY` ; `BATTER · WAY LATE` ; `BATTER · EARLY ON IT` ; `BATTER · LATE ON IT` ; `BATTER · ON TIME` ; `BATTER · A LITTLE EARLY` ; `BATTER · A LITTLE LATE` | Every swing the Kraken takes: the EARLY … LATE bar with his marker and this line above it | `#tbar` | - | 1.7 s | - | - | 1993 |
| Out (you pitching) | `DOUBLE PLAY!` ; `WHAT A CATCH!` ; `ROBBED HIM!` ; `WHAT A GRAB!` ; `SNARED IT!` ; `CAN OF CORN!` ; `OUT!` / `<LABEL> · <name> IS RETIRED` | Kraken out on a ball in play. Order: double play; dive; robbery at the wall; a make-the-play showdown you won (WHAT A GRAB! on the foul fly, SNARED IT! otherwise); camped fly; OUT!. On a grounder the call waits for the throw | cool | no | 1.5 s | std | cleared on the cut back to the mound (pdBack) | 2037 |
| Hit off you | `BASE HIT` ; `DOUBLE` ; `TRIPLE` / `<name>` ; `<name> · KRAKENS +<n>` ; `<name> · <TAG>` | Kraken hit (no exclamation marks on this side) | hot | no | 1.5 s | std | cleared on the cut back to the mound | 2042 |
| Homer off you | `KRAKENS GO DEEP` ; `TOOK YOU DEEP` ; `TOOK YOU TO THE MOON` / `<name> · <ft> FT · KRAKENS +<n>[ · <TAG>]` | Kraken homer: under 470 ft / 470+ / 600+ | hot | yes | 3.2 s | std | cleared on the cut back to the mound | 2042 |
| Homer off you, in flight | `THAT'S GONE...` | .9 s before it clears the wall | cool | no | 1.5 s | std | std | 6779 |
| Mound hint line (`#pdhint`) | `AIM · HOLD PITCH · LET GO · TAP` ; `MOUSE AIMS · 1-4 PICKS · CLICK OR SPACE TO PITCH` ; `POINT AT THE ZONE TO AIM · 1-4 PICK A PITCH · SPACE OR CLICK THROW TO THROW` ; `TAP ON THE YELLOW LINE` ; `TAP AT THE TOP FOR POWER` ; `HOLD · LET GO AT THE OUTER LINE · MAX POWER` ; `HOLD SPACE OR CLICK · LET GO AT THE OUTER LINE` ; `TAP AGAIN AS THE RING MEETS THE CIRCLE` ; `TAP ANYWHERE WHEN THE RING MEETS THE CIRCLE` ; `SCOUTING REPORT · HIT THE GOLD TARGET TO PUT HIM AWAY` ; `JUICE ON · PICK A PITCH · COSTS 1 BAR` ; `OVERDRIVE · PICK ANY JUICE PITCH · FREE` ; `NO JUICE · PERFECT STRIKES, OUTS AND STRIKEOUTS BUILD IT` ; `<PITCH> · <what it does>` ; `JUICE · <PITCH> · <what it does>` | The one-line hint under the mound controls (pdTell first, else the how-to for the phase) | `#pdhint` | - | while aiming / holding | - | - | 1562, 1664 |
| Mound count line (`#pdcnt`) | `<b>-<s> · <n> OUT[ · <runners>] · BATTER <n> OF 3[ · RATTLED]` / `BATTER: <name> (`#pdwho`)` | The bar above the mound view | pdtop | - | always while pitching | - | - | 1659 |
| Hitter card on the mound (`#wspot`) | `THE DUEL · <your arm> <ovr> vs <name> <ovr> · YOUR EDGE` ; `… · HIS EDGE` ; `… · DEAD EVEN` ; `… · ★ <perk>` / `TAP TO SKIP / ANY KEY TO SKIP` | Each Kraken's walk-up card while you pitch | card | - | walk-up | - | skip | 1764 |

### Game flow (PLAY BALL, side changes, final, walk-off)

| Family | Exact words (main line / second line) | Trigger | Class | Long? | Lifetime | Replaces / yields to | Cleared by | Line |
|---|---|---|---|---|---|---|---|---|
| Play ball | `PLAY BALL!` / `(the game logo, drawn; the text arg is MOONSHOT MAYHEM)` | New game starts; sits over the first man walking up | logo | no | 1.5 s | never replaced by a badge plate (logo) | std | 4640 |
| Now batting (`#nowbat`) | `NOW BATTING` | Every walk-up card (not a Locked In card, not a pitcher card). Waits for the callout: its entrance is delayed by what is left of the pop (1.7 s / 3.3 s), capped at .65 s into the walk-up, at which point the pop is taken down | `#nowbat` | - | while the walk-up card is up | yields to the pop for up to .65 s, then the pop yields | walk-up ends / skip | 1110, 3733, 4106 |
| Walk-up card skip hint (`#wskip`) | `TAP TO SKIP` ; `SWING TO SKIP` | On the walk-up card (phone / PC) | card | - | walk-up | - | - | 4106 |
| Change sides (`#pdask`) | `CHANGE SIDES?` / `LET ME PITCH` ; `KEEP HITTING` | After your third out, before the Krakens bat | dialog | - | until answered | - | answer | 1105 |
| Back from the Krakens' half | `INNING <n>` / `KRAKENS SCORE <k> · <score line>` ; `KRAKENS HELD · <score line>` ; `… · NEED <n> TO WIN (third inning, when behind or tied)` | Your side comes up again. Score line (line 5090) = COMETS LEAD <runs>-<opp> / KRAKENS LEAD <opp>-<runs> / TIED <runs>-<opp> | hot if they scored, cool if held | yes | 3.2 s | std | std | 5113 |
| Their pitcher knocked out | `KNOCKED OUT OF THE GAME!` ; `HE'S TOAST!` ; `YOU CHASED HIM!` ; `YOU ROCKED HIM!` ; `YOU SHELLED HIM!` ; `HIT THE SHOWERS, SCRUB!` / `<initial>. <NAME> IS DONE` | You chase the Kraken pitcher: he walks off (one of six, never the same twice running) | cool | yes | 3.2 s | std | std | 4262 |
| Their new pitcher | `PITCHING CHANGE` | Cut to the new arm; his card (NOW PITCHING, THROWS LEFT / RIGHT, KRAKENS PITCHER) sits under it | hot | yes | 3.2 s | std | std | 4528 |
| Walk-off | `WALK-OFF!` / `COMETS WIN IT · <runs>-<opp>` | The Comets go ahead in the third inning | logo | yes | 3.2 s | never replaced by a badge plate (logo) | std | 5079 |
| Back to batting (playtest skip only) | `BACK TO BATTING` / `KRAKENS SCORED <k>` ; `KRAKENS HELD` | Only from the test menu's skip-to-pitching button | cool | yes | 3.2 s | std | std | 5621 |
| Game goal (`#goal`) | `GOAL: GET <n> HITS` ; `GOAL: SCORE <n> RUNS` ; `GOAL: HIT <n> HOME RUNS` ; `GOAL: HIT ONE <n> FT` / `<have>/<need>` ; `<ft> FT` ; `✓` | A goal for every game, top of screen (singular HIT / RUN / HOME RUN when n is 1) | `#goal` | - | whole game | - | title / game over | 4624-4632 |
| Goal reached | `GOAL COMPLETE!` | The goal is met (green #3ddc6a), .5 s after | `timing` line | - | 1.5 s (1.6 s phone) | std | std | 4630 |
| Camera changed | `CAMERA: <CLASSIC / STRIKE ZONE / OFF-CENTER / HIGH / FAR>` | Camera button or C key | `timing` line | - | 1.5 s (1.6 s phone) | std | std | 6844 |

### Modes

| Family | Exact words (main line / second line) | Trigger | Class | Long? | Lifetime | Replaces / yields to | Cleared by | Line |
|---|---|---|---|---|---|---|---|---|
| Daily challenge start | `DAILY CHALLENGE` / `<SITUATION>[, <SCORE>] · <GOAL> (upper-cased from the daily tables)` | Daily starts | cool | yes | 3.2 s | std | std | 7159 |
| Weekly start | `WEEKLY CHALLENGE` / `THREE OUTS · BUILD YOUR MULTIPLIER` | Weekly starts | cool | yes | 3.2 s | std | std | 7188 |
| Weekly tier up | `PRO` ; `ALL-STAR` ; `LEGEND` ; `MOONSHOT` ; `GALACTIC` ; `INTERGALACTIC` / `THE PITCHING STEPS UP` | Weekly: your score reaches the next tier (DIFF names; ROOKIE is the start) | hot | yes | 3.2 s | std | std | 7185 |
| Weekly read-outs | `+<pts> · NOW <multiplier>` ; `OUT <n> OF 3 · MULTIPLIER BACK TO x1` | Weekly: each hit / each out | `timing` line | - | 1.5 s (1.6 s phone) | std | std | 7184, 7187 |
| Derby / practice start | `HOME RUN DERBY` ; `BATTING PRACTICE` / `TEN OUTS · ANYTHING THAT STAYS IN THE PARK IS AN OUT` ; `NO OUTS · NO SCORE · JUST HIT` | Mode starts | cool | yes | 3.2 s | std | std | 7189 |
| Derby level up | `LEVEL <n>` / `<hrs> HOME RUNS · THE PITCHING TIGHTENS UP` | Derby: every tenth homer | hot | yes | 3.2 s | std | std | 7190 |
| Derby target hit | `HOUSTON, WE HAVE A PROBLEM!` ; `OFF THE COLA CAN!` ; `OFF THE BIG BOARD!` ; `OFF THE TOWER!` ; `LIGHTS OUT!` ; `ANYBODY HOME?` ; `SIGNAL LOST!` ; `SCRUB THE LAUNCH!` ; `FUEL LEAK!` ; `THE EAGLE HAS BEEN HIT!` ; `OFF THE IRONWORK!` / `MISSION CONTROL · +250 BONUS` ; `ZAPP COLA CAN · +250 BONUS` ; `THE BIG BOARD · +400 BONUS` ; `LIGHT TOWER · +400 BONUS` ; `TOWER LAMPS · +750 BONUS` ; `MOONBASE DOME · +600 BONUS` ; `DISH · +750 BONUS` ; `THE ROCKET · +1000 BONUS` ; `FUEL COLLECTOR · +1000 BONUS` ; `THE LANDER · +1500 BONUS` ; `TARGET · +100 BONUS` | Derby: the ball hits a target (main and sub pair up in order; the last pair is the fallback for any other prop) | hot | yes | 3.2 s | std | std | 7194, 7196 |
| Derby read-outs | `+<ft> FOR <ft> FT` ; `+<ft> FOR <ft> FT · +<bonus> <TARGET NAME>` ; `OUT <n> OF 10` | Derby: each homer / each out | `timing` line | - | 1.5 s (1.6 s phone) | std | std | 7190, 7191, 7197 |
| Derby whiff / foul | `WHIFF!` ; `FOUL` | Derby only: plain word, no count | plain | no | 1.5 s | std | std | 6725, 5135 |
| Gauntlet start | `THE GAUNTLET` / `TEN PITCHES · FILL THE METER` | Gauntlet starts | cool | yes | 3.2 s | std | std | 7276 |
| Gauntlet round cleared | `ROUND <n>` / `METER FILLED · NEXT: <need>` ; `METER FILLED · +<bonus> FOR <n> PITCH SAVED · NEXT: <need>` ; `METER FILLED · +<bonus> FOR <n> PITCHES SAVED · NEXT: <need>` | Gauntlet: the meter fills | hot | yes | 3.2 s | std | std | 7273 |
| Gauntlet ramp | `LAUNCHED!` / `OFF THE RAMP` | Gauntlet: the ball goes up a ramp | hot | yes | 3.2 s | std | std | 6765 |
| Gauntlet read-outs | `ON THE MONEY · +<v> +<ft> FT` ; `OFF THE RAMP · +<v> +<ft> FT` ; `NEEDED IT IN THE AIR · −<v>` ; `NEEDED IT ON THE GROUND · −<v>` ; `WRONG FIELD · −<v>` ; `NO CONTACT · 0` ; `FOUL · 0` ; `THAT WAS YOUR PITCH · 0` ; `GOOD TAKE · NOT YOUR PITCH` | Gauntlet: every pitch scored (green / red / grey / amber / light blue). The minus is U+2212 | `timing` line | - | 1.5 s (1.6 s phone) | std | std | 7263-7272 |
| Mode banner (`#dgoal`) | `DAILY: <GOAL>` ; `WEEKLY: <score> · <mult> · OUTS <n>/3 · <TIER>` ; `DERBY: <pts> PTS · <n> HR · OUTS <n>/10[ · LV <n>]` ; `ROUND <n> · <have> / <need> · <n> PITCH(ES) LEFT · TOTAL <total>` | Standing banner under the top bar in each mode (the practice line starts PRACTI…: not resolved here) | `#dgoal` | - | whole mode | - | menu / restart | 7159, 7199, 7262 |

### Explainers

| Family | Exact words (main line / second line) | Trigger | Class | Long? | Lifetime | Replaces / yields to | Cleared by | Line |
|---|---|---|---|---|---|---|---|---|
| Explainer: pitcher Overdrive (`#podx`) | `PITCHER OVERDRIVE` / `body text + GOT IT` | First time the Kraken pitcher goes into Overdrive (key mm_podx) | `#podx` | - | until GOT IT | stops the game (infoHold) | GOT IT | 4516 |
| Explainer: Showdown | `OVERDRIVE SHOWDOWN` / `body text + GOT IT` | First Showdown (mm_sdx), purple | `#podx` | - | until GOT IT | stops the game | GOT IT | 3877 |
| Explainer: Locked In | `LOCKED IN` / `body text + GOT IT` | First Locked In hitter, .9 s into his walk-up (mm_lkx), blue | `#podx` | - | until GOT IT | stops the game | GOT IT | 3948 |
| Explainer: your Overdrive on the mound | `YOUR OVERDRIVE` / `body text; ends "Tap OVERDRIVE now."` | First full bar while pitching (mm_odp), blue, see-through | `#podx` | - | until the tap | stops the game | tap | 1823 |
| Explainer: Juice pitches | `JUICE PITCHES` / `body text; TAP THE JUICE BUTTON` | After three pitches on the mound with a bar to spend (mm_pjz) | `#podx` | - | until the tap | stops the game | tap | 1825 |

### Other elements

| Family | Exact words (main line / second line) | Trigger | Class | Long? | Lifetime | Replaces / yields to | Cleared by | Line |
|---|---|---|---|---|---|---|---|---|
| Badge plate (`#bdg`) | `ACHIEVEMENT UNLOCKED` ; `ACHIEVEMENT` / `<icon> <BADGE NAME> / <how it was earned>` | Any badge earned (ACHIEVEMENT when it was already owned). Names are the BADGES table at line 5267 (not listed in part C) | `#bdg` | - | 3.1 s (1.6 s during a brawl) | see A.1: a plate earned within 80 ms of a callout IS the callout; a plate that is up when a callout arrives is taken down | callout, event start, showdown | 5284-5294 |
| Juice toast (`#jtoast`) | `JUICE READY!` / `tap it, then swing` | In the HTML with a 2.2 s animation, but nothing in the code switches it on any more (the button bounces instead) | `#jtoast` | - | never shown | - | - | 1130, 3904 |
| Dead shout | `ON A HEATER!` | Behind `if(false)`: never shown | `#shout` | - | never shown | - | - | 5159 |
| Test-menu preview of any callout | `(CALLS table: every callout, replayed)` | Test menu only; includes five words that are brawl shouts, not pops (POW! WHAM! BAM! OOF! CRACK!) | as listed | yes | 3.2 s | std | std | 5554, 5613 |
| Debug hook | `GONE!` / `512 FT · +1 RUN` | window.__bdg test hook only | hot | yes | 3.2 s | std | std | 7352 |
| Test-menu read-outs | `WAIT UNTIL A HITTER IS STANDING IN (WHEN YOU BAT), THEN PICK THE CLIP` ; `WAIT UNTIL HE IS STANDING IN, THEN PICK THE CLIP` ; `<scene note>` | Test menu only | `timing` line | - | 1.5 s | std | std | 5563, 5614-5617 |

## C. Machine-diffable list

565 distinct strings and templates, sorted, one per line. Fixed words are exact; `<…>` is a run-time value, `[…]` an optional part, `…` a line that continues another template. Badge names (line 5267), explainer body text, the tutorial and the menus are not in this list.

```
#<num> <NAME> · LEFTY
#<num> <NAME> · RIGHTY
+1 JUICE
+1 RUN
+1 RUN · NO CHANGE · +1 JUICE
+1 RUN · ▲ RATINGS UP · +2 JUICE
+1 RUN · ▼ RATINGS DOWN
+<ft> FOR <ft> FT
+<ft> FOR <ft> FT · +<bonus> <TARGET NAME>
+<n> RBI!
+<n> RUN · BEAT THE THROW
+<n> RUNS · BEAT THE THROW
+<pts> · NOW <multiplier>
<LABEL> · <name> IS RETIRED
<LABEL> · RUNNER MOVES UP
<PITCH> · <what it does>
<TIMING> · <CONTACT>
<b>-<s> · <n> OUT[ · <runners>] · BATTER <n> OF 3[ · RATTLED]
<balls>-<strikes>
<ft> FT
<ft> FT · +<n> RUN
<ft> FT · +<n> RUNS
<ft> FT · TRANQUILITY BASE
<have>/<need>
<hrs> HOME RUNS · THE PITCHING TIGHTENS UP
<initial>. <NAME> IS DONE
<mph> MPH
<name>
<name> CAUGHT LOOKING
<name> GOES DOWN SWINGING
<name> TAKES HIS BASE
<name> TAKES HIS BASE · KRAKENS +<n>
<name> TAKES HIS BASE · KRAKENS +<n> · NEXT BATTER RATTLED · +1 JUICE
<name> TAKES HIS BASE · NEXT BATTER RATTLED · +1 JUICE
<name> · <TAG>
<name> · <ft> FT · KRAKENS +<n>[ · <TAG>]
<name> · KRAKENS +<n>
<name> · OVERDRIVE UNTIL AN OUT
<pc>% SAFE · GOOD ODDS
<pc>% SAFE · LONG SHOT
<pc>% SAFE · TOSS-UP
<pitch name>
<pitch name> · <mph> MPH
A HAIR EARLY
A HAIR LATE
A STRIKE FROM THE OUTFIELD
A STRIKE FROM THE OUTFIELD · +1 JUICE
ABDUCTED!
ABSOLUTE BOMB!
ABSOLUTE NUKE!
ABSOLUTE TANK!
ACHIEVEMENT
ACHIEVEMENT UNLOCKED
ADIOS PELOTA!
AIM · HOLD PITCH · LET GO · TAP
ALL-STAR
ANY KEY TO SKIP
ANYBODY HOME?
BACK TO BATTING
BACKSPIN CARRY
BACKSPIN LASER!
BACKSPIN MISSILE!
BACKSPIN ROCKET!
BACKSPUN IT
BALL <n>
BALL <n> · JUST MISSED
BALL ONE
BALL OUTSIDE THE GREEN RING
BALL OUTSIDE THE RED CORE
BALL THREE
BALL TWO
BAM!
BARRELED
BARRELED!
BASE HIT
BASE HIT · HE WORE IT
BATTER
BATTER · A LITTLE EARLY
BATTER · A LITTLE LATE
BATTER · EARLY
BATTER · EARLY ON IT
BATTER · LATE
BATTER · LATE ON IT
BATTER · ON TIME
BATTER · WAY EARLY
BATTER · WAY LATE
BATTING <1ST…9TH> · 🔥 LOCKED IN
BATTING <1ST…9TH> · 🔥 LOCKED IN: OVERDRIVE UNTIL AN OUT
BATTING PRACTICE
BEAST MODE!
BEAT IT OUT!
BEAT THE THROW
BEAT THE THROW!
BELTED!
BIG FLY!
BLEW HIS DOORS OFF!
BLOCKED!
BLOOP
BREAK UP THE PLAY!
BROKE HIS ANKLES!
BROKE IT UP!
BROKE THE TOWER
BUCKLED HIM!
BUCKLED HIM! · STRIKE <n>
BY YOU!
CALLED STRIKE <n>
CALLED STRIKE <n> · PAINTED
CAMERA: <CLASSIC / STRIKE ZONE / OFF-CENTER / HIGH / FAR>
CAN OF CORN!
CAUGHT LOOKING
CAUGHT LOOKING!
CAUGHT STEALING
CAUGHT STEALING!
CHANGE SIDES?
CHARGING THE MOUND!
CHASED
CHASED!
CHEESE!
CHOPPER
CLIMBED THE LADDER · POPPED UP
COMEBACKER!
COMETS LEAD <runs>-<opp>
COMETS WIN IT · <runs>-<opp>
CRACK!
CRANKED!
CRUSHED!
CUE SHOT
CUT HIM DOWN!
DAILY CHALLENGE
DAILY: <GOAL>
DERBY: <pts> PTS · <n> HR · OUTS <n>/10[ · LV <n>]
DINGER!
DIRECT HIT!
DISH · +750 BONUS
DIVE FOR IT!
DIVING CATCH
DOUBLE
DOUBLE PLAY!
DOUBLE!
DRIVEN!
E · BOOTED IT
EARLY
ERROR · ATE HIM UP
ERROR · CLANKED IT
ERROR · LOST IT IN THE LIGHTS
ERROR · MISJUDGED IT
ERROR · OFF HIS CHEST
ERROR · OFF THE PITCHER
EVERY JUICE PITCH · THIS BATTER
EVERY PITCH IS A JUICE PITCH
FAIR BALL · HOME RUN
FANNED HIM!
FILTHY!
FIRED UP!
FIRST TO THIRD
FLEX ON 'EM!
FLY OUT
FOOLED HIM! · STRIKE <n>
FOUL
FOUL BALL
FOUL OUT
FOUL · 0
FOULED OFF
FOULED OFF · EARLY ON IT
FOULED OFF · LATE ON IT
FROZE HIM!
FROZEN ROPE!
FUEL COLLECTOR · +1000 BONUS
FUEL LEAK!
GALACTIC
GET OFF ME, BALL!
GET OUT, BALL!
GET OUTTA HERE, BALL!
GO FOR THREE?
GO FOR TWO?
GO GET IT!
GO, BALL!
GOAL COMPLETE!
GOAL: GET <n> HITS
GOAL: HIT <n> HOME RUNS
GOAL: HIT ONE <n> FT
GOAL: SCORE <n> RUNS
GOING FOR THREE
GOING FOR TWO
GOING!
GOLD = SAFE +2 JUICE · GREEN = SAFE
GONE FOREVER!
GONE!
GOOD EYE!
GOOD EYE! · +JUICE
GOOD RELEASE
GOOD TAKE · NOT YOUR PITCH
GOOD WOOD
GOODNIGHT!
GOT ALL OF IT!
GOT BY HIM!
GOT HIM TO CHASE · STRIKE <n>
GOT ON TOP OF IT
GOT UNDER IT
GRAB SOME PINE!
GRAND SALAMI!
GRAND SLAM!
GROUND OUT
GROUND OUT · NICE PLAY
GROUND OUT · NICE PLAY · +1 JUICE
GROUND-RULE DOUBLE
GUN HIM DOWN!
GUNNED DOWN AT SECOND
GUNNED DOWN AT SECOND · +1 JUICE
GUNNED DOWN!
HASTA LA VISTA!
HE CHASED IT AGAIN · YOU'RE READING HIM
HE SEES IT COMING
HE TAGS AND SCORES
HE TAKES SECOND
HE TAKES THIRD
HE'S CATCHING UP TO THE HEAT · CHANGE SPEEDS
HE'S COMING HOME!
HE'S GOING FOR THREE!
HE'S GOING FOR TWO!
HE'S GOING TO THIRD!
HE'S GOING!
HE'S SEEN ENOUGH OF THAT · HE LAID OFF
HE'S SITTING ON IT · MIX IT UP
HE'S STEALING!
HE'S TAGGING UP!
HE'S TOAST!
HE'S WAITING ON THE SLOW STUFF · CHANGE SPEEDS
HEATING UP!
HIT AND RUN!
HIT BY PITCH
HIT PARADE!
HIT THE SHOWERS, SCRUB!
HOLD SPACE OR CLICK · LET GO AT THE OUTER LINE
HOLD · LET GO AT THE OUTER LINE · MAX POWER
HOME RUN
HOME RUN DERBY
HOSE HIM!
HOUSTON, WE HAVE A PROBLEM!
HUNG IT · HE DID NOT MISS IT
INFIELD SINGLE
INFIELD SINGLE · +1 JUICE
INNING <n>
INTERGALACTIC
IT DROPS IN FOR A HIT
JAMMED
JUICE
JUICE ON · PICK A PITCH · COSTS 1 BAR
JUICE PITCH · <pitch name> · <mph> MPH
JUICE PITCH! · <pitch name>
JUICE PITCHES
JUICE READY!
JUICE · <PITCH> · <what it does>
JUMPED ON IT!
JUST OUT OF REACH
KEEP HITTING
KEEP IT ROLLING!
KEPT IT DOWN · ON THE GROUND
KNOCKED OUT OF THE GAME!
KRAKENS GO DEEP
KRAKENS HELD
KRAKENS HELD · <score line>
KRAKENS LEAD <opp>-<runs>
KRAKENS SCORE <k> · <score line>
KRAKENS SCORED <k>
LASER!
LATE
LAUNCHED!
LEFT ORBIT!
LEGEND
LET ME PITCH
LET'S GO!!
LET'S GOOO!
LEVEL <n>
LIFT OFF!
LIGHT TOWER · +400 BONUS
LIGHTS OUT!
LINE OUT
LINE OUT · +1 JUICE
LINEA!
LOCKED HIM UP!
LOCKED IN
LOCKED IN!
LOST THE BRAWL!
LOW-GRAVITY POCKET
MADE HIM DANCE!
MADE THE PLAY!
MAKE THE CATCH!
MAKE THE PLAY!
MASH SPACE!
MASHED!
MAX POWER!
MEATBALL! · TOO EARLY
MEATBALL! · TOO LATE
METER FILLED · +<bonus> FOR <n> PITCH SAVED · NEXT: <need>
METER FILLED · +<bonus> FOR <n> PITCHES SAVED · NEXT: <need>
METER FILLED · NEXT: <need>
MISSED BY A FOOT! · STRIKE <n>
MISSION CONTROL · +250 BONUS
MOON HOP!
MOONBASE DOME · +600 BONUS
MOONSHOT
MOONSHOT MAYHEM
MOONSHOT!
MOONWALK!
MOUSE AIMS · 1-4 PICKS · CLICK OR SPACE TO PITCH
MURKED HIM!
NASTY! · STRIKE <n>
NEEDED IT IN THE AIR · −<v>
NEEDED IT ON THE GROUND · −<v>
NEXT BATTER RATTLED
NEXT BATTER RATTLED · OVERDRIVE READY
NEXT STOP: EARTH
NO CHANGE · +1 JUICE
NO CONTACT · 0
NO DOUBLE PLAY · SAFE AT FIRST
NO DOUBLE PLAY · SAFE AT FIRST · +1 JUICE
NO DOUBLE PLAY · SAFE AT FIRST · PERFECT JUMP
NO DOUBLE PLAY · SAFE AT FIRST · PERFECT JUMP · +2 JUICE
NO DOUBTER!
NO HARM DONE
NO JUICE · PERFECT STRIKES, OUTS AND STRIKEOUTS BUILD IT
NO OUTS · NO SCORE · JUST HIT
NO, STAY
NOBODY IS RATTLED NOW
NOW BATTING
NOW PITCHING
NUKED!
OBLITERATED!
OFF HIS CHEST!
OFF THE ARCADE
OFF THE BAG
OFF THE BATTER'S EYE!
OFF THE BIG BOARD!
OFF THE COLA CAN!
OFF THE END
OFF THE FOUL POLE
OFF THE IRONWORK!
OFF THE LIGHT TOWER
OFF THE LIGHT TOWER!
OFF THE POLE!
OFF THE PORCH
OFF THE RAMP
OFF THE RAMP · +<v> +<ft> FT
OFF THE TOP OF THE WALL
OFF THE TOWER!
OFF THE WALL
OKAY
ON A HEATER!
ON THE BLACK!
ON THE MONEY · +<v> +<ft> FT
ON TIME
OOF!
OPPO TACO!
OUT <n> OF 10
OUT <n> OF 3 · MULTIPLIER BACK TO x1
OUT AT SECOND
OUT AT SECOND · +1 JUICE
OUT AT THE PLATE!
OUT AT THIRD
OUT AT THIRD · +1 JUICE
OUT!
OUTTA HERE!
OVER HIS GLOVE!
OVERDRIVE
OVERDRIVE ACTIVE
OVERDRIVE OFF · STILL CHARGED
OVERDRIVE ON
OVERDRIVE READY
OVERDRIVE READY · EVERY AT-BAT UNTIL AN OUT
OVERDRIVE READY!
OVERDRIVE SHOWDOWN
OVERDRIVE · PICK ANY JUICE PITCH · FREE
OVERDRIVE!
OVERTHREW IT · WILD
PAINTED!
PERFECT JUMP
PERFECT JUMP · +2 JUICE
PERFECT RELEASE!
PERFECT!
PIMPED IT!
PITCHER
PITCHER OVERDRIVE
PITCHER OVERDRIVE!
PITCHING CHANGE
PLAKATA!
PLAY BALL!
PLUNKED HIM!
PLUNKED!
POINT AT THE ZONE TO AIM · 1-4 PICK A PITCH · SPACE OR CLICK THROW TO THROW
POP OUT
POPPED UP
POW!
POWER <n>%
PRACTICE: <hits> HITS IN <pa>[ · <n> HR][ · LONG <ft> FT]
PRO
PROJECTED <ft> FT · +<n> RUNS
PUNCHED OUT!
PURE GAS!
RAMPAGE!
RATINGS DOWN FOR THE GAME
RATINGS UP · +2 JUICE
RIPPED!
ROB HIM!
ROBBED AT THE WALL
ROBBED HIM!
ROBBED!
ROPED!
ROUND <n>
ROUND <n> · <have> / <need> · <n> PITCH(ES) LEFT · TOTAL <total>
SAFE!
SAT HIM DOWN!
SAT ON IT!
SAYONARA!
SCORCHED!
SCOREBOARD!
SCOUTING REPORT · HIT THE GOLD TARGET TO PUT HIM AWAY
SCREAMER!
SCRUB THE LAUNCH!
SEE YA!
SEND HIM HOME?
SEND HIM TO THIRD?
SENDING A MESSAGE...
SHAKEN UP
SHOOK IT OFF!
SHOWDOWN
SHOWDOWN!
SIGNAL LOST!
SINGLE
SINGLE!
SIT DOWN!
SMELL YA!
SMELL YA, BALL!
SMOKED!
SNAG IT!
SNAGGED BY THE PITCHER
SNARED IT!
SOLID
SQUARED UP
STEAL 2ND?
STEAL 3RD?
STEAL SECOND
STEAL THIRD
STOLEN BASE
STOLEN BASE · +1 JUICE
STOLEN BASE · PERFECT JUMP
STOLEN BASE · PERFECT JUMP · +2 JUICE
STOP IT ON GREEN
STRIKE <n> · SAME LOOK, DIFFERENT PITCH
STRIKE ONE · <balls>-<strikes>
STRIKE ONE!
STRIKE THEM OUT
STRIKE TWO · <balls>-<strikes>
STRIKE TWO!
STROKED!
STRUCK OUT
STUNG IT!
STUNT ON 'EM!
SWING AND A MISS · STRIKE <n>
SWING TO SKIP
SWINGING
TAG UP?
TAGGING UP
TAKE YOUR BASE
TAKE-OUT KICK
TAP AGAIN AS THE RING MEETS THE CIRCLE
TAP ANYWHERE WHEN THE RING MEETS THE CIRCLE
TAP AT THE TOP FOR POWER
TAP IT! ▼
TAP ON THE YELLOW LINE
TAP TO SKIP
TAP!
TAP! TAP! TAP!
TAPE-MEASURE SHOT
TARGET · +100 BONUS
TATER!
TATTOOED!
TEN OUTS · ANYTHING THAT STAYS IN THE PARK IS AN OUT
TEN PITCHES · FILL THE METER
THAT WAS YOUR PITCH · 0
THAT'S GONE...
THE BIG BOARD · +400 BONUS
THE DUEL · <your arm> <ovr> vs <name> <ovr> · YOUR EDGE
THE EAGLE HAS BEEN HIT!
THE EAGLE HAS LANDED
THE GAUNTLET
THE LANDER · +1500 BONUS
THE PITCHER HAS IT · GOING FOR TWO
THE PITCHING STEPS UP
THE ROCKET · +1000 BONUS
THE RUN COMES OFF THE BOARD
THE RUN COMES OFF THE BOARD · +1 JUICE
THE RUN SCORES
THREE BAGS!
THREE OUTS · BUILD YOUR MULTIPLIER
THROW HIM OUT!
TIED <runs>-<opp>
TIPPED
TOMAHAWKED!
TOO EARLY · HUNG IT
TOO EARLY!
TOO HOT TO HANDLE
TOO LATE · HUNG IT
TOO LATE!
TOOK YOU DEEP
TOOK YOU TO THE MOON
TOPSPUN IT
TORCHED!
TOUCH 'EM ALL!
TOWER LAMPS · +750 BONUS
TRIPLE
TRIPLE!
TUNNELED!
TURNED ON!
TWO BAGGER!
TWO BAGS!
TWO FOR ONE
WALK
WALK-OFF!
WAY EARLY
WAY LATE
WAY UP THERE!
WEAK
WEEKLY CHALLENGE
WEEKLY: <score> · <mult> · OUTS <n>/3 · <TIER>
WELL STRUCK!
WHAM!
WHAT A CATCH!
WHAT A GRAB!
WHAT A SHOT!
WHIFF!
WON THE BRAWL!
WORE IT!
WRONG FIELD · −<v>
YEETED!
YESSIR!
YOU CAUSED AN ALIEN INVASION
YOU CHASED HIM!
YOU HIT IT INTO ORBIT!
YOU ROCKED HIM!
YOU SHELLED HIM!
YOU WENT YA YA!
YOU WENT YARD!
YOU'RE CARVING!
YOU'RE COOKING!
YOU'RE DEALING!
YOU'RE GOING HAM!
YOU'RE GOING OFF!
YOU'RE ON A TEAR!
YOU'RE ON ONE!
YOU'RE ON THE MOUND!
YOU'RE RAKING!
YOU'RE SEEING IT!
YOU'RE SHOVING!
YOU'RE TEEING OFF!
YOU'RE UNCONSCIOUS!
YOU'RE UNSTOPPABLE!
YOUR OVERDRIVE
ZAPP COLA CAN · +250 BONUS
tap it, then swing
… · NEED <n> TO WIN
▲ RATINGS UP · +2 JUICE
▼ RATINGS DOWN
✓
🔥 <name> IS LOCKED IN!
```

## STRINGS.md compared (`port/data/STRINGS.md`)

Method: STRINGS.md lists quoted pieces of text, not whole built lines, so the check is piece by piece. 512 all-capital quoted pieces were pulled by script from every `pop(` and `timing(` call and the tables they read (strikeout lists, event table, shouts, tags, labels, mound hints, the static HUD words), and each was looked up in the 1109 distinct entries of STRINGS.md.

### In the code but missing from STRINGS.md

Whole callouts and lines:

```
BROKE IT UP!    (line 4349)
CHANGE SIDES?    (line 1105)
CLIMBED THE LADDER · POPPED UP    (line 2012)
COMEBACKER!    (line 5151)
FOUL    (line 5135)
GET OUTTA HERE, BALL!    (line 5047)
GOLD = SAFE +2 JUICE · GREEN = SAFE    (line 4424)
GOT ON TOP OF IT    (line 4924)
HE CHASED IT AGAIN · YOU'RE READING HIM    (line 1919)
HE'S CATCHING UP TO THE HEAT · CHANGE SPEEDS    (line 1920)
HE'S SEEN ENOUGH OF THAT · HE LAID OFF    (line 1906)
HE'S WAITING ON THE SLOW STUFF · CHANGE SPEEDS    (line 1920)
HUNG IT · HE DID NOT MISS IT    (line 2010)
JUICE READY!    (line 1130)
KEEP HITTING    (line 1105)
KEPT IT DOWN · ON THE GROUND    (line 2011)
LET ME PITCH    (line 1105)
NO DOUBLE PLAY · SAFE AT FIRST    (line 4349)
NO, STAY    (line 1171)
OVERDRIVE ACTIVE    (line 1174)
THE PITCHER HAS IT · GOING FOR TWO    (line 5151)
WALK    (line 1996)
WHAT A SHOT!    (line 5047)
YOU HIT IT INTO ORBIT!    (line 1169)
```

Small pieces used to build lines (also absent, listed for completeness):

```
1ST    (line 4106)
2ND    (line 4106)
3RD    (line 4106)
4TH    (line 4106)
5TH    (line 4106)
6TH    (line 4106)
7TH    (line 4106)
8TH    (line 4106)
9TH    (line 4106)
A LITTLE    (line 1993)
BALL    (line 6730)
BATTER ·    (line 1993)
DISH    (line 7194)
ES    (line 7273)
FOR    (line 7273)
FT    (line 2042)
GO?    (line 1171)
HR    (line 7199)
LATE    (line 1993)
MPH    (line 5022)
NEED    (line 5113)
OF 10    (line 7191)
OF 3    (line 1659)
OKAY    (line 5022)
ON IT    (line 2032)
ONE    (line 5126)
OUT    (line 7187)
RUN    (line 4254)
STEAL    (line 1171)
TWO    (line 5126)
WAY    (line 2032)
WEAK    (line 5022)
· LV    (line 7199)
```

### In STRINGS.md but no longer in the code

Checked for every entry in the file (all sections, not only callouts): the entry does not appear anywhere in `index.html` as a whole word or phrase.

```
YEAH!!    (STRINGS.md section stickHint)
FLOATING    (STRINGS.md section hud)
LOADING PLAYERS…    (STRINGS.md section startGame)
ERROR · BAD THROW    (STRINGS.md section judge0)
ERROR · PULLED HIM OFF THE BAG    (STRINGS.md section judge0)
TOPPED IT    (STRINGS.md section tryContact)
```

## Not resolved, or to be read with care

- Daily challenge second line (line 7159): built from the daily tables (`SCN_PARTS`, `SCN_PITCH`, line 7084), upper-cased. The pieces are: situations "Bases loaded, 2 out", "Runner on third, 1 out", "Runner on first, nobody out", "Bases empty, 2 out", "Runner on second, 1 out", "Bases empty, nobody out", "Runners on the corners, 1 out", "Runner on second, nobody out"; scores "down 2", "down 1", "tied", "up 1", "down 3"; goals "Drive in a run", "Get a hit", "Go deep", "Reach base", "Take the lead", "Strike out the first hitter", "Get out of it without a run", "Retire the first hitter". Which combine on which day was not traced.
- Flight tags (`<TAG>`): the lists in B were collected by pattern from `simulate`, `judge`, `tryContact` and `cqSetup`. Which tags can actually reach a hit line versus a homer line was not proven case by case (OFF THE FOUL POLE and OFF THE TOP OF THE WALL are set only when the ball becomes a homer; MOON HOP! is dropped unless the ball was a hit; TOPSPIN SINKER is a flight kind that is never shown; TOO HOT TO HANDLE only appears on the pitching side).
- `<pitch name>`, player names, badge names, fielder names, camera names other than the five listed: tables not expanded here.
- The mound count line's runners piece (`on`, line 1658) and the practice banner (`PRACTICE: <hits> HITS IN <pa>[ · <n> HR][ · LONG <ft> FT]`, line 7199) are HUD lines, given as templates only.
- Chances and thresholds in the Trigger column are copied from the code at the call site; the conditions further upstream (when an event is offered at all) are summarized, not exhaustively traced.
- Lifetimes are the CSS animation lengths. The effective time on screen is shorter whenever one of the clears in A.1 fires first; that was read from the code, not timed in play.
- `sharp` calls: the code's own "callout is up" clock still counts 1.7 s for them (NOW BATTING delay, badge hold), though the lettering is gone at .8 s.

