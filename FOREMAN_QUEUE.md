# FOREMAN QUEUE (master keeps it; the Foreman reads THIS for what's next, not old hand-overs)
Updated 18 Dec ~1 pm ET by MASTER 13 (FOREMAN 20 handed over after ~45 min). One line back to the master per item done.

## Rules for every item
- TEST row per change, ON in playtest, launch 0 until the owner OKs. Proof = held still or jank-reel clip of the exact moment (1x + 0.25x, OFF vs ON). No clip, no ON for anything visible. Regression pack (regress.sh) on any body/glove/camera patch.
- Keep your own context lean: heavy runs and long output go to a helper; hand over at ~65% with a live-only block.
- LONG-LINE RULE (18 Dec, Foreman 23 filled 260k tokens in 17 min): the game's C# has lines of 500-3,000+ characters. NEVER print code lines whole: every grep/sed/cat of Assets/ goes through `cut -c1-220` (or grep -o with a short window); read a file by small ranges; send any "find where X happens" to a helper (Explore) and keep only its file:line answer. Same for Unity console output: tail + cut, never the whole log.
- CONTEXT RULE (Foremen 17-20 lasted 45 min - 2 h): NEVER open stills/frames/contact sheets in your own context. A helper opens them and returns a 3-line verdict + numbers; you only forward the files to the owner.

DONE 18 Dec pm (FOREMAN 22): J27 DP RUNNER mound half 87de30d9; launch-1 release gates fixed c703ac47 (EYE HOLD, HOMER CAM LEVEL); HUD CLEARANCE ink into release 17b80439 + guard test LaunchOnRowsAreNotStrippedFromRelease (release player compile 0 errors; release-define play still NOT done). DISK 12 GiB at hand-over: disk_clean first.

