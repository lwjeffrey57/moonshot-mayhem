# The courtesy jog: fielders who are not making the play (answer to Unity Q49, web BUILD 1066)

Written 3 Dec from a read of the code by a helper. Spot-checked against `index.html`: the homes table `FIELD` (line 3248) and "one throw, straight to the bag, no cutoff man" (line 4250). Nothing here was viewed in a running game. **The web build has almost no courtesy jog, so section C is a new rule to build and tune in Unity, not a port.** It is a suggestion, not the owner's ruling (see `OWNER_DECISIONS.md` D43).

Read from `index.html` at BUILD 1066 (code only; nothing was viewed in a running game). Web axes: plate at the origin, mound z = -18.4, center field is -z, +x is the first-base side, meters. Flip z for Unity.

Short answer: the web build has almost no courtesy jog. One man is picked at contact and he moves. On a grounder to another infielder the first baseman goes to the bag, and on a double play the pivot man goes to second. Everybody else stays in his ready crouch at his spot, does not even turn to watch the ball, and is put back with a snap at the cut to the next pitch. The only "courtesy run" in the code is the nearest man going part of the way toward a foul ball. So Unity is not porting a rule here; it is building one. Section C is the suggested one.

## A. What the web build does today

### A1. The nine, and their numbers

| Man | Home (x, z) | Speed m/s | Reaction s | Reach m | Drawn scale |
|---|---|---|---|---|---|
| 1B | (16, -23) | 5.2 x range | 0.32 x jump | 1.0 x sqrt(range) | 1.22 |
| 2B | (9, -34) | same | same | same | 1.22 |
| SS | (-10, -34) | same | same | same | 1.22 |
| 3B | (-16, -23) | same | same | same | 1.22 |
| LF | (-36, -71) | 5.6 x range | 0.60 x jump | 1.2 x sqrt(range) | 1.55 |
| CF | (0, -90) | same | same | same | 1.55 |
| RF | (36, -71) | same | same | same | 1.55 |
| P | judged from (0, -17.2), drawn at (0, -18.4) | 3.5 | 0.55 | 0.6 | 1.1 |
| C | (0, +1.45) behind the plate | none | none | none | not a fielder in the code |

