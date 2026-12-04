# The campaign: four leagues, played as roguelike runs (Q57)

Checked 4 Dec against BUILD 1066 by the web session: the `DIFF` tier numbers (line 4690), the level curve (250 x L x (L-1) / 2, line 7305), the XP a game pays (50 + 10 a run + 100 for a win, line 5310) and the lore club list (line 2155) match the code. Everything else is design: nothing here has been built, played or timed, and every time, cost and carry number is an estimate. The owner rules on it as D56 (the design, items a to k) and D57 (launch build or first update).

Draft for `port/CAMPAIGN_LEAGUES.md`. Answers Q57's six points in order. Nothing here is built in either game; it is a design to build toward once the owner rules (table at the end, D56a on). Every line is marked: **web as-is (line N)** is what BUILD 1066 does today, **new** is design, **my estimate** is a number or a time I have not measured. Line numbers are `index.html` at BUILD 1066. Where Unity is ahead (`UNITY_FIRST.md`), it says so.

The owner, his words: "make it like the lunar league, the galatic league, the intergalactic league, universal league"; "it gets harder in difficulty every level you advance to"; "You're playing for the title in each series"; roguelike elements "for replayability". His standing rules apply to all of it: fair (a winner never gets the wrong result), fast (no dead waits, everything skippable), no paying to win, nothing that expires, text never covers players or controls.

The one-line pitch: **climb a league one game at a time, then win the title series, with a new club, a new park condition and a new pick every stop, and three strikes to lose.**

---

## 1. The structure

