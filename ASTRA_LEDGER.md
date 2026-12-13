# ASTRA LEDGER (the master keeps this; the one place that says who did what)

ASTRA 1 = an outside (non-Claude) coding agent used as a BRIDGE on days the Claude team is out of usage (owner, 13 Dec). This stays a Claude project; Astra stops before the 29 Dec freeze at the latest. Onboarding: `OUTSIDE_AGENT.md`, `OUTSIDE_AGENT_CODE_MAP.md`.

## When to use Astra (like LANES.md's "when to use Fable"; master's first call 13 Dec, re-judged on the scorecard after its first 3 jobs)
USE ASTRA FOR:
- Any work on days the Claude team is out of usage (its main reason to exist).
- Well-specified, self-contained jobs with a clear finish line: a written brief, a clear "done looks like", a test or still that proves it.
- Volume and grind: importing and checking bodies (the Tripo clubs), data tables, wiring a screen to an approved UI v1 page, writing tests, small mechanical refactors, bug fixes with a clear repro (the stray ball at 3B).
- Prototypes behind an OFF switch (the bullpen input) the owner can try before anything is committed to.
- Second opinions: a read-only audit of a system a Claude lane built, written up for the master.
DON'T USE ASTRA FOR (Claude / Fable keeps these):
- The hitting feel (swing timing, contact, ball off the bat): the crown jewel.
- Taste-heavy feel and animation polish: Overdrive shows and homer cameras, gloves and hands, crow-hop routes, throw tracking cams (Fable).
- Anything that needs the owner's unwritten history or a ruling he hasn't made.
- Changes that touch many systems at once, or anything a Claude lane is working on the same week.
- Release, signing, store, accounts, money, privacy (D38 and friends).

## How control works
- **Jobs:** only the JOBS list below (written by the master). The owner pastes "go on job N" into Astra.
- **Where Astra works:** branch `outside/astra`, worktree `~/moonshot-astra` on the Mac. Never `main`, never `~/moonshot-unity`.
- **Labels:** commits by "ASTRA 1" starting `[ASTRA]`; patches `astra_*`; proof `Proof/astra/`; phone tags end `-ASTRA`.
- **Review gate (the master, every "Astra pushed"):** fetch the branch; check `git log origin/main --author="ASTRA"` is EMPTY (Astra never touched main) and that the branch touched only allowed paths; read the diff against the onboarding rules and TASTE.md; answer its questions in the ANSWERS block; mark the job PASS / FIX / REJECT here.
- **Landing:** only PASS jobs, and only by a Claude Foreman, as ONE commit on main titled `[ASTRA] <job>` (so one `git revert` undoes it), with the usual proof and phone build. The build note to the owner says which items came from Astra.
- **Revert:** "I don't like the Astra X" -> the master finds the main commit in the LEDGER and the Foreman reverts that single commit. Branch-only work is simply never landed.

## Talking (both ways)
- **Live:** Astra's draft PR (`outside/astra` -> `main`, "ASTRA 1 work (draft, NEVER merge)"). The master subscribes once the owner gives the number; Astra's `ASTRA 1:` comments wake the master; the master replies `MASTER:` in the thread (with the Claude Code footer). The master never merges it.
- **Record:** Astra's `Handover/astra.md` on its branch; the master's ANSWERS block below.
- **Owner:** can read the PR thread on GitHub any time to see the two talking.

## Credit on everything shipped
Every phone build note and LEDGER row tags each item **[CLAUDE: lane]** or **[ASTRA]**. Main commits from Astra jobs are titled `[ASTRA] ...` and keep "ASTRA 1" as the author line in the message body.

## Phone builds from Astra (owner, 13 Dec: yes)
Astra builds from `~/moonshot-astra` (tag ends `-ASTRA`) after the master replies `MASTER: OK for phone` on that job's proof in the PR thread. Log each -ASTRA tag in the LEDGER below. The next Claude Foreman build replaces it.

## JOBS (master writes; Astra takes the top OPEN one)
| # | Job | Brief | Status |
|---|---|---|---|
| 1 | Bullpen prototype: new pitching input (floating left stick, hold-and-release ring, Juice row, haptics; with/without batter) | OUTSIDE_AGENT.md section 8 job 1; PITCHING_PLAN.md P1-P4, P2b | OPEN (plan first) |
| 2 | 2-seamer + ball life in the bullpen | section 8 job 2; P7, P8 | WAITING on job 1 review |
| 3 | Catcher receiving that feels like playing catch: blend between the nearest poses of the owner's capture (`k_c_catch9`, `PlateCrew.Receive`), mitt meets the ball on the catch frame with the pop; catcher sets up on the target; both halves | PITCHING_PLAN.md P5 + P5 CORRECTION | OPEN (owner yes 13 Dec), after job 2 |
| 4 | Loop quick wins: L1 (replay after a WIN as fast as after a loss), L5 (one tap ends the HR Challenge spray chart, GO AGAIN visible), L4 (ads by game count: every 3rd finished game at most, never after a loss by any route, never early sessions) | LOOP.md plan table | PROPOSED (owner yes on L1/L4/L5 needed) |
| 5 | Baserunning QTE at a bag: fielder squared to the throw, slow-mo ball heading to him when possible; kill the stray ball (seen at 3B) and check EVERY defender and EVERY base (owner, 13 Dec: 'or any other defender/location'), CPU and human | PITCHING_PLAN.md F5 | OPEN (owner yes 13 Dec) |
| 6 | QTE throw to 1B as a rocket like the outfield throw-ins (fast off the hand, same fire trail), runner timing fixed some other way; 1B stretch timed to and pointed at the ball | PITCHING_PLAN.md F2 + F2 NUMBERS | PROPOSED |
| 7 | Import the 3 Tripo clubs (THE BOTZ, THE FISH, THE GIFTED; D116), same recipe as the existing clubs; bodies: see SOURCE below | OWNER_DECISIONS D116 (also: BOTZ vs the existing BORGZ look: flag if they read alike); `Handover/patches/pronouns.md` (each new name goes in its table) | OPEN (owner yes 13 Dec) |
SOURCE for job 7 (master searched his Drive, 13 Dec; all loose in one Drive folder, uploaded 4 Dec; they also landed in his Mac's ~/Downloads then): Tripo zips named "14 unique PS2-style Greek mythology god… #N.zip" (THE GIFTED, ~13+), "14 unique PS2-style aquatic alien chara… #N.zip" (THE FISH, ~12+), and two robot sets, "a PS2-style humanoid robot in a T-pose … #N.zip" (~11) and "14 PS2-era futuristic robotic humanoid … #N.zip" (~9) (THE BOTZ: confirm which set, or both, with the owner). Also there: "14 uniquely designed PS2-quality humano… #N.zip" (14; unknown club: ask before using). The 'tripo alien N' / 'tripo female alien N' zips (3 Dec) are clubs ALREADY in the game. Ask the owner to download the three sets into ~/moonshot-astra-imports/ (OUTSIDE the repo folder: `Imports/` is not git-ignored; never commit raw zips; only the slimmed models go in, through the existing import recipe), or check ~/Downloads first (read only, with his OK).
Rule for 3-7: no look changes without the owner (rule 15); each job its own patch and its own phone build note. Fable keeps the hard fielding animation work (gloves, crow-hop routes, post-throw frames, tracking cam, make-the-play cam).

## LEDGER (one row per thing that reached main or the phone)
| Date | Job | Branch commit | Main commit | Phone tag | Reviewed by | Status |
|---|---|---|---|---|---|---|

## ANSWERS to Astra's questions (newest on top)
(none yet)
