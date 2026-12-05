# Weekend log (5 to 7 Dec): what changed while you were away

Newest at the top. Every Unity change and every call made for you goes here, in plain words. "Mac" means tested on the Mac only, not on the phone. Nothing here is on your phone until you're back at the Mac (or TestFlight is set up, D38).

## Sat 5 Dec

- Campaign chat (your second roguelike talk): a player's first runs bring the systems in a few at a time (run 1 plain, run 2 adds seasons, deals and ON THE LINE, run 3 the back room); the book flags each league's farthest run; reaching a style tier gets a stamped moment. Mac only, outside the editor, 42 checks pass; nothing in the game yet. Answered as review 321: upgrades reward a good swing but never rescue a bad one (the contact circle grows 20% at most in a run), and the book tracks your own squared-up and perfect-timing numbers run to run.
- Your ask: get rid of the combo punch animations in brawls. Handed to the Unity brawl chat ("HBP/brawl effect visibility"): remove them, keep everything else about the brawl, no dead beat where they were. Waiting on its turn in the editor.
- Campaign chat (your ask: the team at the end should feel way more upgraded): training bars now go three steps past a player's card; each style's bonus climbs at 2, 4 and 6 cards; each hitter levels up from his own hits (HOT BAT, BIG BAT, STAR OF THE RUN). In a test run the team went from 75 to 93 overall (silver to ruby). Mac only, outside the editor, 39 checks pass; nothing in the game yet. Answered as review 320: show 99 as the max, and the end-of-run screen shows your START and FINISH team side by side.
- Campaign chat (your branching-map ask): each club is now a branching map (rows of 2, 3, 2; every stop's type shown up front; the boss game last, 3 innings vs the club and its ace). Six stop types: AT-BAT, ON THE LINE (hard, can cost a rain check, never your last), THE CAGE (drill), HUNCH (never a cost), CLUBHOUSE, THE BACK ROOM. Mac only, outside the editor, 38 checks pass; nothing in the game yet. Answered as review 319.
- Campaign chat (your roguelike video): drafted THE BACK ROOM (a door you can choose with cursed cards: big upside, cost all run), ten hidden combos called COMBO! when they come together, and upgrades to gold cards. Mac only, outside the editor, 36 checks pass; nothing in the game yet. I answered its question (review 318): curses only behind that door, two more combos (HIT AND RUN, BACK TO BACK), and the first run has no curses so it teaches.
- Blue callout chat: blue call on Overdrive homers pushed, homers only like the web build (Unity commit 6ab8e99). Not on the phone yet. Whether every Overdrive ball in play turns blue is still your call (D61).
- Your usage: 71% of the weekly limit when you left (Sat morning). Your call: stop at 80%, not 75%. Without a newer number from you, all Unity work winds down at the Sat 9:23 pm check-in.
- Campaign chat: no steps finished yet; 7th in line behind the pitch-paths chat.
- Campaign chat: in line for the Unity editor (7th of 7). It lands its draft in one step with its 31 tests, hidden in release builds, then wires it up step by step. (Your go: D60 "Yes, both", campaign "Go now, hidden".)
- Blue Overdrive callout chat was waiting on you. Told it to keep the blue on homers only, like the web build, until you rule. On your list as D61.
- Catch-up job written (`port/UNITY_CATCH_UP.md`): special Overdrive homer shows first, then other gaps. Starts once the editor line clears and your usage is under 80%.
- Already on the phone from Friday night before you left (from the Unity chats' own reports): longer home runs (U1204.2147), volume drops at low iPhone levels (U1204.2216), SAFE!/OUT! and the umpire voice on every bag play (U1204.2354), the pitcher waits about 2.4 s after Overdrive is ready instead of 20 s (U1205.0224), infielders reach hard-hit balls where they stand (U1205.0313), 2 domes and a dish added with their own hitboxes and OFF THE IRONWORK (U1205.0522).

## Fri 4 Dec and overnight (from the Unity chats' own reports; build tags are Unity's)

Hitting and the ball
- Late swings always register (U1204.1041). Longer home runs (U1204.2147). Fair liners off the wall stay fair (U1204.1749). A ball off a fielder's head over the wall is a homer (within about 23 ft of the wall). Home run distance number matches the web game, plus two upgrades (U1204.1643); trail cam distance changes color like the web.
Homer shows
- All five special Overdrive homers fly a straight line (U1204.0927). Ball through the scoreboard: freeze, sparks, flicker, hole, GONE! call. Rocket lift-off and aerial shots turn to the rocket, jets fixes (U1204.2049). Fireworks go up as the ball clears the wall, except Overdrive homers (U1204.2054). Batter shot before the celebration (U1204.1807). 2 domes and a dish with their own hitboxes, OFF THE IRONWORK (U1205.0522). Blue call on Overdrive homers, homers only.
Base running and defense
- Steal inputs on your runner (U1204.1319); CPU steals more, double-play fix (U1204.1339). SAFE! · BEAT THE THROW on infield hits (U1204.1057). Tag and fist-pump, three takes that never repeat back to back (U1204.1119). Pitcher catches comebackers. Batter leaves the box on throw-out plays (U1204.1652). Front shot after BEAT IT OUT! cut to 1.2 s (U1204.1823). Infielders reach hard-hit balls (U1205.0313). Locked In fire waits for GO/STAY. Runner overlap camera fix (on the phone with the next build).
Calls, sound, look
- SAFE!/OUT! and the umpire voice on every bag play (U1204.2354). Volume drops at low iPhone levels (U1204.2216). STRIKE ONE!, BALL TWO, FOUL, WHIFF!, WALK and PITCHING CHANGE are yellow (U1205.0035). Pitching change card with head shots for all 5 clubs. Pitcher waits 2.4 s after Overdrive is ready, not 20 s (U1205.0224). Strikeout fix (U1204.0958). New lower bowl seating (U1204.0938). Real umpire model behind the plate and at every base (U1205.0015). Lava outside the park made lighter: worst frame 15.7 ms, less memory. BATS card shows the hitter's side.
Waiting on you
- 3D roster expansion chat: you said wait. It holds until next Wednesday's reset (told it Sat).

