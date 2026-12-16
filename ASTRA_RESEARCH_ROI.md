# Astra research → built work (ROI check)

Written 16 Dec 2026 by a helper for the master. Read-only pass over:
- Astra's research on `moonshot-unity` branch `outside/astra` (head ae3c76c2, 16 Dec 05:05 ET): `Handover/knowledge/` README, pitching, receiving, fielding, presentation, audits (sources skimmed); `PITCHING_PLAN.md`; `Handover/receiving_motion_review.md`; the `Proof/astra/<job>/README.md` and `Handover/patches/astra_*.md` read-backs they link to.
- `RULED_TO_BUILD.md` (R1-R152) and the `## ANSWERS` + `## LEDGER` sections of `ASTRA_LEDGER.md`.
- The test-switch startup code on the branch (`BattingPractice.cs` ~268-303, `BattingPractice.Pitching.cs` ~160-171, `BattingPractice.Sound.cs` BindTrial lines), to see what is actually ON in the phone build.

## How to read the Status column

- **SHIPPED** = on the owner's phone today (U1215.2231-ASTRA, head 02c395d6) and ON by default in that build. Almost every one of these is an Astra trial that is ON only because the build tag ends in `-ASTRA`; in a release build it is OFF (`BuildInfo.Release`). So "SHIPPED" here does not mean "in the launch build". That gap is item 1 of the Top 10.
- **BUILT-OFF** = code exists but the owner does not see it by default: a test row that starts OFF, an Editor-only trial (`FielderBodies.Test*`), or work that passed review but is not in a phone build yet.
- **NOT BUILT** = research or a recommendation only, or a check nobody has run.
- **UNCLEAR** = the record does not say; the reason is given.

Landing note: per D189 (16 Dec ~7:20 am) the Foreman is landing 5f3e982d..02c395d6 on main now, so the SHIPPED rows are also reaching main. R147 is next.

Lanes: ASTRA = clear spec + pass/fail test, sims, tuning, fixes. FABLE 1 = fielding and catcher motion feel. FABLE 2 = homer shows, cameras, presentation. MASTER = design, Canva, words, rulings.

## The table