### 1.1 The four leagues, in order (new)
- LUNAR, then GALACTIC, then INTERGALACTIC, then UNIVERSAL. A league opens when you win the title of the one before it. LUNAR is open from the start (when the campaign itself opens is D23's call).
- A **run** is one league, start to finish. You pick an open league, play it to a title or to strike three, and the run is over. Your next run can be the same league again or the next one up once it is open.
- A **level** is one stop on that league's map. Every league has four:

| Level | What it is | Opponent | Games |
|---|---|---|---|
| 1 | Opening game | a club drawn from the run's seed | 1 (win to move on) |
| 2 | Road game | another club from the seed | 1 |
| 3 | Pennant game | another club from the seed | 1 |
| 4 | THE TITLE SERIES | the league's champion club (the one not met yet) | best of three |

- Four levels times four leagues is 16 levels in the whole campaign (new).
- **Win every level to move on.** A lost game in levels 1 to 3 is a strike, and you play that level again against the same club with a fresh seed (section 2.1).

### 1.2 One game, and how long a run is
- A campaign game is the same three-inning game as Play Ball (web as-is; the start screen's FULL GAME / HITTING ONLY and the pause menu's SIM THIS HALF, review 199, are Unity-first rows in `UNITY_FIRST.md`). No new game length to build or balance.
- Hit and pitch, or hitting only, **chosen per game** on the level card, the same choice as Play Ball (new for the campaign; the choice itself exists in Unity). Hitting only sims the CPU's half, with the same park condition applied.
- One game is one sitting: about 5 minutes hitting only, about 10 minutes full (my estimate; nobody has timed a full three-inning game on a phone, worth timing on the 11 Dec phone build).
- A run is 5 games when everything goes right (3 levels plus a 2-0 sweep) and 9 at most (two replays from strikes, then a 2-1 series). Typical: about 6 games, **about 30 minutes hitting only, about 60 full** (my estimate), spread over as many sittings as he likes. Resume (review 300) makes a run safe to put down after any pitch.
- Between games: the pick (section 2.2) and the level card, one tap each. No other stops.

### 1.3 Difficulty climbs every level (new, built from web as-is numbers)
The web build has seven tiers in `DIFF` (web as-is, line 4690); Unity added an eighth above INTERGALACTIC (UNITY_FIRST, 3 Dec: ring .32, dur .62, mid .19, brk 1.71). Eight tiers over four leagues is **two tiers per league**: a league starts on its lower tier and its title series is played on its upper tier, with levels 2 and 3 a third and two thirds of the way between. Every level is harder than the one before, and stepping into a new league is a full tier's jump, so moving up feels like moving up.

How to read the numbers (web as-is, line 4690 and its comments): **ring** is the bat ring and timing window (smaller is harder), **dur** the time the pitch takes to arrive (smaller is faster), **mid** the size of middle-middle for squared-up and perfect (smaller is harder), **brk** the break on every pitch (bigger is harder). ROOKIE and PRO have no brk in the table; they break at 1.

| League | Level | Tier position | ring | dur | mid | brk |
|---|---|---|---|---|---|---|
| LUNAR | 1 | ROOKIE (web as-is) | 1.18 | 1.10 | 1.35 | 1.00 |
| LUNAR | 2 | ROOKIE + 1/3 | 1.12 | 1.07 | 1.23 | 1.00 |
| LUNAR | 3 | ROOKIE + 2/3 | 1.06 | 1.03 | 1.12 | 1.00 |
| LUNAR | 4 title | PRO (web as-is) | 1.00 | 1.00 | 1.00 | 1.00 |
| GALACTIC | 1 | ALL-STAR (web as-is) | .80 | .90 | .65 | 1.08 |
| GALACTIC | 2 | ALL-STAR + 1/3 | .75 | .88 | .60 | 1.12 |
| GALACTIC | 3 | ALL-STAR + 2/3 | .71 | .86 | .55 | 1.16 |
| GALACTIC | 4 title | LEGEND (web as-is) | .66 | .84 | .50 | 1.20 |
| INTERGALACTIC | 1 | MOONSHOT (web as-is) | .54 | .78 | .38 | 1.32 |
| INTERGALACTIC | 2 | MOONSHOT + 1/3 | .51 | .76 | .35 | 1.36 |
| INTERGALACTIC | 3 | MOONSHOT + 2/3 | .48 | .74 | .33 | 1.41 |
| INTERGALACTIC | 4 title | GALACTIC (web as-is) | .45 | .72 | .30 | 1.45 |
| UNIVERSAL | 1 | INTERGALACTIC (web as-is) | .38 | .67 | .24 | 1.58 |
| UNIVERSAL | 2 | INTERGALACTIC + 1/3 | .36 | .65 | .22 | 1.62 |
| UNIVERSAL | 3 | INTERGALACTIC + 2/3 | .34 | .64 | .21 | 1.67 |
| UNIVERSAL | 4 title | UNIVERSAL (Unity only) | .32 | .62 | .19 | 1.71 |

- In-between rows are straight-line blends of the two tiers, every number the same way (new; the arithmetic is mine, the end points are the code's).
- On the mound, step Unity's own per-tier numbers (power, window, scatter) the same way. The web build has no per-tier mound table: `diffI` is read only by the batting side, `DFX` (web as-is, line 4693).
- The big-inning ramp stays as it is on top of the level (web as-is, line 4692 to 4693: from the 4th run of one inning, up to 6 steps, ring down 6.5% a step). D13 is still open on it.
- The tier badges at the end of a game (`allstar`, `legend`, `moonshot`, `galactic`, web as-is, line 5304) pay on the whole tier a campaign game is played at or above (new rule, so a level 3 GALACTIC game counts as ALL-STAR).
- One naming snag: the GALACTIC league plays ALL-STAR to LEGEND, and the GALACTIC tier is the INTERGALACTIC league's title. In the campaign, show the league name and the level ("GALACTIC LEAGUE · LEVEL 2"), never the tier name. Tier names stay where they are today, in settings for free play (D56b).
- There is a precedent in the web build: the weekly challenge already steps the tier up during play, one tier per four hits, with THE PITCHING STEPS UP (web as-is, line 7181 and 7185).

### 1.4 The clubs (new)
- You are the Comets (the web build's only side; with team select, D50, any club).
- Unity has five clubs: Comets, Krakens, Vixens, Borgz, Bugz; three are coming. The web build's lore list is eight different names (TRANQUILITY COMETS, KEPLER KRAKENS, TYCHO THUNDER, APOLLO ACES, MARE MAMMOTHS, CRATER KINGS, ECLIPSE OUTLAWS, DARKSIDE DJINN; web as-is, line 2155). Which list is canon is open in `port/LORE_QUESTIONS.md`; this sheet uses Unity's.
- First version: the four opponents (Krakens, Vixens, Borgz, Bugz) are in every league. The seed deals three of them to levels 1 to 3 in a fresh order each run, and the fourth is the champion you meet in the title series. They are tougher each league through the tier, plus a small club ratings step per league (my estimate: CPU hitters' contact and power up 4% a league).
- Each club gets one **club trait**, shown on the level card, so a club plays like itself every time (new): Krakens run (steal more, Unity has the numbers in UNITY_FIRST 4 Dec); Vixens paint corners; Borgz throw a Juice pitch every inning; Bugz put the ball in play and hustle. Traits are settings on the core, not new code per club.
- Later: the three coming clubs become each league's champion (GALACTIC, INTERGALACTIC, UNIVERSAL), so a new league means a new face in the final.

---

## 2. Roguelike elements (the main ask)

What makes a run feel new every time is three draws per stop: **who you play, where and how you play (the park condition), and what you pick**. Those three, plus strikes to lose and titles to keep, are the first version. Everything else is ranked after.

### 2.1 FIRST VERSION (recommended)

**A. THREE STRIKES (lives) (new).** You start a run with no strikes. Lose a game in levels 1 to 3: strike one, and you replay that level. Strike three and you're out: the run ends where you stood. The title series has no strikes of its own: win two of three and you are champs; lose the series and the run ends as RUNNER-UP (kept on your card). Why strikes and not lives: it is the game's own language, a run reads like an at-bat, and "two strikes" is real pressure the player already knows.
- Strikes show as three small balls on the league map and the level card (two filled, one open), never in play.
- No dodging (review 300, rules 5 to 8): the strike is written the frame the last out is made. Quit mid-game and END GAME counts as a lost game, so it is a strike, and the button says so: END GAME (COUNTS AS A STRIKE).
- No bought strikes, ever.

**B. THE PICK, one of three, after every win (new).** After each win in levels 1 to 3 and after the title series' first win, three cards come up; tap one, it is yours for the rest of the run. Kinds, all built from things the game already has:
- **A perk for one of your hitters.** The card names the hitter and the perk: "OKAFOR LEARNS OPPO TACO". Taken from the 27 hitter perks that exist (`PERKS`, `PERKS2`, `PERKS3`, web as-is, line 3937 on: PROFESSIONAL HITTER, LIGHT TOWER POWER, OPPO TACO, CLUTCH GENE, TWO-OUT TERROR, RALLY CAP, DUCKS ON THE POND and the rest). Never a perk the hitter already has.
- **A Juice pitch for your staff.** From the Juice pitch list (web as-is, line 1545 to 1549: METEOR, RISER, ZIG-ZAG, CORKSCREW, BOOMERANG, KNUCKLER; the three Overdrive ones SUPERNOVA, GHOST BALL, BLACK HOLE only as a rare card). Unity has 13 pitches with their own sounds; use Unity's list.
- **A player signed off the club you just beat.** "SIGNED OFF THE KRAKENS: VREL". First version: he joins as your pinch hitter, one at-bat a game when you call him, carrying his own perk (the pinch-hit flow exists: GORMAK'S PINCH HITTER perk, web as-is, line 3937 on). Later: a full spot in the order.
- **A clubhouse edge**, one line each: HOT START (each game begins with Juice half full; the pitching challenge already starts at 50%, web as-is, line 7098), FRESH ARM (your starter tires 15% slower, my estimate), AHEAD IN THE COUNT (your leadoff man starts every inning 1-0), CLEAN SLATE (take one strike off; rare, only offered when you have one).
Rules: the three cards are dealt from the run's seed and saved before they are shown, so closing the app shows the same three (review 300, rule 7). No re-roll, no timer, no skip button needed (one tap is the skip). A card is never a downside. Cards stack within a run and are all gone when it ends. First version pool: about 18 cards (my estimate: 9 perks, 5 Juice pitches, the signing, 3 edges).

**C. TONIGHT AT THE PARK, one condition per level (new).** Every level card names one condition, drawn from the seed, and it holds for **both clubs** (fair: nothing helps the CPU only). Real baseball first:
- HOT NIGHT: the ball carries 5% farther (my estimate).
- WIND BLOWING IN: 5% shorter.
- WIND OUT TO LEFT: balls pulled to left carry 6% farther, the rest as usual.
- MOON HOP DAY: grounders take a Moon hop twice as often (the hop and its rules exist, BUILD 1066: only at 25 degrees or lower or 50 or higher; UNITY_FIRST 3 Dec has the hop kicking away from the fielder).
- HEAVY AIR: ball carries 4% less and pitches break 5% more.
- CLEAR NIGHT: no condition. One level in four on average, so a plain game is still normal.
Ball carry is already settings on the flight (the gravity pockets, `port/BALLPARKS_ACROSS_THE_SOLAR_SYSTEM.md`), so these are numbers, not new parks. Records still count; a record set under a condition says so in small text on the result ("HOT NIGHT").

**D. THE CLUTCH SPOT, risk and reward (new, uses the Daily engine).** Before each pick, one optional at-bat: a Daily Challenge style situation dealt from the run's seed ("Runner on third, 1 out, tied: take the lead"). Same situation engine as the Daily (web as-is: `SCN_PARTS` line 7084, `dailySpec` line 7093, `scnStart` line 7098; Unity has it). 30 to 90 seconds.
- Come through: the pick shows four cards instead of three, one of them gold (rare).
- Fail: the pick shows two cards.
- Pass: three cards as usual. PASS and STEP IN are side by side, one tap each.
It never costs a strike. It is the run's own "do you bunt or swing away" call, and nobody else's baseball game has it.

**E. A SEEDED, LOCKED RUN (new, review 300).** One seed is drawn when the run starts and saved at once. Every draw (clubs, conditions, picks, clutch spots, the pitches) comes from it, in order, saved before it is shown. Resume puts him at the last settled pitch. A crash or a dead battery never costs him a win: if the save says the game was won, it is paid on return (review 300, rule 9).

**F. WHAT CARRIES OVER (meta progress) (new).**
- Kept: XP and level (web as-is, line 7304 to 7307), trophies, league titles and runner-up finishes, which leagues are open, the best finish per league, the run count.
- Grows the pool, never your power: the first title in each league adds 3 new cards to the pick pool (the gold cards, the Overdrive Juice pitches, the clubs' best players to sign). More variety, never a bigger contact ring that the next run starts with. That keeps it fair and keeps a new player from being walled off by grind.
- Reset every run: strikes, picks, signed players, Juice and Overdrive meters.
- Nothing expires: a run left alone waits for him forever (no clock on a run).

### 2.2 LATER (ranked, after the first version is in hands)
1. **BULLETIN BOARD MATERIAL (risk and reward).** Before a level the next club talks: "KRAKENS SAY YOU CAN'T TOUCH THEIR HEAT." Take it up and their ace throws 5% faster that game; win and you get the gold pick. Ballplayer to the bone, and cheap once traits exist.
2. **SAVE THE CLOSER (bank your Juice).** Juice you have not spent when a game ends carries half into the next game; spend it now or bank it for the title series. Watch D9 (Juice snowballing) first.
3. **DOG DAYS (a ladder after the UNIVERSAL title).** Replay any league with DOG DAYS 1 to 10 switched on, each step one more handicap (one fewer strike, a tougher champion, the title series best of five, no clutch spots); conditions stay the same for both clubs. The long tail for the best players.
4. **RIVALS WHO REMEMBER.** The club that knocked you out last run is marked REVENGE GAME the next time you meet; beat them and the pick is gold.
5. **THE TRADE DEADLINE.** After level 2, once a run: swap one card you hold for one of two new ones.
6. **THE ARM CARRIES OVER.** Your pitchers' stamina carries between games in a run, so you manage a staff over a series, like a real pennant race. Needs the bullpen screen.
7. **A full roster spot** for the signed player (his own stance, walk-up and celebration on your side; that is the cost).
8. **SHORT PORCH and BIG YARD.** Fences moved in or out. Fair and very baseball, but it moves walls, so it waits for the park kit.
9. **THE DAILY RUN.** One seed for everybody each day, one try, a board of who went furthest. Needs the server (after launch, with leagues).

Not recommended at all: injuries (a loss you did not earn), anything that expires, a timer on the pick, re-rolls for anything, power you can buy.

---

## 3. The screens (new, all Unity)

Same look as the rest: dark navy, gold, the trophy plate (review 299). Upright first, sideways too. Every screen has one big green button low center (review 291).

1. **THE LEAGUE MAP.** One screen per league, a short climb bottom to top: four stops (the three games, then the title series as a trophy at the top), the league name big at the top, the moon or planet behind it. Each stop shows the club's logo once it is dealt, and a check when beaten. Strikes (three balls) under the league name. Picks held as a row of small cards along the bottom; tap one to read it. One button: PLAY BALL, straight to the next level card. Swipe sideways to the other leagues; a league not open shows its lock and one line, "WIN THE LUNAR TITLE".
2. **THE LEVEL CARD** (before every game, one tap): opponent and his club trait, TONIGHT AT THE PARK and its condition, "GALACTIC LEAGUE · LEVEL 2", strikes, HITTING ONLY / FULL GAME toggle, PLAY BALL. Up until he taps; a tap anywhere on PLAY BALL goes straight to the first walk-up.
3. **THE CLUTCH SPOT CARD** (replaced by THE STOP, item 9, per review 305; kept here for the record) (after a win, before the pick): the situation in one line, the reward in one line ("COME THROUGH: 4 CARDS, ONE GOLD"), STEP IN and PASS.
4. **THE PICK** (after a win): three cards side by side upright (each about 128 px wide at 440 wide, my estimate), sideways in a row with more room. Each card: kind icon, the name big, one line of what it does. Tap to take; it flies into the row on the map. A small trophy tick and a light haptic (review 298, SMALL). No confirm.
5. **THE TITLE SERIES.** The level card becomes a series card: both logos, the series score big (1-0), GAME 2. Between series games no pick unless he won the game; straight on.
6. **WINNING A TITLE.** The biggest reward moment in the game (review 298, LARGE: jingle, heavy haptic on the stamp): LUNAR LEAGUE CHAMPS stamped over the trophy, confetti, the season line (5-1, games won, homers, strikes left), the trophy flying into the player card. Skippable after .5 s. One button: PLAY ON, which opens the next league's map with its new lock breaking open; a small MAIN MENU.
7. **STRIKE THREE (the run is over).** Short and never a guilt screen: YOU'RE OUT in big letters, the league map with how far you climbed, best moment of the run (longest homer), what you keep (XP, any new trophy), one button RUN IT BACK (a new run of the same league, new seed), small MAIN MENU. Up in under 1.5 s with the button live (the Daily Victories rule, review 297).
9. **THE BOARD** (Q66, review 314; replaces THE STOP of review 305): the club's three stops as a short path across the top (done ones ticked, the one you are on lit, the BOSS GAME at the end with their ace's face), and under it the stop you are on as two cards side by side, each with its moment in one ballplayer line ("0-2 COUNT. PUT ONE IN PLAY."), its reward as an icon and a word (TRAIN, PICK 1 OF 2, GOLD, RAIN CHECK), the harder one marked with its twist in gold. Tap a card and you are in the moment; SKIP small and low. Upright the two cards sit side by side at about 200 px each; sideways they sit larger with the path on the left. RAIN CHECKS held show as small ticket stubs by the strikes slot.
10. **TRAIN** (after a stop is made, and after each level cleared): the four team bars stacked (POWER, CONTACT, SPEED, PITCHING), each a row of steps with a tick at the club's own card level, the steps you hold filled gold, the step you can add glowing. Tap a bar to put the point there; the bar fills with the small tick and light tap (review 298); the button reads PLAY BALL or CONTINUE. Upright the bars stack under the title; sideways they sit two by two. A point never waits unspent: leaving the screen puts it on the lowest bar.
11. **SETBACK NOTICE** (on the level card, never its own screen): one red row under TONIGHT AT THE PARK, the setback and what it does in one line ("TIRED ARM: YOUR STARTER GOES FOUR BATTERS LESS"), plus TRAINER'S ROOM if he holds it. Shown before PLAY BALL, never sprung mid-game.
8. **RESUME CARD** (on launch, a run in progress): the league, level, score if mid-game, RESUME big, END GAME (COUNTS AS A STRIKE) small (review 300).

---

## 4. Rewards

### 4.1 XP (web as-is numbers, new campaign bonuses)
- Each campaign game pays what Play Ball pays: 50 + 10 a run scored + 100 for a win (web as-is, line 5310).
- On top (new, my estimate): +100 for each level cleared; a title pays LUNAR 500, GALACTIC 1,000, INTERGALACTIC 1,500, UNIVERSAL 2,500; RUNNER-UP pays half. Paid once per run, at the moment it is won (locked first, review 300).
- The level curve (web as-is, line 7305): level L needs 125 x L x (L - 1) XP in all; level 5 is 2,500, level 10 is 11,250, level 20 is 47,500. A typical LUNAR title run is about 1,800 XP (6 games at about 210, plus 300 for levels, plus 500): from nothing, about level 4 (my estimate). The level titles stay as they are (ROOKIE, PROSPECT, REGULAR, SLUGGER, ALL-STAR, MVP, LEGEND, MOONSHOT; web as-is, line 7304).
- The XP line under the result stays the one line it is today (`xpLine`, web as-is, line 7307), with LEVEL UP! and NEW CELEBRATION.

### 4.2 The next-reward strip (new)
One line on the map and on the result: the nearest thing he can reach. In order of what is closest: "1 WIN TO THE TITLE SERIES", "WIN THE SERIES: LUNAR LEAGUE CHAMPS", "120 XP TO LEVEL 6", "WIN THE LUNAR TITLE TO OPEN THE GALACTIC LEAGUE".

### 4.3 The player card (new, `port/CAREER_AND_PLAYER_CARD.md`)
- A row of four league trophies: empty outline, silver (runner-up), gold (champs), with a small count for repeat titles (LUNAR x3).
- Best finish in his highest open league. Run count. Fewest strikes in a title run.

### 4.4 Trophies (new; plates per review 299, sound and haptics per review 298)
- LUNAR CHAMPS, GALACTIC CHAMPS, INTERGALACTIC CHAMPS, UNIVERSAL CHAMPS.
- CLEAN SHEET: a title with no strikes.
- SWEEP: win a title series 2-0.
- TWO-STRIKE HITTER: win a title with two strikes on you.
- GRAND SLAM OF TITLES: all four.
- CLUTCH: come through on 10 clutch spots.
Each plates once, the first time (UNITY_FIRST 4 Dec). The web build's case is the `BADGES` list (web as-is, line 5267); add these to Unity's case, not the web's.

---

## 5. What the core needs that it does not have

Unity has the Daily situation engine, eight tiers, five clubs as data, perks and Juice pitches. To run the campaign it also needs (all new):
1. **Difficulty as a position, not a whole tier.** `DFX` reads `DIFF[diffI]` (web as-is, line 4693); the campaign needs a blend between two tiers. Same for Unity's mound numbers.
2. **A club as data with a strength step and a trait.** Ratings scaled per league, one trait switch each (steals, corners, Juice per inning, hustle).
3. **Perks by slot, not by name.** The web build keys perks to the named hitter (`PERKS.RAZOR` and so on, line 3937). A pick grants a perk to any hitter, so the core must ask "does this hitter hold perk X" rather than "is this RAZOR".
4. **A staff's Juice pitch list that can grow** during a run.
5. **Park conditions as settings on the flight and the hop chance**, applied to both clubs and to the simmed half.
6. **The run save**: seed and draw position, league, level, strikes, held cards, signed player, series score, plus everything review 300 saves for the game in progress. Locked in the frame a game is decided.
7. **The clutch spot**: the situation engine started from the run's seed instead of the date (the Daily picks by `dayStr()`, web as-is, line 7093).
8. **The pinch hitter from another club** batting for you (his body, his stance; the walk-up and celebration can be the generic ones in the first version).
9. **Five screens**: map, level card, clutch card, pick, title (the result and resume screens exist or are planned).
10. **Pick and condition tables as data** (name, kind, effect numbers, rarity, when it unlocks), never code per card.

None of this touches the hitting feel; the level only picks which numbers the existing feel runs on.

---

## 6. What could be in the 15 Jan build if D37 adds it

**The small cut: "THE LUNAR LEAGUE"** (my estimate on all costs):
- In: the LUNAR league only, four levels, three strikes, the run save and lock, the pick of three from a pool of 12 (6 perks, 3 Juice pitches, HOT START, FRESH ARM, CLEAN SLATE), three conditions (HOT NIGHT, WIND BLOWING IN, CLEAR NIGHT), the four Unity opponents with no traits, the LUNAR CHAMPS trophy and stamp, XP bonuses, the map, level card, pick and title screens built simply.
- Out until the first update: the other three leagues, the clutch spot, the signing, club traits, the player card row, the extra trophies.
- Why LUNAR alone and not all four: the other three are mostly data, but each needs its difficulty and clubs played through and balanced, and UNIVERSAL is a tier the web build does not have. Shipping a ladder whose top has not been played would break "never the wrong result" the first time a stuck run shows up.
- What it costs: about 6 to 8 Unity working days to build plus 2 days of play testing a full run on the phone (my estimate). The run save is most of the risk, and much of it is the review 300 work already planned for the game and the Daily.
- What it costs the clock: the dated list has the Derby on 18 Dec, the Daily on 23 Dec and the freeze on 29 Dec (`LAUNCH_TIMELINE.md`, review 288). Eight to ten more days do not fit between those without something coming out. Honest recommendation: **not in the launch build**; ship it as the first update, about three to four weeks after 15 Jan, and keep the core needs (5.1, 5.3, 5.6) shaped for it now so it is cheap later. If he wants it at launch, the trade I would make is Home Run Derby out and LUNAR LEAGUE in, both being "a reason to play again" mode.

---

## Owner decisions

| # | Question | Asked | Where it matters | Detail |
|---|---|---|---|---|
| D56a | Campaign shape: a run is one league of four levels (three single games, then a best-of-three title series); win each level to move on; win the title to open the next league. Recommended: yes. | 4 Dec | Q57 | Section 1.1. Typical run about 6 games, about 30 min hitting only, about 60 full (my estimate) |
| D56b | Difficulty: two tiers per league, a third of a tier harder every level (LUNAR runs ROOKIE to PRO; UNIVERSAL runs INTERGALACTIC to UNIVERSAL), and the campaign shows league names only, never tier names. Recommended: yes. | 4 Dec | Q57 | Section 1.3 table. Needs the eighth tier, Unity only today |
| D56c | Game length: the same three-inning game, with hitting only or full game chosen per game on the level card. Recommended: yes, no new length to build. | 4 Dec | Q57 | Section 1.2 |
| D56d | Lives: three strikes a run; a lost game is a strike and you replay that level; the title series has no strikes and losing it ends the run as runner-up; quitting a game counts as a strike. Recommended: yes. | 4 Dec | Q57 | Section 2.1 A; review 300 |
| D56e | The pick after every win: one of three cards (a hitter's perk, a Juice pitch, a signed player, a clubhouse edge), no re-rolls, never a downside, all gone when the run ends. Recommended: yes. | 4 Dec | Q57 | Section 2.1 B; about 18 cards first |
| D56f | The signed player off a beaten club joins first as your pinch hitter (one at-bat a game), a full spot in the order later. Recommended: yes. | 4 Dec | Q57 | Section 2.1 B; full spot needs his walk-up and celebration on our side |
| D56g | Tonight at the park: one condition per level (hot night, wind in, wind out to left, Moon hop day, heavy air, clear night), always the same for both clubs; short porch and big yard later. Recommended: yes. | 4 Dec | Q57 | Section 2.1 C; carry numbers are my estimate |
| D56h | The clutch spot: an optional Daily-style at-bat before each pick; come through and you choose from four cards with one gold, fail and you choose from two, pass and it is three. Recommended: yes, in the first version. | 4 Dec | Q57 | Section 2.1 D; reuses the Daily engine |
| D56i | What carries over: XP, titles, trophies, open leagues, and new cards in the pool; never power that makes the next run easier. Recommended: yes. | 4 Dec | Q57 | Section 2.1 F |
| D56j | Clubs: Unity's four opponents in every league, dealt in a fresh order each run, the champion in the title series, one trait each; the three coming clubs become league champions later. And which club list is canon, Unity's five or the lore's eight? Recommended: Unity's. | 4 Dec | Q57 | Section 1.4; `port/LORE_QUESTIONS.md` |
| D56k | Title rewards: XP (LUNAR 500 up to UNIVERSAL 2,500, runner-up half), a trophy per league and four on the player card, no currency. Recommended: yes. | 4 Dec | Q57 | Section 4 |
| D57 | Launch: the LUNAR LEAGUE cut in the 15 Jan build (8 to 10 days, does not fit without a trade, e.g. Derby out), or the first update about three to four weeks after launch? Recommended: first update. | 4 Dec | Q57 | Section 6; rides on D37 |
