# Test switch register (R154)

**What this is.** Every row on the Unity game's Pause > TEST SWITCHES list, plus what it is set to on your phone today and what a **release build** would do with it. A release build (`MOONSHOT_RELEASE`) hides the whole list and most rows fall back to OFF, so nothing you have been playing with ships unless we set its launch value. This sheet is how nothing slips.

**How to use it.**
- **Owner:** fill in "Owner verdict" (KEEP / KILL / NOT YET / note). Most rows get ruled at the 19 Dec sitting, alongside R143 (hitting defaults).
- **Master:** keeps this file current. Every new test row lands here the same day, with who made it and its defaults. Every owner verdict also goes to OWNER_DECISIONS.md and RULED_TO_BUILD.md.
- **At the 29 Dec freeze every row needs a LAUNCH value.** Then Astra or the Foreman sets that value as the release default, deletes the losing version, and removes the row.

Source: `moonshot-unity` main at 927c956 (16 Dec). The rows are in `Assets/Game/Sandbox/BattingPractice.Sound.cs` (about lines 73 to 195). Playtest defaults come from `BattingPractice.cs` lines 268 to 337, `BattingPractice.Pitching.cs` lines 161 to 175 and `LoadTrialChoices` (Sound.cs line 376). The pause page counts a row as a test switch when its label ends in "TEST)" or "(DEV)" (`PauseMenu.Pages.cs` line 111). "Release today" is what the code does now with `BuildInfo.Release` = true. Field initializers were checked, and where a feature is used, the use was checked for a release guard. A playtest value you have changed on your phone is saved (`mm_trial_*`) and is not shown here; RESTORE TEST DEFAULTS puts it back.

## WATCH (fix or rule before the freeze)

