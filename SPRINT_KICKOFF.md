# SPRINT, Wed 23 Dec 6 am to Thu 24 Dec night: what we want, and the prompts to start it
Owner, 22 Dec ~1:45 pm: "get us significantly closer to launch, if not at least make the game meaningfully better, more playable, replayable ... treat this as an absolute sprint." Hours, usage and rules: BLITZ_23_24_DEC.md. D285 holds: see it before approving, at most 2 builds a day, fixing before new features.

## The three results (Thu night, judged on HIS PHONE)
1. **THE PLAYER VERSION IS THE REAL GAME.** A release-form build with the Lunar League, the 117 approved rows and the store (row 0) that he plays through a League run. Launch gate PASSED in the Editor first.
2. **IT FEELS BETTER IN THE FIRST INNING.** Three things he notices without being told: the camera after contact, fielders who don't slide, homers worth watching.
3. **A REASON TO PLAY AGAIN TOMORROW.** A fresh pair of eyes plays the first 10 minutes and day 2 as a new player and we fix the top 5 problems found. Day-1 retention is what replaces his income; new modes don't.
If time runs short, cut from the bottom of each lane, never result 1.

## Ready before 6 am (tonight)
- [ ] Owner: this master chat in AUTO mode (needed to start chats).
- [ ] FOREMAN 35, overnight: FILM SLOT: a second Unity project copy (~/moonshot-film, own Library, imported overnight) so Fable lanes can take stills and films while someone else has the main editor. Measure RAM/disk and say if two editors run well together.
- [ ] PREP 2: refresh every file:line in Handover/fable_briefs/*.md against foreman/land-55 (#48-#55 moved the park, cameras and show code) and list what is already fixed.
- [ ] Owner, optional, 10 minutes: play #55 and screen-record anything that bugs him (after contact, a fielder, a homer show). Clips beat words for Fable.

## Chats at 6 am (Mac env env_01Mpa6XMYRJoRsng2eRarQja, permission auto)
Every prompt below also gets: "Own worktree ~/moonshot-<lane>; never open or edit ~/moonshot-unity; films and stills only in the film slot, one lane at a time (lock file). Read REVIEW.md and your brief first, nothing else. TEST row per change, launch 0, OFF byte-identical; no hitting, contact or flight rules. Run the tests for what you changed, once; tools/check.sh before each push. Say 'built' until it has been seen running. Report on PR #1 as '<LANE> -> MASTER: ...' plus Handover/reports/<lane>.md. Owner's rule: every look or motion job ends with a before/after clip at 1x."

**FABLE A, after contact (claude-fable-5-2).** Brief: Handover/fable_briefs/cameras.md. Problem, his words: the camera after contact is "not smooth, jarring" (J17), most innings. Build the contact turn two ways, HAND and CINE (Cinemachine), behind one row, on 12 real flights. Done means: pan never over 60 deg/s, ball always in frame, a 1x clip of each beside today's; pick one and say why. Then the hand-offs to fielder and throw. About 4 h.

**FABLE B, bodies (claude-fable-5-2).** Briefs: fielder_locomotion.md, then hands_on_bats.md. Problem, his words: fielders "skating in place and unbelievable gaining ground are 'very bad'" (R80); the spin after a catch (J21). Done means: foot slide under 3 cm while planted, no one-frame starts or stops, clips of a routine grounder, a gap ball and a catch-turn-throw. Then the gassed pitcher's body (R258), obvious from the plate without text. About 5 h.

**FABLE C, homer and Overdrive shows (claude-fable-5-2).** Brief: od_homer_shows.md. Problem, his words: the OD shows "still need a lot of work. i mean a lot of work" (R240). Film every show first in one contact sheet and rank them worst to best. Fix the three he'll see most, one at a time: a target frame, the show, a before/after. Every show skippable on the first tap; the ball always readable; it never covers the call. About 5 h.

**PREP 3, player version (claude-opus-5-6).** Handover: top of Handover/reports/prep1.md. Finish the League's release values and the launch gate until it PASSES with the Foreman, then the TASTE TEST page (R265). Spec for R265: RULED_TO_BUILD row R265.

**PREP 2 (running).** R257 pitch strength + confidence visuals data, seeded check of every build before it ships, R236 numbers.

**FRESH EYES (claude-opus-5-6), one pass, then stops.** You have never seen this game. From the film slot's release-form build: a new save, the first 10 minutes, a loss, a League stop, quit, and day 2. Write the 10 moments a new player gets confused, bored, stuck or has no reason to come back, each with a still, ranked by how many players hit it. No fixes. The master turns the top 5 into jobs.

**FOREMAN 36 (claude-opus-5-5).** LIVE block of Handover/foreman.md. Window 6 am - 2 pm: (1) #56 = money + League in release + rows, after the PASS; run the launch gate; (2) the release-form build on his phone; (3) afternoon hand-off to Astra. Films for the lanes only when nothing is waiting to ship.

**REVIEWER.** A fresh agent per diff in Core, money or release code, with REVIEW.md.

## Clock
| When (ET) | Must be true |
|---|---|
| Wed 9 am | all lanes have posted a first finding; anything blocked is unblocked |
| Wed 2 pm | #56 on his phone; launch gate walked |
| Wed 9 pm | first Fable clips to him (A and C); top-5 list from FRESH EYES |
| Thu 2 pm | release-form build on his phone; he plays a League run |
| Thu 9 pm | #58 with the clips he liked; everything else stays behind its switch |
| Thu ~10 pm | he uses the banked reset; lanes carry on overnight with fixes only |
| Fri 25 | nobody needs him. Christmas. |


## UPDATE 22 Dec ~2:35 pm ET (overrides anything above that differs)
- STARTED (auto, Mac): PREP LANE 3 = session_0188FLK1SsF4ooE1kxMVNSPM; FABLE A = session_0188FLK4nBCAHaxTfptwEEPH; FABLE B = session_0188FLK3qx8Jfewsi3UfKVcZ; FABLE C = session_0188FLK2vrmXfa3L3hKfk29G. The Fable chats only plan tonight, then set their own wait to Wed 6:05 am ET. Still to start after the reset: FOREMAN 36, FRESH EYES.
- OWNER, today: (1) camera after contact: the PITCHING side needs the most work (ball put in play off his pitch), so Fable A does MoundCamera first, his at-bats second. (2) "we need to get fielding animations signicantly better": Fable B's first and biggest job. (3) "overdrive shows need to get exponentially better": Fable C rebuilds the worst ones from scratch, Overdrive before regular homers. (4) "prob can do another pass at hands/bats too": Fable B, firm, right after fielding, before the gassed pitcher.
- NO FILM SLOT: Mac has 8 GB memory and ~4 GB disk free (98% full). Instead a FILM QUEUE: Fable lanes push branches + film lists, the Foreman films in Claude's hours (10 pm to 2 pm).
- DISK: lanes leave Proof out of their worktrees (sparse checkout, ~1.5 GB each). Owner given a cleanup message for the Foreman (16 Library/reel-* folders 6.0 GB + ~/moonshot-prime45 2.4 GB). Foreman's line for a phone build: 20 GB free. Check before 10 pm.
- OWNER, 22 Dec afternoon: "the weird glove spin thing has to go": JANK 53 (glove twirl at / after the catch) is Fable B's FIRST fix, every catch type, before foot slide.
- OWNER, 22 Dec afternoon: "receiving is still absolute dog shit. not sure if we try fable or astra for that": FABLE D started (catcher receiving, R152/R80b/J14), REBUILD as one motion behind one row instead of another patch on V2/V3/stick/mitt square. Astra already had V2 and V3. Plan tonight, build Wed 6:05 am. Owner has a new mitt model in Drive if needed. FILM ORDER if time is short: receiving, glove spin/fielding, Overdrive, mound camera.
- OWNER, 22 Dec, correcting the 20 Dec "glove bend looks weird": he "prob meant how the glove is shown closing it looks like a manta ray swimming". So the mitt SQUEEZE (likely PlateCrew.Fold / AstraSoftMitt bending the one-piece mesh) is a main target for Fable D: stiff leather hinging at the heel, shuts once, stays shut; fallback = no visible close.
- OWNER, 22 Dec: "i don't like the little weird teleport into the mitt. takes away from the pitch": Fable D main target. The pitch keeps its line and speed from the plate into the leather; the mitt goes to the ball. Suspect: the .05 s slide in BattingPractice.Pitching.cs ~:656. Flight to the plate and calls unchanged.
- FILMS (22 Dec, master OK): Fable branches land on main with rows OFF everywhere (playtest too) after a master PASS, one commit per lane, and the Foreman films from main with debugRows. Never right before a phone build. How-to: Handover/film_queue.md (moonshot-unity).
- DISK: owner OK'd both deletions directly to FOREMAN 35; both done (film frames, prime45). 10.3 GB free before prime45 came off. Foreman re-checks 9:13 pm.
- FABLE C ranks and films with the six EARNED rows ON (that's what the owner plays and what launches).
- **NEW WORK ARRIVES ON HIS PHONE TURNED ON** (owner, 22 Dec: "how am i supposed to feel a difference if its off and i gotta remember to go digging thru the menu to turn it on"). OFF only while being built and filmed; after a good clip + master PASS, playtest value = ON in the next phone build; launch value stays 0 until he has played it and says yes. Max three noticeable new things per build, named in the note. Replaces "OFF in playtest until he has seen the clip".
- MAC LOAD (22 Dec 2:33 pm: load 77, 16.5 GB free): lanes push only at finished steps, one at a time; never skip the secrets scan. Put this in every new lane prompt.
- **CATCHER THUMB DOWN** (owner, 22 Dec: "the catcher should receive most pitches thumb down except for a rare few right now he's catching them thumb to the right"). Default at the catch = thumb down, pocket open to the pitcher; the rare exceptions are not named yet (guess: very high, far out of reach). Fable D also checks whether glove18 (x-mirrored) shows the thumb on the wrong side. Stills sheet to the owner before it is final.
- All four Fable plans approved 22 Dec ~2:40 pm ET (PR #1). On the owner's "go" Wed: check A, B, C, D are awake and building; start FOREMAN 36 and FRESH EYES.
- OVERDRIVE (Fable C, read from code, not seen): with EARNED ON most Overdrive homers get NO show, just the plain trail camera on a ~1,000 ft ball. Lead rebuild candidate = that common homer. Foreman films normal/long/short first tonight, then the forced shows, one reel on proof/fable-c-before. Send the reel to the owner in the morning, post his notes on PR #1; Fable C holds rebuild code until then.
- PREP 3 (22 Dec ~2:50 pm ET): League finish ae576a9e and TASTE TEST a18ca408 BUILT, master code PASS, nothing run in Unity. Next: prep3/stack-57 (land-55 + prime-56 + League + taste test in one branch, check.sh green). FIRST EDITOR JOB WED: League launch gate walk on that branch (how-to: Handover/patches/league_finish.md). Tonight's Foreman order: landing, suite, speed, Overdrive films + reel, taste-test stills.
- prep3/stack-57 = 8462e8e9 (land-55 + prime-56 + League + taste test), offline checks pass, not run. Master rulings: BROADCAST CARDS goes 1 with the League rows; BARREL FIRE gets a launch row. Prep 3 is adding those + player_values.patch (one patch for the gate walk / player-version build). Landing order: Handover/patches/stack_57.md on moonshot-unity main.
- 22 Dec ~3:05 pm ET, weekly 90%: PREP 2 writes baseline rows (receiving, glove spin, mound camera; branch prep2/baseline-rows) so the Foreman can log today's numbers overnight and the Fables start at 6:05 with them. Foreman idle until 10 pm. Tonight: landing + suite, speed, Overdrive films + reel, baseline logs, taste-test stills; stop at 95%. Wed 6 am: land prep3/stack-57, then the League gate.
- OWNER asked to be asked again about Overdrive homers: (1) do most of them feel plain? (2) which special show is worst? (3) what should you feel when you hit one?
- BROADCAST DIRECTION for homers (contact > flight > landing > one reaction > trot/plate, repeat windows, ownership): MASTER 17 comment on PR #1, 22 Dec ~3:45 pm ET. Astra auditions two moves in its 3.8 s drone slot only; Fable C owns Overdrive coverage.
- OWNER, 22 Dec ~3:50 pm: "we're additioning astra for camera work and potentially homer shows etc". So: ASTRA does its two drone moves, then its own take on the common Overdrive homer; FABLE C makes its own take on the same swings Wed. Separate files, rows OD HOMER ASTRA / OD HOMER FABLE, both OFF. Owner watches both next to today's and picks; the winner leads the homer shows. Replaces "Fable C owns Overdrive coverage".
- D287 (owner): the bar for Overdrive homers, words in OWNER_DECISIONS.md. Storyboard needs a master OK, then build; no need to wait for his film notes. Still unanswered: which special show is the worst.
- ASTRA at ~24% (owner, 22 Dec ~4:50 pm). Its order: LOW HALO row fix, light-tower captures, two drone moves, Overdrive audition cut to storyboard + ONE homer. Trot hitch and MVP Pass button held (MVP button may need another lane). Eruption rebuild (R267) goes to FABLE C as job 2, from Astra's rocket flame.
- UPDATE ~4:55 pm: owner not worried about Astra running out ("we'll have a shit ton of claude for the week anyway"). Astra's cuts undone: full list and full audition; Claude lanes pick up anything it leaves. Eruption stays with Fable C.
- Overdrive show-by-show sheet (original idea, weak spots, keep, who has what): MASTER 17 comment on PR #1, 22 Dec ~5:45 pm ET. Astra: HR Challenge live scoring first (asked to post scope), then common Overdrive homer + IN ORBIT; Fable C: common homer + ERUPTION; the rest unclaimed.
- ASTRA: IN ORBIT storyboard OK (22 Dec ~5:50 pm), building as a default-off audition; HR Challenge is presentation only. Asked: how often 1,739 ft happens, and whether it also does the common Overdrive homer.
- ASTRA (owner follow-up, 22 Dec ~6 pm): HR Challenge temporary LOW GRAVITY prototype, 3 swings, new row OFF, no phone build without review; score effect and leaderboard question come to the owner.
- ASTRA HR EVENTS trial (it reports owner approval of the pool; words requested): Low Gravity, Sponsor Bounty +1000, Supercharge 10/20/35%; Groove + Marathon, separate bests, no leaderboard, OFF. Cut-off for launch: reviewed by Sat 26 Dec, else after launch (master call, owner may change).
- 22 Dec 9:15 pm ET: disk 11.1 GB, tonight OK, 20 GB needed before Wed's first build (Prep 2, Foreman, Astra clearing regenerable files; 0.7 GB of old captures waits on the owner). prep2/baseline-rows d5177758 PASS, lands with land-55. Prep 3 had stopped before seeing its last job (player_values.patch, BARREL FIRE row, two tests); re-sent 9:15 pm. Lanes don't watch PR #1: always send_message too.
- 22 Dec 9:25 pm ET: prep3/stack-57 = b5442047 + Handover/patches/player_values.patch (nine rows to 1). Prep 3 does the last land-55 merge at 6:00 am. BACKSTOP LOOK = 3 (MISSION) is what he plays; confirm it with the player-version build, no separate question (D285). Foreman: watch for a hitch the first time the new fire shows.

## NIGHT OF 22 to 23 DEC (owner to bed ~10:20 pm ET)
- Astra keeps the editor until it's done, then FOREMAN 35 starts. Speed test moved to the morning (owner: phone may not be reachable).
- 6:00 am: Prep 3 merges land-55 into stack-57; Foreman 35 lands it and walks the League gate on its own. 6:05: Fables A to D start (own wake-ups).
- MASTER, on the owner's "go" or any PR #1 wake: read the Foreman's morning note; check A, B, C, D are building; answer storyboards (Fable C, Astra IN ORBIT clip); send the owner the Overdrive reel; start FOREMAN 36 (before 35 is full) and FRESH EYES (once a release-form build has run); benchmark when he says the phone is free; ask again about the 0.7 GB of captures only if disk is short.
- 10:24 pm ET: ASTRA RELEASED the editor. Its candidate codex/astra-visual-v3 8ff9439b (IN ORBIT?, Lights Out, RF tower occlusion, drone, HR events) is LOCAL on the Mac only; Foreman asked to push it unchanged. MASTER REVIEW DUE before 2 pm Wed: read tools/Astra/Overnight22.md on that branch, base e5afa681.
- 10:30 pm ET: Foreman landed #55 locally on main (03d6c28c), tests running. Astra's branch pushed: codex/astra-visual-v3 8ff9439b, **55 commits, ~130 files** from e5afa681: every Overdrive show, a rebuilt eruption, drone audition, ~10 HR Challenge events, Target Practice modifiers, simplified defensive QTEs, player/ground/crowd shaders, trot jog, rocket collisions, and Core changes (BallFlight +525, HittingLoop, ShowShots, Contact, Judgment, PitchingDuel, Stands, Leaderboards, ModeRun).
- **REVIEW PLAN (after 6 am, first thing):** split into parts, never one lump: (1) Core with all rows OFF = flights, calls, scores identical on seeded games; (2) rows: every change behind one, OFF side intact, D286; (3) changes with NO row (shaders, QTE simplification, seams, jog, leaderboards) listed for the owner; (4) merge vs main + stack-57; (5) phone cost. Use fresh reviewers. Order to land: Overdrive shows + eruption + drone first, HR events and Target Practice later (launch doesn't need them).
- FABLE C: eruption dropped (Astra has it); only its take on the common Overdrive homer, then a critique of Astra's shows.
- 12:40 am ET: #55 LANDED on main. Suite class by class: 1,621 pass, 15 fail, none new. PREP 2 triages them from 6:10 am (prep2/suite-green); OFF THE PLATE bouncing foul = real bug first. Films, then baseline logs running.
- 2 am ET: Overdrive reel (proof/fable-c-before) sent to the owner in chat; master notes on PR #1 (readout never leaves, ends on empty ground, same picture throughout). Baselines done: Proof/baseline/. Taste-test stills OK. CORRECTION: the orbit lap DOES play in his build.
- 2:20 am ET: R104 AIM PAN CAP needs a fix (0.04 s flash of wall) before the next phone build, else playtest 0. J39c unproven with LOW HALO on. Prep 2 order: OFF THE PLATE foul, R104, J39c, other tests, Ghost row. Light towers OK sideways; upright the right one runs off the edge.

## WED 23 DEC
- 6:07 am ET: reset done; FABLES A to D awake. Fable B measured the glove: the twirl is BEFORE the catch (running fly: about 160 degrees in 0.13 s, clip blend), building GLOVE STEADY.
- NEW: REVIEW LANE = session_0188FLK2WbmDbjC7eCTcMTEc (Opus 5.6, Mac): Astra visual-v3 in pieces, parts 1 to 3 aimed at 11 am. PREP 3 next after the stack: un-gate the owner's fielding fixes for release. PREP 2: suite-green + R104.
- 6:10 am: FABLE C storyboard OK ("How far is that?": the park shrinks behind the ball, the landing always shown, a moon-dust plume on the horizon as the payoff; Handover/reports/fableC_storyboard.md on fable/c-shows). Building the 1,031 ft homer first, clip aimed at this afternoon.
- 6:11 am: FOREMAN 36 = session_0188FLK3W3Yr7jSrt7N36W1y created (waits for FOREMAN 35, ~75% context, to land stack-57 630ceedc and walk the gate, then takes the lock). Still to start: FRESH EYES (after a release-form build has run).
- DISK SETTLED (6:15 am): a phone build needs ~10 GB free, not 20 (builds go to the SSK SSD, 865 GB free). Raw film frames move to the SSD too. Real risk = swap (9.2 GB in use, 8 GB Mac): never Xcode + film/tests together. Astra could free ~14 GB; ask it at 2 pm. The 0.7 GB of old captures no longer matters: do not ask the owner again.
- 6:22 am: GLOVE STEADY (Fable B, d8afc98f) PASS to land and film, row OFF. First film job after the gate.
- 6:25 am: OD HOMER FABLE (Fable C, 4609d24e) PASS to land and film, row OFF; second film job after GLOVE STEADY. Owner gets a side-by-side with today.
- 6:30 am: PREP 3 found 27 things he sees that players would NOT get (Handover/player_vs_playtest.md on moonshot-unity): pitch movement, park lighting + player finish, Overdrive flames, play at first, receiving V3, infield dirt. It opens them all with values unchanged + a seventh taste pack PITCH MOVEMENT + player_values_full.patch.
- **ONE QUESTION FOR THE OWNER (ask when he's up, once):** "Should players get exactly what you play, unless you turn something down?" Rec: YES. A yes covers these and group B (the taste test then only turns things OFF).
- CORRECTION 6:25 am (Prep 3): no tunnel shape in his build either (TUNNEL V2 off; V3 / V4 / ORIGINAL BREAK / NATURAL AIM do nothing without it). What he feels and players lack = LATE BITE, JUICE BITE (mound and plate), GHOST BITE.
- 6:30 am: FABLE A CONTACT TURN e680cb44: HAND passes (87-223 deg/s down to <60, lurch fixed); Cinemachine parked on the branch (no gain, extra package). v2 due: HAND + STAY (no reverse cut at contact) + the one-frame walk-up flash fixed. Owner picks from OFF / HAND / STAY side by sides.
- 6:33 am: OD HOMER FABLE landing SHA is now 9a10bb9b (PASS; adds a second set of shots for film only). Fable C measures how many Overdrive homers qualify.
- 6:38 am: FIELDER FEET (Fable B, 9d8f30fe, includes GLOVE STEADY) PASS to land, log, film; row OFF. Asked: no slow-down on a running catch; cap drawn speed near 9.5 m/s; list of plays the RULES draw faster than that (possible owner question: outfielders at 9 to 12 m/s = "unbelievable gaining ground").
- 6:42 am: RECEIVING REBUILD (Fable D, 2ec20203) PASS to land and film, FIRST in the film line; arm stills first (solver never run on the real skeleton). Thumb sheet, close-up, ten-pitch reel to the owner.
