# JANK LIST: the road to THE CLEAN GAME (owner D211, 17 Dec)

GOAL: the owner plays a full 3-inning game on his phone and nothing pulls him out of it. Until then, only jank gets worked on; new features and campaign work wait (BACKLOG.md).

How it runs:
- Rank = how often it shows up in a 3-inning game x how hard it pulls you out. Top of the list gets the editor first.
- A row closes only when the owner has played past it on his phone.
- Every build note lists the jank rows it closes.
- Sources: the OWNER's own playthrough is the feel list (a human eye; screen recording + notes is easiest). The Foreman's full-game pass is a MEASURED sweep only (T-poses, clips, sliding/floating feet, camera jumps, ball not in glove, calls over players), counts per game. Astra's JANK REEL when it exists.

| # | Jank (what pulls him out) | Seen | Row | Lane | Status |
|---|---|---|---|---|---|
| 1 | Pitcher arm whips (3.3x film speed at release) | every pitch | R182 | FABLE 1 | IN #17 (MOUND ARM EVEN, live flip; ~1.3x on-time, ~2x early tap; NOT seen in motion) |
| 2 | Glove fingers through the throwing hand at the set/lift; lefty palm clip | every pitch | R182 | FABLE 1 | fix today |
| 3 | CPU swing not believable (timing, bat speed, ball off the bat) | every CPU swing | R92/D205 | FABLE 3 | IN #17 (cpu_swing_fast v2) |
| 4 | [~9:55 pm: "JUMPS BACK A FRAME" FOUND + FIXED (Unity 89d5a948, CHARGE ENTRY TEST row): SNAP EASE eased the hips' local place into k_of_charge while the root moved back ~2.2 m, so the body sat ~2 m back for a frame then slid up; head jump LF 211 cm -> 6 cm, RF ~2 m -> 4 cm. Rig slow-mo clips today ran bodies on real time (fixed, rig only). Also built (TEST, launch 0): PLAY CLOCK SMOOTH, OF GATHER, BEND SMOOTH, ROUTE BEND ON. OPEN: choppy run = sprint clip short stride at 1.5x; real fix = new sprint mocap (owner has Rokoko). #19 waits on his yes] [6:42 pm: OF PICK CARRY built (Unity 89936ab7, TEST row, ON in playtest): LF left-gap pickup lurch 10-21 cm -> none. RF keeps a 7-15 cm blip later inside k_of_charge (second spot, open). Clip sent to owner, waiting on his yes for #19] [PROVEN 17 Dec 5:45 pm (Foreman, held stills): 13-17 cm one-frame lurch on the FIRST frame of the charge-and-crow-hop pickup clip (k_of_charge): no pose blend from the run into it; plus a 22 cm CF mid-run jump (separate). FIX: 0.15 s pose crossfade + time the charge clip like the wall pickup so it starts where he is. ~1.5-2 h Opus, no Fable. Pass = no jump >5 cm on 4 gap balls] [OWNER on #18: "hasn't improved"; fine on balls hit right at him, a frame or two of HITCH/TELEPORT on balls to his LEFT or RIGHT; idea: plan the route to where the ball will end up, like WALL BALLS (his smoothest OF plays). OF ROUTE BEND was ON: not enough. Owner: the 16 Dec smooth clips were balls hit RIGHT AT the OF; side balls have no in-game target yet (wall balls = the feel to match)] Outfielders jerky on grounders and balls that bounce in front (motion + the follow cam STOPS DEAD at the pickup, up to 27 m/s in one frame, every OF grounder) | most innings | R193 | FABLE 3 (charge_through on every OF grounder) + FABLE 4 (9_bdfollow) | #18 tonight ~7:45-8 pm |
| 5 | Infielders charge balls they shouldn't (5-9 m) | most innings | R203/R208 | FABLE 3 | built OFF, motion look today |
| 6 | Throws die into the glove (159 mph out, 4 mph in) | every throw | R209 | FABLE 3 | built OFF, motion look today |
| 7 | Fielders' glove backwards (other hand's glove + open back to the ball) | every catch | R207 | FABLE 1 | FIX IN TREE (GLOVE TRUE HAND, launch 0): fielders wear the pitcher's glove; owner: "facing the right way"; fit rule "extension of his hand, in line with the forearm" (wrist cock max 20 deg); IN #17 (GLOVE TRUE HAND ON in playtest; one OF fly catch seen; wrist cap not in); catcher left out (J14) |
| 8 | White fielder in a T-pose in the intro (likely fielders not posed during the entrance) | every game start | - | FOREMAN 17 | looking |
| 9 | Glove flat ring at the belt in the intro walk-in | every game start | R182 | FABLE 1 | in v4 |
| 10 | Walk-up double camera cut (17 of 49 walk-ups, 17 Dec log) | ~1 in 3 at-bats | - | FABLE 4 6_walkcut (rides with 9_bdfollow) | #18 tonight |
| 11 | RELEASE players get ONE FLIGHT on defense, not the broadcast view the owner plays (BROADCAST DEFENSE launch 0, LaunchDefaults.cs:105); ONE FLIGHT pickup jolt unchecked. Owner call: make BROADCAST DEFENSE the launch look (1 line + test okd list) | every defensive play | R175 | FOREMAN 17 | OWNER 17 Dec: "I guess so", wants to judge it in game first. His phone builds already show BROADCAST DEFENSE (playtest ON). Decide after his #17/#18 playthrough; then flip launch to 1 (one line + okd list). |
| 12 | OVERDRIVE hits feel "nerfed pretty hard" (owner, started 16 Dec, still 17 Dec). Cause unknown: Foreman tracing every exit-speed/contact/Juice/OD change since 16 Dec | every OD swing | - | FOREMAN 17 | TRACED (no deliberate nerf): suspects 1. ONE SWING 40fcaf1f (glancing band caps exit ~80 mph, no carry, no tape-measure; launch ON) 2. EARNED APOLLO 48116081 (no forced moonshot) 3. R21 Juice start bars. Owner A/B: Pause > TEST, ONE SWING off, then EARNED APOLLO off. OWNER 17 Dec: PARKED, "OD is not supposed to make you infallible"; only some OD balls lack exit velo; he keeps tabs; one more OD polish before launch (BACKLOG). Not ahead of pitching/fielding. |
| 13 | CPU batters look as early or as late as possible on almost every pitch (no real on-time band) | every CPU swing | R170 | FABLE 3 quick fix + ASTRA real skill (D213) | CPU ON TIME PROVEN, ON in playtest, Unity d72ebb0b, for #18; real sequence-driven timing = Astra |
| 14 | CATCHER MITT pose/angle wrong: pitches clip through the webbing he tries to frame instead of landing in the pocket. Target = owner photo (17 Dec): mitt up in front of the chest, pocket square to the pitcher; "catchers catch balls differently ... this is your model to follow". Mitt left out of R207 (true-hand change made it edge-on) | every pitch | R152 | FABLE 1 | FIRST in its next slot (after tonight's arm fit) |

### Owner notes on #17 U1217.1550 (17 Dec ~4:30 pm, 4 screenshots)
| # | Jank | Seen | Row | Lane | Status |
|---|---|---|---|---|---|
| 15 | PITCHER glove fingers toward 3B dugout so the throwing hand stops clipping | every pitch | R182 | FABLE 1 | v4 REJECTED on first clip (hands separated, hand through glove); reversed; PARKED by owner: next try keeps hands together, no hand through the leather |
| 16 | Glove still BACKWARDS on the 1B (DP catch at the bag), the SS on a QTE comebacker and the 2B at a TAG at the bag (caught stealing): OWNER: "the glove was right before" = #17 GLOVE TRUE HAND REGRESSED these plays; #18 ships it OFF; side-by-side #16 vs TRUE HAND stills of every glove moment before it is ON again; GLOVE TRUE HAND misses some paths. 1B glove also looks too small, clips through his wrist | most innings | R207 | FOREMAN finds the path, then fix | #18 target |
| 17 | Camera after contact not smooth, jarring | every ball in play | R175 | FABLE 4 / FOREMAN | numbers first |
| 18 | Comebacker camera shows the SS running toward the ball off the bat | comebackers | R191 | FABLE 4 (8_comebacker) | queued |
| 19 | CPU routine grounders not hit sharply enough (broadcast cam) | most innings | R203 | ASTRA? numbers first | open |
| 20 | CPU bat speed still looks very slow | every CPU swing | R92 | FABLE 3 | open |
| - | Delivery feels stiff overall: owner lives with it until next week | every pitch | R182 | BACKLOG / mocap | next week |
J1 arm: owner "feels fine I guess" (keep). J8 T-pose + J9 intro glove ring: STILL THERE in #17.
| 21 | Fielder spins after a catch (R164): CATCH TURN OFF = the old spin (230 deg/s, glove up); ON = the stepping "Flintstones" version. Neither is right; owner chose OFF as the lesser. Real fix = turn from planted feet after the glove is down | many catches | R164 | FABLE 1 (after glove work) | open |
| 22 | Gloves BACKWARDS in the PITCHING CHANGE animation and the PITCHER OVERDRIVE-ON animation (#18); check every pitcher moment (intro, set, OD on, change, celly) | each pitching change | R207 | FABLE 1 (or Opus) | FIRST glove job 18 Dec: one pass over every pitcher moment, righty + lefty, stills beside #18 before build. Code read says same in #16 (not a #18 regression); unproven |
| 23 | (LOW: owner had the phone under a comforter) Phone dropped to 30 FPS (slowest frame 33 ms) at HEAT 2 ("serious") on #18. The game asks for 120 FPS in live play and only drops itself at heat 3, so iOS is throttling a hot phone (or Low Power Mode). Need: how fast the phone heats in a normal game, and what to cut so it stays cooler | long sessions | perf | perf reports | WATCH only (heat from the comforter); recheck in normal play |
| 24 | TRAIL CAM (offense): owner 17 Dec on #18: OLD "still works"; PLANNED helps the camera pan-up over the halo board but is "a little weird by the scoreboard area". Keep OLD. Idea: bring only PLANNED's halo climb into OLD, fix the scoreboard part first. Needs a clip of what "weird" is | balls hit toward the halo / scoreboard | R175 | FABLE 4 (when Fable allows) or FOREMAN | open |

### Owner notes 18 Dec ~8:30 am (phone #19 U1217.2300)
OF generally look better (OF PICK CARRY on #19).
| # | Jank | Seen | Row | Lane | Status |
|---|---|---|---|---|---|
| 25 | OF BOUNCE HANG: open-field bounces (not the wall), the ball hangs in the air after the bounce until the outfielder comes and meets it. Owner wants: field it on the bounce or as it comes down, the OF "knowing" the route ahead like off-the-wall caroms (D190), smooth and simple. Owner 18 Dec: "all one smooth thing": the bounce and the ball path after it, the fielder's approach, the fielding and the throw-in as ONE continuous motion (no hang, no stop, no snap between beats) | most OF hits that bounce | - | FABLE 3 (grounding) | owner GO 18 Dec; Fable 3 woken, brief sent |
| 26 | DP in the hole, BROADCAST cam: SS throw to 2B not shown; looked like he threw to 1B | DPs | - | FOREMAN 21 | BODY was fine (SS feed already faces 2B, measured afd30a4b; body row removed). Real cause = DP CAMERA angle (2B and 1B line up behind the SS): J26-cam queued after J27 |
| 27 | DP: batter-runner already standing on 1B when called out (QTE slow-mo vs normal-speed runner?) | DPs with a QTE | - | FOREMAN 22 | BUILT 87de30d9 (TEST row DP RUNNER, playtest ON, launch 0): mound-half DP batter-runner re-paced at each settled input to the real throw arrival, removed only at the out call (ON 1.5 m short .09 s before the call). Batting half (HittingLoop.cs:953) next with J30 |
| 28 | HOMER CAM pans down to the ground after the ball leaves the park, mostly no-doubters | some homers | - | FOREMAN 20 | BUILT 46d5c9c8, TEST row HOMER CAM LEVEL ON in playtest (launch 0): held heading levelled over .6 s once the first touch is outside the park; aim OFF -8.8 m into the ground vs ON >= 2.7 m up; OFF vs ON clips with owner; not seen sideways/phone/PLANNED trail |

#### Causes for 25-28 (master 13 code read 18 Dec, lines checked in Unity main 4304821; NOT yet proven in a run: prove with a still/clip before telling the owner it's fixed)
- **25 OF bounce hang.** Judgment.cs ~497-532 picks the pickup spot as the first reachable sample while the ball is under 2.2 m: often MID-HOP. Unless the ball got past him, tF = spotT (Judgment.cs:579), no search. BattingPractice.Pitching.cs:1329-1336 then draws the ball at Flight.At(min(clock, SpotT)) = PINNED at that hop height until max(FieldT, FielderMotion.Arrive) (his own run, often later) = the hang. Batting half likely the same (BattingPractice.cs ~3582/3627, unread). FIX SHAPE: reuse D190 MEET THE CAROM (Judgment.cs:583-594, `meet` + MeetHeight .5, today only wallBall && MeetCarom) for EVERY landed OF ball, search from LandT, so he meets it where it comes down; ball keeps flying on its own path (never clamped) until his glove; then the pickup flows into the throw (OF PICK CARRY). Owner target: bounce + path + approach + field + throw-in = ONE smooth motion.
- **26 DP throw looks like it goes to 1B.** FielderBodies.cs:1430-1439: grounder fielded and no throw yet -> target = FirstBase and the throw clip starts; during the feed QTE PlayThrow is null until TurnTwoDone (PitchingDuel.cs:722), so SS sits squared to 1B, then snaps to 2B at 600 deg/s. Plus the DP cam (BattingPractice.DefenseCams.cs:128-170) sits behind the fielder where 2B and 1B line up within ~30 deg. FIX: while d.TurnTwoOn default target = SecondBase; SS feed cam off the 2B-1B line (or the wide view).
- **27 Runner already on 1B when called out.** Not slow-mo: the DP FREEZES the play clock per input (TurnTwoHead/HoldAtArrive/HoldThen, PitchingDuel.cs:720-737, 1457) but runners move on gdt = real frame time (BattingPractice.Pitching.cs:502-505), hidden during the Event (HideAll :506). His run is set once at contact (RaceToFirst, :489), out is decided by time (Arrive2T/_lateAt), and the removal rule (:504) only fires while S < 1. FIX: runners advance on the play clock (frozen during the DP event); re-time the batter-runner to the real DP throw arrival.
- **28 Homer cam to the ground.** Homer flight runs 2 s past the wall (HittingLoop.cs:373/885, OutsideBounceSeconds); the trail cam keeps the incoming heading after the first touch and with NO PRE-MOVE (default on) it is NOT levelled (BattingPractice.cs:4117-4122; TrailPlan.Build level=false, TrailPlan.cs:39/47); look = ball + dir*14 m -> into the ground on steep no-doubters. FIX: level the held heading when the first touch is outside the park (tc > F.OutT), or hold the look >= ~1.5 m up after OutT.

### From the grievances sheet (folded in 18 Dec, owner OK: this jank list is now his ONE scoreboard; the sheet and GRIEVANCES.md are frozen as backlog)
Only the live rows came over: STILL WRONG and ON YOUR PHONE: CHECK IT (sheet export of 15 Dec; statuses may be stale, confirm on the phone). The ~345 OPEN grievances stay in GRIEVANCES.md as BACKLOG; one comes here only when it pulls him out of a game (D211).
| G# | Grievance | Area | Status (15 Dec) | Who | Row |
|---|---|---|---|---|---|
| G31 | CPU batter loads and swings: timing not believable | Pitching | Still wrong | Pitching lane (Fable feel) | R92 |
| G32 | Pitch preview path bows away from the real flight | Pitching | Still wrong | Astra (its research) | R9 |
| G45 | Playing surface ugly up close on mobile (pitching view) | Look | Still wrong | Fable | R48 |
| G64 | Pitches don't look alive / nasty out of the hand; no 2-seamer | Pitching | Still wrong | Astra (phase 2) + Fable feel | P7, P8 |
| G75 | Catcher receiving doesn't feel like playing catch (mitt drifts, stiff low catches) | Pitching | Still wrong | Astra (V3 finish) | P5 |
| G86 | 1B floating / not planted on force outs; stretch not timed to the ball | Fielding | Still wrong | Astra (phase 2) | F2, job 8 |
| G87 | Gloves: improved by Astra but need another pass: angle on the hand, the RIGHT-HANDED glove for the hand it's on (lefty vs righty), size, 1B hand clipping the glove | Fielding | Still wrong | Astra (Glove Fit v2) + Fable review | F3, R116 |
| G111 | Pitching feedback (PERFECT! etc.) hard to see; use the room freed by the placard fades | Pitching | Still wrong | Pitching lane (Screens help) | R102 |
| G204 | Chasing PERFECT isn't a hook yet: a small miss should visibly separate aim from result | Pitching | Still wrong | Astra (graded miss, hollow ring) | P14c, R9 |
| G226 | TUNNELED! call when two pitches tunnel back to back (trails merge) | Pitching | Still wrong | Astra (R9 tunnel lane) | PL22 |
| G280 | With Overdrive on, the bigger green timing ring covers the ball icon (feels like a disadvantage) | Hitting | Still wrong | Astra (with R110) | R110 |
| G360 | Pitching: selecting a Juice pitch needs the same sharper haptic (below Overdrive) | Haptics / Pitching | Still wrong | Astra | R129 |
| G361 | Pitching: the ball in the pitcher's hand should light on fire when a Juice pitch is selected, like the bat does for hitting | Pitching / Flames | Still wrong | Astra (then the fire pass) | R129, R118 |
| G363 | BIG: the playing surface is SO ugly up close, worst from the mound view (smeared grey swirl, no grass/dirt read, blocky lines). Moved to the top of Astra's line | Field / Look | Still wrong | Astra (U1215.0856: technical pass; color pass after the Wed target) | R48 |
| G402 | Unaimed pitches: just pressing pitch buttons without a location gets away with too much, but default trajectories should still feel nasty | Pitching | Still wrong | Astra (P14) + Pitching lane | P14 |
| G407 | Pitcher's glove too big, maybe on the wrong hand | Fielding / Gloves | Still wrong | Astra (Glove Fit v2) + Fable review | F3, R116 |
| G411 | Stretch delivery at the SET (U1216.0906): back foot NOT on the rubber (a balk); glove looks wrong (size/angle); throwing hand not in the glove, ball visible outside it | Pitching | Still wrong | FABLE 1 | R149 |
| G2 | Swung at a ball out of the zone and it was called BALL | Hitting | On your phone: check it | Astra | R46 |
| G3 | Contact buzz missing or too weak on homers | Haptics | On your phone: check it | Astra | R82, R70 |
| G6 | Skipped homer: stand-in dot, line and puff instead of the real fireball | HR Challenge | On your phone: check it | Astra | R72 |
| G7 | Skipped trail lingers into the next pitch after it landed | HR Challenge | On your phone: check it | Astra | R72 |
| G8 | Fire trail stops at the first bounce (concourse, seats) | Homers | On your phone: check it | Astra | R93 |
| G10 | Overhead homer trail too thick / doesn't match the trail cam | Homers | On your phone: check it | Astra | R79 |
| G11 | Locker trail preview sucks: flat ball, no real trail | Locker | On your phone: check it | Astra | R24 |
| G33 | Speed-change reward only counts four-seamers | Pitching | On your phone: check it | Astra (its research) | R10 |
| G63 | Pitching controls placement (two-thumb, floating stick, wheel up-left) | Pitching | On your phone: check it | Astra (V2) | P11 |
| G71 | GASSED too quiet; count hard to keep track of | Pitching | On your phone: check it | Screens | Theme 6 |
| G72 | Placards cover the pitcher / the ump (righty vs righty, lefty batter) | Pitching | On your phone: check it | Astra | R59, R54 |
| G74 | Delivery pauses before release instead of throwing gas | Pitching | On your phone: check it | Astra (Drive delivery) | P15, D160 |
| G140 | HR Challenge start tap leaked into a swing | HR Challenge | On your phone: check it | Astra | R57 |
| G141 | Scripted opener replayed outside the first game | Flow | On your phone: check it | Astra | R26 |
| G142 | Pause menu: couldn't reach MAIN MENU | Menus | On your phone: check it | Astra | R73 |
| G143 | Spray chart arcs hard to see | HR Challenge | On your phone: check it | Astra | R52 |
| G150 | Completing a challenge played PLAY BALL! with Razor back in the box | Lunar League | On your phone: check it | Astra | R63 |
| G157 | Behind-the-batter OD cam showed the waiting spaceship/satellite (felt scripted) | OD shows | On your phone: check it | Astra | R36a |
| G158 | OD shows cut before the ball rises up and out of the stadium | OD shows | On your phone: check it | Astra | R36b, R85 |
| G159 | Air props move into the ball's path / hit boxes too big (felt rigged) | OD shows | On your phone: check it | Astra | R66B |
| G169 | OD buzz / haptics during shows | Haptics | On your phone: check it | Astra | OD buzz |
| G185 | Floating BACK button covered list rows (Trophies) | Menus | On your phone: check it | Astra | R76 |
| G206 | Hold-to-Juice: which Juice pitch pairs with each regular pitch, and how to cancel, still open | Pitching | On your phone: check it | Astra | P13 |
| G208 | Pitching haptics: Juice power-up, pick tick, PERFECT location vs power | Haptics | On your phone: check it | Astra | P13b-e |
| G328 | Menu music: the switches between songs aren't smooth (bad mixing). Fallback: each song plays whole, back to back, with a clean transition | Sound | On your phone: check it | Screens / sound lane | R120 |
| G359 | Hitting: Juice activated needs a sharper haptic (less than Overdrive's, but you should clearly feel it) | Haptics | On your phone: check it | Astra | R129 |
| G404 | Lefty Juice pitches | Pitching | On your phone: check it | Astra | P13 |
| G406 | Saved settings carry over between sessions | Settings | On your phone: check it | Astra | Settings |

- 18 Dec ~11:40 am OWNER FYI for J14 / R152 (catcher mitt + receiving), AFTER the glove work and the efficiency work: he put a NEW CATCHER'S MITT from Tripo in Drive ("Moonshot Mayhem") to try if a different model makes the receiving angle easier. He wants the mitt to SQUEEZE so it looks like the catcher caught and stuck the pitch. Note: a Tripo mesh is one solid shape (no hinge), so a squeeze needs either an open + closed version of the mitt blended, or a simple hinge rig on the mitt; ask Tripo for a matching CLOSED mitt when the job starts. Lane: whoever owns J14 then (Fable).
- 18 Dec ~10:40 am OWNER on LEFTY GLOVE pairs (FOREMAN 19): keep the NEW lefty glove ("looks the most correct technically, just clips kinda badly w hand"). OPEN: throwing hand through the glove, lefty AND righty (J2). After the tools sprint; fix = M4 hand/glove IK; measure with M1 first.
- 18 Dec ~1:30 pm M1 MOCAP CHECKER first numbers (FOREMAN 20, 91be63d6, righty pitcher, 40 poses; not judged by eye): right foot slides 16.5 cm (set to 0.65 s), thumb 4.1 cm into his body at 0.55 s, shoulders 16 / 29 deg off the throw line at release -0.25 / -0.20 s. Hand-in-glove depth NOT measurable yet (glove mesh not Read/Write in play mode; helper patching). For M4 (IK) and J2.

| 29 | HOMER TROT CAM: after a homer the trot camera has the umpire in front of the runner, then a fielder's body through the lens (FOREMAN 21 found it, frames 764-791, Proof/foreman21/j28b/on_f0782_jank.jpg). Also: the jet flyover after a homer is a 25% clock-seeded roll, so reels of one play can end differently (proof reels should pin it). | homers | - | FOREMAN | NEW 18 Dec, not fixed |
| 30 | AUTO DOUBLE PLAY 3-6-? WITH NOBODY AT FIRST (owner 18 Dec, on defense): ball hit to the 1B, he throws to 2B for the force, but NOBODY covers first for the return throw. Real ball: the PITCHER covers first on a ball to the right side (3-6-1), or the 1B gets back to the bag (3-6-3). Fix: on a 1B-fielded DP the pitcher breaks to cover first (or the 1B returns if he fielded near the bag); the return throw goes to whoever is ON the bag, on one line to the target; never a throw to an empty base. Proof: reel of a 3-6-1 and a 3-6-3, both halves. | DPs started by the 1B | - | FOREMAN 22 (same DP code as J27/J26-cam) | NEW 18 Dec |