1. **INFIELD DETAIL is flipped in release.** On your phone it is OFF (the gray lunar-dust infield, Astra #90). A release build turns it back ON (the old clay look). Cause: `BindTrial("soil", !!BuildInfo.Release ...)` at BattingPractice.cs line 319 only runs in playtest builds, so release keeps the initializer `_infieldDetail = true`. Nothing guards the release value.
2. **Rule changes that are ON in release with no guard** (they ship as they are unless someone turns them off):
   - LATE SWING COUNTS (`HittingLoop.LateSwingCounts = true`). This is a plain pause row, not on the test list. It is hidden in release but stays ON there.
   - MEET THE CAROM and BACKUP ON A MISSED DIVE (`Judgment.cs`). You OK'd both ideas on 16 Dec but have not seen either on your phone.
3. **Look and animation changes that are ON in release with no guard:** UMPS OUT OF SHOWS, SKIP SYNC, APEX CUT, ERUPTION, SPRAY SHOW, UPRIGHT AFTER THROW, FLOW INTO PICK-UP, RUN STEPS, GROUNDING, OF CATCH V2, STRETCH FIT, WALL BALL CLOSE, COMEBACKER MISS V2. CATCHER STICK is also ON, but it does nothing while RECEIVING V3 is off. None of these change a result, but all of them ship unseen unless they are ruled.
4. **You OK'd these, but release still has them OFF** (they need a release flip): ONE SWING, PCI DOT = SOLID, HUD CLEARANCE.
5. **HOT BALLS ONLY** is a rule change you asked for. It is OFF in both builds: FOREMAN 14 turned it off for build #6 because of a failing test. It needs a decision.

## The register

| # | Switch label (as shown) | What it does (plain words, one line) | Area | Made by | Date | Playtest default | Release today | Owner seen? | Owner verdict | Launch value (rec) |
|---|---|---|---|---|---|---|---|---|---|---|
| **PITCHING** | | | | | | | | | | |
| 1 | PITCH INPUT: CLASSIC / HOLD-RELEASE (A/B TEST) | Mound input: classic taps vs a hold-and-release prototype | pitching | ASTRA | ? | CLASSIC | CLASSIC | not yet | | CUT (classic already default) |
| 2 | EMPTY PLATE: BATTER / NO BATTER (TEST) | Bullpen with or without the CPU hitter at the plate | pitching | ASTRA | 13 Dec | BATTER | BATTER | not yet | | CUT (stills aid only) |
| 3 | CONTROLS: V2 (TEST) | Raised mound controls; floating aim not tied to tap timing | pitching | ASTRA | ? | ON | OFF | not yet | | KEEP ON (what you play) |
| 4 | DELIVERY: DRIVE (TEST) | The pitcher's drive off the mound in the delivery | pitching | ASTRA | ? | ON | OFF | not yet | | KEEP ON (what you play) |
| 5 | BALL FLIGHT (TEST) | Cleaner pitch flight: seam roll, clean release, ball seen to the mitt | pitching | ASTRA | 14 Dec | ON | OFF | 15 Dec "improved"; 16 Dec not nasty yet (#64) | | KEEP ON (owner said improved) |
| 6 | PITCH SPIN (TEST) | Pitch-specific spin on the ball in flight (only with BALL FLIGHT) | pitching | ASTRA | 15 Dec | ON | OFF | not yet | | KEEP ON (goes with flight) |
| 7 | LATE BITE TRACE (TEST) | Short streak behind a slider or sweeper as it bites late | pitching | ASTRA | 15 Dec | ON | OFF | not yet | | KEEP ON (sells the break) |
| 8 | COMMAND (TEST) | A Good release lands nearer the aim; the miss grows with the timing error | pitching | ASTRA | 15 Dec | ON | OFF | 16 Dec "maybe a little better" (#204) | | KEEP ON (better than old) |
| 9 | CHANGE SPEEDS (TEST) | CPU hitter is fooled by real arrival-time gaps between pitches (a rules change) | pitching | ASTRA | 15 Dec | ON | OFF | not yet | | KEEP ON (rewards changing speeds) |
| 10 | TRUE GUIDE (TEST) | Aim guide starts at the real release point; lefty pitches mirrored | pitching | ASTRA | 15 Dec | ON | OFF | not yet | | KEEP ON (guide matches ball) |
| 11 | PRIOR LANE (TEST) | Shows the last pitch's lane (only with TRUE GUIDE) | pitching | ASTRA | 15 Dec | ON | OFF | not yet | | KEEP ON (tunneling needs it) |
| 12 | TUNNEL BUZZ (TEST) | Haptic buzz when two pitches really tunnel | pitching | ASTRA | 15 Dec | ON | OFF | not yet | | KEEP ON (cheap good feedback) |
| 13 | TUNNEL V2 (TEST) | Tunnel lane: shared early path, split late (version 2) | pitching | ASTRA | 15 Dec | OFF | OFF | ruled OFF 16 Dec | | CUT (owner ruled OFF) |
| 14 | TUNNEL V3 (TEST) | Tunnel lane, version 3 | pitching | ASTRA | 15 Dec | ON | OFF | 15 Dec "hump and hook"; 16 Dec needs work (#226) | | OWNER PICK (V3 or V4) |
| 15 | TUNNEL V4 (TEST) | Tunnel lane, version 4: straight fastball, late branch | pitching | ASTRA | 15 Dec | ON | OFF | not yet | | OWNER PICK (V3 or V4) |
| 16 | ORIGINAL BREAK (TEST) | Each pitch's break back to its original shape | pitching | ASTRA | 15 Dec | ON | OFF | not yet | | KEEP ON (pending flight pass) |
| 17 | NATURAL AIM (TEST) | Smaller spread on off-center finishes | pitching | ASTRA | 15 Dec | ON | OFF | not yet | | KEEP ON (balance in R124) |
| 18 | JUICE BITE (TEST) | Your Juice pitches snap late | pitching | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (nastier Juice) |
| 19 | LATE BITE (TEST) | Your pitches use the late-bite paths | pitching | FABLE 2 | 16 Dec | ON | OFF | 16 Dec "late bite the same" (#64) | | KEEP ON (your 16 Dec rule) |
| 20 | HUD CLEARANCE (TEST) | Upper HUD and PERFECT fade while the pitch is in flight | pitching | ASTRA | 15 Dec | ON | OFF | OK'd 16 Dec (#34) | | KEEP ON (owner OK'd) |
| 21 | CONTACT VIEW (TEST) | Mound camera view at contact when the CPU hits it | cameras | ASTRA | 15 Dec | ON | OFF | not yet | | KEEP ON (what you play) |
| 22 | CONTACT PAN (TEST) | A pan at contact (only with CONTACT VIEW) | cameras | ASTRA | 15 Dec | OFF | OFF | not yet | | CUT (failed review, off) |
| 23 | STEADY MITT (TEST) | No camera kick on takes and whiffs | pitching | ASTRA | 13 Dec | ON | OFF | not yet | | KEEP ON (cleaner catch) |
| 24 | RECEIVING V2 (TEST) | Catcher's mitt meets the ball, gives and settles | pitching | ASTRA | 13 Dec | ON | OFF | not yet | | KEEP ON (base for V3) |
| 25 | RECEIVING V3 (TEST) | Catcher takes from your 9-spot captures, centered on the target | pitching | ASTRA | 15 Dec | ON | OFF | 16 Dec "better but needs way more work" (#75) | | KEEP ON (better than old) |
| 26 | CATCHER STICK (TEST) | Catcher sticks the receive (works only with V3) | pitching | FABLE 1 | 16 Dec | ON | ON (does nothing without V3) | not yet | | KEEP ON (goes with V3) |
| 27 | COMEBACKER (TEST) | Comebacker staging carries straight through the QTE | pitching | ASTRA | ~14 Dec | ON | OFF | QTE look flagged (#388) | | KEEP ON (smoother QTE) |
| 28 | CPU REAL SWING (TEST) | CPU hitter really loads and swings | pitching | FABLE 1 | 16 Dec | ON | OFF | CPU timing flagged 16 Dec (#31) | | KEEP ON (if seen better) |
| 29 | CPU SWING TIMING (TEST) | CPU swing timed to the pitch | pitching | FABLE 1 | 16 Dec | ON | OFF | CPU timing flagged 16 Dec (#31) | | KEEP ON (if seen better) |
| 30 | MOCAP DELIVERY (TEST) | Pitcher throws the mocap delivery | pitching | FABLE 1 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 31 | FULL STRIDE (TEST) | Full-length stride in the delivery | pitching | FABLE 1 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 32 | ON THE RUBBER (TEST) | Pitcher's back foot stays on the rubber at the set | pitching | FABLE 1 | 16 Dec | ON | OFF | fix for #411; not yet | | KEEP ON (fixes a balk) |
| 33 | SPINE NEUTRAL (TEST) | Takes the spine tilt out of the catching takes | pitching | FABLE 1 | 16 Dec | OFF | OFF | not yet (not seen on a body) | | OFF (unseen on body) |
| **HITTING** | | | | | | | | | | |
| 34 | LATE BITE (AT THE PLATE) (TEST) | CPU's pitches use the late-bite paths when you bat | hitting | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (matches mound side) |
| 35 | JUICE BITE (AT THE PLATE) (TEST) | CPU's Juice pitches snap late when you bat | hitting | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (matches mound side) |
| 36 | ONE SWING (TEST) | One SWING button in place of contact and power | hitting | ASTRA | 15 Dec | ON | OFF | OK'd 16 Dec (#39, #390) | | KEEP ON (owner OK'd) |
| 37 | PCI DOT: SOLID / HOLLOW / TICK / THIN / ORIGINAL (TEST) | Style of the dot in the hitting circle | hitting | ASTRA | 15 Dec | SOLID | ORIGINAL | OK'd solid 16 Dec (#279, #390) | | SOLID (owner OK'd) |
| 38 | PCI FEEL (TEST) | Stronger feel on the hitting circle | hitting | ASTRA? | ? | ON | ON (forced on) | not yet | | KEEP ON (already release-on) |
| 39 | ICON FROM THE HAND (TEST) | Ball icon appears at release and tracks the real break | hitting | FABLE 2 | 16 Dec | ON | OFF | ruled option B (D194), not seen | | KEEP ON (your D194 ruling) |
| 40 | HOMER BUZZ (TEST) | Bigger haptic on a homer | hitting | ? | ? | ON | ON (forced on) | not yet | | KEEP ON (already release-on) |
| **FIELDING** | | | | | | | | | | |
| 41 | BAG RACE (TEST) | Race at first decided by QTE grade, speed, arm and route (a rules change) | fielding | ASTRA | ~14 Dec | ON | OFF | not yet | | KEEP ON (fairer close plays) |
| 42 | GLOVE FIT (TEST) | Glove fitted to each body's palm | fielding | ASTRA | 13 Dec | ON | OFF | 15/16 Dec "better, not done" (#87) | | KEEP ON (better than old) |
| 43 | UPRIGHT AFTER THROW (TEST) | Outfielder stands up after his throw-in, no frozen hips | fielding | FABLE 3 | 16 Dec | ON | ON (no guard) | not yet | | KEEP ON (if seen OK) |
| 44 | FLOW INTO PICK-UP (TEST) | Run blends into the pick-up, no snap | fielding | FABLE 3 | 16 Dec | ON | ON (no guard) | not yet | | KEEP ON (if seen OK) |
| 45 | RUN STEPS (TEST) | Feet planted to the real run speed (no skating) | fielding | FABLE 3 | 16 Dec | ON | ON (no guard) | not yet | | KEEP ON (if seen OK) |
| 46 | GROUNDING (TEST) | Hips over the feet, men stay on the ground | fielding | FABLE 1 | 16 Dec | ON | ON (no guard) | not yet | | KEEP ON (if seen OK) |
| 47 | OF CATCH V2 (TEST) | Outfielders' camped catches use your captures | fielding | FABLE 1 | 16 Dec | ON | ON (no guard) | not yet | | KEEP ON (your captures show) |
| 48 | CAMPED TAKE: AUTO / FIRST / TAKE 2 / TAKE 3 (TEST) | Forces one camped-catch take so you can pick | fielding | FABLE 1 (R117) | 16 Dec | AUTO | AUTO | not yet | | CUT (pick, then remove) |
| 49 | MEET THE CAROM (TEST) | Outfielder meets the wall carom instead of waiting (a rules change) | fielding | FABLE 1 | 16 Dec | ON | ON (no guard) | ruled yes (D190), not seen | | KEEP ON (your D190 ruling) |
| 50 | BACKUP ON A MISSED DIVE (TEST) | Another fielder backs up a missed dive (a rules change: timing only) | fielding | FABLE 1 | 16 Dec | ON | ON (no guard) | OK'd idea 16 Dec, not seen | | KEEP ON (owner OK'd idea) |
| 51 | WALL BALL CLOSE (TEST) | Fielder runs right onto a wall ball, no standing around | fielding | FABLE 1 | 16 Dec | ON | ON (no guard) | not yet | | KEEP ON (if seen OK) |
| 52 | COMEBACKER MISS V2 (TEST) | Missed MAKE THE CATCH: eased knockdown, ball pops off his chest | fielding | FABLE 1 | 16 Dec | ON | ON (no guard) | QTE look flagged (#388) | | KEEP ON (if seen OK) |
| 53 | STRETCH FIT (TEST) | First baseman's stretch timed to the throw | fielding | FABLE 1 | 16 Dec | ON | ON (no guard) | fix for #86; not yet | | KEEP ON (if seen OK) |
| 54 | P COVER (TEST) | Correct cover at second when the pitcher fields it | fielding | FABLE 1 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 55 | GLOVE PICK (TEST) | Picks always go into the glove, never the bare hand | fielding | FABLE 1 | 16 Dec | ON | OFF | not yet | | KEEP ON (your 16 Dec rule) |
| 56 | RUNNING CATCH V3 (TEST) | Running catch, no overhead pose; ball never bent to the glove | fielding | FABLE 1 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 57 | LOST IN LIGHTS V2 (TEST) | Better lost-in-the-lights play for outfielders | fielding | FABLE 1 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 58 | HOT BALLS ONLY (TEST) | A ball eats up an infielder only when it is really hot (a rules change) | fielding | FABLE 1 (OFF by FOREMAN 14) | 16 Dec | OFF | OFF | asked for it; not seen | | OWNER CALL (test fails today) |
| 59 | QTE CATCH V2 (TEST) | MAKE THE CATCH: ball on one straight line into the glove | fielding | FABLE 1 | 16 Dec | ON | OFF | QTE look flagged (#388) | | KEEP ON (if seen OK) |
| **CAMERAS** | | | | | | | | | | |
| 60 | THROW SHOT (TEST) | One still camera on the throw across, ball seen to the bag | cameras | FABLE 4 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 61 | HAND-OFF (TEST) | No cut out of the pitching camera on an infield grounder | cameras | FABLE 4 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 62 | SMOOTH PLAY CAM (TEST) | MAKE THE PLAY without the two camera jumps (#81) | cameras | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 63 | NO PRE-MOVE (TEST) | Trail camera doesn't move before the hit | cameras | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 64 | LIFT HOLDS THE BALL (TEST) | Trail camera keeps the ball framed as it rises | cameras | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 65 | SKIP SYNC (TEST) | After a skip, the runner is on his bag before his celly shows | cameras | FABLE 2 | 16 Dec | ON | ON (no guard) | not yet | | KEEP ON (if seen OK) |
| 66 | BALL RIDE (TEST) | The ball-ride shot on a catch | cameras | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| **SHOWS** | | | | | | | | | | |
| 67 | OVERHEAD HOLD (TEST) | Leaving shot on Earth and Off the Moon holds about a second longer | shows | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 68 | UMPS OUT OF SHOWS (TEST) | Umpires hidden in held homer shots (#53) | shows | FABLE 2 | 16 Dec | ON | ON (no guard) | not yet | | KEEP ON (easy win) |
| 69 | CELLY BEAT (TEST) | 1.5 s beat for the celly in the homer show | shows | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 70 | HOMER PACING (TEST) | Aerial pans to center for the fireworks; rocket waits for the ball | shows | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 71 | WEB OPENER (TEST) | Web build's opener off the bat for special Overdrive homers (#18) | shows | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (fixes #18) |
| 72 | SHOW HORN WAITS (TEST) | Boom, horn and roar wait for the show's own hit (#101) | shows | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (fixes timing) |
| 73 | ORBIT CAM LEVEL (TEST) | Orbit shot's ring held level | shows | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 74 | NO FORCED SATELLITE (TEST) | No placed satellite or saucer until a real pass | shows | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (goes with EARNED) |
| 75 | EARNED SAUCER (TEST) | Saucer parked past right; takes only a ball that really comes by | shows | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 76 | EARNED SATELLITE (TEST) | Satellite in the sky all game; hit only for real | shows | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 77 | EARNED EARTH (TEST) | Earth show only when the ball really heads for Earth | shows | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 78 | EARNED IN ORBIT (TEST) | In Orbit show only past its real distance | shows | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 79 | EARNED APOLLO (TEST) | Apollo show only when really earned | shows | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 80 | EARNED LIGHTS OUT (TEST) | Lights Out show only when the ball really hits a lamp | shows | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (if seen OK) |
| 81 | APEX CUT (TEST) | One cut at the top of the arc (1 homer in 4) | shows | FABLE 2 | 16 Dec | ON | ON (no guard) | not yet | | KEEP ON (variety, #264) |
| 82 | ERUPTION (TEST) | ERUPTION show when an Overdrive homer hits the volcano | shows | FABLE 2 | 16 Dec | ON | ON (no guard) | not yet | | KEEP ON (if seen OK) |
| 83 | LANDING SHOT (TEST) | Side landing shot, redone | shows | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (variety, #264) |
| 84 | SPRAY SHOW (TEST) | Spray-chart shot on an Overdrive homer (1 in 2) | shows | FABLE 2 | 16 Dec | ON | ON (no guard) | not yet | | KEEP ON (variety, #264) |
| 85 | GROUND CAM (TEST) | Ground camera outside the stadium | shows | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (variety, #264) |
| **SOUND** | | | | | | | | | | |
| 86 | CROWD ON DEFENSE (TEST) | Home crowd is on your side when you pitch (R96) | sound | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (if heard OK) |
| 87 | MIX: NEW / OLD (A/B TEST) | Master audio chain, new vs old, for a by-ear A/B | sound | MOTION 2 | 10 Dec | NEW | NEW | not yet | | CUT (launch is NEW) |
| **UI AND LOOK** | | | | | | | | | | |
| 88 | OD TAG UP TOP (TEST) | Overdrive tag moved to the top (#49) | UI | FABLE 2 | 16 Dec | ON | OFF | not yet | | KEEP ON (easy win) |
| 89 | OVERDRIVE RING: CLEAR / ORIGINAL (TEST) | Thinner Overdrive ring with a clear center (batting) | UI | ASTRA | 15 Dec | CLEAR | ORIGINAL | 16 Dec "OD ring still needs work" (#390) | | OWNER CALL (still needs work) |
| 90 | HOME CARD: 1 ELECTRIC / 2 GOLD (A/B TEST) | Look of the Home card | UI | master | 10 Dec | ELECTRIC | ELECTRIC | not yet | | CUT (pick, then remove) |
| 91 | INFIELD DETAIL (TEST) | Clay infield soil vs gray lunar dust | UI (look) | ASTRA | 15 Dec | OFF (gray dust) | **ON (clay)** | not yet | | OFF (match phone, WATCH 1) |
| 92 | TERRAIN V2 (TEST) | Outside ground: no repeat pattern, big craters (R77) | UI (look) | ASTRA | 15 Dec | ON | OFF | field still ugly (#363) | | KEEP ON (better than old) |
| 93 | FIELD: (A/B TEST) | Playing surface: Moon / green / moon-blue / lighter craters / Moon ground | UI (look) | master | 10 Dec | MOON (as was) | MOON | not yet | | CUT (pick, then remove) |
| 94 | LIGHTING: NEW / OLD (A/B TEST) | Tower lamps light the field (look sweep L1 + L3) | UI (look) | master | 10 Dec | OLD | OLD | owner on 15b, 11 Dec (set to OLD) | | CUT (keep OLD) |

**Totals:** 94 rows. In playtest, 82 are ON or set to their new version. Twelve are not: PITCH INPUT, EMPTY PLATE, TUNNEL V2, CONTACT PAN, SPINE NEUTRAL, HOT BALLS ONLY, CAMPED TAKE, MIX, HOME CARD, INFIELD DETAIL, FIELD and LIGHTING. In release today, 20 rows are ON or new: CATCHER STICK, PCI FEEL, HOMER BUZZ, the 11 fielding and camera rows marked "no guard", UMPS OUT OF SHOWS, APEX CUT, ERUPTION, SPRAY SHOW, MIX NEW and INFIELD DETAIL.

**Pause rows that are not on the test list but behave the same way:** LATE SWING COUNTS (ON in playtest, hidden in release but still ON there; see WATCH 2). ZOOM on the mound (OFF in both builds, ruled by D177; a real setting, kept).

## Rig-only debug rows (not for launch; remove or keep hidden)

- WALL THROW (TEST): only in the Unity editor, so a phone never sees it. Made by ASTRA.
- TIMING CHECK (TEST): 20 fastballs with a readout after each swing (review 403, MOTION / master, 9 Dec). Hidden in release.
- HAPTICS TEST (DEV): the haptics test screen (MOTION 2, 10 Dec; "strip before release"). Hidden in release.
- RESTORE TEST DEFAULTS / CONFIRM RESTORE (TEST): resets every saved test choice. Not compiled into release.
- SKIP TO PITCHING: skips straight to the mound (master). Hidden in release.
- SKIP TO END OF ROUND: ends the HR Challenge round where it stands (owner, 10 Dec, "for now"; master, 12 Dec). Hidden in release.

**Not determined:** the made-by date for CONTROLS V2, DELIVERY DRIVE, PITCH INPUT, PCI FEEL and HOMER BUZZ, and who made PCI FEEL and HOMER BUZZ. Their patch notes have no date or author. The "~14 Dec" dates come from the ROI sheet's commit list, not from a note. "Release today" is read from the code; it has not been checked by running a release build.
