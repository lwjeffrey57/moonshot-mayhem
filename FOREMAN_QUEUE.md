# FOREMAN QUEUE (master keeps it; the Foreman reads THIS for what's next, not old hand-overs)
Updated 18 Dec ~12:45 pm ET by MASTER 13. One line back to the master per item done.

## Rules for every item
- TEST row per change, ON in playtest, launch 0 until the owner OKs. Proof = held still or jank-reel clip of the exact moment (1x + 0.25x, OFF vs ON). No clip, no ON for anything visible. Regression pack (regress.sh) on any body/glove/camera patch.
- Keep your own context lean: heavy runs and long output go to a helper; hand over at ~65% with a live-only block.

## Now, in order
0. a) RUN HittingTests now (they never ran in the 371 run; tests_touched fixed 7b3da0c1): the crown jewel, must be green before anything lands. b) WallBallPickupTests.FlatOutOnceItIsPastHim (2606 vs 2588): NOT J25; fails since f0932f38 (R56 BackupOnMiss, owner-approved). MASTER PICK: confirm the 18-unit change comes only from R56's backup-on-miss (run with R56 off: test passes), then re-baseline the test to the R56 behavior with a comment naming R56 + f0932f38. Never loosen the check itself.
1. Land kit_fix (the 96 bad kit lines) + M1 MOCAP CHECKER first (owner); FLAG IT (T12, incl. hitting) right before the next phone build (owner).
2. J28 HOMER CAM TO THE GROUND (mostly no-doubters): after the ball leaves the park the trail cam keeps the ball's steep incoming heading, un-levelled with NO PRE-MOVE on (BattingPractice.cs ~4117-4122; TrailPlan.Build level=false, TrailPlan.cs:39/47); look = ball + dir*14 m -> into the ground. FIX: level the held heading once the first touch is outside the park (tc > F.OutT), or keep the look >= ~1.5 m up after OutT. PROOF: no-doubter clip, horizon stays up.
3. J27 DP RUNNER ALREADY ON 1B WHEN CALLED OUT: the DP freezes the play clock per input (TurnTwoHead/HoldAtArrive/HoldThen, PitchingDuel.cs ~720-737, 1457) but runners move on gdt = real frame time (BattingPractice.Pitching.cs ~502-505, hidden in the Event :506); his run is set once at contact (RaceToFirst :489); out decided by time (Arrive2T/_lateAt); removal rule (:504) only while S < 1. FIX: runners advance on the play clock during the DP event; re-time the batter-runner to the real DP throw arrival. PROOF: still at the out call, runner short of the bag.
4. J26 (body part only) DP IN THE HOLE LOOKS LIKE A THROW TO 1B: FielderBodies.cs ~1430-1439: fielded + no throw yet -> target = FirstBase; during the feed QTE PlayThrow is null until TurnTwoDone (PitchingDuel.cs:722), so the SS sits squared to 1B then snaps to 2B. FIX: while d.TurnTwoOn default target = SecondBase. PROOF: still of the SS during the feed QTE squared to 2B. (The DP CAM angle part is a camera job: later.)
5. M2 REFERENCE STRIP land (helper).
6. J2 HAND THROUGH THE GLOVE (righty + lefty; owner kept the new lefty glove): MEASURE first with M1 (depth both sides, set + release), then the smallest fix; full IK is the next Fable sprint (M4).
7. J25 leftovers: the 26 cm step after the pickup (4.56 s), film a gap ball + RF + landscape.
8. Then the JANK_LIST order (J4 RF blip / CF mid-run jump, J24 trail cam scoreboard, J14 catcher mitt with the owner's new Tripo mitt in Drive).

## Waiting on the owner (don't build yet)
- J25 rules effect: ~3% of singles become doubles (keep, or OF a step faster).
- Test-switch audit (read-only list first, Astra cleanup after).

## Tonight
- Hand the editor to ASTRA around 6 pm for R210 (spray chart longest homer) then R211 (progression A-E); post the time + free disk on PR #1.
