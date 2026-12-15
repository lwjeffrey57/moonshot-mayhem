# Lane packs for the Wed 16 Dec 6 am ET restart (master 6, 14 Dec PM)

Owner, 14 Dec: "what can be done to prep agents on everything we've made progress on for when it's their eventual turn in the queue". Each pack below is a lane's whole start: paste its block as the lane's first message. Rows are in RULED_TO_BUILD.md (the one list); rulings and reasons are in OWNER_DECISIONS.md / JUICE_ONE_PAGER.md / PITCHING_PLAN.md. The editor is still the bottleneck: Foreman owns the editor queue; lanes prep patches off the editor.

## Every lane, every job (the bar)
- Work only from your RULED_TO_BUILD rows, in the order below. A new idea is a question to the master, not a job.
- Looks and screens: a TARGET first (Canva mock from a real screenshot, or the existing target file); post target vs game side by side at the same framing and say plainly how close it is (CLAUDE.md "The target is the bar").
- Done = on the owner's phone. Your build note names the rows it closes; the master moves them to ON PHONE, the owner to OK'D.
- Text you add goes in by Tue 22 Dec (Spanish freeze, R4) or ships English-only.
- Effects/money rules: never sell Moon Rocks or power; Juice is never sold.

## Order of the morning (master, first 10 minutes)
1. Owner: one push line (what's starting, first phone build guess).
2. Start PITCHING + CAMPAIGN prep first (they feed the Fri phone build); SHOWS for R12/R22 stills in the first editor hour.
3. Cheap helper (Haiku/Sonnet): BACKFILL older DECIDED rulings into RULED_TO_BUILD (only what is NOT built).

## FOREMAN (editor owner): LAND ASTRA FIRST (added 14 Dec PM; before any lane build)
- EDITOR SHIFTS (D188, owner 15 Dec ~1:40 pm; from Wed 16 Dec to the 29 Dec freeze): - ONE UNITY OPEN ON THE MAC AT A TIME. DAY SHIFT 6:00 am-6:00 pm ET = Claude Foreman (~/moonshot-unity). NIGHT SHIFT 6:00 pm-6:00 am ET = Astra (~/moonshot-astra). Off-shift side works off the editor only (patches, sims, drafts, reading). - HAND-OFF at 5:30-6:00 (am and pm): the outgoing side (1) pushes everything, (2) quits Unity and confirms no Unity process (`pgrep -x Unity` empty), (3) runs `df -h ~` and clears ONLY its own rebuildable caches (Astra: OUTSIDE_AGENT.md cleanup list; Foreman: its Builds/iOS-derived) so Avail is >= 40 GB going into the night shift (>= 30 GB going into the day), (4) posts one HAND-OFF block on PR #1: pushed hashes, what's on the phone, what's half-done (files), disk Avail, 'Unity closed'. The incoming side reads it, replies 'TAKEN' on PR #1, and only then opens Unity. No TAKEN = don't open. - Disk below 30 GB at a hand-off and caches can't fix it: post the owner a one-line cleanup ask at once; no phone build until fixed. - ONE CHANNEL: PR #1 thread for every hand-off and question; the master relays to the Claude lanes. Build notes tag [ASTRA] / [CLAUDE: lane] as always. - Overrun: if a build or test is mid-run at 6:00, the outgoing side may finish THAT run (max 20 min) and says so in the hand-off; never start new work past the hour.
- CUTOFF (master 7, 15 Dec ~12:30 am): land outside/astra UP TO 5f3e982d only. Astra jobs 13-17 (R46, R47 fresh profile, R58, R27, R33) come after it and land one by one, only on a master PASS in ASTRA_LEDGER.
WHY: 20 Astra jobs are ON THE OWNER'S PHONE (U...-ASTRA builds) but NOT LANDED in main (ASTRA_LEDGER rows marked '(not landed)'). A phone build from main without them would silently TAKE THEM AWAY (glove fit, receiving V2, comebacker ON, Drive delivery, D159-D168, the bullpen input and pitching controls V2, pitch cam v4, ball flight test row...).
1. CHECKED 14 Dec: outside/astra is 70 commits AHEAD of main and 0 BEHIND (main hasn't moved), so it lands with NO conflicts. Fastest clean way: ONE [ASTRA]-tagged merge of outside/astra into main whose message lists every job (ledger rows + SHAs), keeping the 'done by Astra' record the owner asked for; test rows/switches stay as built (unapproved prototypes stay OFF). Expected: ~1-1.5 h total including one build + compare. Do it before any lane lands anything.
2. Build once from main with all of them and check it matches U1214.1012-ASTRA (same rows ON/OFF) before any new lane work lands.
3. Then the lane queue.

ASTRA BACK 15 Dec (queue on PR #1: R59, R57, R63, R70-contact, then R26, R61, R54, R65 step 1, R66B, R36ab, R71 tick, R17+R21). Lanes SKIP any row Astra posted as CLAIMED; land Astra's finished jobs with the rest.

ASTRA'S UNSHIPPED FINDINGS, now owned by lanes (Handover/astra.md at 4f917282 on outside/astra):
- PITCHING: P14 findings (Proof/astra/p14) -> R9/R10/R11; ACE stretch passes 1-5 (Handover/patches/astra_stretch.md: lead leg sweep + hands 42 cm off the glove at reset) -> Fable; Receiving V3 (editor only, failed the batting pairs) -> retry.
- FIELDING: running catch (job 10), low catch patch, dives, CF wall prototype, 1B stretch, fault stills -> FIELDING pack below.
- SHOWS: D158 homer cams (editor comparison only) -> R65; seam-look jagged in the ballFlight stills -> check.
- SCREENS: HUD clearance (upper HUD covers 6 pitch/hand pairs) -> with R59; job 12 campaign board test.
- AUDITS (Handover/astra-wip-1214/): status sweep (sweep-*), throw-line (audit1-*), text-over-players (textaudit-*), handedness (handed-* + CSVs), copy pass (strings-3.csv -> D67), sound/haptic coverage (audio-* -> R70/R71), CPU soak prep (soakprep-*). Each lane reads its audit before starting.

## FROM ASTRA'S UNFINISHED ANALYSIS (master 7, 15 Dec): Claude lanes start from these, not from scratch
- PITCHING: HUD clearance is ASTRA'S (building it Tue, behind HUD CLEARANCE (TEST); check its state before touching PitchingHud), ball-flight four-seam trial (W/astra-943-1, 948-1), receiving V3 (W/astra-948-4.md, Handover/receiving_motion_review.md).
- FIELDING (Fable): wall throw (W/astra-943-5.*), stretch 5 (Handover/patches/astra_stretch.md), job 8 plant, job 9 frames, P/lowG; Astra's F3 throw-line table when it lands.
- CAMPAIGN: D169 board is ASTRA'S first build (BOARD MAP (TEST)); the lane polishes it to the Canva target; Astra also delivers the R47 pacing sheet + R6 bot runs.
- SHOWS/Fable R86: D158 overhead (P/d158).

## PITCHING (Opus high; Fable for feel)  rows R22, R9, R10, R11, R16, R18
- MOVED TO ASTRA (owner 15 Dec ~8:35 am, its own P14 research): R9, R10, receiving V3, HUD clearance. Check outside/astra + ASTRA_LEDGER before touching them; this lane keeps R59, R22, R11, R92, R16/R18.
- ADDED 15 Dec (owner): R102 PERFECT!/grade feedback readability (use the space the placard fades freed; master's Canva target from a real mound still); R91 zoom-in OFF: ALREADY DONE by Astra (owner liked it), just confirm the default after the landing; R92 CPU BATTER SWINGS + LOADS timing and believability from the pitching cam (Fable for feel, reference clips first): high on the list after R59/R22.
- FIRST, before R22 (owner: ASAP): R59 pitching camera righty-vs-righty: placards cover the pitcher (port/look/phone_254). Slim matchup bar at the top for every handedness; the cam solve keeps the pitcher's full body clear; stills for all 4 matchups.
- FIRST HOUR: R22 Juice pitch-key fire LOOK A (in game) vs LOOK B (even ring) stills on the real wheel -> master sends to owner.
- R9: true preview path (no 37 cm bow), tunnel lane faint + split lights only when it really worked (confirm after release), graded miss + hollow aim ring vs the crossing marker. Astra's findings: Proof/astra/p14/index.html on outside/astra (f0d188e6). Keep the spinning ball, seams, wheel glow/letters/MPH.
- R10: signature pitch per pitcher from ratings; speed-change reward by real arrival time (FB 463 / SL 588 / CH 825 ms), fix the four-seam-only spdCh check.
- R11: wheel strength cue A (thin ring inside rim) vs B (tiny marker) mocked on the real wheel; owner picks.
- R16 + R18 (with Hitting): ONE test switch (Pause menu, OFF by default): perfect-floor setting (today / weak-bat bump) x Juice timing boost (x1.35 today / x1.2 at ROOKIE-ALL-STAR only; full from LEGEND up, owner likes Juice REQUIRED at high tiers) x catch-up on/off. Played at PRO and LEGEND. Code: Contact.cs Window() (jt 1.35 / 1.85), PerfectTiming().
- Target phone build: ~Fri 18 Dec.

## CAMPAIGN (Opus high)  rows R17, R21, R26, R5, R7, R19, R8, R13 support, R1/R2 prep
- R17: land the held HR Challenge OD split (378a4ba7): 10 Swings = OD until a non-homer; Outs/Marathon = 3 OD swings, refill on 5 in a row.
- R21: start bars 1 at ROOKIE/PRO, 0 from ALL-STAR up, every mode; boss cards may break it and say so.
- R26: the scripted Exhibition opener (good pitch -> homer, next batter drilled -> brawl -> OD) plays ONLY on a fresh profile's first game; write the script + why each step exists first; every other game/stop plays normally; brawl stays a rare earned event (~1 in 10-15 games, e.g. HBP after a homer); 'Replay tutorial' in Settings. Owner wants it soon (his own testing).
- R7 + R19: no ad between a loss and RUN IT BACK; free instant boss replay; two optional rewarded-ad buttons on a boss retry ('start with a rally cap', 'start with 1 bar'), one each per attempt; Pass holders skip the ad, same limit.
- R8: league map (with Canva target): leagues as nodes on one glowing path, CONQUERED stamp, future ones clouded 'UNDISCOVERED · Something's out there. Keep climbing.', tap = teaser card only. Reference only: port/look/campaign_board/ref_owner_league_map_other_game.jpg + README.
- R5 waits on the 19 Dec difficulty review; R13 deck is the master's (owner rates); prototype the top-rated twists Wed-Fri.
- R1/R2 (Starter Pack $2.99: exclusive bat skin + trail + a few Pass days, NO Moon Rocks, offered once after day 2-3 after a game; 13+ with one neutral age question) need D38 to test purchases; prep the screens + rules now.

## SCREENS (Sonnet high; Opus where judgment)  rows R14, R4, R25 (with Cosmetics)
- FIRST (owner, 15 Dec): R76 TROPHIES CLAIM-for-XP (CLAIM per row with count-up, CLAIM ALL, claimables sorted to the top, bottom pill 'N MORE TO CLAIM' that scrolls to the next one; bubble clears on claim only) and
- FIRST (owner, 15 Dec: important): R88 STREAK SCREEN redo from the master's Canva target (port/look/phone_265 = today) + R89 streak counts any finished game/round/stop/challenge (D176).
- R14: heavy menu/UI rework, HR CHALLENGE FIRST: Canva target from a real screenshot, then build; test 'would someone who never played get this in 5 seconds?'. The HR Challenge default (D146) is NOT decided: show both 10 Swings and Outs/Marathon clearly.
- R4: language system (auto-detect + Settings switch), every string through it; EN + ES; text freeze Tue 22 Dec.

## COSMETICS (Fable for look)  rows R15, R24, R23, R25
- R15: the cosmetic that clips the upper chest (owner: likes the design + animation, too big/goofy): smaller, no clipping, stills on EVERY body (not just Razor). Confirm with the master which item (likely the chain).
- R24 (D171 next after bat mastery v3): Locker preview from the TRAIL CAM + on screen; base trail review: each base trail consistent with the Juice trail it came from.
- R23: trail mastery to port/look/trail_mastery_target_canva_v3.jpg (Fire / Aurora / Lightning x Base..Ascended); target vs game side by side.
- R25: Equip = whole lineup; one-tap 'JUST FOR <PLAYER>' for bats + trails; SHUFFLE per slot (bat, trail, chain; never twice in a row).

## FIELDING (Fable for motion; Opus high for bugs)  owner's #2 priority after pitching (added 14 Dec PM)
- ADDED 15 Dec evening: R117 note (outfielder floats at an angle after the crow-hop throw: plant the feet, with R97); R132 show the whole play at a bag (throw, catch at the base, tag) in one readable shot or clean cuts; R130 OFF THE BAG camera.
- ADDED 15 Dec evening: R133 MAKE THE PLAY pan (too jarring; keep the runner, but show the infielder field it first, one smooth move) + slow throws out of the hand (match the throw-ins) + R69 missing angles and tracking cams.
- ADDED 15 Dec evening (owner BIG): R142 QTE COMEBACKER CATCH presentation hard pass, right after R97 grounding, web build side by side first (port/COMEBACKER_PRESENTATION.md).
- SPLIT (owner 15 Dec ~8:50 am, Astra builds its own fielding research): ASTRA = dives, low catch, running-catch glove timing, CF wall + crow hop, 1B stretch/plant/rocket, bag plays (behind rows, on outside/astra). FABLE = R69 defense cameras + R80 locomotion/skating + look/feel review of Astra's fielding builds + R51/R53/R60 if Astra hasn't. Check ASTRA_LEDGER before touching FielderBodies.cs.
- OWNER, 15 Dec ~5:35 am: FABLE'S FIRST JOB WED = a HARD PASS at FIELDING ANIMATIONS + DEFENSE CAMERAS (start it first at 6 am, right after the Foreman's Astra landing). Scope, in order: (0) R97 GROUNDING PASS for ALL mocap (owner 15 Dec: 'needs to be fixed this week'): foot-plant detection + foot IK lock + pelvis height + slope alignment + root motion/stride matched to speed, ONE shared system; it fixes the root of R80 skating and R81 whiff floating; (1) R69 defense camera plan (hand-off from every pitching cam into defense, shots by play type, no repeats); (2) FIELDER LOCOMOTION (owner, 15 Dec ~5:40 am: 'very bad'): no skating in place; feet plant and stride length match ground covered (run cycle speed locked to real speed, no foot slide); believable acceleration, gaining ground, slowing to set and break-off; same for every fielder, CPU and human; then running-catch glove timing + low liner catch (below); (3) R56 dive-and-miss backup + recovery; (4) R51 double-play turn (2B on time at the bag, pivot, one-line throw); (5) R53 readable comebacker snag; (6) R60 error close-ups; (7) CF wall pickup + crow hop, 1B stretch. Targets: the owner's reference clips + Astra's fault stills (Proof/astra/fielding_faults); side-by-side target vs game for each. Throw-line rule always.
Start from Astra's hand-offs (moonshot-unity, branch outside/astra, Handover/astra.md at 4f917282; stills in Proof/astra/):
- RUNNING-CATCH GLOVE TIMING (Astra job 10, never finished): body and glove TURN to meet the ball, glove up late in rhythm with the stride, never the ball vanishing into the chest; don't touch ball flight or the fielding circle.
- LOW LINE-DRIVE CATCH: Astra stopped at 28.4 cm off (target under 15): Handover/patches/astra_job10_lowcatch.* is the start point.
- OF DIVES feel sluggish (esp. CPU): findings in Proof/astra/dives.
- CF WALL pickup + crow hop + throw: Astra's OFF prototype + findings (Proof/astra/fielding_faults); Fable owns camera and motion.
- 1B STRETCH (stretch 1-5 tries) + 1B airborne at the bag; plays at the bag (Showdown) + rockets to 1B (Astra jobs 5/8, not started).
- Fielding fault stills index (job 9): Proof/astra/fielding_faults: work it top down.
- Already ON PHONE from Astra (verify, don't redo): GLOVE FIT per-body palm socket (35 fielders) + steady mitt; catcher RECEIVING V2 (V3 is editor-only, failed its batting check).
- Throw rule always: feet, shoulders, ball flight, target on one line (CLAUDE.md).

## FABLE 2 (also R104 trail-cam hitch over the halo/objects: plan the path ahead, fade thin objects, no dodge) (OWNER 15 Dec ~9:50 am: PARALLEL OK 'if it's efficient, accurate and effective'): start a SECOND Fable chat Wed 6 am on R86 OD shows alongside Fable 1 on fielding. Guardrails: each has a target (web build side-by-side for R86), one patch = one proof, Foreman owns the editor queue, master watches usage at noon and 6 pm and pauses Fable 2 first if pacing runs hot or its first proof misses.
- ADDED 15 Dec evening: R122 more camera angles + fix the side angle tried a week or two ago (with R86/R107); R121 wire the in-box finish / rounding-first / scoring-at-home pools once his mocap lands (tags per D179).
- ADDED 15 Dec evening: R43 LOCKED IN rework (one sequence with the celly, homers too, real fire, body moment + ignition, harder call) after the R86 first proof; shares the fire look with R42/R118.

## FABLE NEXT (after the fielding pass)
- R107 LONG-HOMER VARIETY (landing-spot cam, 3D mini-park, mid-flight angle switch, leaving shot; never twice running) and R108 BRAWLS (replace the combo punches with the owner's fight captures) are Fable's too.
- R86 SPECIAL OD HOMER SHOWS hard pass (START by porting the WEB BUILD's organic off-the-bat camera variety from index.html: every OD homer today has the same opener; owner says the web does this better) incl. the behind-the-batter cam (keep the spaceship/satellite OUT of view, as now; kill the awkward gap between shots) and the above-the-ball cam sequence for ALL homers from that angle (owner 15 Dec: 'still need a lot of work'): target clips/frames first, side-by-side per show; launch-critical.
- R81 big swing-and-miss: retime + cap the twirl + real balance loss and recover, 1-2 variants, row OFF = today; side-by-side vs a reference whiff clip.

## SHOWS (Opus)  row R12
- R12: effects side-by-side: our homer burst + trail vs FREE Unity Asset Store samples at the same framing, before any pack is bought (owner wants convincing examples; budget ~$100-250 only if it clearly wins).

## ONLINE  row R3
- R3: gameplay events, no tracking (stop reached, boss attempts, quit-after-loss, rewarded ad offered/taken, Starter Pack shown/bought, Pass opened/bought, store visits, Moon Rocks earned/spent + where players run dry); hooked to remote settings. ~half a day.

## MASTER (this chat)
- Wed 6 am FIRST: Canva target for R88 streak screen from port/look/phone_265.jpg, hand to SCREENS.
- Tue 15 Dec: R13 stop & twist deck (with Juice boosts/twists, brawl 'bad blood' stop, D149 start scrappy) + one-page sheet of the ~65 small rows + the sound must-replace list (D93, owed since 8 Dec).
- Sat 19 Dec: R6 difficulty curve sheet + loop/money lens; lanes run the bots.
