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
| 25 | OF BOUNCE HANG: open-field bounces (not the wall), the ball hangs in the air after the bounce until the outfielder comes and meets it. Owner wants: field it on the bounce or as it comes down, the OF "knowing" the route ahead like off-the-wall caroms (D190), smooth and simple | most OF hits that bounce | - | FABLE 3 (grounding) | cause being traced (master 13) |
| 26 | DP in the hole, BROADCAST cam: SS throw to 2B not shown; looked like he threw to 1B | DPs | - | FABLE 4 (DP cam) | cause being traced |
| 27 | DP: batter-runner already standing on 1B when called out (QTE slow-mo vs normal-speed runner?) | DPs with a QTE | - | FABLE 3 (real race at the bag) | cause being traced |
| 28 | HOMER CAM pans down to the ground after the ball leaves the park, mostly no-doubters | some homers | - | FABLE 2 (shows) | cause being traced |
