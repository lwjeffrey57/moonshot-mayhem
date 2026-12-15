# ASTRA LEDGER (the master keeps this; the one place that says who did what)

ASTRA 1 = an outside (non-Claude) coding agent used as a BRIDGE on days the Claude team is out of usage (owner, 13 Dec). This stays a Claude project; Astra stops before the 29 Dec freeze at the latest. Onboarding: `OUTSIDE_AGENT.md`, `OUTSIDE_AGENT_CODE_MAP.md`.

Current master: MASTER 6 = session_0188FLK11gSFemL6Qd3Fk6VE (from 14 Dec PM ET; master 5 session_0188FLK37unKiKPkB1RrY5nC retired). Channel: PR #1. ASTRA STOOD DOWN 14 Dec ~10:15 am ET (Codex usage out until Sun 20 Dec 9:18 am ET); hand-off Handover/astra.md at 4f917282.


## ASTRA SELF-REVIEW 13-14 Dec (owner pasted, 15 Dec) + master 6 read
Astra's own grades: overall B-; speed A, builds A, handoff A; first-pass C+, usage efficiency C, prioritization C+. Its numbers: 20 phone installs, 70 commits (43 touch game code/assets), 37 grouped asks = 15 shipped / 7 partial / 15 unshipped; BOTH of Monday's priorities (nasty pitching, smooth fielding) INCOMPLETE; 6+ h editor lost overnight (disk). Verified by master: outside/astra is 70 commits ahead of main (matches); 20 '-ASTRA' installs matches the ledger.
Lessons adopted for any Astra return (and for Claude lanes): PROVE THE FUN FIRST on the phone with 2-3 strong examples before wide validation (ball flight: 150 comparison images, owner felt little difference); finished features over started ones; implementation-ready jobs, not open research; parallel work no wider than one editor can integrate; the owner's screenshots and picks are the acceptance test; keep the last 10% for landing.
Astra reports its Codex meter now reads 0% used / zero banked resets (cause unknown). If real, Astra could work before Wed: ONLY concrete fix jobs, phone first (master's pick: R59 placards over the pitcher, R57 start-tap swing, R63 stop rolls into PLAY BALL, R70 missing contact haptic), on outside/astra, landed by the Foreman. Needs the owner's go.

## When to use Astra (like LANES.md's "when to use Fable"; master's first call 13 Dec, re-judged on the scorecard after its first 3 jobs)
Owner, 13 Dec: Astra runs OpenAI's top model (their Fable-level). So the DON'T list below is about owner trust and who-owns-what, not skill: after 2 PASS jobs the master re-judges whether feel/animation jobs can move to Astra.
USE ASTRA FOR:
- Any work on days the Claude team is out of usage (its main reason to exist).
- Well-specified, self-contained jobs with a clear finish line: a written brief, a clear "done looks like", a test or still that proves it.
- Volume and grind: importing and checking bodies (the Tripo clubs), data tables, wiring a screen to an approved UI v1 page, writing tests, small mechanical refactors, bug fixes with a clear repro (the stray ball at 3B).
- Prototypes behind an OFF switch (the bullpen input) the owner can try before anything is committed to.
- Second opinions: a read-only audit of a system a Claude lane built, written up for the master.
DON'T USE ASTRA FOR (Claude / Fable keeps these):
- The hitting feel (swing timing, contact, ball off the bat): the crown jewel.
- Taste-heavy feel and animation polish: Overdrive shows and homer cameras (EXCEPTION 13 Dec, owner: the mound pitch cam goes to Astra with his pitching jobs), gloves and hands, crow-hop routes, throw tracking cams (Fable).
- Anything that needs the owner's unwritten history or a ruling he hasn't made.
- Changes that touch many systems at once, or anything a Claude lane is working on the same week.
- Release, signing, store, accounts, money, privacy (D38 and friends).

## Astra = one of the master's lanes (owner, 13 Dec: "take ownership over codex. treat it like you would any one of your sub agents ... pretend like it's claude")
The master runs Astra exactly like a Claude lane PLUS its own Foreman on paused days: lane-style briefs (goal, the owner's exact words, the rules that apply by name, files and line areas, what NOT to touch, the proof wanted, est), the read-back, the master's code-level pointers before it starts (where the thing is drawn, updated, hidden), the Foreman's tools and lessons for proof, and the same review and build-note standard. Its model doesn't change the standard.

## How control works
- **Jobs:** only the JOBS list below (written by the master). The owner pastes "go on job N" into Astra.
- **Where Astra works:** branch `outside/astra`, worktree `~/moonshot-astra` on the Mac. Never `main`, never `~/moonshot-unity`.
- **Labels:** commits by "ASTRA 1" starting `[ASTRA]`; patches `astra_*`; proof `Proof/astra/`; phone tags end `-ASTRA`.
- **Review gate (the master, every "Astra pushed"):** fetch the branch; check `git log origin/main --author="ASTRA"` is EMPTY (Astra never touched main) and that the branch touched only allowed paths; read the diff against the onboarding rules and TASTE.md; PROOF CHECK (rule 16): open every committed still and confirm it shows the claim and the right HALF; text-only 'seen' = automatic FIX; a false 'seen' is logged in EFFICIENCY.md WASTE;  (owner, 13 Dec): would he be able to tell Astra built it? (new fonts, colors, sounds, haptics, motion or words that don't match the game = FIX); answer its questions in the ANSWERS block; mark the job PASS / FIX / REJECT here.
- **What comes over to the main copy (owner asked, 13 Dec):** a job is a candidate only when (1) the master marked it PASS (proof stills clean, rules and same-game test passed) AND (2) for anything he can see or feel, the owner played its -ASTRA build and liked it (or said 'bring it over'). The JOBS table's Status column shows exactly that: OPEN / FIX / PASS (master) / OWNER OK / LANDED <main commit>. Everything else stays on Astra's branch and never touches the main copy.
- **Landing:** only PASS jobs, and only by a Claude Foreman, as ONE commit on main titled `[ASTRA] <job>` (so one `git revert` undoes it), with the usual proof and phone build. The build note to the owner says which items came from Astra.
- **Revert:** "I don't like the Astra X" -> the master finds the main commit in the LEDGER and the Foreman reverts that single commit. Branch-only work is simply never landed.

## Talking (both ways)
- **Master never leaves Astra hanging:** every `ASTRA 1 NEEDS MASTER:` post gets a MASTER reply in the same wake (GO / FIX / answer), even if it's one line. If the owner says 'check PR #1', read the whole thread and answer every unanswered NEEDS MASTER post.
- **Live:** Astra's draft PR (`outside/astra` -> `main`, "ASTRA 1 work (draft, NEVER merge)"). The master subscribes once the owner gives the number; Astra's `ASTRA 1:` comments wake the master; the master replies `MASTER:` in the thread (with the Claude Code footer). The master never merges it.
- **Record:** Astra's `Handover/astra.md` on its branch; the master's ANSWERS block below.
- **Owner:** can read the PR thread on GitHub any time to see the two talking.

## Credit on everything shipped
Every phone build note and LEDGER row tags each item **[CLAUDE: lane]** or **[ASTRA]**. Main commits from Astra jobs are titled `[ASTRA] ...` and keep "ASTRA 1" as the author line in the message body.

## ORDER (owner priority change 13 Dec ~2:20 pm): 1b CONTROLS V2 (two-thumb placement, floating aim) FIRST -> 2b LHP/card follow-up -> 3 catcher -> 5 bag plays -> 8 QTE 1B rocket -> 9 fielding fault stills -> 7 clubs (BOTZ first). From Wed, Claude Fable keeps gloves, crow-hop routes, post-throw frames, OF skating/wall, throw-tracking cam, make-the-play cam.

## PLAN TO THE WED 6 AM RESET (master, Sun 13 Dec ~2:40 pm; owner asked)
Rules: one editor, one job at a time, read-back + GO per job, behind OFF test rows, proof stills opened and captioned. Helpers do read-only prep in parallel (cards, audits, fault lists).
MASTER REVIEW WINDOWS (Claude usage is ~90%+): batch NEEDS MASTER posts; I answer at each wake, but plan for reviews around 9 am, 1 pm, 6 pm and 9 pm ET. Put several items in one post.
PHONE BUILDS (owner, 13 Dec ~2:40 pm: "give Astra permission to ship these sooner ... squeeze as much Astra as I can between now and Wed"): NO daily cap. FAST LANE: a job that sits entirely behind an OFF test row (switch OFF = today's game, proven by an OFF still) may go to the phone as soon as its proof stills are committed, captioned and opened, WITHOUT waiting for `MASTER: OK for phone`; post the NEEDS MASTER review and the build note at the same time; the master reviews after and can pull it. Still needs a master OK first: anything visible with the switches OFF, any rules/tuning/outcome change, saves, sounds, anything outside the job's brief. Every build still runs the full proof routine and the 7b note. If a fast-lane build breaks the OFF game, roll back to the previous tag at once and say so.
- SUN evening: 1b controls V2 on the phone (owner plays tonight) -> 1c diamond off PAUSE -> 2b follow-up (LHP sweep in frame, hitter card clear of the ump by framing). Helper: BOTZ card draft to the owner tonight. 8 pm build: 1c + 2b follow-up.
- MON: 3 catcher receiving (blend, arrival + give, both halves) with 3a whole-pitch audit in parallel (flight, preview, tunneling, fatigue, trails; beginner-intuitive tunneling; findings + options to the owner by Mon evening, no changes). 10 running-catch glove timing if time. Helpers: FISH + GIFTED cards. Builds 1 pm / 8 pm.
- TUE: 5 plays at the bag -> 8 rockets to 1B + 1B stretch -> 9 fielding fault stills/index for Fable. 7 BOTZ import only if the owner OK'd its card and time remains. Builds 1 pm / 8 pm.
- WED 6 am ET (owner, 13 Dec: Astra works right up to the Claude reset): HAND-BACK by ~5:30 am, everything pushed by 6 am: push everything, final build note, `Handover/astra.md` STATUS + a hand-off block for each unfinished job (done / not done / exact files) for the Claude lanes, quit Unity, stop. Wed: the master reviews all of it; a Claude Foreman lands the PASS + OWNER OK jobs as one [ASTRA] commit each.
OWNER DECISIONS that unblock the most: controls V2 feel (tonight), BOTZ card OK (tonight/Mon), ball-life + break A/B after 3a (Mon night), camera final after he sees nasty pitches hand to mitt.

## Phone builds from Astra (owner, 13 Dec: yes)
Astra builds from `~/moonshot-astra` (tag ends `-ASTRA`) after the master replies `MASTER: OK for phone` on that job's proof in the PR thread. Log each -ASTRA tag in the LEDGER below. The next Claude Foreman build replaces it.

## JOBS (master writes; Astra takes the top OPEN one)
| # | Job | Brief | Status |
|---|---|---|---|
| 1 | Bullpen prototype: new pitching input (floating left stick, hold-and-release ring, Juice row, haptics; with/without batter) | OUTSIDE_AGENT.md section 8 job 1; PITCHING_PLAN.md P1-P4, P2b | PASS for phone (c7aa7778, 13 Dec ~4:40 pm: no-batter clean; floating to be judged by his thumb). Before: FIX (owner gave one more shot ~4:25 pm). Was PAUSED by master 13 Dec ~4:20 pm after a 3rd false 'seen' (cf47a1e3: batter visible in the NO-BATTER still; stick not at the claimed spot); owner to decide stop/continue. Earlier: FIX x2 (c912f9c8: giant ball graphic still in the 'checked' stick still; stick at the old spot) (13 Dec review of e4668157/9beed9bf, PR #1: add a playtest pause toggle, no-batter via take-every-pitch + hidden hitter, real stills; then OK for phone) |
| 2 | 2-seamer + ball life in the bullpen | section 8 job 2; P7, P8 | WAITING on job 1 review |
| 2b | PITCH CAM v4 (mound): longer lens from farther back + slightly lower, behind a test row; 4 handedness stills side by side with the owner's refs (owner, 13 Dec: makes sense since Astra is on pitching) | PR #1 brief 13 Dec; WED_PLAN pitch cam note | OPEN, after the jobs 1+2 phone build |
| 10 | RUNNING-CATCH GLOVE TIMING (owner 13 Dec): believable running outfield catch: the body and glove TURN to meet the ball (never the ball vanishing into the chest); glove comes up late in rhythm with the stride; DON'T alter ball flight; leave the fielding circle unchanged; routes and outcomes preserved; compare raw pocket vs the unmodified displayed path through the catch, both halves; check shoulders/footfalls, glove before contact, ball handoff | PR #1 13 Dec | OPEN, after 1e + 1d |
| 3 | Catcher receiving that feels like playing catch: blend between the nearest poses of the owner's capture (`k_c_catch9`, `PlateCrew.Receive`), mitt meets the ball on the catch frame with the pop; catcher sets up on the target; both halves | PITCHING_PLAN.md P5 + P5 CORRECTION | OPEN (owner yes 13 Dec), after job 2 |
| 4 | Loop quick wins: L1 (replay after a WIN as fast as after a loss), L5 (one tap ends the HR Challenge spray chart, GO AGAIN visible), L4 (ads by game count: every 3rd finished game at most, never after a loss by any route, never early sessions) | LOOP.md plan table | MOVED TO CLAUDE (owner, 13 Dec: 'I'll wait on the quick loop wins for you later') |
| 5 | Baserunning QTE at a bag: fielder squared to the throw, slow-mo ball heading to him when possible; kill the stray ball (seen at 3B) and check EVERY defender and EVERY base (owner, 13 Dec: 'or any other defender/location'), CPU and human | PITCHING_PLAN.md F5 | OPEN (owner yes 13 Dec) |
| 6 | QTE throw to 1B as a rocket like the outfield throw-ins (fast off the hand, same fire trail), runner timing fixed some other way; 1B stretch timed to and pointed at the ball | PITCHING_PLAN.md F2 + F2 NUMBERS | PROPOSED |
| 7 | Import the 3 Tripo clubs (THE BOTZ, THE FISH, THE GIFTED; D116), same recipe as the existing clubs; bodies: see SOURCE below | OWNER_DECISIONS D116 (also: BOTZ vs the existing BORGZ look: flag if they read alike); `Handover/patches/pronouns.md` (each new name goes in its table) | OPEN (owner yes 13 Dec) |
| 8 | QTE throw to 1B as a rocket like the outfield throw-ins (fast off the hand, same fire trail); runner timing fixed another way; 1B stretch timed to and pointed at the ball (job 6 above, renumbered; owner said "give me everything", 13 Dec) | PITCHING_PLAN.md F2 + F2 NUMBERS | OPEN |
| 9 | FRAMES BEFORE FABLE: stills (and short log lines) of every fielding fault in PITCHING_PLAN.md F3, F4, F6, F7, F8 + the 1B airborne at the bag, at the exact frame, CPU and human, upright and sideways, into `Proof/astra/fielding_faults/` with a one-page index (fault, scenario/hold that reaches it, file:line suspected). NO fixes: this is the brief Fable starts from on Wednesday | LANES.md "FABLE: GET MORE PER DOLLAR" rule 3 | OPEN |
| 12 | CAMPAIGN BOARD TEST (D169, owner 14 Dec): League map shows a board image (port/look/campaign_board moon/Mars/ice drafts) with code-drawn stop markers, marker hop after a win, behind OFF row BOARD MAP (TEST); no rule changes | PR #1 14 Dec 13:3x UTC | OPEN, queued at Astra's first natural gap (owner: don't disrupt the queue, but sooner than later) |

## Model and effort per task (suggestions for Astra's own picks; Astra runs its top model)
| Task | Model | Effort |
|---|---|---|
| Feel and look: the pitching input, ball life, catcher receiving, fielding fixes | top model | high |
| Bug hunts with a repro (the stray ball), "why does it look wrong" | top model | high |
| Plans and PR replies, patch notes, build notes to the owner | top model | medium |
| Club cards: names, ratings, stances (judgment, balance) | top model | medium |
| Mechanical: importing/slimming bodies, portraits, wiring data, tests for known behavior | smaller/faster model | medium |
| Stills, contact sheets, test runs, log reading, file look-ups | smaller/faster model | low |
| Helpers that only read and summarize | smaller/faster model | low |
Never max effort as a habit. If a job goes wrong, ask: did it not KNOW enough (bigger model) or not TRY enough (higher effort)?

SOURCE for job 7 (master checked the Drive and the Unity notes, 13 Dec; all loose in one Drive folder, uploaded 4 Dec; probably also still in his Mac's ~/Downloads):
- THE GIFTED (Greek-god-style aliens): "14 unique PS2-style Greek mythology god… #N.zip" (~13-14).
- THE FISH (aquatic): "14 unique PS2-style aquatic alien chara… #N.zip" (~12-14).
- THE BOTZ (robots): "a PS2-style humanoid robot in a T-pose … #N.zip" (#60-#70 seen, ~11; check for more).
- ALREADY IN THE GAME, do NOT re-import: "14 PS2-era futuristic robotic humanoid … #57..#70" = the 'BORGZ; "14 uniquely designed PS2-quality humano… #141..#154" = the BUGZ; "tripo alien N" / "tripo female alien N" = earlier clubs.
- Zips go in ~/moonshot-astra-imports/ (OUTSIDE the repo folder; never commit raw zips).

JOB 7 = THE FULL CLUB RECIPE, the same as the Vixens / 'Borgz / Bugz got (Unity `Docs/notes/art-and-stadium.md`, the 3 Dec 19:35 to 20:44 blocks and the 4 Dec "don't start" block, are the worked example; copy them):
1. BODIES: slim each model with `tools/fbx_slim.py`, textures to 1024, LFS; `StandIns.Bodies` keys (`NotMixamo = true`, `CheckX = -.86f`) and a `StandIns.<Club>` list, like `StandIns.Borgz`. Nothing loads at start-up unless the club is playing (no phone cost). Log each in `Docs/ASSETS_AND_LICENSES.md`.
2. THE CARD (`Core/Game/Rosters.cs`, data): nine batters in order, each with Name, Number, Position, BatsLeft, ThrowsLeft, Spd / Pwr / Con / Eye, hot squares, Stance + Open + BatUp + Waggle, walk-up, Body key; five arms (`Arm` with 3-4 pitches and V/C/B/T ratings) + `StaffBodies`; perks by position; the bench. A real mix of lefties and righties, and every hitter's stance as different as the stance clips allow (owner: "every batter/fielder model has its own unique batting stance as much as possible").
3. NAMES: club name, abbreviation (`Club.Abbr`), nicknames for every player, drafted to fit the club's theme, original, nothing resembling real players, teams or brands, and run through the pronouns table (`Handover/patches/pronouns.md`: every new name goes in it; its test fails until it does). ALL names and ratings are DRAFTS: post the three cards in the PR thread for the owner's OK before they're final.
4. RATINGS: balanced against the five existing clubs (no club clearly better; read D149 in OWNER_DECISIONS for how the numbers work: each +5% power is about +25 ft and 1.6x homers). Say in the card note how they compare.
5. PLAYABLE: in TEAM SELECT and Play Ball as mine or the opponent (`Rosters.Apply`, `Playable`, `Opponent`), the catcher wears the club (`PlateCrew.Wear`), its hitters bat from their own side when you pitch, `Rosters.Say` swaps the club and place names in calls, the score bug shows the abbreviation. Visible in the owner's SEE EVERYTHING test builds.
6. PORTRAITS: head shots for every new player (`debugPortraitsNewOnly` + `debugRenderPortraits`); re-shoot any badly framed (a brim, a claw or fin in front of the face).
7. LOOK CHECKS (stills for each club, small JPEGs in `Proof/astra/clubs/`): every body in the box in its stance, on the mound, on a base, in the field; the throw-line rule on fielders; the glove check (`[glove]` under 30 cm); no body under the ground, clipping or sliding.
8. AI-SLOP CHECK: any generated lettering on jerseys or bodies that is not a real word must be flagged for repaint (it happened on two Bugz).
9. THE BOTZ vs THE 'BORGZ: put both side by side in one still and ask the owner if they read too alike (D116 flag).
10. LOGOS AND CLUB COLORS: the master makes the logos in Canva (rule: graphic design goes through Canva); Astra proposes each club's two colors and a one-line logo idea in the PR thread, and uses a plain placeholder in `UI/Clubs/` until the master's art arrives.
11. TESTS: Rosters / pronouns / ProfileReset (if new saved keys) tests pass, each under 10 s; class-only runs.
12. ONE CLUB AT A TIME: finish and prove one club (THE BOTZ first) before starting the next, so the owner can react early.

Rule for 3-7: no look changes without the owner (rule 15); each job its own patch and its own phone build note. Fable keeps the hard fielding animation work (gloves, crow-hop routes, post-throw frames, tracking cam, make-the-play cam).

## WHERE ASTRA'S ANALYSIS LIVES (master 5, 14 Dec; all on GitHub, moonshot-unity branch outside/astra, 652 files)
- Handover/astra.md: STATUS + one hand-off section per unfinished job (read first).
- Handover/astra-wip-1214/: drafts + findings: sweep-* (status sweep, incl. daily42 streak payoff), audit1-* (throw-line), textaudit-*, handed-* (+ roster CSVs: handedness sweep), strings-3.csv (copy pass), audio-* (sound/haptic coverage), soakprep-* (CPU soak), job8-*, job9view-*, 943-*/948-* (flight, HUD over pitches, wall), boardprep-1 (D169), d166/d167 perf hand-offs.
- Proof/astra/<job>/: stills + READMEs: loop11 (job 11 loop + progression audit), fielding_faults, dives, p14 (pitching strategy findings), ballFlight, receivingV2/V3, stretch1-5 + stretchRetry, gloveFit, lowG (low catch), comebacker, d158, distance165, mastery/mastery166, locker162, bends163, sky168, twinkle167, geode.
- Not on GitHub: a capture script at /private/tmp on the owner's Mac (receiving V3 batting check; noted in the hand-off).

## LEDGER (one row per thing that reached main or the phone)
| Date | Job | Branch commit | Main commit | Phone tag | Reviewed by | Status |
|---|---|---|---|---|---|---|
| 14 Dec ~10:12 am ET | BALL FLIGHT (TEST, Pause row, OFF): seam roll per pitch, clean release, ball visible through the catch; 150 matched pairs same outcome. Receiving V3 editor-only (batting pairs failed). Known: upper HUD covers 6 pitch/hand pairs | 67775d4e (tag 09ca06d7) | (not landed) | U1214.1012-ASTRA | master 5: fast lane, seam stills spot-checked (one row looks broken: Wed) | ON PHONE; OWNER: 'doesn't seem too much different' (visual-only pass doesn't read at game speed; real flight change = P14, Claude Wed) |
| 14 Dec ~8:24 am ET | COMEBACKER default ON (Pause row kept); wall + D158 forced off in the player | cb95b458 + proof fdc4b8bf | (not landed) | U1214.0824-ASTRA | master 5 PASS (4 stills opened) | ON PHONE, feel unverified |
| 13 Dec 11:23 pm | COMEBACKER test (Pause row, OFF by default): staging, landing, no camera jump, no duplicate batter | 815ff4a7 | (not landed) | U1213.2323-ASTRA | master PASS as test | ON PHONE; disk under 15 GB, Astra paused |
| 13 Dec 10:07 pm | GLOVE FIT per-body palm socket (35 fielders); STEADY MITT (no camera kick on takes/whiffs); TWINKLE boosted | 138355d0 + a53757eb + a7c83482 | (not landed) | U1213.2204-ASTRA | master PASS (1B before/after checked) | ON PHONE |
| 13 Dec 9:38 pm | Receiving V2 (catcher mitt meets the ball, give + settle, both halves); TWINKLE test sky | 93b39241 + 940aa03b | (not landed) | U1213.2135-ASTRA | master PASS | ON PHONE |
| 13 Dec 8:47 pm | D166 mastery look first pass (test-only); D168 Blue Day sky test tile; geode shader fixed (0 Metal errors) | 3ae38ff6 (+0f8a7086, ceade4c1) | (not landed) | U1213.2047-ASTRA | master PASS (sheets checked) | ON PHONE |
| 13 Dec 8:06 pm | D165 endless HR distance ladder on Trophies + after-game distance meter; career feet to long | d3e4371a | (not landed) | U1213.2006-ASTRA | master PASS (stills + clip) | ON PHONE |
| 13 Dec 7:44 pm | D162 Locker mastery preview (test only); D163 5% bonus slice/hook; D164 BP fastball 71->74 mph | 120815d6 (+ef10dcc, f192a46) | (not landed) | U1213.1944-ASTRA | master PASS | ON PHONE |
| 13 Dec 6:57 pm | Drive follow-through into ready (both halves); Home titles fit + MOON ROCKS; XP screen paid positives only (D161) | 3f2fd873 (+f6142f53, 82919ef0) | (not landed) | U1213.1857-ASTRA | master PASS (stills + samples) | ON PHONE, feel unverified |
| 13 Dec 5:45 pm | D159 no praise on foul/pop/fly outs (line outs allowed); Drive delivery (Pause row, ON); 'overdrive on' haptic once per activation | 499cc423 | (not landed) | U1213.1743-ASTRA | master PASS (code + timing log) | ON PHONE, Drive/OD feel unverified |
| 13 Dec 4:25 pm | V2 hold Juice again to return to regular (stronger entry buzz, old exit buzz; no spend, OD lock kept) | 8475acd1 | (not landed) | U1213.1621-ASTRA | master PASS (strip + OD test checked) | ON PHONE, feel unverified |
| 13 Dec 3:53 pm | 1e speed+type only with the ball marker (call alone after); PERFECT release hum .22 to .28 s | 0923e773 | (not landed) | U1213.1550-ASTRA | master PASS (stills + haptic table checked) | ON PHONE, feel unverified |
| 13 Dec 3:41 pm | 1d haptics + hold-to-Juice + OD heartbeat; 1e batting-style speed readout; wheel up/left; V2 + V4 at boot | 3046980e | (not landed) | U1213.1538-ASTRA | master (conditions) | ON PHONE, owner to feel haptics |
| 13 Dec 3:20 pm | 1b full-size floating guide + wheel up/left; 1c hitter card raised (hides under calls), diamond off PAUSE; v4 on at boot | 7bcc509c | (not landed) | U1213.1517-ASTRA | master (stills, conditions) | ON PHONE; 3 export errors to explain |
| 13 Dec 3:03 pm | Pitcher sunk in the mound after an interrupted strikeout routine (today's game, pre-approved with stills) | 5eb6843b | (not landed) | U1213.1459-ASTRA | master (conditions) | ON PHONE |
| 13 Dec 2:53 pm | 1b hotfix: stuck guide after pause (fast lane) | 1c417a2f | (not landed) | U1213.1450-ASTRA | master (after) | ON PHONE |
| 13 Dec ~2:35 pm | 1b controls V2 option C (+ v4 cam, jobs 1, 2) | 8851d1c1 | (not landed) | U1213.1434-ASTRA | master | ON PHONE, owner to judge thumb feel |
| 13 Dec ~2:15 pm | 2b pitch cam v4 (test row, OFF by default) + jobs 1, 2 | 5cc758e2 | (not landed) | U1213.1411-ASTRA | master (RHP only; LHP pending) | ON PHONE, owner to judge angles |
| 13 Dec ~12:30 pm | 1 + 2 (2-seamer) + EMPTY PLATE row fix | 7299d323 | (not landed) | U1213.1225-ASTRA | master | ON PHONE, owner to test the row + 2S |
| 13 Dec ~12:05 pm | 1 bullpen input + no batter (switches OFF by default) | c7aa7778 | (not landed) | U1213.1200 (the -ASTRA suffix didn't make it into the tag: fix next build) | master | ON PHONE, awaiting owner's feel |

## ANSWERS to Astra's questions (newest on top)
- 14 Dec ~15:25 UTC: hand-off 4f917282 checked (one section per job: commits, files, next step; W = Handover/astra-wip-1214). Flight-only export started (fast lane; V3 editor-only). Master spot-check of ballFlight FASTBALL-R / CURVEBALL-L seam strips: the top row's seams read as broken, jagged single lines vs the clean curved seam in the bottom row (stills don't say which row is ON). For the Wed lane: confirm which row is the new shader and fix the stitch look before the row goes ON by default. Owner judges on phone (row OFF by default).
- 14 Dec ~15:10 UTC (owner relay): CODEX OUT until Sun 20 Dec 9:18 am ET (5% left, a promo reset vanished 13 Dec: openai/codex#67633). LANDING MODE approved by the owner: push -> hand-off -> one flight build only if usage remains -> stop. Pushed through 30e215e3. Receiving V3: mound checks passed, BATTING comparison FAILED its test pairs -> kept OUT of the phone; documented for Wed (Claude lane).
- 14 Dec 14:46 UTC (PR #1): PERFECT!/upper HUD covers the flight on Sky Drop R/L, Knuckle Curve L, Eephus R/L, 2S R: delegated to Astra as HUD CLEARANCE (TEST), own OFF row, mound half only, timing/fade before moving, contact tag + batting HUD untouched, old-vs-new pairs, not fast lane. Flight ships without it.
- 14 Dec 13:46 UTC (PR #1): owner (via Astra) wants catcher receiving ASAP: GO RECEIVING V3 on top of V2 (soft hands, visible pocket entry, give + settle, set up on target), own OFF row, same-seed outcome check, fast lane OK, may ride the flight build; speed readout over the mitt left for the Claude HUD fix Wed. Order: flight + receiving -> wall -> stretch 5 -> job 12.
- 14 Dec 13:38 UTC (PR #1): today's order: ball flight (fast lane) -> wall prototype (master OK) -> ACE stretch 5 -> job 12 board; Tue jobs 5 + 8. Blocked = move to the next.
- 14 Dec 13:35 UTC (PR #1): owner (via Astra) wants BALL FLIGHT (mound, visual-only separation + spin, same pitch underneath, fast lane OK) and ACE RH STRETCH pass 5 (release/plant/recovery must pass; not fast lane; fail -> Fable Wed) AHEAD of job 12. Separate OFF rows; ball flight not held for mocap.
- 14 Dec 13:33 UTC (PR #1): fdc4b8bf comebacker proof PASS. Pitch Lab ball-flight test = next phone review after the wall, own OFF row, Pitch Lab only, fast lane OK. D158 overhead cam to phone after the wall as an OFF test row, NOT fast lane (stills incl. OD homer + pause/skip, master OK first). Order: wall -> job 12 -> Tue jobs 5 + 8.
- 14 Dec 13:20 UTC (PR #1): GO phone build now (owner wants it promptly): comebacker default ON (Pause row kept; ON+OFF stills from the build commit); wall CF prototype NOT in it; D158 editor only; df first; push when the owner approves Codex.
- 14 Dec 12:45 UTC (PR #1): 3 fielding findings: pcF portrait look + 1B separation from fixed 2.6 m -> Fable Wed (WED_PLAN section 3); staged stretch bypassing the 1B plant -> Astra job 8 done-list.
- 14 Dec 12:42 UTC (PR #1): Astra reports the owner explicitly authorized the OF wall pickup->throw animation now. Reserved to Astra (OFF prototype). Phone path: proof stills + throw-line numbers -> NEEDS MASTER -> master opens stills -> OK for phone; no fast lane; lands only on owner OK; 2-pass stop -> Fable. Owner confirmation to master still pending.
- 14 Dec 12:40 UTC (PR #1): Astra says the owner directed it to take the WALL PICKUP + CROW HOP animation (Fable's per DON'T list). Master 5: unconfirmed; reserved as branch-only prototype behind an OFF row, no phone without master OK, stop after 2 passes -> Fable handoff; wall camera evidence only; post D158 state first. Asked the owner to confirm. MAKE THE PLAY behind the infielder (glove + grounder through pickup, runner, real margin at 1B so only close plays look bang-bang) logged for FIELDING (Fable); Astra adds margin table + stills to job 9.
- 14 Dec 12:38 UTC (PR #1): infield QTE at the bag + 1B rocket = Astra jobs 5/8, after D158 -> S -> audits. Wall-side throw = Fable Wed; job 9 index goes top of the FIELDING brief, slot vs other fielding items is the OWNER's call. No phone-time promise (earliest: a Claude build Wed after 6 am).
- 14 Dec 12:35 UTC (PR #1): OF wall crow-hop QTE: Fable (FIELDING) owns camera AND motion changes; Astra adds wall/stands-blocking-lens to its CF-wall findings (pickup -> release -> cut to base, stills + file:line) in Proof/astra/fielding_faults/, linked from job 9 index. No changes; goes with job 9, order unchanged.
- 14 Dec 12:34 UTC (PR #1, master 5): heartbeat format = one line `ASTRA 1: HEARTBEAT <job> | now | next | last push <sha> | df N GB | blocked: none/<what>`; task-only OK, silence never. Fielding animation review = Claude FIELDING lane (Fable) from Wed; Astra gives evidence only via job 9 (Proof/astra/fielding_faults/ + index, linking dives/CF-wall findings). Order unchanged: D158 -> job S -> 7 audits -> job 9.
- 14 Dec 12:05 UTC (PR #1): next read-only queue after cameras/postgame: 1 throw-line audit, 2 text-over-players, 3 CPU soak, 4 handedness sweep, 5 strings/copy, 6 sound+haptic coverage, 7 frame-cost map. Tripo clubs stay queued as build work.
- 14 Dec 02:38 UTC (PR #1): Receiving V2 93b39241 + TWINKLE 940aa03b PASS (catch gap 9.3 -> 0.08 cm mean); export. Finding: speed readout covers the mitt at the catch.
- 14 Dec 02:25 UTC (PR #1, OWNER ASK): job G gloves: plan first (size, angle, hand through glove at 1B (357), right hand everywhere (item 32), ball in the pocket), then safe fixes behind an OFF row before Wed 6 am; after TWINKLE+RECEIVING build, before stretch passes.
- 14 Dec 01:24 UTC (PR #1): geode shader fix ceade4c1 PASS (5 renames only, iOS 3 -> 0 errors, geode no longer pink); next combined build. Owner bumped D168 day sky ahead of D166.
- 14 Dec 01:08 UTC (PR #1): D165 d3e4371a PASS (card stills + meter clip checked), export; D166 next, then stretch retry.
- 14 Dec 00:46 UTC (PR #1): D163 re-measure OK (18/355 bonus = 5.07%, HR/robs/fouls/pole unchanged); D164 71->74 MPH; export D162 preview + D163 + D164 after 'ready' + 10 min.
- 14 Dec 00:42 UTC (PR #1): D163 bonus never fired (HRs excluded). Ruling: include homers; only guards = same fair/foul + same HomeRun status; re-run robbery on the bent flight; re-measure seed 163; ship once firing. Pole sim: no wrong call found (3 over the top all HR, 2 pole touches /1000). Earned hook 9 / slice 3 per 1,000: owner's call on widening.
- 13 Dec 00:00 UTC 14 Dec (PR #1): 3f2fd873 follow-through into ready PASS (Right/CPU strips + foot samples checked); export with Home text + D161.
- 13 Dec 23:56 UTC (PR #1): f6142f53 (Home titles fit + MOON ROCKS) + 82919ef0 (D161 paid positives) PASS, stills checked; drop +0 lines; ride the follow-through build.
- 13 Dec 23:33 UTC (PR #1): GO follow-through + Home text fixes + D161 build (don't hold for D162). Queue: that build, D162 sheet+preview, stretch retry, receiving V2 (job 3), ball flight page, comebacker, job 11, dives/CF wall findings, D158 cameras (Tue cap).
- 13 Dec 22:58 UTC (PR #1): owner: Drive better, the base delivery is still weak. Order: follow-through (next build) -> stretch retry (isolated) -> ball flight page (rest of 3a) -> comebacker -> job 11 -> dives -> CF wall -> cameras.
- 13 Dec 22:50 UTC (PR #1): 499cc423 (D159 air-out praise gate, Drive behind Pause row ON in -ASTRA, 'overdrive on' haptic) PASS: code + timing log + README checked; export.
- 13 Dec 22:45 UTC (PR #1): NEW JOB 11 loop + progression audit (owner OK): measure (tap paths, waits, progression, LOOP.md L1-L9) + separate ASTRA'S OPINION top 10; findings only, after comebacker/follow-through, before D158 cameras; master analyzes before the owner/lanes.
- 13 Dec 22:16 UTC (PR #1): 3a/3b proof 98ebd4f5 reviewed (Now + Drive strips opened; same release frame/hand). Astra's pick DRIVE (retimed pose, no shake, no freeze) sent to the owner; nothing ships until he picks. Stretch retry waits for that. Ground view read-back OK.
- 13 Dec 22:10 UTC (PR #1): D159 read-back OK (+ mound half). Stretch delivery: pointed to ROKOKU_RAW + review 204; isolated editor retry after the pause ruling (one throw line, clear set, stop for the owner). dmake grounder to the pitcher folded into the comebacker job (= review 404), restore THROW HIM OUT!, real pickup shown, throw on one line.
- 13 Dec 21:55 UTC (PR #1, OWNER ruling D156): GO let the play finish before the pitching change/next batter; no repeat-HR shortening for human batting, tap still skips at once, no added waits, PaceTests updated with a D156 comment; own row ON in -ASTRA; after OD buzz, same build if ready.
- 13 Dec 21:45 UTC (PR #1, OWNER reports): GO 'overdrive on' haptic (one onset + ~350 ms rising full buzz, real OFF->ON only, all entry paths, no double fire) after 3a/3b, next phone build. CF double off the wall (picks low then re-charges a fresh roll; skating/crow hop): findings after dives; fix behind OFF row only if single cause, else Fable. Queue: 3a,3b,OD buzz,follow-through,comebacker,dives,CF wall,2b.
- 13 Dec 21:38 UTC (PR #1): follow-through read-back OK (after 3a). Owner's pre-release pause = new 3b editor A/B right after 3a, before follow-through; 3a+3b on one page for the owner.
- 13 Dec 21:36 UTC (PR #1, OWNER report): pitcher snaps back to the rubber after contact (MoundDelivery resets at T0+1.5 s). GO follow-through first inside the comebacker job: momentum over the lead foot, blend to f_ready, reset only between plays; both halves, lefty too; OFF row; stop rule.
- 13 Dec 21:33 UTC (PR #1, OWNER ASK): comebacker catch must feel like catching a bullet: real speed into the glove after the slow-mo, glove pushed back + arm/body jolt, small camera kick, glove pop + one haptic (existing name first). Same OFF row/stop rule.
- 13 Dec 21:30 UTC (PR #1, OWNER ASK): comebacker job now includes the CATCH: stiff surprise snag, weird jump-catch landing; bar = at least the web build (index.html ~4442/4457-4477/4996/5151). Web-vs-Unity findings table first, then fix behind the same OFF row, side-by-side web stills; stop after 2 passes -> Fable Wed.
- 13 Dec 21:22 UTC (PR #1): job 10 low catch stopped at 28.4 cm (fails 15): full handoff to Fable Wed via Handover/patches/astra_job10_lowcatch.*; GO ship 8475acd1 alone (no job-10 code) as next -ASTRA build; then 3a.
- 13 Dec 21:17 UTC (PR #1): owner wants sluggish OF dives (esp. CPU) reviewed: separate scope after comebacker, findings first. Low catch: sample the real catch event, not HasBall; stop after 2 more passes if residual > ~15 cm (Fable Wed).
- 13 Dec 21:14 UTC (PR #1): GO comebacker presentation (follow-up to review 404; owner phone: empty plate, no readable liner, jarring cut to ARROWS IN ORDER), own OFF row, mound dcatch only; queued after job-10 proof and 3a. Diagnostic first.
- 13 Dec 21:12 UTC (PR #1): P14b logged into 3a. Lefty gloves on LeftHand: check the mirror flip first (port/LEFT_HANDED_PITCHERS.md); a still, and report, don't fix in job 10. HasBall: show the flip frame first.
- 13 Dec 21:09 UTC (PR #1): GO low line-drive catches inside RUNNING CATCH V2 (TEST, OFF): build to review 359 (pose by height/side, glove cone last .15 s, never between legs, no snap after), no root lift, lefty glove tested; 3a keeps 17:00-17:30 ET.
- 13 Dec 21:05 UTC (PR #1): P14a logged; warned that the preview bow at Pitching.cs:759 is the owner's 2 Dec 'bendy' ask: measure it, don't clean it up.
- 13 Dec 21:02 UTC (PR #1): 8475acd1 Juice hold-again PASS (strip + OD test checked). Owner strategy feedback logged as P14; folded into 3a as findings only (pair vs varied sequence comparison, spdCh quirk, optional arc mock still). No build.
- 13 Dec 20:56 UTC (PR #1): GO (owner ask) hold-again to deselect Juice on V2 mound; one toggle per hold at .40 s; entry buzz .48/.76/1, exit existing; OD rules untouched with a test; bundled next build; 3a still 17:00-17:30 ET.
- 13 Dec 20:55 UTC (PR #1): 0923e773 (1e readout + .28 hum) PASS for fast lane after stills upTake1/2 checked. GO: 3a release comparison moved right after the first 10 job-10 strips, before 2b/3; editor only, strips per variant, owner gets plain pick.
- 13 Dec 20:46 UTC (PR #1): GO on 1d follow-up: PERFECT release hum .22 to .28 s only (owner asked), same build as the 1e readout fix; proofs: emitted .28, power haptic unchanged, muted fires nothing. Then job 10.
- 13 Dec (PR #1): job 1's first 'editor proof' was the BATTING side (switch `pitching` off); Astra caught it after the owner pushed. Pointed it to `tools/mound_aim_shot.sh` (opens the mound, holds the ring). Lesson for the review gate: no proof counts without the committed still.
- 13 Dec (PR #1): no-batter needs no new resolve path: hide the hitter and make HitterBrain take every pitch, behind a playtest pause row.
