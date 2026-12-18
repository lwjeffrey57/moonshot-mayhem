# Unlanded work sweep (MASTER 13, 18 Dec ~4:30 pm; owner asked)
Method: every one of the 791 lane patches in Unity Handover/patches/ checked against main 763da9e1+ with `git apply --check` (forward and reverse).
- 77 already applied. 698 no longer apply as-is (mostly superseded, landed with edits, or rebased away). 16 apply CLEANLY but were never landed (below).
- "Applies cleanly" does NOT mean wanted: some were dropped on purpose (e.g. tag-slot work reverted 12 Dec). Each needs a keep / land / close call.

| Patch | Files | What it is (from its note) | First read |
|---|---|---|---|
| motion2_crack_no_pluck | 1 | Owner (build 12, HR Challenge, Bolt): "I do NOT like whatever PLUCKING sound I'm hearing when hitting with Bolt" | LIKELY WANTED: his own complaint |
| release_version | 2 | Release version numbering (Handover/updates_plan.md s.1), one new Editor file | LIKELY WANTED: needed for TestFlight |
| shows_trot_shots | 2 | SHOWS lane, 7 Dec: homer trot shots (compiled 0 errors) | CHECK vs J29 + the celly question |
| campaign_R1R2 | 6 | Core + tests: GameSaveTests (+4 tests); "nothing in the game uses it yet" | CHECK: save system, may be superseded |
| campaign_L8b | 1 | Between-games screen step after L8 | CHECK |
| baserunning_392_394 | 1 | BaseUmpires.cs, "NOT COMPILED OR LOOKED AT" | CHECK |
| fielding_357_glovecam | 2 | glove camera helper (GloveOf 1B mitt place) | CHECK |
| d135e_perfect_nudge | 2 | Difficulty: four numbers + tests (stack on h1-h3) | CHECK: rules numbers, needs owner if live |
| screens_85b, screens_badges, screens_fte1, screens_fte2a, screens_qte_h_pressdiag, screens_tag_timing, screens_whiff_tag | 1-3 | SCREENS lane, 7 Dec: HUD badge, first-time tips (fte), QTE press diag, contact tag timing, whiff tag | CHECK: tag timing was reverted 12 Dec on purpose |
| art_memory_step2 | 1 | art memory step 2 (no note) | CHECK |

Also to check: uncommitted work in the lane worktrees (~/moonshot-fable1, ~/moonshot-fable4 report dirty trees; fable3 already parked on fable3-runner-pace-park).
NEXT: ASTRA triage night (clear spec): for each patch, find whether later main work superseded it, compile, run its tests, report KEEP+LAND / CLOSE with one line why. Owner hears only the keep list.