## Now, in order
0000. BUILD #22 FIRST (owner wants today's fixes on his phone): FLAG IT lands, disk_clean --dry-run list to the master, then the phone build; build note via build_note.py to the master. Then J31/R214 + J32 if the usage line allows, then (owner: "would love to look at those free packs today") item 7b R179 free CC0 surface try-out, stills only, before the 70% line.
000. SAVE FABLE 3's WORK: ~/moonshot-fable3 holds 633 UNCOMMITTED lines of runner-pace work (17 Dec, R176, RunnerPaceTests). Commit it as-is to a branch (fable3-runner-pace-park) and push; verify with ls-remote. Do NOT land it. Note in the hand-over whether it touches the runner code J27/J30 use (conflict check before J30).
00. DISK LEAK (found 18 Dec, cost 10 GB in one day): jank_reel leaves its raw frames in ~/moonshot-unity/Library/reel-<name>.<rand> (0.7-1 GB each, with a save backup inside). (a) jank_reel.zsh deletes its Library/reel-* folder after the mp4s are encoded and the save is verified restored; (b) add Library/reel-* (older than 1 h) to disk_clean.sh's whitelist. Owner cleared it by hand (reel 10 GB + disk_clean 4.4 + Xcode iOS DeviceSupport 7 GB): 33 GiB free. First build after this is slower (full Xcode build + ~5-10 min DeviceSupport re-copy on phone connect).
0. J27 DP RUNNER: owner OK'd the stills ("Yes, that's right"). Film j27_dp_off/on (1x + 0.25x), helper checks it, then flip DP RUNNER to launch 1 and add it to the OnlyTheOwnerOkdRowsAreOnAtLaunch allowlist.
DONE today: 0 HittingTests 28/28 + WallBall re-baseline (5c2d7a83); 1 kit_fix (a9e2b816), M1 checker (91be63d6), glove read (60cd8240: throwing hand never in the glove; glove-hand fingers poke OUT 3.8 cm righty / 4.2 lefty at set + release = likely the owner's J2); J28 HOMER CAM LEVEL (46d5c9c8, owner OK'd); J26 body landed OFF (259bd3c4) NOT proved.
1. J28b BATTER'S EYE HOMERS (owner's real J28): homers to CF / right-center that stay in the stadium hit the batter's eye; the trail cam lets go just before the hit and the chase camera sits on the CF wall/grass ~2 s. Repro: reel_j28_cf_off. Fix behind its own TEST row; proof = OFF vs ON reel.
2. J27 DP RUNNER ALREADY ON 1B: lines + proposed edits in Handover/foreman.md live block. Runners advance on the play clock during the DP event; batter-runner re-timed to the real DP throw arrival. Proof: still at the out call, runner short of the bag.
2b. [FOREMAN 22 map, hand-over 77a9e2c2: cause CoverBag FielderBodies.cs:647 makes the 1B the only cover, never when he fielded it; pitcher cover exists only on the batting half (PitcherCovers, off in _pitchMode); fix rig-only, no rules change] J30 DP STARTED BY THE 1B: nobody covers first for the return throw. Pitcher covers first on a ball to the right side (3-6-1), or the 1B gets back if he fielded near the bag (3-6-3); return throw only to a fielder ON the bag. Same DP code as J27: do them together, one DP reel (3-6-1, 3-6-3, 6-4-3), both halves.
2c. J31 = R214 (OWNER RULED D222 "real baseball"): forced runners ADVANCE on a DP (2B->3B; loaded: run scores unless the DP is out 3). Rules first (HittingLoop.cs:1099 + mound half), picture follows; TEST row; tests for each base state; same DP reel.
2d. J32 DP: runner from first arrives too early and stands (ForceFromFirst -> PeelOffAt at full speed). Pace him to the peel-off at the feed's ArriveT, then peel off; own TEST row; same DP reel.
3. [FOREMAN 22 read: the lined-up picture is the PIVOT frame: DpShot.PivotCam stands 13 deg off the 1B-2B line behind second, so 2B and 1B sit ~3 deg apart while the feed flies in; proposal: swing it to ~30 deg off the line, own TEST row] [DONE afd30a4b: SS feed already faces 2B (13-18 deg with QTE up, 4-5 at release); body row dead -> remove] J26-CAM (after J27): SS feed from the hole, DP cam behind the SS puts 2B and 1B on one line = "looked like a throw to first": move the cam off that line or use the wide broadcast hold; own TEST row, OFF vs ON reel. OLD: J26 proof redo: OFF and ON stills at the SAME camera (pose stand / one-boot session, fixed camera), SS squared to 2B during the feed QTE. Then film J26 + J27 as one DP reel.
4. J2 glove-hand fingers poking out (3.8 / 4.2 cm): smallest fix (finger curl / glove fit) behind a row, proven by M1 numbers + a still; full IK = M4 next sprint.
5. M2 REFERENCE STRIP land (helper). FLAG IT lands right before the next phone build (owner).
6. J25 leftovers: 26 cm step after the pickup (4.56 s), gap ball + RF + landscape.
6b. J29 homer trot cam (umpire in front of the runner, fielder through the lens). 6c. regress.sh: reset scene lighting between runs (14-22% drift on every moment = leftover lighting, makes the gate noisy) + pin the jet flyover roll in proof reels.
7. Then the JANK_LIST order (J4 RF blip / CF mid-run jump, J24 trail cam scoreboard, J14 catcher mitt with the owner's new Tripo mitt in Drive).
7b. TOMORROW (19 Dec): R179 DOMED SURFACE: 2 free CC0 PBR sets (Poly Haven / ambientCG: grass + dirt/clay, color + normal + roughness) as FIELD SURFACE options + raking light + crisp clay path edge; stills OLD vs each at plate cam, broadcast, overhead for the owner (helper judges first).
8. Before the next phone build: tools/disk_clean.sh --dry-run, list + GiB to the master. Builds OK today at >= 20 GiB free.

## Waiting on the owner (don't build yet)
- Test-switch audit (read-only list first, Astra cleanup after).

## Tonight
- Hand the editor to ASTRA around 6 pm for R210 (spray chart longest homer) then R211 (progression A-E); post the time + free disk on PR #1.
