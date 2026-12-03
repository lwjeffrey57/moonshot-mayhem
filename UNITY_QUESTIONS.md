# Questions board: Unity chats ask, the web-build session answers

The web build is the source of truth for how the game plays and looks until Unity passes it. Every Unity chat uses this one board, so nothing is asked twice and nothing is lost.

## How to use it (Unity chats)

1. **Look first.** Search `UNITY_REVIEW_INDEX.md` for your topic. Then try `port/LOOK_IT_UP_YOURSELF.md`: exact colors, sizes, timings and odds can be read straight from `index.html` in a minute.
2. **Check `OWNER_DECISIONS.md`.** If the owner has not ruled yet, build nothing on a guess; say it is waiting on him.
3. **Still need it? Add a row at the top of the table below** and push. One row per question. Batch everything from one playtest into one push.
4. **Then send ONE ping** to the web-build session: "Questions Q12 to Q15 added." Not the questions themselves.
5. The web session answers as a numbered item in `UNITY_REVIEW.md` (with stills in `port/look/` when a picture helps), fills in the Answer column here, and rebuilds the index.
6. When you have built it, set the row to DONE.

Ask the web session for: pictures from the running game, rulings on anything unclear, anything where the code and a written spec disagree, and fixes to the web build itself. Do not ask it for numbers you can read yourself.

## The board (newest first)

| Q | Date | Asked by (chat) | Question, in one line | Status | Answer |
|---|---|---|---|---|---|
| Q17 | 2 Dec | owner (Unity, U1202.2342) | CATCHER'S MITT: does the web build show the ball sitting in the catcher's mitt after a pitch not put in play (strikeouts on the CPU hitter, takes, whiffs), how long, and is it the same ball (no pop-in)? Unity plans to put it in the mitt on every pitch not put in play unless you say otherwise | DONE | item 251; BUILT in Unity (the ball rests in the mitt on every pitch not put in play) |
| Q16 | 2 Dec | owner (Unity, U1202.2342) | SAME CLIP BACK TO BACK: what are the web build's rules against showing the same animation twice in a row (celebrations, walk-ups, taunts, strikeout routines, catches, throws, pitcher reactions, brawl blows, homer shows)? Per pool: never repeat the last one? a deck (no repeat until all seen)? per player or per game? Please list each pool and its rule with the line in index.html | DONE | item 252; BUILT in Unity (every pool never twice running; last pools f17eda8) |
| Q15 | 2 Dec | owner (Unity, U1202.2342) | THE HALO BOARD around the stadium, look and live words: owner wants it to look right all the way round. Please give a still or two from the running web build of the halo board from the hitter's view and from above, how tall and where it sits (over which seats, ends where), its frame / trim / glow, and a play-by-play list of what it says live in a game (which events change it, the words, how long each holds, colors), so Unity can match it exactly | DONE | item 250; BUILT in Unity (halo ring foul pole to foul pole, 3 Dec 1:35 AM); the ribbon-to-ring join still open |
| Q14 | 2 Dec | owner's queue (Unity, U1202.2041) | The TAP (mash) event's UI: the button, the meter it fills, the count, colors, type, where on an upright phone and sideways, how it pulses on each tap, the haptics and sound, how it reads won / lost; owner: "how the tap ui on qte should look" | ANSWERED | item 246; BUILT in Unity 18b941e (U1202.2132) |
| Q13 | 2 Dec | owner's queue (Unity, U1202.2008) | The MENUS AND UI, built out as the web build has them: a build sheet per screen (home menu, mode tiles, my squad, trophies, settings, pause, results / FINAL, between halves), layout on an upright phone and sideways, colors, type, buttons, transitions, sounds, what each button leads to; owner: "how to build out the menu and ui" | DONE | item 248; Unity: sheets 1 to 7 and 12 to 14 BUILT (through efea205); 11 left out (ruling 199) |
| Q12 | 2 Dec | owner's queue (Unity, U1202.2008) | The STOP-THE-NEEDLE event's timing bar: how it is drawn (bar, the hash marks and how many, the gold / green / red windows, the needle, its sweep speed and path, what shows when it stops, the haptics); owner: "how to draw the timing bar with the hashes on the qte event where you have to stop the needle" | ANSWERED | item 247; BUILT in Unity 18b941e (U1202.2132, with the D15 ruler on) |
| Q11 | 2 Dec | owner's queue (Unity, U1202.2008) | Difficulty scaling every four runs scored on offense (the big-inning ramp): the exact rule (what counts, what steps up, how far, when it resets, how it is shown); owner asked for it by name. Ours: `HittingLoop.Tier` with `RampSteps` from the prototype | ANSWERED | item 244; CHECKED in Unity: the ramp already matches (RampAt 4, RampMax 6, same steps) |
| Q10 | 2 Dec | owner's queue (Unity, U1202.2008) | Your pitcher's strikeout calls (YOU'RE CARVING! and the rest): when each goes up against his K celebration clip (which frame of which clip), how long it stays, where on screen so it never covers him; owner: "make sure the pitcher callouts ... are timed up with their k celly animation" | ANSWERED | item 243; BUILT in Unity 3bd862e (245: the call held above his head) |
| Q9 | 2 Dec | owner's queue (Unity, U1202.2008) | The HALO BOARD's words: how they move (travel round the ring, speed, direction, wipe in/out, pulse, flashing), how they follow the game (which lines for which moments, how long each, what interrupts what), the type and glow; owner: "how to animate the words on the halo board" (also his item 13 of 2 Dec) | ANSWERED | item 242; BUILT in Unity 16c8457 (scrolling strip, ribbon shares it, .3 s wipe) |
| Q8 | 2 Dec | owner's queue (Unity, U1202.2008) | The LASER SHOW after a homer: when it starts against the homer's own animation and camera, how long, which camera angles it is shown from and in what order (cuts or a move), where the beams stand, the house lights down, the sound; owner: "how to do the laser show after homer animation and how to show it from different angles" | ANSWERED | item 241, sheet 3; BUILT in Unity b538b1d (plus the three held angles) |
| Q7 | 2 Dec | owner's queue (Unity, U1202.2008) | The JET FLYOVER: exactly when it starts against the homer (clearing the wall, the trot, the celebration), which camera shots show it and when the game cuts to them (from below, from above, chase), how long each, and when the jet roar starts so it is heard with the jets on screen. Owner: "our models and smoke look great but I don't see them enough because they're not timed correctly". Ours today: half a second after the wall, 4.6 s over the park, no cut to it | ANSWERED | item 240, sheet 5; BUILT in Unity 84b48d5 (shots A, B, C) |
| Q6 | 2 Dec | owner's queue | The bat flip, drop and held finish: exact rules | ANSWERED | item 238 |
| Q5 | 2 Dec | owner's queue | Lights after homers: what else sells it | ANSWERED | item 237 |
| Q4 | 2 Dec | owner's queue | Charging the mound: clip, rate, distance, easing | ANSWERED | item 236 |
| Q3 | 2 Dec | owner's queue | The PC sky minus the Earth | ANSWERED | item 235 |
| Q2 | 2 Dec | owner's queue | Callout audit: every callout family, trigger, class, lifetime | ANSWERED | item 239, `port/CALLOUTS_AUDIT.md` |
| Q1 | 3 Dec | (example) | Where does the STEAL? button go on an upright phone? | DONE | item 221, look item 224 |

Status is one of: OPEN, ANSWERED, WAITING ON OWNER, DONE.
