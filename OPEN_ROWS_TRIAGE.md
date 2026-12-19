# OPEN ROWS TRIAGE (19 Dec 2026, master's read-only pass; verify before closing anything)

Source: RULED_TO_BUILD.md (186 rows not DONE/ON PHONE), JANK_LIST.md, UNITY_FIRST.md, Unity git log (545 commits fetched, grepped by row id and keyword).

## Summary
- Buckets: MUST 36, SHOULD 77, AFTER 73 (total 186).
- Likely done (evidence says yes): 11. Partly done or built OFF / in test: 54.
- Duplicates or follow-ups of another row: 45.
- Waiting on the owner (ruling, verdict, capture, asset, phone check): 35.
- Revenue rows (R1 R2 R3 R7 R19 R215) show NOTHING in the Unity log: no ads, store, age gate or analytics commits. D38 (Apple account) gates them. This is the biggest launch gap.
- Rows R128 R148 R151 are standing rules, not builds: close them as IN FORCE. Evidence is thin on the Unity log for rows with no commit hash; 'unsure' means exactly that.

## MUST (most important first)
| Row | Plain words | Likely done? | Needs owner? |
|---|---|---|---|
| R2 | Age gate: 13+ rating and one neutral age question before ads load. | no (no age/ATT work in Unity log) | yes (D38 Apple account, rating answers) |
| R215 | Seven-day free trial on the yearly MVP Pass; Apple offer plus store check. | no | yes (D38 gates it) |
| R7 | No ad between a loss and Run It Back; free boss replay; optional ad. | no (no ads work in Unity log) | no |
| R3 | Count gameplay events (no tracking) so day-1 and day-7 can be read. | no | no |
| R154 | Turn every Astra test switch to its launch setting before the release build. | partly: SWITCHES.md sheet (94 switches) made 16 Dec; release defaults not set | yes (rules each WATCH switch) |
| R134 | Automatic smoke test gating every build: boot, every mode to final, no errors. | unsure: QA lane starts 21 Dec per timeline; none in Unity log | no |
| R143 | Pick the out-of-box hitting setup: one swing or two buttons, aim, ring. | no | yes (his phone verdict, 19 Dec sitting) |
| R6 | Difficulty review: bot runs and curve sheet, owner plays top tiers. (dup of R124) | no | yes (plays tiers 24 Dec) |
| R124 | One sitting on power scaling and tier curve before launch. (dup of R6) | no | yes |
| R46 | A swing at a ball must always count; never call 'ball' after a swing. | unsure: JANK G2 'on your phone: check it' (Astra) | yes (confirm on phone) |
| R90 | After a game or challenge ends, Razor must not reset into the box behind results. | unsure: JANK G150 'check it' (Astra fix) | yes (confirm on phone) |
| R165 | No snap-back of fielders after the third out; ease to the inning break. (dup of R101) | partly: 1ac71cde side-change budget; row BUILDING | no |
| R101 | Fielders jump back to spots after the third out; hide any reset. (dup of R165) | partly: same fix as R165 | no |
| R182 | Pitcher's arms, glove and hand clip through his body every pitch. | partly: JANK #1/#2 in #17, 'not seen in motion' | no |
| R207 | Fielder gloves worn backwards (wrong-hand glove, pocket the wrong way). (dup of R116) | partly: a5c3ee55 GLOVE TRUE HAND; JANK #16 regressed some plays | no |
| R92 | CPU batter swing and load must look believable and on the ball. | partly: 978016e3 cpu_swing_fast v2 (JANK #3); #20 bat speed open | no |
| R170 | CPU hitter gets a real on-time band, not always early or late. | partly: JANK #13 proven, ON in playtest; 0373d1f3 merge | no |
| R162 | CPU timing word, pose and spray side all come from one value. | no (row BUILDING) | no |
| R164 | Fielder spins after a catch; the fix looked like running in place. | partly: ea98fa63 turn OFF (old spin kept); no good fix | yes (owner picked lesser evil) |
| R152 | Catcher's mitt stiff, ball skips the pocket on every pitch. | partly: 9810ec9b catcher_stick v2, 31e4777f landed; owner verdict open | yes (look at it) |
| R203 | Infielders charge routine grounders 5-9 m; stay back a step or two. (dup of R208) | partly: 5b1d90a2 built OFF; D207 smart SS yes | yes (switch on?) |
| R208 | Smart stay-back for the shortstop on routine grounders; sim says keep. (dup of R203) | partly: built OFF, D207 ruled yes | no |
| R189 | Pitcher fields comebackers barehanded; use the glove hand. | no | no |
| R51 | Double play: second baseman teleports; take the feed, pivot, throw. | partly: b11aa46e dp_turn_v2, JANK 26-36 DP fixes built OFF/ON test | no |
| R206 | Timing ring must never cover the ball icon in the zone. | no (marked REPEAT) | no |
| R181 | Pitcher matchup card covers his head; clear it before leg lift. | no (routed to Astra) | no |
| R198 | Comebacker catch not smooth; ball must visibly stop in the glove. (dup of R53) | partly: 30f9c108 qte_catch v1; JANK #44 floats | no |
| R188 | Arrows prompt says ARROWS IN ORDER; change to MAKE THE PLAY. | no | no |
| R60 | Errors must be clear: close-up of the bobble, bad hop, drop. | no | no |
| R179 | Playing surface looks rough up close, worst from pitching view. (dup of R48) | partly: c2cb0916 free sets (TEST), domed 'looks fine' owner 17 Dec | yes (rough edges verdict) |
| R33 | Contact sheet of every player model; owner marks keep, redo, cut. | no (slipped 4 days, plan 19 Dec) | yes (marks the sheet) |
| R4 | English plus Spanish with auto-detect and a settings switch. | no (nothing in Unity log) | yes (checks Spanish by 27 Dec) |
| R47 | First-week pacing: level up after game one, early unlocks and rewards. (dup of R139) | partly: d413707f R211 progression trial (reversible) | yes (rules the sheet) |
| R176 | Runner speed, throw and fielder on one clock with a pace setting. | partly: a5ee9cd3 runner_pace_core v3, OFF | yes (pace choice) |
| R197 | Force plays look too close almost every time; measure and widen. (dup of R115) | partly: 166d6f39 measured, ball beats foot at 0.80 pace | no |
| R115 | Plays at the bag too bang-bang; margin should come from the play. (dup of R197) | unsure: tied to R197/R176 | no |

## SHOULD (rough order of value)
| Row | Plain words | Likely done? | Needs owner? |
|---|---|---|---|
| R219 | Rename The 'Borgz to Chrome Crushers everywhere players see it. | yes: 06d07964 BUILT (not seen on screen: 15 letters) | no |
| R1 | One-time Starter Pack offer after day two or three. | no | no |
| R19 | Rewarded ad: start a boss retry with one bar. (dup of R7) | no | no |
| R34 | Live content file: change events and shop without an App Store update. | no | no |
| R5 | Campaign is a fixed climb with no picker; picker only elsewhere. | unsure | no |
| R45 | Smart skip: one tap jumps to the result, runners end on bases. | no | no |
| R9 | Pitch preview path matches real flight; tunnel lane and graded miss. (dup of R185) | partly: 7aecbb60 grounded preview; R185 pending | no |
| R185 | Land Astra's tunnel streak build: Broadcast 100, projected fade. (dup of R9) | partly: needs Foreman landing | no |
| R10 | Speed-change reward must count every pitch type, not four-seam only. | unsure: G33 'check it' (Astra) | no |
| R28 | Rain Delay streak freeze, Duolingo style: start one, hold two. | partly: campaign_rain_juice patch 10 Dec behind flag | no |
| R89 | Streak day counts the first finished game or round, win or lose. | unsure | no |
| R88 | Streak screen redo: emoji fire, jammed number, dead space. | no | yes (Canva target verdict) |
| R41 | Start scrappy: Comets only, more clubs unlock by league titles and levels. | no | no |
| R139 | Grind sheet: XP per game, minutes per level, reward gaps. (dup of R47) | partly: R211 trial 0373d1f3 | yes |
| R8 | League map: future leagues clouded, teaser card on tap. | no | yes (Canva verdict) |
| R50 | League intro and exposition before each stop; mock made. (dup of R146) | no (Canva v1 19 Dec) | yes (mock verdict) |
| R146 | Tell the player what each mode or challenge is before it starts. (dup of R50) | no | no |
| R221 | Lunar League content: big moments, stop types, twists, boosts. (dup of R13) | partly: Astra 3a847320, d12cbdb5, 55161fa7 | yes (rules cuts) |
| R14 | Menu and Home rework so milestones and rewards are worth chasing. | no | yes (Canva targets) |
| R150 | In-game info line is thin orange text nobody can read. | no | yes (mock verdict) |
| R32 | Scoreboard hard repass: look, spot, size, animations, hit often. | no | yes (Canva target) |
| R105 | Ball slows down before scoreboard hits for no reason. | no | no |
| R102 | PERFECT and GREAT pitch grades too small to see. | no (G111 still wrong) | no |
| R55 | CPU Overdrive callout crowds the pitcher; shrink it into placard. | no | no |
| R163 | Make-the-play grounder in one take: runner, fielder, throw, follow. (dup of R133) | partly: row BUILDING, 15292890 bd_make_play | no |
| R133 | Make-the-play pan behind fielder jars; show runner coming down. (dup of R163) | partly: same work as R163 | no |
| R175 | Defense cameras rethink: body in lens, one flight default. (dup of R69) | partly: 15292890, 4ec2f4f8, eb83186a | no |
| R69 | Defense camera plan: high home, per-play shots, no repeats. (dup of R175) | partly: R175 work | no |
| R199 | Grounder on broadcast cam: batter must run to first visibly. | no | no |
| R200 | Infield throws to first fly flat, not rise into the mitt. | no | no |
| R209 | Infielder arms real speed (SS 85-90); visible ball speed off the hand. | partly: built OFF row REAL ARMS | yes (widened to all) |
| R159 | Outfielders reach wall balls faster; CPU outfielder throws with an arm. | partly: f0932f38 wall close | no |
| R56 | Missed dive: nearest outfielder backs up the play. (dup of R180) | partly: f0932f38 BackupOnMiss, cc22b6c7 | no |
| R180 | After a missed dive the fielder gets up and camera follows. (dup of R56) | partly: b4144949 DIVE MISS CAM OFF | no |
| R97 | One grounding fix so mocap feet stop floating and sliding. | partly: c514534d fable_grounding v1 | no |
| R80 | Fielder run cycle locked to real ground speed, no foot slide. (dup of R97) | unsure: R97 grounding covers part | no |
| R166 | CPU hit direction on TV view must match the defense trail cam. | partly: 68a7fb33 one_flight (R166) | no |
| R177 | Defense calls never sit on players or float over stands. | partly: eb83186a calls_clear, 79e94da5 | no |
| R98 | Umpires never block a shot; right spot on every call. | partly: fcfbb290 easy_wins_1 (#53) | no |
| R142 | Comebacker catch camera: match web build second by second. (dup of R191) | partly: dd4de8b3 ball_ride (own row) | no |
| R191 | Comebacker camera: no slow pan, a rocket back at the mound. (dup of R142) | partly: JANK #18 queued | no |
| R149 | Prove one mocap pitching delivery end to end. | partly: 294d81bf polish, f0932f38 v5 | no |
| R212 | Mocap checker: catch clipping, foot slide, arm speed before landing a clip. | partly: 91be63d6 M1 numbers | no |
| R216 | Free Unity tools: glove rig, ik, next sprint after 23 Dec. | no | no |
| R171 | Zone ball default is one spot, not moving. | partly: 59f7b479 zone_ball_3way | no |
| R155 | Lower, centered hitting camera; A/B on the 1 Jan build. | partly: 204af26f hit_cam_low (TEST) | yes (picks A/B) |
| R68 | Mishit homers: weak contact can still leave on power bats. | no | no |
| R190 | One swing: inner circle in green counts as contact, not a whiff. | no | yes (19 Dec numbers) |
| R16 | HR Challenge only: small homer buff on perfect-perfect swings. (dup of R125) | no | no |
| R125 | HR Challenge: perfect swings from weaker batters still pay. (dup of R16) | no | no |
| R158 | HR Challenge Juice spam deciding scores; sim numbers. | no | yes (19 Dec sitting) |
| R78 | HR spray chart: keep thick trails, drop rings, real ball icon. | no | no |
| R93 | Fire trail follows the ball through bounces until it stops. | unsure: G8 'check it' (Astra) | no |
| R27 | Homer distance is the true flat distance to first hit. (dup of R84) | unsure | no |
| R84 | Distance counter keeps climbing with the ball, ends on true number. (dup of R27) | partly: 63252d71 cutoffs fixed | yes (mountain call rule) |
| R201 | Feet counter sits above the ball, smaller, never clips. (dup of R84) | partly: 8b322cc4 DRAFT | no |
| R82 | Haptic buzz on every homer, even off weak contact. | unsure: G3 'check it' (Astra) | no |
| R129 | Juice haptics both sides: hitting, pitch select, fire in hand. | unsure: G359/G360 still wrong | no |
| R42 | Bat fire for Juice and Overdrive must look like real fire. (dup of R118) | no | no |
| R118 | One shared fire look: flames read as chains of dots today. (dup of R42) | no | no |
| R160 | Baseball seams right everywhere, crisp at phone size. | no | no |
| R15 | Cosmetics fit every body, no clipping through chest. | no | no |
| R174 | Check every cosmetic at play size, not just the Locker. | no | no |
| R169 | Gem bats pass two: real faceted stones in the bat. | partly: e0912ffa, c302c48a ruby v3 | no |
| R123 | Players and cards all look alike; tell hitters apart at a glance. | no | yes (Canva, art) |
| R120 | Menu music switches smoothly, no hard cuts. | unsure: G328 'check it' | no |
| R119 | Web carry-over sounds still bug him; finish the sound worksheet. | no | yes (finishes worksheet) |
| R186 | Lock hook so lanes can commit when no one holds the lock. | no | yes (hand edit) |
| R86 | Overdrive homer shows hard pass, web build ball-driven shot. (dup of R107) | partly: 8b8dca87 od_openers_2, 5c503b7b | no |
| R85 | OD homer high cam holds longer as the ball climbs. | partly: ccf4734a overhead_hold | no |
| R104 | Trail cam hitch over the halo board or objects. | partly: 8a1e2976 trail_plan | no |
| R25 | Locker: equip whole lineup, one-tap per player, shuffle slots. | no | yes (phone test) |
| R193 | Outfielder faces the ball when picking up a drop-in liner. | unsure: 1223f397 route bend is related | no |
| R194 | First baseman strides to the throw, not standing tall. | unsure | no |
| R67 | Hard-tier rule: PERFECT window shrinks by tier; floor in review. | no | yes (19 Dec) |
| R18 | Catch-up bar when down 3+ behind a test switch. | no | yes (decides after seeing) |
| R109 | Runners and ball on one clock; no teleporting runners. (dup of R176) | partly: a5ee9cd3 pace core; Astra audit | no |

## AFTER (backlog)
| Row | Plain words |
|---|---|
| R11 | Wheel strength cue: thin ring or tiny marker mock. |
| R12 | Compare our homer effects with free Asset Store samples. |
| R13 | Stop and twist deck for rating keep or cut. (dup of R221) |
| R20 | HR Challenge bullseye variant, first update. |
| R22 | Side-by-side stills of Juice pitch key fire looks. |
| R23 | Trail mastery tiers to the Canva v3 target. |
| R29 | Spoken MELTDOWN call on the Cove homer. |
| R30 | Welcome-back gifts for returning players. |
| R31 | Experiment: PERFECT earlier on inside pitches, later outside. |
| R35 | Overdrive duel as a 1-on-1 faceoff screen. |
| R37 | Bat path revision and zone pass. |
| R38 | Customizable parks and park variants. |
| R39 | Run cards drawn like baseball cards; mock awaiting verdict. |
| R40 | Post-launch roadmap doc, six-week updates. |
| R42b | CPU bats catch fire when they go Juice or Overdrive. (dup of R42) |
| R43 | Locked In rework: shows on homers, joins celly. |
| R44 | Redo stadium light towers; three Canva options. |
| R48 | Playing surface ugly up close; superseded by R179. (dup of R179) |
| R49 | Backstop wall and space-suit fans, aliens in the seats. |
| R53 | Comebacker snag by CPU pitcher not clear it was caught. (dup of R198) |
| R58 | Hold the HR call until the deep fly clears the fence. |
| R77 | Outside-the-park ground reads flat; vary texture. |
| R79 | Match every homer shot's trail to the trail cam. |
| R81 | Big swing and miss: slower, no twirl. |
| R83 | Alien cruise liner floats in the lava lake. |
| R87 | Remove the roofless convenience store outside the stadium. |
| R94 | Into Orbit camera: shallower angle. |
| R95 | In-box celly on no-doubters; now occasional per R183. |
| R96 | Crowd cheers and groans on defense. |
| R99 | More umpire ring-ups; owner captures first. |
| R103 | Look audit of ugliest frames. |
| R106 | Halo board pump-up graphics and look pass. |
| R107 | Long homers never boring; mixed presentations. (dup of R86) |
| R108 | Replace brawl combo punches with owner's fight captures. |
| R111 | Big slice and hook homers. |
| R112 | Screamers and frozen ropes that get out fast. |
| R113 | Dive timing and CPU/human diving plays polish. |
| R114 | Steals and tag plays: catcher catch, transfer, throw. |
| R116 | Glove fit v2: angle on the hand, handedness. (dup of R207) |
| R117 | Outfield camped-under catch animations. |
| R121 | More homer finishes and bat flips; needs mocap. |
| R122 | More homer camera angles and fix side angle. |
| R126 | Real baseball uniforms test. |
| R127 | Landscape polish: pitching view too far. |
| R128 | Standing rule: Astra and Claude in parallel. |
| R130 | Off the bag call not convincing; show contact. |
| R131 | Moon hop needs one more pass. |
| R132 | Show the whole play at a bag: throw, catch, tag. (dup of R175) |
| R135 | Stadium seating and outfield layout pass. |
| R136 | Inner bowl creases and dead camera flashes. |
| R137 | Homer variety catalog: more hang-time wall-scrapers. |
| R138 | More bounces and spin on balls in play. |
| R140 | Target practice HR Challenge variant. |
| R141 | Canva design system and de-vibe-code pass. |
| R144 | Bat review page; redo the bleh bats. |
| R145 | HR Challenge streak callouts ladder. |
| R147 | Trail cam cut-out on RF concourse homers. |
| R148 | Standing rule: editor shifts day and night. |
| R151 | Standing rule: Astra lands on master pass. |
| R153 | Out-of-park homer variety: ground cam, spray show. |
| R156 | Three missing Overdrive shows; Eruption built. |
| R157 | QTE screens polish: needle ticks, clear read. |
| R161 | Homer show pacing and handoffs. |
| R167 | CpuSteals test bound 3.2, one line. |
| R168 | Shortstop DP turn mirror clip. |
| R172 | Bat mesh normals fix. |
| R173 | Inlay bat kept as its own unlockable. |
| R178 | Backstop stopgap; owner said fine. |
| R183 | In-box celly not on every no-doubter. (dup of R95) |
| R192 | HBP walk to first depends on brawl result. |
| R195 | Pitching stick haptics match hitting stick. |
| R218 | Alien Overdrive show redo. |
| R220 | Wall and backstop matching sets in Locker. |

## LIKELY DONE (verify and close)
| Row | Evidence |
|---|---|
| R154 | partly: SWITCHES.md sheet (94 switches) made 16 Dec; release defaults not set |
| R165 | partly: 1ac71cde side-change budget; row BUILDING |
| R101 | partly: same fix as R165 |
| R182 | partly: JANK #1/#2 in #17, 'not seen in motion' |
| R207 | partly: a5c3ee55 GLOVE TRUE HAND; JANK #16 regressed some plays |
| R92 | partly: 978016e3 cpu_swing_fast v2 (JANK #3); #20 bat speed open |
| R170 | partly: JANK #13 proven, ON in playtest; 0373d1f3 merge |
| R164 | partly: ea98fa63 turn OFF (old spin kept); no good fix |
| R152 | partly: 9810ec9b catcher_stick v2, 31e4777f landed; owner verdict open |
| R203 | partly: 5b1d90a2 built OFF; D207 smart SS yes |
| R208 | partly: built OFF, D207 ruled yes |
| R51 | partly: b11aa46e dp_turn_v2, JANK 26-36 DP fixes built OFF/ON test |
| R198 | partly: 30f9c108 qte_catch v1; JANK #44 floats |
| R179 | partly: c2cb0916 free sets (TEST), domed 'looks fine' owner 17 Dec |
| R47 | partly: d413707f R211 progression trial (reversible) |
| R176 | partly: a5ee9cd3 runner_pace_core v3, OFF |
| R197 | partly: 166d6f39 measured, ball beats foot at 0.80 pace |
| R219 | yes: 06d07964 BUILT (not seen on screen: 15 letters) |
| R9 | partly: 7aecbb60 grounded preview; R185 pending |
| R185 | partly: needs Foreman landing |
| R28 | partly: campaign_rain_juice patch 10 Dec behind flag |
| R139 | partly: R211 trial 0373d1f3 |
| R221 | partly: Astra 3a847320, d12cbdb5, 55161fa7 |
| R163 | partly: row BUILDING, 15292890 bd_make_play |
| R133 | partly: same work as R163 |
| R175 | partly: 15292890, 4ec2f4f8, eb83186a |
| R69 | partly: R175 work |
| R209 | partly: built OFF row REAL ARMS |
| R159 | partly: f0932f38 wall close |
| R56 | partly: f0932f38 BackupOnMiss, cc22b6c7 |
| R180 | partly: b4144949 DIVE MISS CAM OFF |
| R97 | partly: c514534d fable_grounding v1 |
| R166 | partly: 68a7fb33 one_flight (R166) |
| R177 | partly: eb83186a calls_clear, 79e94da5 |
| R98 | partly: fcfbb290 easy_wins_1 (#53) |
| R142 | partly: dd4de8b3 ball_ride (own row) |
| R191 | partly: JANK #18 queued |
| R149 | partly: 294d81bf polish, f0932f38 v5 |
| R212 | partly: 91be63d6 M1 numbers |
| R171 | partly: 59f7b479 zone_ball_3way |
| R155 | partly: 204af26f hit_cam_low (TEST) |
| R84 | partly: 63252d71 cutoffs fixed |
| R201 | partly: 8b322cc4 DRAFT |
| R169 | partly: e0912ffa, c302c48a ruby v3 |
| R86 | partly: 8b8dca87 od_openers_2, 5c503b7b |
| R85 | partly: ccf4734a overhead_hold |
| R104 | partly: 8a1e2976 trail_plan |
| R109 | partly: a5ee9cd3 pace core; Astra audit |
| R94 | yes: 2a97fce7 show_polish |
| R95 | yes: 71b9fc80 celly_beat (R183 refines) |
| R96 | yes: ca30c4c4 crowd_defense |
| R107 | partly: via R86/R153 shows |
| R116 | partly: R207 a5c3ee55 |
| R117 | yes: c514534d, aecbefc4 fable_camped |
| R122 | partly: 0413d265 apex_cut, c8fb72e0 landing_side |
| R132 | partly: R175 dp_players_pass1 4ec2f4f8 |
| R147 | yes: b70388fc [ASTRA] landed |
| R153 | partly: 3065cad9 ground_cam, 0b36cfbf spray_show |
| R156 | partly: 3012a919 eruption; Apollo, Black Hole not |
| R161 | yes: d4117c25 homer_pacing, d5833292 |
| R167 | yes: b11aa46e bound 3.2 |
| R172 | yes: 60603bb1 PASS, owner 'looks better' |
| R173 | yes: c302c48a ruby crown |
| R178 | yes: owner 17 Dec 'is fine' (SEEN, CLOSE) |
| R183 | partly: R95 71b9fc80 holds 1.5 s; rate not tuned |

## DUPLICATES
| Row | Same ask as |
|---|---|
| R6 | R124 |
| R124 | R6 |
| R165 | R101 |
| R101 | R165 |
| R207 | R116 |
| R203 | R208 |
| R208 | R203 |
| R198 | R53 |
| R179 | R48 |
| R47 | R139 |
| R197 | R115 |
| R115 | R197 |
| R19 | R7 |
| R9 | R185 |
| R185 | R9 |
| R139 | R47 |
| R50 | R146 |
| R146 | R50 |
| R221 | R13 |
| R163 | R133 |
| R133 | R163 |
| R175 | R69 |
| R69 | R175 |
| R56 | R180 |
| R180 | R56 |
| R80 | R97 |
| R142 | R191 |
| R191 | R142 |
| R16 | R125 |
| R125 | R16 |
| R27 | R84 |
| R84 | R27 |
| R201 | R84 |
| R42 | R118 |
| R118 | R42 |
| R86 | R107 |
| R109 | R176 |
| R13 | R221 |
| R42b | R42 |
| R48 | R179 |
| R53 | R198 |
| R107 | R86 |
| R116 | R207 |
| R132 | R175 |
| R183 | R95 |
