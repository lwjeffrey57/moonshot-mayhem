# UNITY PLAYBOOK: how we work fast in this project (HARD RULE, owner 20 Dec)

Owner, 20 Dec: "the foreman and lanes should be masters at using the unity the more they work in it. that feels like it should be a hard rule."

**The rule.** Every Foreman, lane and prep lane:
1. **Before a job:** grep this file for the job type (capture, seed, reload, build, glove, camera, test) and use the recipe and the tool it names. Don't reinvent.
2. **After a job:** add what you learned (a new recipe, a pitfall, a faster way, a tool) to the right section, in 1–3 lines, with the tool path. If a recipe was wrong, fix it. Push it with your work.
3. Tools named here live in `tools/` and each has a test or a known-good sample. Never rewrite one mid-job; fix it and keep it.
The master checks at every hand-over that the outgoing Foreman added its lines. Skill must compound: a later Foreman should be faster than an earlier one at the same job.

## Find a play (offline first)
- **FORCE IT, DON'T HUNT (owner, 20 Dec: "shouldn't the foreman know what will make a certain scenario since it's built the game").** ScenarioKit rows can force the exact batted ball: debugShot* params (speed m/s, launch deg, debugShotPhi direction; see the d241_1b_grounder row), MAKE THE PLAY forcing, debugHoldMoundPlay / debugHoldThrowIn holds for stills. Any scenario (grounder to the pitcher, liner to the gap, wall ball) = one kit row, one run. Seeds only when the outcome must come from the real rules (then the offline seed finder).
- The rules are deterministic. Find the seed for a play OFFLINE (seed finder in tools/, FOREMAN 33) instead of hunting in play mode (~25 s per try). The owner's FLAG IT file comes first when there is one (replay works since 8ee56b17).
- The offline core sim runs 400 games per tier in about 4 min (Handover/motion_tools/runcore.sh; PREP LANE 1's ev_soak_harness in Proof/prep1/).

## Measure
- Motion jumps: BODY WATCH rig (JANK 45) + the kept jump reader (tools/j42fast.py; per-frame cm, includes running frames). Cause from ONE log before any code.
- Many moments per play-mode start: the one-boot session tool.

## Before tests
- After any play-mode or kit run: force a REAL reload (a no-change recompile does not reload; kit rows can leave statics set and fake failures).

## Build and install (target: 3-6 min)
- Compile editor + release variants offline first with Unity's Roslyn response files (csc @<rsp>); the editor only refreshes and checks.
- After refresh, confirm the loaded assembly has the change.
- Incremental iOS export (append) and keep DerivedData / Builds/iOS-derived WARM: Builds is a link to "/Volumes/SSK SSD/moonshot/Builds" (SSD must be mounted; phone_build.sh stops with "SSD unplugged"). Disk cleanup must never delete iOS-derived on the SSD.
- Verify log success, signing team and the installed version. Free Apple ID signing lasts 7 days: if the phone won't open the app, the owner signs into Xcode > Settings > Accounts, then reinstall, then Trust in VPN & Device Management.

## Hand-off
- Quit Unity (pgrep -x Unity empty) BEFORE posting a HAND-OFF. An editor hang while quitting shows a Temp-file dialog: Cancel, then quit cleanly after the push.
- 8 GB Mac: one Unity at a time. Never start a second editor.

## Show the owner
- Any visible change: before/after (same seed, same camera), 5-10 s MP4s + one still, in ~/Desktop/Moonshot Review/<row>/ with Review.html. Ping him directly (allowed), copy the master.

## Pitfalls seen (add yours)
- 19 Dec: disk cleanups deleted Xcode's cache, so every build was cold (20-30 min).
- 20 Dec: a guess-patch for JANK 42 cost ~3 cycles; the log already showed hips 57 cm off the root.
- 20 Dec: the reel tool needs a package only Astra's editor had; add packages to the main project once.
