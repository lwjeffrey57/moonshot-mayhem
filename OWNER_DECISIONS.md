# The owner's decisions: open questions and rulings

One list both sides read. If it is under OPEN, nobody builds it on a guess. When the owner answers, the web-build session moves it to DECIDED with the date and his words. (His own to-do list of things only he can give is the Google Doc named in `CLAUDE.md`; this file is only about rulings.)

## OPEN (waiting on the owner)

| # | Question | Asked | Where it matters | Detail |
|---|---|---|---|---|
| D1 | The one-line vision for the game (the line every feature is checked against). Starters: "Every swing could leave the planet." / "Swing big, play fast, never get cheated." / "Arcade power, real ballplayer feel." | 2 Dec | both | `port/DESIGN_TALKS_LESSONS.md` 2.1 |
| D2 | Should POWER light up as a warning when the CPU throws a Juice pitch? Today it only lights when you arm your own Juice. | 2 Dec | both | review 222, 223 |
| D3 | Timing bar blue and on fire: only on Overdrive contact (today), or on every perfect swing too? | 2 Dec | both | review 225 |
| D4 | The lava pit in front of the batter's eye (built in Unity on his pick): should the web build match it? | 2 Dec | web | review 226 |
| D5 | Clean up the web build's loading screen (hide the HUD behind it, move the settings off it)? | 2 Dec | web | review 227 |
| D6 | The Showdown banner: fix its readability in the web build too? And in Unity, keep the new VS stamp and the faces on the panels? | 2 Dec | both | review 229 |
| D7 | Fix the web build so OUTTA HERE! and the horn do not land in the middle of an Overdrive show? | 2 Dec | web | review 230 |
| D8 | Show the ball arriving in the first baseman's glove in the web build too (Unity is building it)? | 3 Dec | web | review 232 |
| D9 | Check whether Locked In and Juice snowball, and whether the team that is behind needs a small Juice bump? | 2 Dec | web | `port/DESIGN_TALKS_LESSONS.md` 2.3 |
| D10 | The third out / CHANGE SIDES: keep it, or the broadcast-style transition? | 1 Dec | both | review 199 |
| D11 | For each row in `UNITY_FIRST.md` (things built in Unity first): should the web build be brought up to match, or stay as it is? | 3 Dec | web | `UNITY_FIRST.md` |
| D12 | New camera cuts so the jet flyover and the laser show are actually seen (three short shots each, after the ball's flight; not in the web build today). Unity builds a first version; add them to the web build too? And when a homer gets both the flyover and the trot: Unity is building it so the jets' shots take the place of the jog round the bases (same length as today) and the celebration at the plate is always seen; or would you rather see the jets first and then the whole trot (about 4 seconds longer)? | 3 Dec | both | review 240, 241, 253 |
| D13 | The big-inning ramp: today it starts at the 4th run of ONE inning, gets harder with each run after (up to six steps), resets when the inning ends, and nothing on screen says so. Keep that, or change it (a step every four runs across the whole game? a sign that it is on?) | 3 Dec | both | review 244 |
| D15 | The stop-the-needle bar: the web build's has no hash marks. Add a ruler of tick marks along it (both builds), or leave it plain? | 3 Dec | both | review 247 |
| D16 | Menu sounds: the web build's menus are silent on a tap. Add a soft tick per press (both builds)? | 3 Dec | both | review 248 |
| D17 | The ball in the catcher's mitt: the web build just makes the ball vanish at the plate (and shows no catcher at all while you hit). Unity is building it so the pitch ends in the mitt, per your 2 Dec ruling. Bring the web build up to match when you pitch, or leave it to Unity? | 3 Dec | web | review 251 |
| D18 | The halo board while YOU pitch: today it only shows the idle lines and Overdrive (no TWO STRIKES, no K for your own strikeouts), and from the code it would say HOME RUN! for a Krakens homer. What should it say when you are on the mound (your strikeouts, their hits)? | 3 Dec | both | review 250 |
| D19 | The same animation twice in a row: celebrations, walk-ups and your pitcher's strikeout routine never repeat the last one, but the CPU pitcher's taunts, your hitter's strikeout sulk, the pitcher's head-down after a homer, the brawl reactions and slide-or-kick are pure luck and do repeat. Make "never the same as the last one" the rule for every pool, in both builds? (Unity is told to build it that way unless you say no.) | 3 Dec | both | review 252, `port/NO_REPEAT_RULES.md` |
| D20 | A brand-new player's first open: straight to the plate and his first swing, with the main menu met after the first game (recommended), or a main menu with one big PLAY BALL? | 3 Dec | app | `port/FIRST_TIME_EXPERIENCE.md` step 2 |
| D21 | Promise a new player his first homer inside the first session (if he has not hit one by about his fifth at-bat, the next ball he squares up on POWER goes out), or leave it to him? Today it is only made likelier. | 3 Dec | both | `port/FIRST_TIME_EXPERIENCE.md` step 4 |
| D22 | The first game: hitting only, with pitching taught in game two (recommended), or both from the start? | 3 Dec | app | `port/FIRST_TIME_EXPERIENCE.md` step 6 |
| D23 | Which modes are open on day one, and what opens the rest (games played, days, level)? | 3 Dec | app | `port/FIRST_TIME_EXPERIENCE.md` step 8 |
| D24 | How long is a new player's first game? Recommended: short, about five minutes, so he reaches his rewards and PLAY AGAIN before he puts the phone down. | 3 Dec | app | `port/FIRST_TIME_EXPERIENCE.md` step 7 |
| D25 | The callout families, word by word. You said contact words (PLAKATA!) are one thing and celly words (YOU'RE GOING OFF!) another. Both builds now shout only celly words at the plate (PIMPED IT!, STUNT ON 'EM!, FLEX ON 'EM!, YOU WENT YARD!, TOUCH 'EM ALL!, YOU WENT YA YA!, BEAST MODE!, YESSIR!, LET'S GOOO!) and the ball words (BIG FLY!, TATER!, NUKED!, SAYONARA!, GO, BALL! and their kind) come up as the homer call. Any word in the wrong family? | 3 Dec | both | review 255 |
| D26 | One screenshot from your iPhone of any orange call (CRUSHED!, GONE!) on BUILD 1064, so Unity can match how Safari draws the outline and the drop under the letters. The test rig is not Safari. | 3 Dec | both | review 256 |
| D27 | A flaw seen in test stills, not fixed: on a phone, the gold shout after a homer (PIMPED IT!, BEAST MODE!) sits across your hitter during the plate celebration instead of above his head (`port/look/phone_74`, `phone_75`). Fix it here so it always clears his head? Check it on your phone first: the test rig's lens is wider than the game's. | 3 Dec | web | review 259 |
| D28 | Moon hops. Today a hop is called (MOON HOP!) and counted only when you are hitting; when you pitch the ball still hops but nothing says so. Call it on defense too? And when a hop beats the fielder, should he be shown eaten up by it (today he just misses)? | 3 Dec | both | review 260 |
| D29 | Two badge flaws seen in test stills, not fixed. (1) With the phone held sideways, the ACHIEVEMENT UNLOCKED plate comes up dead center, over your hitter and the strike zone (`port/look/phone_89`). Move it up top here? (2) When two badges land on one play, some lesser badges get shown ahead of the grand slam badge. Fix the order so the proudest always leads? | 3 Dec | web | review 261 |
| D30 | Overdrive homers, three things the web build does today that you may not want. (1) On the blimp shot the fire behind the ball is ORANGE even in Overdrive (`port/look/phone_110`); make it blue here too? (2) On the Earth show the blue fire thins to a hair line far out; keep it fat all the way in both builds? (3) A show homer (Earth, satellite, orbit) can still read OFF THE TOP OF THE WALL or BACKSPIN CARRY on its line; Unity already drops it, drop it here too? Recommended: yes to all three. | 3 Dec | both | review 263, 264 |
| D31 | The big rocket beyond left-center has no hit box in the web build: a homer flies straight through it. Looks like a miss, not a choice. Give it one in both builds (the ball bangs off it like the towers)? Recommended: yes. | 3 Dec | both | review 266 |
| D32 | The laser show. In this build the lasers have no camera shots of their own: they just play over the normal homer pictures (the ball, the trot, the plate celebration). Unity had added held shots of the park for them, and you said they did not match. Match the web (no special shots), or do you want park shots for the lasers in both builds? Also: after a homer with no trot the lasers stay on a couple of seconds into the next hitter's walk-up; cut them at the walk-up? | 3 Dec | both | review 269 |
| D33 | The crowd at the change of sides. This build plays no roar for the change itself. The only roar you can hear there is the one for a strikeout or a great play that made the last out, still dying away as the INNING call comes up. Keep that, or cut it short at the INNING call so the change is always quiet? | 3 Dec | both | review 270 |
| D34 | LIGHTS OUT on a phone, seen in test stills, not fixed: after the cut to the side camera the ball is off the left edge of the screen for about a second, so you watch the tower and then the ball shows up (`port/look/phone_124`, `phone_125`). Also an old PERFECT! call rides over the ball. Fix here so the ball is in the picture from the cut? Recommended: yes. | 3 Dec | web | review 272 |
| D35 | The halo board and the corners, for Unity (review 274, 275; stills `port/look/pc_75`, `pc_78`, `pc_79`). In the web build the board has a hard corner in right-center because it follows the fence out to the 420 corner, and the grandstand's upper deck and roof stop dead at each foul pole. Two calls: (a) how far should the board round off that 420 corner: a wide sweep (it drifts off the fence line there) or a tight one that still shows the corner? (b) at the LF and RF corners, should the upper deck and roof carry round, taper down, or stop like now? | 3 Dec | Unity (nothing changes in the web build) | reviews 274, 275 |
| D36 | **The launch date.** There is none written down anywhere, and without one nothing can be late. Pick a target day for the game to be in the App Store, and a first step before it: a date for a test build in the hands of a few friends (TestFlight). This session will then work back from it: what must be in, what waits until after launch, and what is needed from you each week. | 3 Dec | everything | he asked to be held to a timeline (3 Dec) |

## DECIDED (newest first)

| Date | Ruling (his words where we have them) | Where |
|---|---|---|
| 3 Dec | "i just want the callouts to be above the pitcher's head when the pitcher does a k celly in unity without clipping". The word keeps its timing; it sits above his head, never across him, never cut off. | review 245 |
| 3 Dec | One shared questions board, a review index and this decisions list, so the chats stop asking twice. | review 234 |
| 2 Dec | The liner into the glove on MAKE THE CATCH leaves the plain smoke trail. | review 233, BUILD 1062 |
| 2 Dec | The crowd can get less excited, never silent, until the next batter is up. | review 223 |
| 2 Dec | The homer's distance number must never cover where the ball landed. | review 223 |
| 2 Dec | GO / NO only once the outfielder has the ball; the camera stops on the pickup frame on a ball to the wall. | review 214, 219 |
| 2 Dec | The ball never glitches into a glove; we see it go in. | review 215 |
| 2 Dec | Every throw on one line: feet, shoulders, the ball, the target. Only exception: the shortstop's drop-step flip on a double play. | review 207, 208 |
| 1 Dec | A perfect swing is never a routine ground out. | review 200 |
| 1 Dec | The stretch clip is out until it is refilmed; the take-and-reset is out. | review 204 |

Older rulings live in `CLAUDE.md`, `UNITY_HANDOFF.md` and the review items themselves.