| # | Area | Finding / recommendation | Source | Status | RULED_TO_BUILD row | Who | Value for the owner |
|---|---|---|---|---|---|---|---|
| 1 | Pitching | Ball readable from fingertips to mitt: less flash and burst, trail apart from the ball, zone tint masked, framing held | pitching.md "Release and flight"; Proof/astra/flight1215 | SHIPPED: BALL FLIGHT 0d595508 (seams + flight), ON in -ASTRA; owner 15 Dec: "improved", not final | none (closest R9) | ASTRA | high: the owner's top pitching gripe ("glides") |
| 2 | Pitching | Low-away slider gets lost crossing the white lines; compare both hitter sides at game speed | pitching.md Dec 15 header | NOT BUILT | none | ASTRA | high: owner lost the pitch on his phone |
| 3 | Pitching | Ball looks small mid-flight at game speed: watch it (ball-size rule) | ANSWERS 15 Dec ~1 pm (0d595508 review) | NOT BUILT (flagged "watch", no measurement) | none | ASTRA | med: design rule, ball size stays consistent |
| 4 | Pitching | One acceptance test for every flight change: empty box, same seed/hand/camera/power/aim, 1128 default vs old trial vs candidate, art and sim kept apart | pitching.md "Acceptance test" | NOT BUILT as a standing gate (used ad hoc) | none | ASTRA | med: stops "a switch change alone" passes |
| 5 | Pitching | PERFECT and upper HUD cover the flight on Sky Drop, Eephus, Knuckle Curve, two-seamer: fade it while the ball crosses | pitching.md "Obstruction and camera"; Proof/astra/hudClearance | SHIPPED: HUD CLEARANCE 0763cdbc, ON in -ASTRA, hard OFF in release | R102 (part) | ASTRA | high: text never covers the play |
| 6 | Pitching | PERFECT! / PERFECT RELEASE! linger over the outfield shot after contact | ANSWERS 15 Dec ~1:40 pm; commits aa694574, fdeaf331 | SHIPPED (contact clears the words) | R102 | ASTRA | med |
| 7 | Pitching | Pitch exit reset after the catch (draft astra-943-3) | pitching.md "Obstruction and camera" | UNCLEAR: marked "a draft"; no later commit or ledger line names it | none | ASTRA | low |
| 8 | Pitching | Recheck every overlay (speed label, zone tint, fire, release and catch overlays, rapid skips, cutaways) and any gap between hand, ball and mitt | pitching.md "Obstruction and camera" | NOT BUILT (check not run) | R102 / R150 | ASTRA | med |
| 9 | Pitching | Default 3D ball had a flat sine band, no stitches: real leather seam with paired red stitches in hand, at release, in flight, at the catch | pitching.md "Default 3D baseball" | SHIPPED on the mound (0d595508 oriented seams, 1e4c5cef pitch-specific spin); device close-up and distance aliasing not checked | none | ASTRA | med |
| 10 | Pitching | The live BATTING ball has no seam pass: BeginMoundSeam runs only in pitch mode | pitching.md "Seam coverage gap" | NOT BUILT (master 15 Dec: later, own test row, ball size and look unchanged) | none | ASTRA | med: batting is the most-seen view |
| 11 | Pitching | Spin: four vs two seam crossings, handed spin, run and drop per pitch | pitching.md "Spin and ball life" | SHIPPED (1e4c5cef pitch-specific cadence); seam clarity awaits owner | none | ASTRA | med |
| 12 | Pitching | Two-seamer in the human mound repertoire (70% of sinker run, 40% drop) | patches/astra_job2.md | SHIPPED 7299d323 (13 Dec); owner verdict not logged | none | ASTRA | low |
| 13 | Pitching | Late slider and sweeper bite should read different from the curve: short late streak on the traveled path only | ANSWERS 15 Dec ~2:30 pm; fdaf99db | SHIPPED: LATE BITE TRACE, ON in -ASTRA | none | ASTRA | med |
| 14 | Pitching | RELEASE CUE if flight still reads flat after spin (fades early, never reads as a path) | ANSWERS 15 Dec ~2:20 pm | NOT BUILT (conditional on owner's read of #11 and #13) | none | ASTRA | low |
| 15 | Pitching | R10 CPU speed reward used slot zero (four-seam) only: use real arrival time gaps | pitching.md "R10"; Proof/astra/R10 | SHIPPED: CHANGE SPEEDS 1a95300a, ON in -ASTRA, double-gated OFF in release | R10 | ASTRA | high: owner felt CPU timing improve |
| 16 | Pitching | R10 balance: off-center on a 2nd hitter, SL→CH misses rose 92→192 of 1,434; measure several hitters, spots, grades, repeated sequences, legacy OFF | pitching.md "R10" | NOT BUILT | R10, R124 | ASTRA | high: needed for the 19 Dec balance sitting |
| 17 | Pitching | Signature pitch per pitcher, from his ratings | pitching.md "R10"; Proof/astra/R10 | NOT BUILT | R10 | ASTRA (numbers) + MASTER (which pitch per arm) | high: ruled 14 Dec, makes arms feel different |
| 18 | Pitching | COMMAND: a Good release that just missed Perfect lands nearer the aim; miss size grows with timing error; Good-band mean unchanged | pitching.md "Signature, stuff and command"; Proof/astra/command | SHIPPED 8dc6636d, ON in -ASTRA (follows CHANGE SPEEDS), OFF in release | R9 (graded miss) | ASTRA | high: rewards execution, balance-neutral |
| 19 | Pitching | Further stuff differentiation: best vs weaker pitches across arms, reward mixing speeds without spam | pitching.md "Signature, stuff and command" | NOT BUILT | R10 / R124 | ASTRA | med |
| 20 | Pitching | Lefty arms: mirror Boomerang and Double Trouble (guide and real flight together) | Proof/astra/juiceSide | SHIPPED c9e86bf3 (behind TRUE GUIDE, ON in -ASTRA) | none | ASTRA | low |
| 21 | Pitching | R11 wheel strength cue (thin ring vs tiny marker) | pitching.md "Signature..." (Claude owns) | NOT BUILT | R11 | MASTER (Canva A/B), then ASTRA | med |
| 22 | Pitching | TRUE GUIDE starts at the sampled release pose (rig-relative; the first mirrored try missed by 80 cm) | pitching.md "R9"; Proof/astra/R9/release | SHIPPED f99f4322, ON in -ASTRA | R9 | ASTRA | high |
| 23 | Pitching | Show hollow intended aim, actual crossing and graded miss | pitching.md "R9" (listed under "what earns a pass") | UNCLEAR: COMMAND stills show a white marker by the yellow aim, but no commit or ledger line says the hollow ring + graded-miss display is done | R9 | ASTRA | med |
| 24 | Pitching | Tunnel lane: shared early path, split only after it happens (V2, V3) | pitching.md Dec 15 tail; ANSWERS 15 Dec 7 pm-9:35 pm | SHIPPED (TUNNEL V2/V3 ON in -ASTRA; CPU outcomes identical) | R9 | ASTRA | high |
| 25 | Pitching | No TUNNELED call, green line or trophy on a Grade 0 (hung) pitch: 46→0 of 300 | patches/astra_tunnelGrade.md | SHIPPED 12b78350+450ec99c (in 1834) | R9 | ASTRA | med: no wrong call |
| 26 | Pitching | Tunnel V4 (owner returned "hump and hook"): straight FB from the fingers, no neutral hump, pitch-specific late branch | patches/astra_tunnelV4.md | BUILT-OFF: V4 revisions HELD; 2231 ships ORIGINAL BREAK + NATURAL AIM as separate rows | R9 | ASTRA | high: owner-returned |
| 27 | Pitching | ACE slider still shows a small end hook ("Arm0-1"); the idle guide doubles back in a flat hairpin on ACE SL to screen left | pitching.md "After receiving"; ANSWERS 15 Dec ~10:25 pm | NOT BUILT | R9 | ASTRA (needs MASTER ok before any trajectory or cue change) | high: owner's drawn return |
| 28 | Pitching | Idle guide vs real path diverge ~1 m at the 45% read on 3 pairs; VIPER sweeper clips the left edge | patches/astra_idlePaths.md | NOT BUILT (measurement only; read-lane cue PROPOSED) | R9 | MASTER (rule) then ASTRA | med |
| 29 | Pitching | Tunnel Buzz haptic on a confirmed split | ANSWERS 15 Dec ~8 pm (bd040332) | SHIPPED, ON in -ASTRA | none (R129 family) | ASTRA | low |
| 30 | Pitching | Off-center finishes: reduced spread default; no-stick K 5.4/13.2/23.2% | ANSWERS 15 Dec ~10 pm | SHIPPED (NATURAL AIM row); balance to R124 | R124 | ASTRA | med |
| 31 | Pitching | Delivery: R149 measured: key 72, yaw +90°, release key 132; rotation alone leaves the hand 78.7 cm off; trial 5 cuts across release | pitching.md "Delivery"; Proof/astra/R149 | NOT BUILT (retarget is Fable's; no refilm needed) | R149 | FABLE 1 | high: owner said it would motivate more captures |
| 32 | Pitching | Stretch recovery: no jump back to the rubber; test ball in play and 3rd-out cut | pitching.md "Delivery" | NOT BUILT (Drive follow-through shipped 13 Dec; stretch not) | R149 | FABLE 1 | med |
| 33 | Pitching | Third-out reset still visible (fielders snap back) | pitching.md "Delivery" | NOT BUILT | R101 | ASTRA (snap) + FABLE 1 (pan, with R69) | med: seen every inning |
| 34 | Pitching | CPU swing uses fixed −90/+60 ms even on contact; strikeout reaction waits 450 ms, cut at 1.1 s; audit called strikes 1 and 2 | pitching.md "R92" | NOT BUILT (handed to Fable Wed) | R92 | FABLE 1 (motion), ASTRA (barrel timing numbers) | high: owner "really need to work on" |
| 35 | Pitching | Release cue judged where the thumb touched (touch timestamp) and a display-delay allowance measured on a real iPhone | PITCHING_PLAN.md "Can build only in part" | UNCLEAR: 27 Nov plan; R71 measured stick lag, no record of the pitching tap allowance | R71 (part) | ASTRA | med |
| 36 | Pitching | Steady mitt: no camera kick on takes and whiffs | ledger 13 Dec 10:07 pm | SHIPPED, ON in -ASTRA | none | ASTRA | low |
| 37 | Pitching | Camera holds still from release to catch (zoom off) | pitching.md "Release and flight" (framing held) | SHIPPED 72674969, ruled default (D177) | R61, R91 | ASTRA | med |
| 38 | Receiving | Receiving V2: mitt meets the ball, give and settle (the control) | receiving.md | SHIPPED 93b39241 | R152 (base) | ASTRA | med |
| 39 | Receiving | Receiving V3: single cut from the owner's 9-quadrant take, pocket alignment, catcher centered on target, mitt closes on entry | receiving.md; Proof/astra/softReceive | SHIPPED (1834; ON in -ASTRA); owner 16 Dec: still stiff, wrong mitt angle, no squeeze | R152 | FABLE 1 | high: owner says it kills pitch life |
| 40 | Receiving | Catcher lean fix on the 8 new takes (spine, pelvis) | patches/astra_receiveLean.md | SHIPPED fb801193; method handed to Fable for R97 | R97, R152 | FABLE 1 | med |
| 41 | Receiving | Low (MinusLow) take still stiff; timing and alignment alone don't make soft hands | receiving.md top | NOT BUILT | R152 | FABLE 1 | high |
| 42 | Receiving | Low reach: keep the low forearm angle through the squeeze and the low recovery arc (capture 2.19-2.60 s) | receiving_motion_review.md table | NOT BUILT | R152 | FABLE 1 | med |
| 43 | Receiving | High reach: first squeeze lines up with pocket entry while the arm finishes extending (6.72-6.85 s); upper body keeps moving | receiving_motion_review.md table | NOT BUILT | R152 | FABLE 1 | high |
| 44 | Receiving | Gloves.Pocket is a guess from wrist + middle knuckle: check it against the visible leather before aligning anything | receiving_motion_review.md | NOT BUILT | R152 (mitt angle, ball into pocket) | ASTRA | high: cheap, likely cause of "ball through the wrong part of the mitt" |
| 45 | Receiving | The glove18 mitt is rigid: animate the mitt closing around the pocket | receiving_motion_review.md | NOT BUILT | R152 (squeeze) | FABLE 1 | high |
| 46 | Receiving | Crossing marker and speed show at Hold 0 while the ball is still ~963 mm from the pocket: defer only the marker and speed until the squeeze reads | receiving_motion_review.md (p14 tsv) | NOT BUILT | R152 (can't see ball enter) | ASTRA | high: one change, owner sees it every pitch |
| 47 | Receiving | Low-left lean and cross-body head travel still large; low-right 14 cm extension restored | receiving.md Dec 15 | BUILT-OFF fix for low-right in V3; low-left NOT BUILT | R152 | FABLE 1 | med |
| 48 | Receiving | Only 8 reaches in the 9-quadrant take, last has no filmed return; confirm the mapping before retargeting | Proof/astra/softReceive/quadrants | NOT BUILT | R152 | MASTER (ask owner: 9th reach / refilm?) | med |
| 49 | Receiving | Matched batting controls before any phone build (missing 911-2 driver) | receiving.md steps 1, 4 | SHIPPED as a check: five paired batting controls passed (softReceive README); old driver itself not rebuilt | none | ASTRA | low |
| 50 | Receiving | Check both catchers, both pitcher hands, takes, whiffs, fouls, blocked balls, throws | receiving.md step 3; motion review | NOT BUILT | R152 | ASTRA | med |
| 51 | Receiving | Corner pitches: quiet stick on the edge (owner add) | R152 (6), not in research | NOT BUILT | R152 | FABLE 1 | high |
| 52 | Fielding | R117: the generic catch overrides every camped take (54/54 of 200 fly outs): the owner's camped captures never play | fielding.md R117; Proof/astra/campAudit | BUILT-OFF: Editor-only TestCampVariety (f4551048, 08c2e63d), HOLD for Fable | R117 | FABLE 1 | high: owner's own mocap is invisible |
| 53 | Fielding | Camped take is picked by parity of hundredths, no repeat history | Proof/astra/campAudit | NOT BUILT | R117 (variety) | ASTRA | med |
| 54 | Fielding | Camped catch: batting side ball pulled 1.17 m off path early; pitching side ball vanishes 42 cm short because the catch target is only given to dives | Proof/astra/campLive | NOT BUILT | R117 | ASTRA (pass the catch target; pocket Lerp) | high: ball vanishing in front of the glove |
| 55 | Fielding | R115 first-base race: margin from QTE grade, speed, arm, route; both shoes land on the bag | fielding.md R115; patches/astra_bagRace.md | SHIPPED 703e7bf9: BAG RACE ON in -ASTRA | R115 | ASTRA | high: fewer fake bang-bang plays |
| 56 | Fielding | Count arrival gaps within 0.1 s by grade, speed, arm, route | fielding.md R115 | NOT BUILT (sim not posted) | R115 | ASTRA | med |
| 57 | Fielding | False second ball on tags = 22 stacked impact sparks | patches/astra_tags.md | SHIPPED 4df4da2b | R115, R114 | ASTRA | med |
| 58 | Fielding | Force vs tag picked from the real force state at every base and runner combo; steals | fielding.md R115 | NOT BUILT (open: defensive tags) | R115 (2), R114 | ASTRA | high: wrong animation on real plays |
| 59 | Fielding | Runner and first baseman pass through each other at first (torso clearance) | fielding.md R115; ANSWERS 15 Dec ~8 pm | NOT BUILT | R115 / R97 | FABLE 1 | med |
| 60 | Fielding | Floating 1B on force outs; stretch not timed to the ball | fielding.md "Jobs 5, 6, 8" | NOT BUILT on phone (owner re-flagged) | R97 | FABLE 1 (look) + ASTRA (stretch timing) | high: named owner bug |
| 61 | Fielding | QTE throw to 1B as a rocket like OF throw-ins; one ball, release, midpoint, reception | fielding.md "Jobs 5, 6, 8"; ledger job 8 | NOT BUILT | R133 (2) | ASTRA (throw speed numbers) | high: owner says infield throws feel floaty |
| 62 | Fielding | Glove fit per body (palm socket, 35 fielders) | fielding.md R116 | SHIPPED 138355d0; GLOVE FIT ON in -ASTRA | R116 | ASTRA | med |
| 63 | Fielding | Right wall-hand glove keeps its fit on hand swaps | patches/astra_gloveWall.md | SHIPPED b09f23ab | R116 | ASTRA | low |
| 64 | Fielding | Glove V2: every body, both hands, rest/reach/catch/throw; mirrored shape, palm clipping at first, size vs hand | fielding.md R116 | NOT BUILT | R116 | ASTRA (contact sheet) + FABLE 1 (review) | med |
| 65 | Fielding | Roster-wide throwing side: needs matching throw and pickup clips | patches/astra_gloveWall.md; ANSWERS 15 Dec ~8:15 pm | NOT BUILT | R116 (2) | FABLE 1 | med |
| 66 | Fielding | Running low catch: pocket comes to the ball, entry within 15 cm, knee not hiding it, no snap overhead | fielding.md Job 10; Proof/astra/lowLane | BUILT-OFF: Editor-only (b17bce7f, 9.7 cm but knee still hides entry); "don't promote low" | R117 (part; ledger job 10) | FABLE 1 | high |
| 67 | Fielding | Dives: early attraction drags the ball 1.1 m off its path; trial keeps true flight, pocket error 47.9→2.6 cm | fielding.md "Outfield dives"; Proof/astra/diveReach | BUILT-OFF: Editor-only d1109e5d | R113 | ASTRA (promote to a test row) then FABLE 1 | high: R113 owner flag; clear numeric fix |
| 68 | Fielding | Dive launch and glove timing, CPU vs human, no fixed delay | Proof/astra/dives | NOT BUILT | R113 | FABLE 1 | high |
| 69 | Fielding | CF wall: the close-up makes a second pickup decision (rebound turns into a charge); staged cap at fence −13 m; check possession at the cut | Proof/astra/cf-wall | NOT BUILT (findings only) | R117 (3) | ASTRA (logic) + FABLE 1 | med |
| 70 | Fielding | Planted wall pickup: drift 237→8 mm, skin clear of wall and turf | Proof/astra/wall943 | BUILT-OFF: Editor-only 31e45881 + wall view cam 690d9d0b | R117 (3) | FABLE 1 | med |
| 71 | Fielding | Crow hop that travels, feet plant on the follow-through, no float after the throw | fielding.md "Wall throws"; R117 note | NOT BUILT | R117, R97 | FABLE 1 | high |
| 72 | Fielding | Legs run while the hips stay put (placement issue in FielderBodies) | Proof/astra/cf-wall | NOT BUILT | R80, R97 | FABLE 1 | high: skating is "very bad" |
| 73 | Fielding | Job 9 fault index: both orientations, CPU and human strips (dives, low catches, sliding, wall clipping, behind-infielder framing) with scenario, frame, code spot | fielding.md Job 9 | NOT BUILT (partial) | R69, R80, R117 | ASTRA | med: saves Fable hours |
| 74 | Fielding | Show the ball entering the glove before panning to the runner | fielding.md Job 9 | NOT BUILT | R133 (1), R132 | FABLE 1 | high |
| 75 | Fielding | Comebacker staging continuous through the QTE | patches/astra_comebacker.md | SHIPPED cb95b458, COMEBACKER ON in -ASTRA | R53, R142 | ASTRA | med |
| 76 | Fielding | Comebacker: grounder vs liner checked apart; batter, catcher, ump in view; the incoming ball explained | fielding.md "Comebackers" | NOT BUILT | R142 | FABLE 1 | high: owner "big grievance" |
| 77 | Presentation | R145 streak and milestone call selection (escalates 2-8 and 10, weighted rarity) | presentation.md R145; Proof/astra/R145 | BUILT-OFF: 869506df logic, unwired, placeholder words | R145 | MASTER (words) then ASTRA (wire) | high: owner "a ton of value" |
| 78 | Presentation | R145 on screen: simultaneous triggers, clear of ball and batter, no wait | presentation.md R145 | NOT BUILT | R145 | FABLE 2 | med |
| 79 | Presentation | R147 RF patio: trail cam holds through landing, lava settle | presentation.md R147 | BUILT-OFF: PASS 1aac58cb + 892cca58, not in a phone build yet (lands next) | R147 | ASTRA | high: "don't take this away" |
| 80 | Presentation | R147 board/sign takeover on impact, flash hides detail, tower 133 mast blocks the view | presentation.md R147; ANSWERS 16 Dec 12:45 am | NOT BUILT | R147, R106 | FABLE 2 | med |
| 81 | Presentation | R65 step 1 homer camera variety (no type twice in two; aerials 1.1 s before the wall) | presentation.md "Homer shots" | SHIPPED 6239cd07 | R65 | ASTRA | high |
| 82 | Presentation | D158 overhead framing: counter clears the diamond upright; sideways it sits under the pitcher meter and the early call competes | Proof/astra/d158 | BUILT-OFF: Editor-only | R65 (D158) | FABLE 2 | med |
| 83 | Presentation | Continuous landing in both halves and OD; exterior LF/CF/RF and ground approach shots; smooth trail hand-off | presentation.md "Homer shots" | NOT BUILT (ideas) | R65 steps 2-3, R107, R122 | FABLE 2 | high |
| 84 | Presentation | Hold the call only on rare high suspense shots; keep fire and exact flight | presentation.md "Homer shots" | NOT BUILT (job 15 OPEN since 15 Dec; ruled 13 Dec) | R58 | ASTRA | high: ruled 3 days ago, never built |
| 85 | Presentation | Distance counter: no cap, follows the ball to first touch; shown = true flat distance | presentation.md "Distance and flight" | SHIPPED R84 63252d71, R27 d81e8279 | R84, R27 | ASTRA | high |
| 86 | Presentation | Recheck counter past 2300 ft and near Halo; drawn mountain vs collision surface (owner saw it stop mid-flight) | presentation.md "Distance and flight"; R84 note | NOT BUILT | R84 | ASTRA | high: owner's own phone shot |
| 87 | Presentation | Check hooks, slices, hard liners, wall physics and later bounces apart | presentation.md "Distance and flight" | NOT BUILT | R111, R112, R138 | ASTRA | med |
| 88 | Presentation | Golden Thread clears before the next batter | presentation.md "Distance and flight" | UNCLEAR: no commit or ledger line | none | ASTRA | low |
| 89 | Presentation | Fire trail through the bounces | Proof/astra/R93 | SHIPPED | R93 | ASTRA | med |
| 90 | Presentation | Lunar dust infield (one gray palette, no clay) | presentation.md "Field and sky"; Proof/astra/R48b | SHIPPED 2476b1d6 (gray soil default in -ASTRA) | R48 | ASTRA | med |
| 91 | Presentation | Match soil texture to the outfield; blue backstop looks wrong from the mound | presentation.md "Field and sky" | NOT BUILT | R48, R49 | FABLE 2 (look) | med |
| 92 | Presentation | Terrain V2 outside the park (break repeat, craters) | Proof/astra/R77 | SHIPPED | R77 | ASTRA | med |
| 93 | Presentation | Home shows the equipped infield finish | Proof/astra/homeField | SHIPPED df464423 | none | ASTRA | low |
| 94 | Presentation | Check real equipped Home view, preview cancel, spray chart legibility, phone cost; stars on device | presentation.md "Field and sky" | NOT BUILT | R52, R78 | ASTRA | low |
| 95 | Presentation | Full win/loss → progression → next game sequence vs an approved target, with motion, reward legibility, sound, haptics | presentation.md "Loop and XP"; Proof/astra/loop11 | NOT BUILT (concept sheets only) | R14, R141, R88 | MASTER (Canva target) then FABLE 2 | high: the screens players see most |
| 96 | Presentation | Loop quick wins: replay after a WIN as fast as after a loss; one tap ends the spray chart with GO AGAIN; ad cadence | loop11 audit; ledger job 4 (moved to Claude 13 Dec) | UNCLEAR: moved to Claude; no row and no build note found | none | ASTRA (clear spec) | high: pace of play, cheap |
| 97 | Presentation | XP screen shows paid XP only | patches/astra_paidXp.md | SHIPPED (13 Dec) | none (D161) | ASTRA | low |
| 98 | Presentation | Badges: line fix shipped; tap-to-explain open | presentation.md "Loop and XP" | SHIPPED (line fix); tap card NOT BUILT | R75 | ASTRA | low |
| 99 | Presentation | League board image (D169) | presentation.md "League and unlocks" | NOT BUILT (board prep is a draft) | R8 | MASTER (Canva) then ASTRA | med |
| 100 | Presentation | Daily streak day-42 payoff test; Rain Delay | presentation.md "League and unlocks" | NOT BUILT | R28, R89 | ASTRA | low |
| 101 | Presentation | Bat mastery look (test-only): steps 2 and 3 look the same | patches/astra_mastery166.md | BUILT-OFF (Locker preview test only) | R23 | FABLE 2 | med |
| 102 | Presentation | Fresh-profile test slot (genuine Level 1) | Proof/astra/R47 | SHIPPED bbf7a1d4 | R47 | ASTRA | high: lets the owner judge week one |
| 103 | Presentation | R47 pacing: week-one reward gaps, three claim options, L4-8 thresholds lowered, L20/30 at 131/222 | ANSWERS 16 Dec ~5 am; commits ab27f1de, 9b654d55 | NOT BUILT (sheet only; owner pick needed) | R47, R139 | MASTER (pick) then ASTRA (tuning row) | high: owner called it a grind |
| 104 | Presentation | One Swing test row | Proof/astra/R64 | SHIPPED 76bd41fa, ON in -ASTRA; K% 37.7→48.2 | R64, R143 | MASTER (19 Dec ruling) | high |
| 105 | Presentation | PCI dot styles + thinner OD ring with a clear center | Proof/astra/R110, R110b | SHIPPED (test row; release keeps old ring) | R110, R143 | MASTER (19 Dec ruling) | med |
| 106 | Audits | Throw lines: every throw within 5° (feet, shoulders, ball, target) except the SS double-play flip; one incoming ball | audits.md "Throw lines" | NOT BUILT (audit drafts only; F3 table owed) | none (design rule; R51/R117 touch it) | ASTRA (table) then FABLE 1 (fixes) | high: owner "extremely important" |
| 107 | Audits | Text: every callout, both halves, both orientations, a third-out still | audits.md "Text" | NOT BUILT | R150, R102 | ASTRA | med |
| 108 | Audits | Smoke gate + 30-min soak | Proof/astra/qa | SHIPPED eac1b65f (gates builds) | R134 (A) | ASTRA | high |
| 109 | Audits | Full simulated-game totals, wrong calls, scoring mismatches, older-device QA | audits.md "CPU and soak" | NOT BUILT | R134 (B) | ASTRA | high: "release a clean game" |
| 110 | Audits | Soak false alarm: reset the mound phase clock on re-entry | Proof/astra/qa/BUGS.md | NOT BUILT | R134 | ASTRA | low |
| 111 | Audits | Handedness: capture lefty stance, release, receiving, throw and framing per club (inventory alone not enough) | audits.md "Handedness" | NOT BUILT | none | ASTRA (stills) then FABLE 1 | high: every lefty seen in play |
| 112 | Audits | Copy: all screens, currency names, tense, clipping, phone wrapping; edits proposed separately | audits.md "Copy" | NOT BUILT (partial CSV) | R141, R4 | ASTRA (inventory) + MASTER (words) | high: text freeze 22 Dec |
| 113 | Audits | Audio and haptics on device: motion ticks, contact priority, OD heartbeat, missing or double events, mute and Haptics Off | audits.md "Audio and haptics" | NOT BUILT as a sweep (parts shipped: R70, R71 owner OK, R82, R129, Juice ignition 5d79e3fd) | R70, R129 | ASTRA | med |
| 114 | Audits | Frame cost: matched camera poses and warmed frames on homers, OD, crowds, soil, skies; phone numbers | audits.md "Frame cost" | NOT BUILT | none (scattered "frame cost" notes in R44, R48, R118) | ASTRA | high: iPhone is the platform |
| 115 | Audits | Release isolation: OD ring initializer, playtest rows and repro helpers out of release, saves restored, release defaults verified | audits.md "Status sweep and release" | PARTLY BUILT (_clearOdRing guard eabc0dfb, _hudClearance const false b5afc1de, AstraReceiveLocal1215 must not land); full sweep NOT BUILT | R134 (B), R151 | ASTRA | high: launch blocker if missed |
| 116 | Audits | Current-build verdict with one still per claim (status sweep) | audits.md "Status sweep" | NOT BUILT | none | ASTRA | med |

Merged into rows above: P14 FB/SL/CH replay (#4), Juice in flight (#8), seam orientation patch (#9), R9 V3 loft and VIPER bend (#24, #26), mound return (#32), R92 called-strike audit (#34), receiving step 2 rhythm (#42-43), 1B plant/stretch/ankle (#60), throw continuity (#61), comebacker framing notes for Fable (#76), new-player marker sizes (#105).

## 1. Top 10 to build next

Ranked by what the owner sees most and what blocks launch, NOT BUILT or stuck BUILT-OFF only.

| Rank | Item (#) | Proposed job spec (one line) | Lane |
|---|---|---|---|
| 1 | Release defaults for every Astra trial (#1, 5, 13, 15, 18, 22, 24, 39, 55, 62, 75, 104; see #115) | One sheet: each `-ASTRA`-only switch, what it does, the owner's phone verdict, proposed launch default; owner rules at the 19 Dec sitting; then Astra flips release defaults and deletes the losing paths, smoke green | MASTER (sheet + ruling) then ASTRA |
| 2 | Ball visibly into the pocket (#44, #46) | Verify Gloves.Pocket against the leather on both catcher rigs, and hold the crossing marker and speed until the squeeze frame; crossing data and catch timing unchanged; stills at arrival, contact, +100 ms, four corners | ASTRA |
| 3 | Catcher soft hands (#41, #43, #45, #51) | Pocket faces the ball at arrival, mitt closes on contact, small give, corner stick 0.3-0.5 s, low reach stays low; side-by-side vs the owner's iPhone take | FABLE 1 |
| 4 | Camped catches actually play (#52, #54) | Stop the generic catch overriding camped takes at possession; pass the real catch target so the ball never vanishes short; no-repeat pick; flight, circle and outcome unchanged; 200 fly-out count before/after | ASTRA (fix) then FABLE 1 (look) |
| 5 | R58 held call on rare high flies (#84) | Hold GONE!/boom/trail duck until the ball is seen clearing on the rare high-hang and barely-out topspin cases only; 3+ clips; test row HELD CALL | ASTRA |
| 6 | Dives on the true path (#67, #68) | Promote d1109e5d to a test row (no early attraction, real target to the reach solver), then Fable times launch and landing; 4 dive strips (catch L/R, miss L/R) | ASTRA then FABLE 1 |
| 7 | Throw-line table (#106) | Every throw in the game measured (feet, shoulders, ball, target) against 5°, SS DP flip excepted; one table with the worst offenders and stills; Fable fixes from it | ASTRA then FABLE 1 |
| 8 | Release isolation + QA totals (#109, #115) | Script that fails if any playtest row, repro helper or `mm_trial_` key reaches a release build; plus full sim totals for wrong calls and scoring mismatches | ASTRA |
| 9 | R10 balance + signature pitch (#16, #17) | Multi-hitter, multi-spot sequence sim for CHANGE SPEEDS ON vs OFF for the 19 Dec sheet; master names one signature pitch per arm, Astra builds the rating bump behind a row | ASTRA + MASTER |
| 10 | R47 pacing pick (#103) | Owner picks one of the three claim options; Astra puts the threshold trim behind a test row and posts minutes-per-level for days 1-7 | MASTER (pick) then ASTRA |

Close behind: low-away slider tracking (#2), ACE slider end hook (#27), force vs tag at every base (#58), floating 1B (#60), R147 to the phone (#79, already passed), handedness stills (#111), copy inventory before the 22 Dec text freeze (#112).

## 2. Needs a new RULED_TO_BUILD row

| Item (#) | Proposed row (one line) | Lane |
|---|---|---|
| #1-#2, #4 | PITCH FLIGHT READABILITY: in an empty box at game speed you can follow the pitch from the fingers, read its life and see it enter the pocket; low-away slider stays visible over the white lines; same seed/hand/camera A/B vs the current build | Astra |
| #3 | BALL SIZE IN FLIGHT: measure on-screen ball size from release to catch at game speed; keep it consistent with the batting view (design rule) | Astra |
| #10 | BATTING BALL SEAMS: the live batting ball gets the same seam and spin as the mound ball, own test row, size and look unchanged | Astra |
| #1 (item 1 of Top 10) | ASTRA TRIAL DEFAULTS FOR LAUNCH: one sheet of every `-ASTRA`-only switch, ruled at the 19 Dec sitting, release defaults set, losing paths removed (R143 covers hitting only) | Master + Astra |
| #106 | THROW-LINE AUDIT: every throw within 5° on feet, shoulders, ball, target (SS DP flip excepted), table + stills, fixes by Fable 1 | Astra + Fable 1 |
| #111 | LEFTY PASS: stills of left-handed stance, delivery, receiving, throw and camera framing for every club; fixes listed by owner lane | Astra + Fable 1 |
| #114 | FRAME COST BOARD: matched-pose iPhone frame times for homers, OD, crowds, soil, skies, before the freeze; cheap wins listed | Astra |
| #96 | LOOP QUICK WINS: replay after a win as fast as after a loss; one tap ends the spray chart with GO AGAIN visible (L1, L5; L4 ads by game count once ads exist) | Astra |
| #12 | TWO-SEAMER: keep or cut the mound 2S (on his phone since 13 Dec, no verdict) | Owner |
| #116 | CURRENT-BUILD STATUS SWEEP: one still per claim for what the phone build does, before the freeze | Astra |

(#7 exit reset and #88 Golden Thread are UNCLEAR, not proposed: ask Astra on PR #1 whether they still exist.)

## 3. Already done, nothing to do

Counted as SHIPPED with nothing left in the research (owner verdict may still be pending on device feel):

| Area | Count | Rows |
|---|---|---|
| Pitching | 15 | 5, 6, 9, 11, 12, 13, 18, 20, 22, 24, 25, 29, 30, 36, 37 (1 and 15 also shipped but have open follow-ups at #2 and #16) |
| Receiving | 3 | 38, 40, 49 (39 shipped but the owner returned it under R152) |
| Fielding | 5 | 55, 57, 62, 63, 75 |
| Presentation | 10 | 81, 85, 89, 90, 92, 93, 97, 102, 104, 105 (104 and 105 still need his 19 Dec default ruling, Top 10 item 1) |
| Audits | 1 | 108 |

Status totals across 116 rows: SHIPPED 38, BUILT-OFF 10, NOT BUILT 62, PARTLY BUILT 1 (#115), UNCLEAR 5 (#7, #23, #35, #88, #96). By area, NOT BUILT: pitching 16, receiving 9, fielding 16, presentation 12, audits 9. Every SHIPPED row is ON only in the -ASTRA phone build; none is a release default yet.