- `FIELD` line 3248, `FSCALE` 3247, `KRAKENS` (range, jump per man) 3251, fielders built 3252 to 3255. Each man starts facing the plate (`atan2(-home.x, -home.z)`).
- Range and jump by position: 1B 1.0/1.0, 2B 1.06/0.95, SS 1.1/0.9, 3B 0.94/1.05, LF 1.04/1.0, CF 1.12/0.92, RF 0.97/1.08.
- When the player pitches, his defense is quicker: speed x 1.08 (and scaled by each Comet's speed rating), reaction x 0.85, reach x 1.06 (line 1739).
- Bases: `BASES` line 4113: first (19.4, -19.4), second (0, -38.8), third (-19.4, -19.4).

### A2. Who makes the play (decided once, at contact)

`judge0()`, lines about 4850 to 4909. The whole recorded flight is walked point by point; the first man who can reach a point where the ball is low enough has it. The range test is always measured from his HOME spot: `distance <= reach + speed x (time - reaction)` (line 4879), with the hang-time bonus for outfielders (`hangK`, line 4822). If nobody can reach it, the man whose home is nearest the ball's last point is picked to chase it (line 4886). That one man is stored as `play.f`. Nobody else is given any job by the judgment.

### A3. What each man does during the play (`updateFielders`, lines 6520 to 6632)

The function is a chain of "if this is your case" branches per fielder. Anyone who matches none of them idles.

| Case | Who | What he does | Lines |
|---|---|---|---|
| He is `play.f` | the one man picked | Runs from where he stands to the catch or pickup spot with an even run and a short start and stop (`runEase`: 18 percent of the run at each end, line 6519). Paced so he arrives a beat early on a grounder (lead up to 0.3 s), never faster than 1.3 x his speed (1.35 x into a dive). On a ball that lands and carries, an outfielder runs at the landing spot first, then plays the hop. Faces his line of travel; shuffles sideways facing the plate when the move is mostly across and under 22 m; uses the turn-and-run clip going back more than 9 m. Kept 1.1 m inside the fence and the side walls. | 6525 to 6586 |
| Pivot man on a double play | SS or 2B (the one not fielding it) | Waits 0.15 s, then runs from home to his spot at second, timed to be there when the feed arrives; then plays the turn. | 6587 to 6590, plan at 6079 to 6081 |
| The man about to wear one (an error) | the infielder or outfielder the ball goes off | Breaks from home to the spot the ball crosses, starting after the smaller of his reaction and 40 percent of the time he has; then he is knocked down and stays down. | 6591 to 6593, 6609 |
| Home run, nobody chasing | the three outfielders | Stand in a set pose and turn to follow the ball with their eyes. After 1.1 s (plus 0 to 0.5 s each, so they do not all go at once) they sag in a "defeat" clip; the infielders join only during the trot. | 6594 to 6595, 6608 |
| Grounder to another infielder | the first baseman only | Runs from (16, -23) to the bag at (19.15, -19.75) in a fixed 0.85 s (about 5.3 m/s), no reaction delay, then turns to the thrower and holds a catching pose. | 6596 to 6601 |
| Everyone else | all other fielders | Idle: the ready-stance clip (posed 30 times a second), or a ready pose with a 1.2 cm sway. Position and facing are not touched, so he keeps facing the plate even with the ball behind him. | 6602 |

The pitcher is skipped by this loop (`if(f.isP)continue`, line 6523). On a ball in play he finishes his delivery and stands on the mound (`updatePitcher`, 6474). He only does something when he snags a comebacker, gets drilled by one (line 6756), or hangs his head on a homer.

The catcher is not in the fielders list. He is only drawn in the walk-up shot, while the player pitches, and on a steal throw (`updatePlateCrew`, line 6115). He never leaves the plate.

### A4. The only "courtesy run" in the code: fouls and ground-rule doubles

- Foul ball not caught (lines 4868 to 4871): the nearest non-pitcher (by home spot to the landing point L) "gives it a courtesy run for as long as the ball is in the air". Target: the point on the line from his home to L at distance `min(0.8 x d, speed x 0.8 x (endT - reaction))`, where endT is the landing time plus 0.55 s. So 80 percent speed, at most 80 percent of the way.
- Ground-rule double with nobody able to get under it (line 4857 to 4858): same idea, 90 percent speed, at most 85 percent of the way.
- In both it is still one man. The other eight stand.

### A5. Covering bases, the cut-off man, backing up

| Job | Web build today |
|---|---|
| First base on a grounder | 1B goes to the bag (A3). If 1B fields it himself he takes it to the bag: no throw (lines 2037, 5145). |
| Second base on a double play | The other middle infielder (2B fields, SS covers; SS or 3B fields, 2B covers), line 6081. |
| Second, third, home on a throw in from the outfield | Nobody. The throw goes to the bare bag point: second on a single, third on a double, home on a triple (`tb = [2,3,0][bases-1]`, line 5190), at 42 m/s, flight time clamped 0.3 to 1.3 s. |
| Cut-off / relay man | None. The code says so: "one throw, straight to the bag, no cutoff man" (line 4250). The judgment's word "relay" (line 4899) is only the timing of pick-up plus throw at 38 m/s. |
| Backing up a base or a fielder | None anywhere. |
| Pitcher covering first | None. |
| Events (the close-up shots) | A staged body plays the man at the bag; real fielders near the bag or the staged thrower are hidden for the shot (lines 4418 to 4420). |

### A6. After the catch or pickup, and getting back

- The man with the ball stands set, turned to his target, and throws; he holds the follow-through until the play is over (lines 6604 to 6606). A diving man stays down where he landed (6582).
- When the player is pitching and the play has been called, every fielder holds exactly as he was at that moment: the function returns before moving anyone (line 6521). A man caught mid-stride stays mid-stride.
- Back to their spots: a snap. `toReady()` copies every fielder's position to his home and faces him to the plate (line 4258). It happens at the cut back to the batting camera, so it is usually not seen, but nobody ever walks or jogs back.

### A7. Running through each other

No separation code of any kind (searched: collide, overlap, separation, steer, out of the way). Fielders are moved straight along a line by a time fraction. Nothing checks teammates, runners, or the umpire. It rarely shows because only one or two men move. The only limits are the fence and the side walls (lines 6577 to 6578).

### A8. What is already written down

- `PORT_SPEC_FIELDING.md` line 40: "Otherwise the nearest man gives it a courtesy run" (fouls only). The rest of that spec is judgment: who gets the ball, the call. Nothing on the other eight.
- `port/05-defense-fielders.md`: comment index only; lists L6259 "a ground ball to another infielder: the first baseman breaks for the bag" and L6269 "a no-doubter: the outfielders sag".
- `UNITY_REVIEW.md`: the word "courtesy" does not appear in any item. Related items by title: 37 (put the real fielders on the field), 126 (no fielder outruns his own legs), 214 (the outfielder's throw back in and the send / hold offer). None gives a rule for the other fielders.
- `UNITY_QUESTIONS.md` row Q49 is the question itself.

## B. Where it falls short

1. Only one man moves on most plays. On a ball in the left-center gap, LF or CF goes; the other outfielder, both middle infielders and both corner men stand in a crouch facing the plate.
2. The idle men do not turn to the ball. A center fielder can be shown with his back to a ball rolling to the wall.
3. No back-up: nobody goes behind the man making the play, nobody backs up a base.
4. No cut-off or relay man. The throw from the wall goes over an empty infield to a bag with nobody on it.
5. Nobody covers second, third or home on an outfield throw; the ball arrives at a bare bag and disappears.
6. The pitcher never leaves the mound; the catcher is not even on the field during the play.
7. The first baseman's break to the bag has no reaction time and one fixed duration (0.85 s), so it looks the same every time. The pivot man always starts at exactly 0.15 s.
8. No stagger: where two men do move they can start on the same frame.
9. Freeze: when the player pitches and the call comes, everybody stops as a statue, mid-stride if that is where he was.
10. Snap back: positions are reset in one frame. Fine behind a cut, wrong the moment a camera lingers.
11. No spacing rule. Add more moving men without one and they will run through each other and through runners.
12. Everything is measured from the home spot, so a man who has already moved (after a dive miss, an error) has no fresh assignment either.

## C. SUGGESTION: the finished version for Unity

This is a suggestion, not a port: none of it exists in the web build except where marked "as today". It changes pictures only. The judgment (who gets the ball, out or hit, bases, timing of the throw) stays exactly as it is; the courtesy men never touch the ball and never change a result.

### C0. Words used below

- **P** = the point where the ball will be caught or picked up (`play.p`). **L** = where a fly first lands.
- **dir** = the ball's direction of travel along the ground at P, unit length (for a ball caught in the air use the unit vector from the plate to P).
- **Base** = the bag the throw will go to, by the web rule: out at first on a grounder; second on a single, third on a double, home on a triple. B1 (19.4, -19.4), B2 (0, -38.8), B3 (-19.4, -19.4), Home (0, 0).
- **toward(A, B, d)** = the point d meters from A on the line to B.
- **Sprint** = the man's own speed from the table in A1. Pitcher and catcher: use 5.0 m/s as their legs for these runs (the pitcher's 3.5 is a fielding-range number, too slow to back up a base in time).
- Every target is clamped to stay 2 m inside the fence and side walls (the chaser keeps his 1.1 m).

### C1. Ball to the outfield (an outfielder is `play.f`, or P is more than about 45 m from the plate)

| Role | Who | Target | Speed | Starts |
|---|---|---|---|---|
| Chaser | `play.f` | as today | 100 percent (as today) | his reaction |
| Back-up | the other outfielder whose home is nearest P | P + dir x 7 (5 to 8 m behind the play on the ball's line). If that is past the fence (ball at the wall), instead toward(P, his home, 6): beside the play, on his own side | 85 | reaction + 0.10 s |
| Far outfielder | the third outfielder | toward(home, P, min(12, 35 percent of the distance)); never inside 10 m of P | 60 | reaction + 0.25 s |
| Cut-off / relay | SS if P.x < 0, 2B if P.x > 0; inside 4 m of dead center, whichever home is nearer P | on the line from P to Base: 55 percent of the way from P to Base, kept between 12 and 32 m from Base. Stand 1.2 m to the side of the line so the one straight throw passes his glove side, not through his chest (see D-note 1) | 85 | reaction + 0.05 s |
| Covers second | the other middle infielder | the infield-side corner of B2, 0.6 m off the bag toward the ball, facing the ball | 75 | reaction + 0.15 s |
| First baseman | 1B | his bag (19.15, -19.75), inside corner, watching the runner touch. On a sure double or more: once the runner is 3 m past first, trail him to (7.8, -31), 3 m inside the base path | 65 to the bag, 60 on the trail | reaction + 0.15 s |
| Third baseman | 3B | his bag (-19.15, -19.75), infield-side corner, facing the ball | 65 | reaction + 0.20 s |
| Pitcher | P | Base + unit(Base - P) x 10: ten meters behind the bag the throw is going to, on the line of the throw (third or home). On a throw to second: toward(mound, midpoint of third and home, 6) and watch | 85 (of 5.0) | after his follow-through, at least 0.35 s after contact |
| Catcher | C | stands up, steps to the front of the plate (0, -0.6), turns to the ball. Stays home | walk | 0.30 s |

The owner's example, a ball in the left-center gap that nobody can catch: LF (or CF) chases; the other one backs him up 7 m behind on the ball's line; RF jogs a dozen meters toward right-center; SS runs out to the cut spot on the line to third; 2B covers second; 3B on his bag; 1B watches the touch and trails; pitcher runs to back up third; catcher up in front of the plate. Nine men, nine purposes.

### C2. Fly ball that will be caught

Same table as C1, with these changes: the cut-off man goes only as far as the edge of the outfield grass on the line to Base (about 12 to 15 m beyond his bag line); the back-up still goes behind the catch; with a runner who can tag, the pitcher backs up the base ahead of the lead runner. A pop-up in the infield: the nearest man takes it (as today); the two next nearest jog 35 percent of the way toward P and stop no closer than 4 m, facing it; the rest take their bags.

### C3. Ground ball

| Role | Who | Target | Speed | Starts |
|---|---|---|---|---|
| Fielder | `play.f` | as today | 100 | his reaction |
| Adjacent infielder | the infielder next to him on the ball's side | 2.5 m (three steps) toward P, then turn and go to his own bag | 80, then 65 | reaction + 0.05 s |
| First base | 1B, as today (give him his reaction time and a speed, not a fixed 0.85 s). If 1B fields it: the pitcher covers first | (19.15, -19.75) | 85 | reaction |
| Pitcher | P | ball to the right side (P.x > 3): break for first base, arriving up the line (aim 3 m short of the bag on the line, then to the bag). Ball to the left side: two steps toward the ball, then stop and face the play | 100 (of 5.0) to first; 60 otherwise | at least 0.35 s after contact |
| Second base | SS on a ball to the right side, 2B on a ball to the left side (the pivot rule, as today on a double play) | B2, infield-side corner | 75 | reaction + 0.10 s |
| Third base | 3B unless he fielded it; then SS after his three steps | B3 | 65 | reaction + 0.15 s |
| Outfielder behind the play | the outfielder nearest the ball's line (LF behind 3B and SS, CF up the middle, RF behind 2B and 1B) | P + dir x 15: charging in to back up the hole behind the play | 85 | reaction + 0.10 s |
| Middle outfielder | the next nearest | toward(home, P, 10) | 60 | reaction + 0.20 s |
| Far outfielder | the third | ball to the left side: RF goes to back up the throw to first, B1 + unit(B1 - P) x 18 (clamped inside the wall). Ball to the right side: LF jogs toward(home, B3, 8) | 65 | reaction + 0.25 s |
| Catcher | C | nobody on: trail up the first-base line in foul ground to B1 + unit(B1 - P) x 9 to back up the throw. Runner on: stay home, step out in front | 85 (of 5.0) or walk | 0.30 s |

Double play: fielder, pivot man and the turn exactly as today; everyone else by the table.

### C4. Homers and fouls

- No-doubter: the nearest outfielder runs back on the ball's line at 85 percent until it clears, eases up 3 m short of the wall and looks up; the other two jog 8 m toward it at 55 percent, then watch. Infielders turn and watch (turn only, no run). Then the sag clips the web build already has.
- Foul ball: nearest man runs at it as today (80 percent, up to 80 percent of the way). The next nearest and, on a pop behind the plate, the catcher go at 60 percent and stop 4 m short. Everybody else turns to it.

### C5. Rules for every role

1. **Start delay.** Reaction (0.15 to 0.35 s infield, the outfielder's own reaction outfield) plus the role's stagger above, plus a fixed per-man jitter of plus or minus 0.04 s. No two men take their first step on the same frame.
2. **Speed.** Chase 100 percent of sprint, back-up and cut-off 85, bag covers 65 to 75, courtesy jog 55 to 65. Stride rate follows ground speed (the web rule: run clip rate = speed / 4.4).
3. **Facing.** Running hard: face the line of travel. Jogging at 65 percent or less: body on the line of travel, head and shoulders turned to the ball. Arrived: square to the ball, ready stance, and keep turning with it. Nobody ever stands facing the plate with the ball behind him.
4. **Stop rule.** Ease to a stop over the last 1.5 m (or 0.35 s), then small settle steps into the ready stance. If the play is called dead while he is moving, he takes two more strides and pulls up (0.4 to 0.6 s). Never freeze mid-stride. This replaces the web build's hold on line 6521.
5. **Spacing, targets.** Hand out targets in this order of right of way: chaser, bag covers, cut-off, back-up, pitcher, joggers, catcher. If a target is inside 2 m of one already given, push it 2.5 m away from the ball. Nobody but the chaser enters a 3 m circle around P. Nobody stops inside 2 m of another man.
6. **Spacing, on the move.** If a teammate or runner is inside 1.2 m ahead of him, he steers round: sidestep across his line, pass behind a runner and on the side away from the ball. No fielder crosses the base path within 3 m in front of a runner. Men covering a bag stand on the infield-side corner, 0.5 m off the base path, so runners pass by them and not through them. Web fielders are drawn larger than life (1.22 infield, 1.55 outfield); if Unity keeps that, make the numbers 1.5 m and 2.5 m.
7. **The camera test.** While the ball is live, every fielder inside the camera's frame must be either moving faster than 0.5 m/s toward his assigned spot, or on his spot, squared to the ball and tracking it. Build a debug check that logs any man in frame who fails for more than 0.3 s.
8. **After the play.** Each man watches for 0.3 to 0.6 s (staggered), then walks back (1.6 m/s) or jogs back if he is more than 15 m from home (3 m/s). Never snap while on camera. A snap is only allowed on a hard cut to a shot he is not in, which is what the web build does at the cut to the next batter.
9. **Never changes the result.** Courtesy men are scenery with a purpose. The throw is still the one straight throw to the bag at the judged time; the man covering the bag receives it.

### C6. Decisions this raises for the owner (suggest D-rows)

1. The throw from the outfield: keep one straight throw past the cut-off man (recommended for launch, no timing change), or make it a true two-throw relay on balls to the wall (after launch)?
2. The catcher on the field during balls in play when you are hitting (he is not drawn there today): yes in Unity?
3. Pitcher and catcher running speed for back-up runs (5.0 m/s suggested).

## D. Not confirmed

- Nothing was viewed in a running game. Everything in A is read from the code; nothing in C has been built or seen.
- Which fielders are actually inside each flight camera's frame was not measured, so "men standing still in the shot" is inferred from the code, not from stills.
- Line numbers are BUILD 1066; search before trusting them.
- Whether runner figures and fielders visibly cross in the web build was not checked; there is no code to stop it.
- The outfield throw's bag: no figure receives it in the normal flight view as far as the fielder update shows; the event close-ups use a staged body. Not checked frame by frame.
- All numbers in C (7 m back-up, 55 percent cut spot, 10 m behind the bag, speeds, delays, 1.2 m and 2 m spacing) are starting values to tune by eye, not measured from anything.
- The real-baseball assignments are simplified on purpose (for example, no first-baseman cut on throws home); the owner may want his own.
- `UNITY_FIRST.md` has no row on this; whether the Unity build already moves extra fielders was not checked.
