# Start fast (owner, 19 Dec: "feels like it takes forever for new foremans and masters to start. let's fix this")

Why starts were slow (MASTER 14 found, 19 Dec):
1. Reading: the master's read list was ~390 KB (OWNER_DECISIONS 146 KB, ASTRA_LEDGER 78 KB, EFFICIENCY 52 KB...), a Foreman's ~50 KB. Most of it is history.
2. Permission prompts: a new chat started in default mode stops on its first command until the owner taps Approve (FOREMAN 28 sat blocked on 19 Dec).
3. Hand steps: trust card, a full clone of moonshot-unity (minutes), subscribe, pings.
4. The owner started chats by hand when the old master hit the session-chain limit.

## The rules now
- Exactly ONE chat starts the next one: the OUTGOING chat itself (never also the master or the owner; check list_sessions for a newer same-name chat first; a duplicate FOREMAN 28 happened 19 Dec). It starts it (create_session), with permission_mode "auto" and the kickoff prompt below filled in. The owner only pins/approves cards. A master at chain depth 7+ hands the job to the newest Foreman's card instead.
- The new chat reads ONLY: CLAUDE.md (auto-loaded) + the LIVE block of its hand-over file. Everything else is looked up with grep when a job needs it (OWNER_DECISIONS: grep the D number; ASTRA_LEDGER: head -40; EFFICIENCY: the RULES IN FORCE section only). No whole-file reads at start.
- Do the start steps in ONE parallel batch, then report. No clone unless a job needs Unity files: read them with `gh api repos/lwjeffrey57/moonshot-unity/contents/<path>`; if a clone is needed, `git clone --depth 1 --filter=blob:none --sparse` and add only the folders needed.
- Goal: a new master or Foreman is working within ~5 minutes and ~15k tokens.

## SHOW IT FAST (owner, 23 Dec: "i need us to be able to get things built as fast as astra... taking ideas and implmenting quick and asking for feedback with visuals: videos/pics/before and afters etc")
1. LOANED TURNS for anything judged by eye: the lane that built it holds the editor 30 to 40 min and does build, look, fix itself; the Foreman hands the lock over the normal way.
2. FILM FIRST, MASTER REVIEWS AFTER for look and motion changes behind an OFF row (check.sh green is enough to land and film). Master PASS still comes before a row goes ON or onto the phone, and before landing for hitting feel, ball flight, rules, numbers, saves, money.
3. ROUGH FIRST: no storyboards, no long reports. Before/after side by side, one line on what changed, one on what's still wrong, one question at most.
4. Blind look = one helper, one pass, 5 min at most (replaces the two-round version below).
5. While the owner is awake, what they can look at goes ahead of logs and suites.
6. Every turn ends with something they can see. The master passes visuals on the minute they land.
7. ONE CHAT (owner, 23 Dec: "i don't want to have to keep going to the foreman or lanes to be able to see stuff. with astra its literally just one chat"): the owner sees everything, and is asked everything, in the MASTER chat. Lanes and the Foreman commit the clip or picture and post its path on PR #1; the master sends the file itself in chat and carries the answer back. No Desktop folders, no links to other chats, no direct pings. This replaces the 20 Dec "the Foreman pings him directly" line below.
8. ASTRA'S LOOP (its own numbers, 23 Dec: 56 to 93 s from capture script to first picture): stay in play mode; try camera math and values with `unity command script eval --file Logs/<trial>.cs`, outside Assets/, no recompile; one moment, one camera, one visible change; the same forced ball (ScenarioKit seed, speed, phi, launch) for before and after; one reusable capture script per event; batch the source edit at the end, one refresh, one compile. Full checks (skips, resets, both phone shapes, OFF parity, saves, speed) after the owner picks a look, before it ships. Biggest time sink it named: re-entering play and domain reloads for tiny changes.
   READY FOR A TURN means (23 Dec): the lane has posted the kit row that lands on the moment and holds, the values it can change live with the script that sets them, and the one decision. No line, no slot. After: live changes made, seconds from change to screen, recompiles.
