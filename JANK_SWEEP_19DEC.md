# JANK LIST status sweep, rows 1-48 (FOREMAN 31, 19 Dec evening, offline: Unity main git log since 15 Dec, no Editor)

Source: moonshot-mayhem JANK_LIST.md (branch claude/serene-allen-b7ek6h) vs `git log main` (subjects + bodies, keyword and J-number grep).
Builds (commit time -> first build that carries it): #17/#18 17 Dec pm, #19 U1217.2300, #20/#21 18 Dec am (tags not in the log), #22 U1218.1518, #23 U1218.1747, #24 U1219.1021, #25 U1219.1214, #26 U1219.1300, #27 U1219.1543.
"ON pt / launch 0" = TEST row ON in playtest builds, OFF in release (LaunchDefaults): those rows need the owner's OK before launch (R154).
Not verified: nothing was played or looked at; "no commit found" means my grep found none, not that no work exists (check the lane notes before starting one).

| # | Real status now | Next step |
|---|---|---|
| 1 | LANDED 86520f4c (MOUND ARM EVEN v2), on phone since #17 | owner motion check on the phone |
| 2 | v4 turn tried and reverted (4753dd65 -> d22c8fa2); PITCHER GLOVE C d5b73a98 ON pt / launch 0, since #20/21 | NEEDS OWNER CHECK (set/lift close-up, lefty palm) |
| 3 | LANDED 978016e3 cpu_swing_fast v2 (#17) + 0373d1f3 R170 CPU SEQUENCE timing (#24) + 1c77be7f cpu-spray (#27) | NEEDS OWNER CHECK |
| 4 | LANDED 89d5a948 (OF jump back, SNAP EASE), since #19 | close row (owner check) |
| 5 | CHARGE ENTRY 5c68d051 / 9bd7c780 / OF PICK CARRY 89936ab7 (17 Dec pm, #19); the "charge they shouldn't" rule itself: no commit found | NEEDS OWNER CHECK; if still charging, Fielding lane read |
| 6 | NOT STARTED (no commit found for throws dying into the glove) | Fielding lane: measure throw speed at the catch |
| 7 | LANDED a5c3ee55 GLOVE TRUE HAND (#17) + a3e9b151 glove C (#20/21) | close row (owner said "facing the right way") |
| 8 | NOT STARTED (no commit found: intro T-pose) | repro with an intro hold still |
| 9 | NOT STARTED (no commit found: belt ring in the intro) | repro with an intro hold still |
| 10 | NOT STARTED (no commit found: walk-up double cut) | log count walk-ups (17 of 49 on 17 Dec) |
| 11 | BROADCAST DEFENSE c32accb9 (16 Dec) is the playtest view; release default open | OWNER RULING (R154 launch defaults) |
| 12 | TRACED, no fix (OD nerf suspects, no ruling) | NEEDS OWNER / Design ruling |
| 13 | LANDED 23827f99 (#18) + 0373d1f3 R170 sequence (#24) + 1c77be7f (#27) | close row (owner check) |
| 14 | NOT STARTED (catcher stick 31e4777f is older; only the J14 prep note 71f55061) | Art/Fielding: mitt pose job in an editor slot |
| 15 | PARKED by owner (v4 rejected) | wait for owner |
| 16 | LANDED a3e9b151 J16 TRUE HAND = glove C, ON pt / launch 0, since #20/21 | NEEDS OWNER CHECK (1B DP catch, SS comebacker) |
| 17 | NOT STARTED (no commit found) | Cameras: numbers first (cam jump log) |
| 18 | Partly: J44 comebacker cameras 7a008ab5 / b5ca6dc6 (#25); the SS-running shot itself not found | NEEDS OWNER CHECK on #25+ |
| 19 | NOT STARTED (no commit found) | Hitting/CPU: exit speed of CPU routine grounders |
| 20 | 978016e3 cpu_swing_fast v2 (#17) | NEEDS OWNER CHECK |
| 21 | CATCH TURN OFF 839e422b (#14) | NEEDS OWNER CHECK (row still says open) |
| 22 | glove C rows a3e9b151 / d5b73a98 (#20/21); no pitching-change / OD-on pass found | stills of both moments, righty + lefty |
| 23 | WATCH (heat) | recheck in the next perf run |
| 24 | TRAIL CAM PLANNED 83a659bc (row, 16 Dec) | OWNER RULING (old vs planned) |
| 25 | LANDED 48c3df9c / 1f2bc23b MEET THE BOUNCE, ON pt / launch 0, since #20/21 | owner OK for launch |
| 26 | LANDED 73835064 PIVOT SWING (#22) + 61986db4 DP HOLE (#23), ON pt / launch 0 | NEEDS OWNER CHECK |
| 27 | LANDED 87de30d9 + 47fa16bb (launch ON), since #22 | close row |
| 28 | LANDED 46d5c9c8 + 329c9a77 (launch ON), since #22 | close row |
| 29 | NOT STARTED (no commit found: trot cam umpire) | Cameras lane |
| 30 | LANDED b69db599 J30 FIRST COVER, ON pt / launch 0, since #22 | NEEDS OWNER CHECK; then launch flip |
| 31 | LANDED 53b770f6 J31 DP FORCE (+ reel PASS cb86eb5f), ON pt / launch 0, since #22 | NEEDS OWNER CHECK; then launch flip |
| 32 | LANDED 53b770f6 J32 DP PACE (reel PASS 3-6-1), ON pt / launch 0, since #22 | NEEDS OWNER CHECK (6-4-3 runner was off camera in the reel) |
| 33 | No dedicated fix; J45 a8be8e7f (#27, no jump home at event start) may cover part | body-watch soak on DPs: count JUMP lines |
| 34 | NOT STARTED (no commit found: 2B man vanishes at TURN TWO, row OFF) | repro with the row OFF (may be moot if the row stays ON) |
| 35 | LANDED 81e1a1bd [ASTRA] J35, since #24 | close row (owner check) |
| 36 | LANDED 575efe48 [ASTRA] J36, since #24 | close row (owner check) |
| 37 | LANDED 721a8f3b FREEZE fix, since #23 | close row |
| 38 | NOT STARTED as such (R211 tiered chimes d413707f, #24, may change it) | owner listens on #27 first; any sound change needs his OK (never replace sounds) |
| 39 | LANDED 3fde69e5 STANDS LEVEL, ON pt / launch 0, since #24 | owner OK for launch |
| 40 | LANDED cbf763ea J40 CHALK, ON pt / launch 0, since #26 | NEEDS OWNER CHECK |
| 41 | LANDED a79797c9, since #24 | close row |
| 42 | NOT STARTED (no commit found) | repro: soft grounder at the human 2B, broadcast cam |
| 43 | LANDED 6040218c / 3070228c [ASTRA] + 8ee56b17, since #24 | close row (owner check) |
| 44 | LANDED 7a008ab5 + b5ca6dc6 (J44 rows), since #25 | owner verdict on round 3+4 |
| 45 | LANDED a8be8e7f, since #27 | close row (owner check) |
| 46 | PATCH parked: Handover/patches/jank46_one_call_after_contact.patch (7c080195) | lands in #28 |
| 47 | PATCH parked: Handover/patches/jank47_bat_event_hold.patch (51fadef4) | lands in #28 (owed soak) |
| 48 | NOT STARTED | foul rate on perfect timing is a hitting number: Design / owner first, then a patch |

## (B) logic patches
Rows 30, 31, 32 are already landed (ON in playtest since #22): no patch needed, only the owner's check and the launch flip.
Row 38 is a sound (needs ears and the owner's OK). Row 48 changes a tuned number (Design first). Rows 33 / 34 / 42 need a repro in the Editor.
So no row is pure offline logic tonight.