9. RUNNING THE EDITOR LINE (Astra's advice, 23 Dec, adopted): one warm project; the Foreman lands checked, OFF changes in batches, never one lane at a time; the author takes a short turn with the scenario, the capture script and ONE decision ready; blocked for 2 minutes = the next ready lane takes the slot; never run tools/check.sh and a Unity compile together (4 min instead of 1). What the owner is waiting to see goes first. Extra asks: fold in what is related, park the rest with its base SHA and next check written down.
10. HOW THE OWNER SEES IT (23 Dec): the master turns each before/after pair into one page with tools/compare/build.py (drag to compare, synced slow motion, frame steps) and sends the clip itself in chat too. Lanes deliver TWO separate files per pair, before.mp4 and after.mp4 (or .jpg), same forced ball, same first frame, no labels burned in, plus the three lines: what changed, what's still wrong, one question.
11. SHOWING IT, from Astra's days with the owner: motion = a short clip from setup to landing AND reaction, half speed for the disputed beat, sent straight in chat (page embeds have come up blank on the phone, and the slider confused them: the page is extra, never the only way); one decision per look, A or B, with a pick and why; labels outside the action, no arrows or circles, HUD left on; forced shots say so. After a "more of this": freeze the liked parts, change ONE thing, replay the same ball. Don't: repeat overhead angles, cut away before the payoff.
12. IF IT'S THERE TO TRY, IT'S ON (D295, owner 23 Dec: "why would we have something we want to try off?"). A phone build has what the owner should try switched ON. Not seen running yet = it waits for its clip, it doesn't ship as an OFF switch to find. Ruled on = the switch comes out.
13. PLAYTEST BUILD ORDER (D302, 23 Dec): merge, compile, secrets and gates check, one smoke run (half an inning each side), build, install. Unit tests, stills and films come AFTER the install, on the same commit, while the owner plays. Tests stay in front of the build only for hitting feel, ball flight, rules, saves, money and the release build.
14. **Before / after pairs are apples to apples (D318, owner 23 Dec):** same camera spot, aim, zoom and moment in both, or it is not sent. Post each pair the minute it exists; the write-up comes later.
Measure: idea to first picture, in minutes, per item (log it in SPRINT_KICKOFF.md).

## Job brief template (owner OK 22 Dec, from the Opus 5.6 guide: claude.dev/blog/getting-the-most-out-of-opus-5-6)
Every job to a lane or Foreman carries these five lines; leave HOW open:
1. THE PROBLEM, whole: the owner's words, what he sees, why it matters. Attach his screenshot, clip or FLAG IT file itself; don't just describe it.
2. DONE MEANS: a check the lane can run itself (a test, a number, a before/after still).
3. DON'T TOUCH: protected files, and what must stay identical.
4. TIME: "aim for about N minutes", plus the usage stop line.
5. TESTING CAP: "Run the tests for what you changed, once. Run the full suite once at the end." (On #53 the full suite timed out at 25 min: give it its own slot, never inside a ship window.)
BLIND LOOK (23 Dec, same guide): before a look or motion clip goes to the owner, a fresh helper that did not build it watches old and new WITHOUT being told which is which, picks the better one and names the worst thing left. The builder fixes that once (two rounds at most). If the new one does not win, it does not go to the owner as finished.
Expect one follow-up round on look and feel work. Opus 5.6 checks more by default, so jobs can run longer: compare time and usage per job against 5.5 before moving every lane.

## Master kickoff prompt (fill the <> and send as create_session prompt)
You are MASTER <n> of Moonshot Mayhem, taking over from MASTER <n-1> (<session id>). Work only on branch <branch> of lwjeffrey57/moonshot-mayhem. Read START_FAST.md and the LIVE block of DISPATCHER_HANDOVER.md, nothing else at start. In one batch: set_session_title "Moonshot Mayhem Design (master)"; add_repo lwjeffrey57/moonshot-unity (push); subscribe_pr_activity(lwjeffrey57, moonshot-unity, 1) (never merge); send your session id to the running Foreman (if refused, confirm_repository_trust with the digest, then resend). Update the ASTRA_LEDGER "Current master" line, push, tell the owner in 3 lines what's on today and to pin you.

## Foreman kickoff prompt
You are FOREMAN <n> of the Moonshot Unity editor, taking over from FOREMAN <n-1> (<session id>). Master: <master session id>; send it your id first, then every ship line and question. Read only the LIVE block of Handover/foreman.md, then start the first queue item. Look up anything else with grep when the job needs it.
(create_session: environment_id env_01Mpa6XMYRJoRsng2eRarQja (the Mac), permission_mode "auto".)

## FAST PATH + LEAN FOREMAN (owner, 19 Dec ~4:35 pm: "ok do the fast path and leaner foremen")
Why: Astra ships right after its own checks and works one long list; Foremen lost time to heavy proof per fix, hand-offs (28 -> 29 -> 30 in one day), landing Astra one job at a time, and relays.

FAST PATH (small, low-risk fixes):
- Qualifies only if ALL: about 50 changed lines or fewer, one area, NOT hitting feel / swing timing / ball physics, NOT a rule or number the owner ruled, NOT save format, NOT economy/XP pay.
- Steps: compile -> the focused test class(es) for that area -> one glance at a still or clip -> SHIP (batch 2-3 fast fixes per build) -> ship line to the master. The full suite runs AFTER the ship; if it goes red, the fix is the first job of the next build.
- Everything else keeps the full check (measured proof, full suite before ship).
- Astra landings: batch all PASSed Astra jobs into one [ASTRA] commit per build, not one by one.

LEAN FOREMAN:
- Start: CLAUDE.md + the LIVE block of Handover/foreman.md only. grep, never whole files.
- Long output goes to a file; only `tail`/`grep` it. Measurements go in Proof/<you>/...txt; the master gets a 3-line summary.
- At most one helper per build (stills/reels), only when a still must be judged.
- One full suite per build, not per fix.
- Owner questions: short answer, then back to the job.
- Hand over at ~60% context, not later; the outgoing Foreman starts the next one itself (auto mode).

## BUILD SPEED (Astra's tips, 20 Dec; its tag-to-installed is 3-6 min)
- Compile editor + release variants OFFLINE first (Unity's Roslyn: csc @<rsp>) against the hand-off SHA; the editor then only refreshes and checks.
- After refresh, confirm the loaded assembly has the change (no silent old build after a failed compile).
- Incremental export: iOS build in append mode into the existing Xcode project; keep DerivedData / Builds/iOS-derived WARM (it lives on the SSD now: disk cleanup must not delete it there).
- Verify: log success, signing, installed version on the device.
- Every ship line gives the time split: prep | integration/QA | export | Xcode | install.

## BEFORE/AFTER FOR FIELDING (owner standing rule, 20 Dec: "Similar to other fielder cams and animations have the foreman show me the before and afters so I can provide guidance")
- Owner, 20 Dec: 'as always with the fielding/camera work (and in general)': ANY change he can see gets before/after videos or images for his feedback, not only fielding.
- Every fielder camera / animation / motion fix: same play, seed and camera (broadcast + the view he flagged), BEFORE vs AFTER, side by side: 5-10 s MP4s + one still each, in ~/Desktop/Moonshot Review/<row>/ with README.txt and a Review.html that plays them side by side.
- (REPLACED 23 Dec by ONE CHAT, above.) Owner, 20 Dec: "the foreman has permission to ping me moving forward if it needs guidance on visuals": the Foreman asks him DIRECTLY (its own chat / a push notification) when visuals are ready or it needs a visual call, with the folder path; it sends the master a one-line copy so the records stay whole. Rulings he gives still get logged by the master.
- Send to the master when ready; the master tells the owner. Wait up to ~20 min for his guidance before shipping; no reply = ship, he judges on the phone.

## EDITOR SCHEDULE (owner standing rule, 20 Dec; amended 1:15 pm: hand off WHEN CLAUDE'S EDITOR QUEUE IS DONE, not by the clock): Claude Foreman has the Unity editor through the day until its queue is done (main jank/feel work + landing Astra's pushed fast-lane items); HAND-OFF to Astra (today ~4 pm) for its offline work + its own plug-and-play builds, then overnight; Astra hands back 5:30-6:00 am.

## EDITOR TIME RULES (FOREMAN 32's own review, 20 Dec; owner: "we're trying too hard and it's taking too long to get specific outcomes in the editor")
1. FIND THE PLAY OFFLINE: the rules are deterministic; use the offline sim / seed finder (tools/) to get the seed for "CPU grounder under 76 mph" etc. in seconds, then ONE editor run per clip. Never hunt seeds in play mode. The owner's FLAG file comes first when there is one.
2. ONE MEASURING TOOL PER JOB TYPE, kept in tools/ with a test on a known log (motion jump reader, body watch, spray/EV logger). Reuse it; never rewrite one mid-job.
3. CAUSE FROM THE LOG BEFORE CODE: one run to measure, read the log fully, one run to prove the fix. No guess-patches.
4. FORCED RELOAD before tests after any play-mode/kit run (stuck settings fake failures).
5. BATCH MOMENTS IN ONE BOOT (one-boot session tool): many moments per play-mode start.
6. TOOL PARITY: any editor package a tool needs (e.g. the reel tool's) is added to the main project once, by a Foreman, so both editors have it.
Targets: a before/after clip in <=15 min of editor time; a small fix from start to shipped in <=45 min.

## LEARN WITHOUT BEING ASKED (owner, 20 Dec: "learn from stuff like this that takes up editor time/usage")
- After EVERY build, the shipping Foreman (and Astra after its builds) adds 3 lines to EFFICIENCY.md: the biggest time/usage sink in that build, its root cause, and the rule or tool that prevents it. Anything that cost 10+ min of editor time or a rerun counts.
- The master reads them at each build note, turns repeats into RULES IN FORCE / START_FAST rules the same day, and tells the owner in one line when a new rule lands. The owner should never have to be the one who spots the waste.

## HARD RULE: MASTERY COMPOUNDS (owner, 20 Dec: "the foreman and lanes should be masters at using the unity the more they work in it")
UNITY_PLAYBOOK.md (this repo; FOREMAN copies it to moonshot-unity Handover/UNITY_PLAYBOOK.md and keeps that copy current) is read by grep before every job and gets 1-3 new lines after every job. Tools it names live in tools/ with a test. The master checks at each hand-over that the outgoing Foreman added its lines.

## ONE MAIN, BOTH SIDES IN SYNC (owner, 20 Dec: "plug and play ... both sides exactly in sync, entangled")
- GitHub main is the ONLY phone baseline. Nobody ships from a local-only branch. Whoever holds the editor builds from main HEAD.
- Ready work lands on MAIN when its tests are green, even if no build follows yet (a Foreman applies Claude patches; Astra pushes codex/* + MANIFEST, fast-lane items get merged). Nothing waits in a chat or on a Desktop.
- Handover/NEXT_BUILD.md (moonshot-unity) is the shared queue: what's on main but not yet on the phone, what's ready to apply (patch path), how to try each. Every lander updates it.
- At EVERY hand-off the receiving side's first job is: pull main, build, install (3-6 min), so the phone always has everything finished by the other side. Astra builds Claude's landed work in the evening; the Foreman builds Astra's at 6 am.
- The build tag says who built it; the build note tags every item [CLAUDE: lane] or [ASTRA] by author, not by builder.

## **FORCE, DON'T HUNT (owner hard rule, 20 Dec: "we've probably lost several hours to trying to recreate experiments when claude is the builder of the world and its physics").** Never recreate a scenario by playing until it happens. Force it: a ScenarioKit row with debugShot* (speed, launch, direction), forced events / MAKE THE PLAY, forced count/runners/outs/score, holds for stills; or replay the owner's FLAG IT file. If no hook exists for what you need, ADD the debug hook first (small, playtest-only, stripped from release), then use it forever. Budget: 5 minutes to get any scenario on screen; past that, stop and build the hook. Random/seeded plays only to check behavior under the real rules, and those are found OFFLINE (seed finder), never in play mode.

## PRIME WHILE YOU WAIT (owner, 21 Dec: Astra "did a solid job of getting stuff primed for when it had the editor")
A Foreman (or lane) without the editor never idles: pre-land others' work in a git worktree and push to a foreman/prime-<build> branch, write + compile fixes offline (Core kit), pre-write ScenarioKit rows for every before/after, write ONE run script for the editor session, send the master a READY line with editor minutes needed. Editor time = run the list.

## LIGHT GATE (owner OK 21 Dec: "yes that's fine")
QUICK LANE (one still, straight to the phone on its TEST row): looks, menus, text, colors, cosmetics, sounds. FULL GATE (kit rows, OFF vs ON clips, tests, master review): hitting, timing, fielding, pitching, rules, saves, anything that changes a launch value.

## SHIP FIRST (owner, 21 Dec: "astra is so much faster ... let's learn from this")
Freeze the build list at the editor start (new asks go to the next build). Install first; films and cause-measurements after, with the phone TEST switch as the A/B. One OFF/ON pair per row at 1x by default. Target 45 min from editor start to phone install; at 45 min ship what is done. Foreman hand-offs happen before an editor turn, never at its start.
Owner, same day: "i'm glad claude is careful and methodical especially with the more nuanced/feel stuff but let's not get in our own way either." Careful where it matters (feel, hitting, launch values); fast everywhere else. When a check isn't protecting the owner from a wrong result, a broken screen or a bad launch value, skip it or do it after the install.
