# Unity port: status (written by the Unity session at every push)

The owner asked (1 Dec) that the web session always know what the Unity build has. This file is the short answer; the long one, with proof and questions, is `REVIEW_REPLIES.md` in the private `moonshot-unity` repo. Latest on top. Nothing else in this repo is edited from the Unity side except `UNITY_PLAYTEST_QUEUE.md` (Done moves).










## 20 Dec 12:35: FOREMAN 32: builds #28 and #29 (Unity main 2d3dc006)
- #28 (tag U1220.1109): the Astra 27 merge (34 commits) + its free-takes hunks; J47; R231 sky shuffle uses owned skies only; R192 HBP walk to first by outcome (a lost brawl limps too); J46 one call after contact on the mound. Full suite after: 596 pass, 0 fail (9 classes rerun singly).
- Re-signed install of #28 at 12:06 (free signing renewed).
- #29: J42 IF GROUNDER FLOW (TEST row, playtest ON, launch 0): the infielder's one-frame 54 cm jump into the grounder pick-up is gone; D252: he takes the ball square to its path (was 73 degrees side-on) and turns onto the throw by the transfer (shoulder line at the release unchanged). Owner OK'd the before/after.
- #29: J19 CPU GROUNDER PACE (D250, rules, TEST row, playtest ON, launch 0; A CHANGE FROM THE WEB BUILD, whose CPU exit speed is v = 22 + 25 * qq): CPU ground balls come off at least 34 m/s plus 0-4 of luck (median 76 -> 82 mph). Over 400 games per tier the CPU scores 8-18% more and gets 8-16% more hits in 7 of 8 tiers; strikeouts flat. Offset choice pending.

## 18 Dec 15:25: FOREMEN 21-24 catch-up (Unity main 763da9e1; build #22 building)
- FOREMAN 21: J28b EYE HOLD (homer off the batter's eye: camera holds and looks at the hit, owner OK). J26 SS feed measured (already faces 2B). HOMER CAM LEVEL + EYE HOLD ON at launch.
- FOREMAN 22: J27 DP RUNNER (mound half: the hitter is re-paced to the real relay, short of the bag at the out call). Launch-1 rows now really on in release too.
- FOREMAN 23: DP RUNNER ON at launch (clip PASS). J30 FIRST COVER (TEST row, launch 0): on a DP the 1B starts on the mound half, the pitcher covers first.
- FOREMAN 24: J31 DP FORCE (R214, D222; TEST row, launch 0; A CHANGE FROM THE WEB BUILD): on a double play the forced men move up; loaded, the run scores unless the DP is out 3. J32 DP PACE (TEST row): the man from first reaches the peel-off as the feed reaches second. Reels PASS on the mound half; batting half unit tests only.
- J26-CAM PIVOT SWING: row landed OFF; the event play uses another camera. Owner: his glitch was on a ball deep in the hole toward 3B. Open.
- FLAG IT (pause row, playtest only) landed. Build #22 carries all of the above; phone still #21 until it installs.

## 18 Dec 12:55: FOREMAN 20: items 1-2, hand-over (Unity main 4f748699)
- kit_fix landed (kit_lint 96 -> 4). M1 mocap checker + glove read: throwing hand in glove 0.0 cm; glove-hand fingers out of the glove 3.8 / 4.2 cm (J2).
- J28 HOMER CAM LEVEL (TEST row, playtest ON, release OFF; owner OK'd the clip): after a no-doubter lands on the Moon the trail cam levels, eased .6 s.
- Owner's J28 case is the batter's eye: the chase camera sits on the CF grass ~2 s after an eye hit. Open, next Foreman.
- J26 DP feed facing: row landed OFF, not proved. Phone still #21.

## 18 Dec 12:20: FOREMAN 20: queue item 0 (Unity main 5c2d7a83)
- HittingTests ran alone: 27/28; NoStringOnAnyScreen_SaysOD caught the test row "OD TAG UP TOP", renamed "OVERDRIVE TAG UP TOP". Now 28/28.
- WallBallPickupTests.FlatOutOnceItIsPastHim re-baselined to R56 (BackupOnMiss, f0932f38): R56 off gives 2490 = 2490; missed-dive backup plays counted apart (98 / 116). Pass.
- No game change. Phone still #21.

## 16 Dec 15:49: FABLE 2 (shows lane): bat round light seen, calls-clear patch

- BAT ROUND LIGHT (R172, test row): every bat skin lit as a round barrel. Seen in the editor on all 20 skins, on vs off: none broke; MOLTEN, NEBULA, ECLIPSE, WORMHOLE lose a white wash. Handed to the foreman for the next build with the gem sparkle levers (two numbers, no look change). Not seen: a swing, sideways, the phone.
- CALLS CLEAR (R177, new test row, patch only): on the mound half the read-out line (TOO LATE / HUNG IT) steps off every player and the ball while a ball is in play. Compiles; NOT seen in the game yet. Only that one line moves; the big call and the batting half's calls are untouched.

## 16 Dec 13:45: FABLE 2 (shows lane): zone ball 3-way, ruby v3, CROWN JEWEL (patches)

- zone_ball_3way (R171, in build #10): row ZONE BALL OLD / SOONER / MOVING + ZONE RING LATE. SOONER (test default) = the one fixed spot shown from release; release build = OLD (the web build's 22% / 42%). A CHANGE FROM THE WEB BUILD only in test builds. No rules file touched; the ring lands on the target 0.000 ms from the PERFECT center in every mode (numbers in the private repo). Not seen in the game by me.
- gem_bats_3_ruby (R169 v3, patch only, not landed): the ruby bat cut all over as one stone; a bat-only plate sheen. Shader not compiled, not seen.
- gem_bats_3_ruby_crown (R173, patch only, not landed): CROWN JEWEL, a new EPIC bat skin at ladder level 19 (the ruby pass-2 inlay as its own bat). Not seen.

## 16 Dec 13:10: FABLE 2 (shows lane): patches waiting on the Foreman (Unity main ed7d898f)

- **gem_bats_2_ruby** (R169, GEM BATS PASS 2, the hero): the RUBY as real set stones (a spiral of round brilliants on a gold rail into a big stone in a halo, a crown collar of step-cut stones, an end-cap stone, a star ruby in the knob) on a cherry-lacquered bat. NEW ROW GEM BATS 2 (test builds ON, release OFF = today's ruby). Code compiles off the editor; the shader is NOT compiled and NOT seen in the game yet (editor slot today).
- Also pushed since the last block: earned_saucer v2 (the saucer parks 14 degrees right of center, where 6.6% of Overdrive homers pass within 16 m), no_pre_move (rows NO PRE-MOVE, LIFT HOLDS THE BALL), skip_sync (row SKIP SYNC), smooth_play_cam (row SMOOTH PLAY CAM). None seen in the game by this lane.
- A change from the web build: none in the rules. Looks only.

## 16 Dec 10:05, FABLE 2: five more patches at Foreman 14 (none seen in the editor; each behind its own TEST row)

- ball_ride (R142 piece 1): before MAKE THE CATCH the camera rides the liner's real flight at the fielder (about .55 s of slow motion, until the ball is 5 m from the glove), then the event as before. A CHANGE FROM THE WEB BUILD (it cuts about .1 s off the bat, no slow motion). Off in release.
- overhead_hold: the from-above leaving shot runs 1 s longer on EARTH / IN ORBIT; the show is no longer.
- easy_wins_1: base umpires hidden during Overdrive show shots; the PITCHER / OVERDRIVE ACTIVE tag stays in its top band, off the pitcher (A CHANGE FROM THE WEB BUILD: its tag sits over him).
- earned_sat: the satellite hangs in the sky all game (430 m out, about 250 m up, drifting after each ball in play); SPACE JUNK only when a 1,200 ft+ Overdrive homer leaves the bat within 5 degrees of it. A CHANGE FROM THE WEB BUILD (rolled and placed there). Off in release.
- earned_saucer: the saucer is parked past right field all game (230 m out); FIRST CONTACT only when an Overdrive homer's real flight passes within 16 m of its beam's foot. A CHANGE FROM THE WEB BUILD. Off in release.
- Apply order after no_forced_sat: ball_ride, overhead_hold, easy_wins_1, earned_sat, earned_saucer.

## 16 Dec 09:45, FABLE 2: six more show patches at Foreman 14 (none seen in the editor; each behind its own TEST row)

- earned_shows_2: EARTH only when hit within 5 degrees of the real Earth (no sky turn); IN ORBIT only at 1,739 ft and up. RULES CHANGE behind rows, off in release.
- show_polish: the homer horn / roar wait for the show's own hit on EARTH / ORBIT / SATELLITE / SAUCER; IN ORBIT ring seen from 12 degrees.
- od_openers_2 (replaces od_openers): the web build's ball-driven opener off the bat is the default on special Overdrive homers; the behind-the-batter shot is off.
- homer_pacing: overhead shots up to .7 s sooner, no pan off the landing, the rocket after the ball is down.
- celly_beat: no-doubter hitter beat 1.5 s with the celebration from .3 s (was .9 / 1.25); never in the HR Challenge. Off in release.
- no_forced_sat: the placed satellite / saucer shows are out of the roll until they make a real pass. A CHANGE FROM THE WEB BUILD (its shows are all rolled and placed); owner's rule of 16 Dec: shows are earned by the real flight.
- Apply order after eruption, apex_cut, earned_shows, crowd_defense, icon_from_hand: earned_shows_2, show_polish, od_openers_2, homer_pacing, celly_beat, no_forced_sat.

## 16 Dec 09:28, FABLE 2: apex_cut, earned_shows part 1, crowd_defense, icon_from_hand waiting on Foreman 14 (none seen or heard in the editor)

- apex_cut v1 (0413d265, R122): one cut at the top of the arc to the side view on about 1 in 4 ordinary homers; row APEX CUT (TEST).
- earned_shows v1 (e71183d4): A RULES CHANGE behind two test rows, off in release: APOLLO is never aimed (fires when the real Overdrive flight lands on the site); LIGHTS OUT only on a real lamp-head strike (.61% of Overdrive homers). UNITY_FIRST row owed by Design. EARTH / IN ORBIT / SATELLITE / SAUCER not yet.
- crowd_defense v1 (ca30c4c4, R96): the home crowd pulls for the pitcher; existing sounds only; row CROWD ON DEFENSE (TEST). Not in the web build.
- icon_from_hand v1 (01f8f76c, owner option B): the hitting ball icon appears at release and tracks to the true spot by the decision point; row ICON FROM THE HAND (TEST). A change from the web build (its icon appears at 22% on the final spot).
- Apply order: eruption, apex_cut, earned_shows, crowd_defense, icon_from_hand.

## 16 Dec 09:01, FABLE 2 (shows lane): four more camera / show patches waiting on the Foreman, none seen in the editor

- spray_show v1 (0b36cfbf, R153 step 2): the HR Challenge chart's high camera live on an Overdrive homer that lands outside, arc in blue fire; row SPRAY SHOW (TEST).
- landing_side v1 (c8fb72e0, R122): the side landing shot the owner took out on 10 Dec, redone (the held s12h ported); row LANDING SHOT (TEST).
- eruption v1 (3012a919, R156): an Overdrive homer that really strikes the volcano wakes it (rumble, blast, fire column, bombs, smoke, wide camera, call ERUPTION!); row ERUPTION (TEST). Not in the web build. Built blind.
- Apply order: ground_cam, spray_show, landing_side, eruption. All rows ON in test builds, off in release.

## 16 Dec 08:37, FABLE 2 (shows lane): patches waiting on the Foreman, none seen in the editor

- tunnel view page for the v2 pitch paths (836d6cb8): gap from the fastball at the hitter's decision point per pitch; a model.
- juice_bite v1 (2d2b1b2e): Juice pitch paths, the trick held back out of the hand and peaking three quarters of the way in; rows JUICE BITE (mound / at the plate), ON in test builds. Same hand, spot and time to the plate. A change from the web build's Juice shapes behind a test row.
- ground_cam v1 (3065cad9, R153 step 1): a camera on the ground outside the stadium for homers that land out there; row GROUND CAM (TEST). Picture only. Whether the back of the stadium is fit to show is not known yet.
- Release point: the path already starts at the rig's hand on the release frame; Fable 1's mocap delivery v4 now does the same for the filmed arm (no ease). Open question to Design: the hand's extension is about a meter short of a real one on both clips.

## 16 Dec 08:15: FABLE 2, pitch paths (late_bite v2 patch + target pages; awaiting the Foreman)

- Pushed to the Unity repo (42be83eb): `Proof/pitching/paths_target/` (target pages v1 and v2 with numbers) and `Handover/patches/late_bite.*`.
- Two pause test rows, both OFF by default (OFF = the web formula): LATE BITE (your pitches on the mound) and LATE BITE (AT THE PLATE) (the CPU's pitches). ON = one smooth path that snaps later; slider, cutter and splitter leave nearer the zone; the four-seam rides more. Same landing spot and same time to the plate.
- Checked off the editor: compile clean, 4 new tests and the plate-crossing tests pass. NOT seen in the game. Break-size changes sit behind the rows: the owner's call.

## 16 Dec 07:36: FABLE 2, hit_cam_low for the Foreman (Unity 204af26f)

- **hit_cam_low** (D154 part 1): a sixth batting camera, LOW (TEST): dead center, 1.15 m up, 4.7 m behind the plate, so the whole batter is in an upright picture. Test builds only (a release build's CAMERA row stops at FAR). The default stays STRIKE ZONE (center, 1.3 m up, 2.9 m back), the web build's own; the aim and the zone are untouched.
- The rig compiles off the editor; no frame seen; no target frame yet; not in a build.

## 16 Dec 07:30: FABLE 2 (shows), aerial_beats for the Foreman (Unity d5833292)

- **aerial_beats** (R161, owner's playtest note: the overhead homer shots feel rushed): the views from the air keep the ball, then its landing spot, in the picture (no pan to center field while it flies; the above-the-ball view no longer lifts its eye to center after the landing); they come up 1.7 s before the wall (the web build's 1.15); the rocket leaves its pad just after the ball is down and no view turns to it sooner. A CHANGE FROM THE WEB BUILD (its views go to their fixed aims). One switch; shot lengths unchanged.
- The rig compiles off the editor; no test covers it; no frame seen; not in a build yet.

## 16 Dec 07:25: FABLE 2 (shows), two patches for the Foreman (Unity 5c503b7b, 8a1e2976)

- **od_openers** (R86 step 1): the web build's chase off the bat as a third opener for the special Overdrive homers (the batting camera pushing out after the ball on its own line, the web's numbers); three openers, never the same twice running, the front shot on the hitter only on a no-doubter; from behind the aim now follows the ball on every show (no dead air before the cut); the satellite and the ship stay out of the opener.
- **trail_plan** (R104, the trail cam's pan up over objects): three causes found and planned along the known flight: the late climb over the seats and halo board, the heading set level on one frame before the ball's first hit, and a shallow skip that was never counted as a hit. Worst one-frame change of aim into the first hit: up to 60 degrees before, about 2 after (off the editor). A CHANGE FROM THE WEB BUILD: the 58 m climb over the center scoreboard is off by default (it looks almost straight down on every homer to center); a switch puts it back.
- Compiled and tested off the editor only; no frame seen; not in a build yet. Still owed on R104: fading thin objects near the lens.

## 11 Dec 17:13: OD SHOWS, two more patches for the Foreman (Unity e2cd6768, a5fdc410)

- **od_trail_only** (owner: a special Overdrive homer wears the blue fire and ONLY the blue fire): no equipped homer trail and no mastery layer on any homer whose call is an Overdrive show, whatever swing hit it; ordinary homers keep their equipped trail. A rules-side test lists the cases.
- **moon_base_kit** (owner GO: the outside of the stadium as a Moon base; SHOWS 12 places the pieces): code-built light masts, cable pylons and cables, habitat clusters joined by tubes, a comm antenna, pad beacons, a hangar and a rover garage. Two shared materials, no colliders, no hit boxes, no new shader; a sample base is about 11,500 triangles.
- LIGHTS OUT (owner on an editor run: white trail off the bat, then an "angle up"): read in code, a fix (od_lamp_3: blue trail core, an eased hold camera, the line at the swing's real exit speed with the arrival kept between 1.6 and 3.0 s) is with a second OD SHOWS session. A CHANGE FROM THE WEB BUILD when it lands (its line speed is fixed).
- Compiled and tested off the editor only; no frame seen; not in a build yet.

## 11 Dec 15:22: OD SHOWS, two more patches for the Foreman (Unity 8fca70e4, 1f87a041)

- **lava_splash** (owner's lava rule: the effect and sound whenever a ball lands in lava; after SHOWS 12's volcano_rock): one list of every lava surface (pit, basin, Cove; the volcano's rivers by the rig's hook); a real touch of a volcano lava river gets a small geyser and a glow ring on top of its steam and lava_hit; the Cove's splash no longer homer-only. The crater cannot be reached by any real ball (measured). A CHANGE FROM THE WEB BUILD (the web has no volcano rivers).
- **od_orbit_2** (ORBIT): the lap goes round the Moon's equator like a ring, the far half behind the Moon; the trail 2.6x thicker and longer, the ball's head unchanged; the Moon 64 x 128. A CHANGE FROM THE WEB BUILD (its orbit is seen face-on).
- Compiled and tested off the editor only; no frame seen; not in a build yet.

## 11 Dec 14:35: OD SHOWS, three more patches for the Foreman (Unity f4630766, 9bb49396, bc7c29e1)

- **od_alien_3** (FIRST CONTACT): the no-doubter beat on the hitter first when the rules roll one, then a rising shot from behind and just over the ball's line with the ship small and high ahead from the first frame.
- **one_body** (owner's bug: the batter in the box swinging AND running up the line): in a line show's first beat the man in the box is the only one of him; from the cut on the box is empty and he is the runner. Rules untouched. The same double on ordinary cameras is flagged for SHOWS 12.
- **od_lamp_2** (LIGHTS OUT): the bank the ball is flying at burns steady until the hit (the homer flicker stays everywhere else; no lasers / light show start early); slow motion for the last meters, a far bigger hit; the lamp shot from a side angle (33 degrees sideways, 19 upright). A CHANGE FROM THE WEB BUILD only in size of the hit and the lens.
- Compiled and tested off the editor only; no frame seen; not in a build yet.

## 11 Dec 13:40: OD SHOWS, od_cove for the Foreman: the seven-show job is all in patches

- od_cove: MELTDOWN, a homer into the Cove's lava: the web's geyser (70 + 30 grains with their upward push; Unity threw 40 + 18 evenly all ways) plus a column, the lava lighting up at the spot for 1.6 s, a short shake. Camera, sound and rules untouched. NOT done here: the web's zap (the owner's own lava sound has that frame) and the count painted on the Cove's wall (COVE.paint / mm_cove).
- Waiting for the Foreman: od_junk_2, od_alien_launch, od_alien_2, od_apollo, od_cove. Applied together off the editor in two orders: compiles, 16 of 16 tests. Not seen: any frame of them.

## 11 Dec 13:36: OD SHOWS, three more patches for the Foreman (Unity f5f44170, 0492e576, bdcfd3af)

- od_alien_launch + od_alien_2: FIRST CONTACT (the saucer) in clean beats: the hold, the leaving shot, one STILL beam shot (the old swinging first camera and the panning approach are gone), the lock (the ball hangs .45 s at the beam's foot, it was .2 s), the abduction, the getaway. The ball's line and the rules clocks are unchanged; the saucer is on the ball's own line (tested left-field line to right-field line).
- od_apollo: THE EAGLE HAS LANDED's picture: a hard cut to a still lens at the site, the web's apoLand beat plus a dust ring, the flag shaking; the flag moved out of the lander model.
- Proved off the editor: compiles, the four waiting patches together pass 16 of 16. Not seen: any frame.

## 11 Dec 13:34: SHOWS 12 contact_spin + plate_marker (Unity a961e112, two patches for the Foreman, in that order)

- contact_spin: hook and slice from where the PCI met the ball side to side (no dice), pull with backspin down the line, a big bat's topspin can leave, HOOKED IT / SLICED IT words. ONE switch (BattedBall.ContactSpin, on); OFF = the web build's game to the bit (rolled slice back; hash test). 24,000 seeded swings: homers +0.1%, pull-line homers 5.9% to 7.6% of homers, hooks 27% of pulled squared-up flies. Topspin homers only for the strongest bats so far (5 of 435); slice share down (561 vs 1,186).
- plate_marker: one frame of every pitch drawn at the plate on the marker's spot (the flight untouched; the gap at the plate 0.000 cm over 3,840 pitches); the marker on a dirt ball's real crossing; the ball inside the ring a real ball x the tier (ROOKIE 1.6, PRO 1.3, ALL-STAR+ 1.0, never smaller; first game ROOKIE's); the PERFECT band drawn over the ball; timing untouched. One switch (plateFrame); off = today.
- Proved off the editor: compiles (and release), new tests pass; full suite = main's failures plus two existing edges a reshuffled sample exposed (noted). Not seen: any frame, the HR Challenge run, motion, the phone.

## 11 Dec 13:13: OD SHOWS, five patches for the Foreman (Unity c78044c7 to c3d7af8a)

- od_lamp second cut (c78044c7): kit lines wait for "[ball]"; no code change.
- od_trail (d0594868): the blue fire trail on every special Overdrive homer in every shot (the four line shows drew a thin white one); no glow on the ball.
- apollo_call (7774063c): THE EAGLE HAS LANDED / "<feet> FT · TRANQUILITY BASE" called at an Apollo homer's first touchdown, only on a real one; a rig switch for the kit.
- od_feet (4fe5fe35): the distance pill read 0 FT once a show's ball was gone (it measured the parked ball); an Apollo homer's recorded distance is the measured plate-to-touchdown distance (it was the ricochet's when it met the lander: a rules-side change of a few feet).
- od_junk_2 (c3d7af8a): the satellite 42 m (was 93) and a third of the picture; the hit its own beat before the break; the pink in the model's picture recolored in a start-up copy; ORBIT's Moon turned so no pole faces the lens.
- Proved off the editor: compiles, tests pass. Seen: the Foreman's 15f-a stills only. Not seen: any frame of these five.

## 11 Dec 12:38: OD SHOWS od_lamp (Unity 80d32863, a patch for the Foreman; 5 of 7) and od_earth second cut (ccb1f09f)

- LIGHTS OUT in three parts: the leaving shot; the lamps in the middle of the picture with the ball coming in under the lens, held through the smash (it used to cut to the wide before the hit, and the ball swelled past the old lens); then the wide, the park going dark one tower at a time. Length, rules and the ball's line unchanged.
- od_earth second cut: the sky's turn for EARTH waits for the cut out of the box, so it is never seen in the held batting shot.
- Proved off the editor: compiles, 10 of 10 tests. Not seen: any frame, motion, the phone.

## 11 Dec 12:29: OD SHOWS od_earth (Unity 7a636ba2, a patch for the Foreman; 4 of 7, after od_launch, od_orbit, od_junk)

- NEXT STOP: EARTH now has an arrival (owner, 11 Dec: the ball disappears into a star twinkle with the glint sound). The last shot is a still lens by the plate with the Earth in the middle of the picture; at 3.7 s the ball is gone and a four-point star flares and fades on the Earth (.5 s, never a bigger ball). The glint sound is wired by name (od_earth_glint_1), silent until the sound lane's file lands. Show length, rules and the ball's line unchanged.
- Proved off the editor: compiles, 9 of 9 tests. Not seen: any frame, the star's look, sound, the phone.

## 11 Dec 12:24: OD SHOWS od_junk (Unity 7e57b1e9, a patch for the Foreman; 3 of 7, after od_launch and od_orbit)

- SPACE JUNK: one shot from under the ball's line looking up at the satellite (56 to 60% of the width upright, sky behind), held through the hit with no cut. The satellite is hit in its middle and breaks into the bus and two wings that drift apart tumbling (the web's breakup); nothing is knocked through the lens. Same length as the web (5.8 s).
- Proved off the editor: compiles, 8 of 8 tests. Not seen: any frame, the model's cut into three, motion, the phone.

## 11 Dec 12:16: OD SHOWS od_orbit (Unity d6bf7c3b, a patch for the Foreman; 2 of 7, after od_launch b2a2823f)

- YOU HIT IT INTO ORBIT! goes once round the Moon again (the web's payoff; 4.6 s, the show 7.6 s in all). The small Moon now hangs high in the sky and the lens looks up at it: the ball, its blue ribbon and the whole Moon are in every frame under the call, and nothing in the park is hidden for the shot (the cause of the empty frame, phone_232).
- od_launch has a second cut (b2a2823f): no far-ball glow in ORBIT's hold or leaving shot.
- Proved off the editor: compiles, 7 of 7 tests in 3 s. Not seen: any frame, the Moon's look, motion, the phone.

## 11 Dec 12:05: OD SHOWS od_launch (Unity b3afe19f, a patch for the Foreman; 1 of 7)

- Every Overdrive show (ORBIT, EARTH, SPACE JUNK, FIRST CONTACT, LIGHTS OUT): the batting camera holds 1.1 s off the bat like the web build, its aim turning only enough to keep the ball in the picture under the call (upright and sideways, from the contact frame). Then a new leaving shot: 26 m ahead of the ball looking back, the park falling away under it. One ball size across the cuts (no wider lens, never nearer than 22 m).
- Proved off the editor: compiles (Core, Sandbox, tests), 6 of 6 tests in 3 s. The ball's path is not touched.
- Not seen: any frame, motion, the phone. Each show's payoff is still the old one: ORBIT, SPACE JUNK, EARTH, LIGHTS OUT, APOLLO, COVE follow as their own patches.

## 11 Dec 09:10: SHOWS 12 sky_presets_3to6 (Unity 8faf94ed, a patch for the Foreman)

- Skies 3-6 built: METEOR SHOWER, LUNAR DAY, NEBULA NIGHT, SUNSET. A sun, a nebula and meteors are added to the sky shader, each off unless a sky uses it; no light or texture added. All six skies are in the rotation and can be locked.
- Q85 = keep: the air props stay at about one meeting in 22 games.
- Not seen: any still. The shader is not compiled off the editor.

## 11 Dec 09:05: SHOWS 12, three patches for the Foreman (Unity d2aa9833, c6240ed8; stands_mass f8ee2dab)

- stands_test_fast: the stands test that hung the editor's suite runs in 5.4 s off the editor (messages built only on a failure); its skip tag removed. Foreman 7 applied it.
- stands_mass (owner D138): a solid block under each upper deck, seen when the spray chart cuts the stands away. Picture only. Foreman 7 applied it.
- air_props_hit (Q84 = C): the air props can be hit. On a no-doubter the prop eases onto the ball's real path; the flight is untouched up to the touch. About one in 22 games. UNITY_FIRST row; Q85 open on the rate. Patch only: not yet in a build, no stills.

## 10 Dec 20:21: HITTING pci_walkup_hidden (Unity 4eabb2db, owner bug for 11 Dec)

- The oval over the CPU hitter's NOW BATTING walk-up was the start-up warm-up's timing circle + target ball. They were never put away when a game opened on the mound.
- Patch for Foreman 6:
  - the warm-up puts them away on the mound;
  - the batting marks are hidden every mound frame;
  - one rule for when they show;
  - an edit-mode test, and kit lines for both halves.
- Not seen in the editor yet.

## 10 Dec, CAMPAIGN 9: player card levels, data only (patch for build 16)

- Card levels (cp17): Core + tests, patch in the Unity repo's Handover/patches, checked off-editor on cp10 to cp17. The card still draws 3 badges until the owner OKs the mock.

## 10 Dec, CAMPAIGN 9: collection book + mastery (patches for build 16)

- The collection book (cp15) and bat / trail mastery (cp16): Core + tests + rig hooks, patches in the Unity repo's Handover/patches, checked off-editor on the stack cp10 to cp16. Not seen in the editor; the screens are SCREENS 5's, the shader steps and book reward looks COSMETICS'.

## 10 Dec, CAMPAIGN 9: progression structure, pieces 1-3 (patches for build 15)

- Challenges (cp12), trophy steps (cp13, v3 no emoji), the title picker (cp14): Core + tests + rig hooks, patches in the Unity repo's Handover/patches. Checked off-editor together with the level patches cp10 + cp11. Not seen in the editor; the screens are SCREENS 5's.

## 10 Dec 16:09: HITTING D135 (d1) d135d_tier_rewards (4e1df464, queue h4)

- Game XP is x1.0 at ROOKIE and PRO, rising to x2.0 at UNIVERSAL, shown on the payout as its own line.
- New UNIVERSAL trophy.
- The whole D135 stack h1..h4 applies on abb093d9.
- The first-win unlocks wait on a design pick (COSMETICS' Locker).

## 10 Dec 16:04: HITTING D135 (c) d135c_cpu_fielders + optional (e) d135e_perfect_nudge (c92c97cb, queue h3 / h5)

- (c): their fielders' pace +4..+20% from ALL-STAR up. Skilled hits per 10 PA at UNIVERSAL: 4.64 -> 3.70. HR unchanged. ROOKIE and PRO identical.
- (e), optional: PERFECT ALL-STAR 18, LEGEND to GALACTIC 17 ms. Skilled PERFECT % / HR per 10 PA:
  - ALL-STAR 35.2 / .92
  - LEGEND 30.5 / .80
  - MOONSHOT 25.4 / .62
  - the one-frame floor stops the rest.

## 10 Dec 15:51: HITTING D135 (b) d135b_cpu_pitcher (09fa2ceb, queue h2, with h1 in build 15)

- The CPU paints the edges, throws two-strike chase pitches (MOONSHOT up), and throws more Juice up the tiers. ROOKIE and PRO are identical to today.
- Skilled sim (FEEL), (a)+(b) vs the target, PERFECT % / HR per 10 PA:
  - ALL-STAR 37.9 / .99 (target 33 / .85)
  - MOONSHOT 27.2 / .66 (22 / .6)
  - UNIVERSAL 9.8 / .39 (10 / .3)

## 10 Dec, 15:50: CAMPAIGN 9 pushed 09fa2ceb (ladder_to_50, queue cp11, build 15)
- The XP ladder goes from 30 to 50, with COSMETICS 1's rewards, two new titles and a 41-50 climb. Level 50 at about 2.9 months for a regular player. LadderToFiftyTests 5, off the editor. Not seen in the rig or on the phone.

## 10 Dec, 14:34: CAMPAIGN 9 pushed 5eb677bb (early_levels, queue cp10, build 14)
- The early levels come fast: level 2 at 50 XP, 3 at 350, 4 at 1,000, 5 at 1,650, 6 at 2,350; later levels cost what they did. A median new player (260 XP a game, sim with the 7-run rule) reaches level 2 / 3 / 4 / 5 / 6 after games 1 / 2 / 4 / 7 / 10 (was 1 / 3 / 6 / 10 / 15). No new items: the existing ladder.
- EarlyLevelsTests 4 off the editor (includes RESET PROFILE starting the curve fresh). Not seen on the phone.

## 10 Dec 14:29: HITTING D135 (a) d135a_timing_floors (213a8d02, queue h1)

- Owner D135 = YES. From ALL-STAR up, PERFECT is 21..17 ms each side, squared up is 2.64..1.11 cm, and the ring is x.88...52, with one-frame / two-frame floors after the ramp.
- ROOKIE and PRO are identical swing for swing (sim digests over 3,000 PA match).
- Skilled sim, PERFECT % today -> (a): UNIVERSAL .2 -> 18.6, MOONSHOT 5.4 -> 30.8. HR/10 PA goes .28 -> .51 at UNIVERSAL.
- Parts (b), (c) and (d) bring the step back from the pitcher, the fielders and the rewards.

## 10 Dec, 14:24: CAMPAIGN 9 pushed 16df40a0 (run_rule_7, queue cp9, build 14; cp8 parked)
- Owner re-ruled D136: THE 7-RUN RULE (a Lunar League rule) instead of limiting Overdrive; LOCKED IN unchanged. Every run on the play that gets there counts; the walk-off wins; rolled and pitched Kraken halves stop at 7 too; off in modes, Gauntlet, Daily.
- Sim as built (60 Exhibition games, PRO, cp7 on): skilled half 123 s / 6.4 runs, 73% of halves end on the rule; average 116 s / 5.2 runs, 50%. Never over 5 min.
- RunRuleTests 5 + PaceTests 3 off the editor; not seen in the rig or on the phone yet (scenario run_rule_slam for the Foreman).

## 10 Dec, 13:54: CAMPAIGN 9 pushed 491ec636 (d136_lockedin_once, queue cp8, build 14)
- Owner D136: LOCKED IN lends Overdrive once a half, then the Juice meter only (a patch for the Foreman on top of cp7). Words now say ONCE AN INNING.
- Sim as built (60 Exhibition games, PRO): skilled half 228 s mean / p90 367 / 11.8 runs (today 493 s / 23 runs); average 154 s / 6.7 runs.
- Tests off the editor: LockedInOnceTests 2, PaceTests 3, neighbors green. Not seen in the rig or on the phone yet; 2 scenario lines for the Foreman's stills.

## 10 Dec 08:39: ONLINE online_hrc_boards (9caf27a1, queue on11, after cp6)

- A second HR Challenge leaderboard. HR CHALLENGE (the escalating style; new Game Center id mm.hrc.points) sits beside CLASSIC (the old board keeps mm.derby.points), each reading its own best. League minis are on neither.
- Five chips fit one row: 0.90 upright, full size sideways.
- 24 tests pass in the .NET runner. Stills are owed.

## 10 Dec 08:29: PITCHING pitching_steal_test_speed (baeee8d0, queue pi3, test only)

- The CpuSteals test went 103 -> 272 s. Two causes:
  - 200 -> 272 s: build 12's middle-middle default. The test never aims, so it threw meatballs: +33% ticks.
  - 103 -> 200 s: the Mac deep in swap. The duel's cost per tick is flat since 8 Dec on .NET and on Mono.
- The patch aims at the knees and plays 40 games, not 120. It has not been run in the editor.

## 10 Dec 08:15: HITTING analysis, difficulty curve (32a9d114, no game code)

- `Proof/hitting/difficulty_dec10/ANALYSIS.md` in moonshot-unity: since 7 Dec only D103 and D107 changed outcomes. A sim of the real loop and CPU pitcher, with a hitter at the owner's timing check, finds before vs now the same or better at every tier. The walls are old: PERFECT under one 60 Hz frame from LEGEND up, and a squared-up aim of 2 to 7 mm at the top. A proposal (floors and new levers) went to the dispatcher.

## 10 Dec 07:58: SCREENS (owner TOP PRIORITY, via the ONLINE lane): screens_home_card_headline (main 9b4f5c4a, queue 13a, build 13)
- Home's progress card is now the headline: two looks (1 ELECTRIC blue-violet, 2 GOLD gold-orange) with glow and rim light; the owner flips them in test builds from the pause row HOME CARD (A/B TEST). One-line big headline, a pulsing CONTINUE / PLAY chip, a thicker ring whose XP fills as Home opens, the RewardTease coin on the ring, a bigger flame, a LEVEL UP page ("1 GAME TO LEVEL 6"). The carousel is untouched.
- Proof so far: drawings over his phone_236.jpg (Proof/ui_v1/home_card), not game stills; the Foreman's 3 scenario lines owe the real ones.

## 10 Dec 07:18: PITCHING (via the ONLINE lane): two patches for the Foreman (main 2f35eaf7, b9a915dd)
- pitching_skip_third_out (queue pi1, bug, owner): FULL GAME + SKIP TO PITCHING kept pitching with fresh outs in the same inning. New HittingLoop.SkipToMound ends his half at the plate and starts the Krakens' half, so their third out ends it like any pitched half (MIDDLE n, next Comet). +5 tests. SKIP TO PITCHING stays (made correct, not removed).
- pitching_middle_default (queue pi2, owner rules change): every pitch's default aim is MIDDLE-MIDDLE; the break still shapes the path. Sweep (2,000 per type per aim): middle 12.0 HR per 100 pitches vs 2.0 on a corner, 1.0 corners mixed; mixing pitches without aiming 10.2. UNITY_FIRST row added. No retune.
- Not seen in play mode (no editor turn): the Foreman's stills owed.

## 10 Dec, 08:35: CAMPAIGN 9 pushed f23a3b8d (pace analysis + challenge_rules)
- Pace sim (real loop + CPU pitching, two hitter profiles): Exhibition at PRO, a skilled half is 22 runs / 14 HR / 7.8 min on average (53% over 5 min); 95% of runs come off Juice or Overdrive swings. Options: A (short repeat shows + walk-ups) -36%; B (bears down earlier) no gain; C (6-run cap) halves end by about 2 min. Proof/pace/.
- challenge_rules: patch + note for the Foreman (queue cp6): ChallengeRules + presets, the escalation at 10/20/30, CLASSIC as a setup-chip style. Not seen in the rig yet.

## 10 Dec, 07:35: CAMPAIGN 9: XENON gets a new body (Unity 6b68cd35; a patch for the Foreman, build 12/13; NOT in the game yet)

- `xenon_body_borg13` (queue cp5): XENON wears BORG 13 (the Borgz arm STATIC's body: white and royal-blue armor, the most athletic build in the imports, blue to go with his SAPPHIRE bat); his portrait is that body's render. Every imported body is already worn, so he shares it with STATIC (they meet only when the Comets face the Borgz and STATIC pitches).
- Proved: the Sandbox compiles; a pick still (Proof/xenon_body). NOT seen: XENON in the rig (grip, walk-up, celebrations, field and bases): the Foreman's checks are in the note.

## 10 Dec, 07:01: CAMPAIGN 9: RAIN DELAY and HR Challenge Juice EARN IT behind flags (Unity b22ff4ff; a patch for the Foreman; NOT in the game yet)

- `campaign_rain_juice` (queue cp4): two new feature flags, ON in his test builds and OFF in release until he rules. D133 RAIN DELAY: start 1, hold 2, one each 7-day milestone, spent by itself on a missed day; every streak word follows. D120 EARN IT: Challenge starts on 1 bar, a homer half a bar, a PERFECT homer a bar, one Overdrive swing, base hits and Overdrive homers earn nothing. Two UNITY_FIRST rows.
- Proved off-editor: RainDelayTests 4/4, ChallengeJuiceTests 5/5 (one plays a real Challenge through the loop), the old streak / gift / flag / Derby tests pass, the whole Sandbox compiles. NOT seen: the game, the streak page, the meter on screen, the phone.

## 10 Dec, 06:53: CAMPAIGN 9: the MOON PHASE pick plays (Unity fa1f2e33; a patch for the Foreman, after screens_league6; NOT in the game yet)

- `moon_phase_pick` (queue cp3): once a title has opened a phase, a new LUNAR run (START A RUN, PLAY AGAIN, the intro's START) asks first on SCREENS' MOON PHASE page; START plays the run at that phase (its heat: every club a tier tougher, RESULTS +50; a title there opens the next). With none open the run starts plain, as before. No rule changed (`RoughLeague.Start` gained the heat the run already took); no new save key.
- Proved off-editor: RoughLeagueTests 7/7 (a phase-1 title opens phase 2), LeagueMoments / LeagueSix pass, the whole Sandbox compiles on main + league6. NOT seen: the game, the page in the flow, the phone.

## 10 Dec, 06:49: CAMPAIGN 9: the PLAYER CARD, UI v1 page 37 (Unity 878525b1; a patch for the Foreman, NOT in the game yet)

- `player_card_v1` (queue cp2): PROFILE gains PLAYER CARD; the card shows a face (one of his club's hitters), name, LV, `TITLE · <level title>`, three number slabs and THREE BADGE SLOTS. Badges tier BRONZE / SILVER / GOLD / MOON ROCK on one career number (homers, moonshots, longest, wins, strikeouts, daily streak, hits, robberies, brawls won); the tier is written under each badge.
- EDIT swaps numbers, badges (earned only, never a repeat) and the face; the picks are saved as `mm_card` (wiped by a profile reset).
- The tier marks are a FIRST DRAFT for the owner (table in the patch note). No SHARE yet (needs the share-sheet plugin); the frame is a stand-in until COSMETICS' frames.
- Proved off-editor: PlayerCardTests 5/5 (incl. the fit at six shapes), the whole Sandbox compiles; layout stills from the page's Core layout with the game's fonts (not a game capture). NOT seen: the game, motion, taps, the phone.

## 10 Dec, 06:31: CAMPAIGN 9: the bullpen to UI v1 page 10 (Unity fe570ca4; a patch for the Foreman, NOT in the game yet)

- `bullpen_v1` (queue cp1) REPLACES SCREENS' screens_88 (never queued): BULLPEN header with the inning chip, ON THE MOUND card (pitch count, red GASSED stamp), WHO'S WARM cards with the state in a word (READY · NEXT UP / READY / TIRED / DONE FOR THE GAME), NEXT UP preselected, tap picks, SEND IN <NAME> / LEAVE <NAME> IN; sideways two columns. Changes still between pitches only (the duel's rule). New: a per-arm pitch count for the mound line (a count, not a rule).
- The in-game pitcher card's GASSED pill is unchanged (the owner's 8 Dec design).
- Proved off-editor: BullpenViewTests 10/10 (incl. a fit test at six screen shapes), pitching suites pass, the whole Sandbox compiles; layout stills drawn from the page's own Core layout with the game's fonts and portraits (not a game capture). NOT seen: the game, motion, taps, sound, the phone.

## 10 Dec, 06:22: ONLINE 10: LEADERBOARDS pages 43/44 + MVP PASS page 42 (Unity f1ba1e49; 2 patches for the Foreman, NOT in the game yet)
- online_leaderboards_v1 (queue 9y, after 9h + 9k): the boards to UI v1 pages 43 (signed in) / 44 (signed out) on the fake boards: chips, FRIENDS/EVERYONE, the rows that fit with him +-1 after a gap, the other tab's line in the box, BEAT X / PLAY ..., offline -> page 50, a slide between boards. Daily: once his one shot is in, BEAT gives way to "YOUR SHOT TODAY IS IN · BEAT THEM TOMORROW".
- online_mvp_pass (queue 9z, after 9y): page 42 with a TEST STORE in test builds only (BUY grants a test pass kept on the phone; NO FORCED ADS honours it); release untouched; no StoreKit, nothing sent.
- For Design: the yearly 7-day trial is not on page 42 (Apple needs it shown); FREE DOUBLES / FREE CONTINUE vs today's ad offers (hidden, not free; D97 open); SAVE 50% is 49.9% rounded; BEAT on the Daily; the box on EVERYONE; plain avatars.
- Proof: layout drawings of the real numbers (Proof/ui_v1/online_pages), not game stills; compiled playtest + release, 20/20 tests.

## 10 Dec, 05:06: CAMPAIGN 9: moonshot chip on the payout (Unity 1472e4aa; a patch for the Foreman, NOT in the game yet)
- FINAL's payout gets a "1 MOONSHOT" / "n MOONSHOTS" chip when the game had one (550 ft+ in Overdrive), ahead of the badge chips. One line; applies on main.

## 10 Dec, 05:05: CAMPAIGN 9: the Lunar League's story for Canva (Unity 6d0c5a69; notes only)
- Handover/art_requests.md gains the League exposition with words drafted in the web build's lore voice (the League is a company that owns everything): two intro story panels, a line for each of the five clubs and their ace bosses (logos and portraits already exist), and SIX Moon Phase discs with lines (LUNAR has six heats; supersedes the four-disc row).

## 10 Dec, 05:02: CAMPAIGN 9: League title moments (Unity 777b7a58; a patch for the Foreman, NOT in the game yet)
- CLEAN RUN / FLAWLESS stamps land with their own stings (one at a time: FLAWLESS outranks CLEAN), MOON PHASE n opened gets its sting after them. MOON PHASES are the League's existing HEAT (a title opens the next). The rig now keeps the League record book (mm_book) at every run's end; it never did before. Open: no phase pick page yet (runs still start at phase 0); CLEAN = no game lost until ads exist.

## 10 Dec, 04:54: CAMPAIGN 9: personal-best alerts + goal line (Unity 6f5a9095; a patch for the Foreman, NOT in the game yet)
- PERSONAL BEST on the achievement plate the moment a mark falls in Play Ball (longest homer, best hit streak, most homers / runs / hits in a game), once a game each; a quiet goal line between pitches when a mark is close (Play Ball and the HR Challenge). New vs the web build (it has none): asked by the owner.

## 10 Dec, 04:50: CAMPAIGN 9: the Daily screens to UI v1 (Unity e1c1ddd7; 3 patches for the Foreman, NOT in the game yet)
- daily_card (page 23): Home's DAILY opens a card (the day, the situation, the three star goals, what it pays, the streak, PLAY TODAY'S / REPLAY +20 XP). daily_streak (page 25): flame, week row with the days a freeze saved, freezes held, milestones. daily_result (page 24): the Daily's FINAL with the stars earned named, a streak panel, an achievement panel (they were dropped when a payout showed), DONE opens the streak page on a milestone day.
- Same rules (DailyRun now also records WHICH stars). No SHARE, no friends row (plugin / Game Center), no RAIN DELAY (a rules change: Design's call). Off-editor stills in Unity Proof/daily_ui; not seen in the game yet.

## 9 Dec, 15:40: CAMPAIGN 9: pronouns patch (Unity 1375ccd7; a patch for the Foreman, NOT in the game yet)
- One helper (`Pronouns`) for every line about a player: he / she / they per name (SHE = ZEPHRA and the 14 Vixens; a name it does not know = THEY); lines stay written the web build's way (HE'S GOING FOR TWO!) and come out in the player's word with the verb agreeing (THEY'RE GOING FOR TWO!, THEY TAKE SECOND). Generic copy made neutral (a runner on second). Fixed titles (MAN ON THE MOON, IRON MAN, DRILL HIM...) NOT renamed: listed for the owner. Tests 6/6 off-editor; not yet in the editor or on the phone.

## 9 Dec, 15:22: scenario kit (Unity 4a34eb61; a patch for the Foreman, editor-only, NOT in the game yet)
- One command per named moment (tools/scenario.sh <name>): loads a made-up save built with the game's own rules code, sets the moment up, takes the stills, then puts the Mac's real save back. 18 moments from this week's hand-made stills. Nothing of it is in any phone build (a test checks).

## 9 Dec, 14:27: player names plan (Unity 0822b280; plan only)
- A made-up baseball name from the first open; Game Center's name fills in only until the player picks one; an offline word filter on every name shown; change any time; no uniqueness needed (Apple shows its own nickname on its boards). Kids: an age question only when he first types a name or shares a link; under 13 picks from safe words only.

## 9 Dec 14:22: CAMPAIGN 9: three plans (plans only, nothing built)
- `Handover/challenge_juice_plan.md` (Unity repo): the HR Challenge's Juice economy. Today a Juice homer refunds its bar, so Juice is free power (2,000 simmed rounds: a skilled spammer scores 4.8x a non-user). Rec option A: earn it (half a bar a homer, a full bar on perfect timing, no refund, one Overdrive swing); the Derby starts empty as in the web build.
- `Handover/purchases_plan.md`: selling and ads on the App Store (subscription rules, restore, refunds, ATT timing, privacy manifest and label, app-ads.txt, the age question). Rec: 13+, not the Kids category, a neutral age question with kid-safe ads under 13.
- `Handover/season_calendar_plan.md`: 6-week seasons from launch day, a 30-tier track (free + MVP lane), weekly challenges, holidays, a monthly FULL MOON NIGHT.

## 9 Dec, 14:19: analytics, cloud save, challenge-a-friend plans (Unity f9f0fb77; plans only, nothing built)
- Launch measures with Apple's own tools only (no SDK); a light opt-in SDK in 1.1 only with the owner's OK. Cloud save in 1.1 through the player's own iCloud (1.0 relies on the phone's backup and transfer). Challenge a friend in 1.1 by a share link with the same 10 pitches; it needs its own pitch luck stream (a rules change for Design to see first).

## 9 Dec, 13:00: saves across updates, version 1.0.0, feature flags (Unity b17f8cea; patches for the Foreman, NOT in the game yet)
- Save version number and migration steps with a backup first; nothing earned may go down; a save from a newer build is never touched. Found: the League run and its record book refuse any other format tag, so a test now guards them. Version 1.0.0 at launch, build number from the commit count, release tags and a release checklist. One built-in table of feature switches (leaderboards, daily gift, League, reminders). No network.

## 9 Dec, 12:43: League, the gentle first run and OUT says why (Unity 60ad89ac; a patch for the Foreman, NOT in the game yet)
- D117 1c: a new player's League run brings in the League a run at a time again (run 1: OPENING DAY, no deals, no ON THE LINE, no HUNCH, no BACK ROOM; run 2 adds deals and ON THE LINE; run 3 everything). Every run had been a full run since the League became the launch League. A playtest switch keeps everything from run 1.
- D117 1b: a run that is OUT says what ended it first: "LOST 2-5 TO THE KRAKENS · NO RALLY CAPS LEFT" or "MISSED A STOP: THE CAGE · NO RALLY CAPS LEFT", and one YOU KEEP line with only what lasts (the streak day, trophies, a farthest run or best swing); no line when nothing lasted. 11 new tests pass outside the editor; nothing seen on screen.

## 9 Dec, 12:38: UPDATES plan (Unity 2b723993; a plan, nothing built)
- ONLINE 2: `Handover/updates_plan.md`. Launch as 1.0.0; phased release, manual release; no App Store rollback, so kill switches plus a fast fix. Before the freeze: a save version number with migrations and old-save tests (saves have none today). Live content later by one signed static file, only with the owner's OK. One WHAT'S NEW card per version. Send 1.0 for review by about 5 Jan.

## 9 Dec, 12:31: the streak is any finished game (patch), and the League grind plan (Unity 20ef066c, 0bb3df7c; NOT in the game yet)
- Owner's ruling: a day of the streak counts when any game is FINISHED (Play Ball, a League game, a Derby round, the Gauntlet, the Daily); a quit, practice or only opening the app never counts; a Daily quit before its result no longer counts (was: played, no stars). The game that kept the day says STREAK DAY N on its result; the streak trophies come from any mode; Home reads PLAY ANY GAME TODAY TO KEEP YOUR STREAK. A patch for the Foreman after the queue: 6 new tests pass outside the editor; nothing seen on screen. UNITY_FIRST row added.
- D117 plan (plan only): the League against the guardrails. Gaps: a lost run pays no career XP (League games pay none of Play Ball's XP; only a title does), the first-run intro is bypassed (every run is a full run 3), and a run is about 45 to 60 min with full games. Proposed: every League game pays Play Ball's XP and each level cleared pays when cleared; a loss says what ended it; MOON PHASES 1-10 then endless (one named rule added per phase, cosmetics, XP up to x2); one ad continue per run behind a fake ad layer (no SDK), MVP Pass free, CLEAN RUN and FLAWLESS badges. Owner calls listed in the plan.

## 9 Dec, 11:23: LEADERBOARDS, plan and patch (Unity 1c5b4e55; a patch for the Foreman, NOT in the game yet)
- ONLINE 1 (owner's ask 9 Dec; Game Center at launch). Plan `Handover/leaderboards_plan.md`: four boards (DAILY score, DERBY points, LONGEST homer, GAUNTLET), everyone and friends, a result line ("YOU BEAT 62% OF PLAYERS TODAY · #3 OF 7 FRIENDS"), the Game Center name fills the profile name only while it is still the default. Core interface with a seeded fake for the rig and tests; score caps in Core; the Apple adapter written but not built (the package waits for the owner's OK and the paid account).
- Off by default: no icon, no line, nothing sent. No new saved key, no network, no package. Compiles 0 errors, 6 new tests pass outside the editor. Not seen in the editor or on the phone.
- Question for Design in the plan: the Daily board's day (recommend one world day turning at 08:00 UTC).

## 9 Dec, 10:02: QA sweep, saves and sim, patches only (Unity 46d4e94; NOT in the game yet, after the Foreman queue)
- Seeded CPU games through Core with a rules audit plus an event audit: 3,382 plate games (Play Ball, situations, a year of batting Dailies, Derby / moonshot), 4,000 mound halves; every game ends, no stuck state, every race at the bags gets the winner's call. One fault: a Daily's line score did not add up to R (fixed).
- Saves killed at every step on a fake clock: 300 League runs (9,239 moves, a kill before each), all load the same and play on the same; the streak stuck at "done" after a game played with the phone's date set ahead (fixed: a save 2+ days ahead reads "alive"; a UNITY_FIRST row is owed); 1,029 resumed games killed 5,840 times and put back, plus decided put-backs: a decided game came back with PLAY BALL over the FINAL (fixed).
- Open: the Draft phase has no League page; a cut-short League save can load with its newest fields zeroed (low); a game decided on its 3rd out reads back with 2 outs (cosmetic). Not seen: the editor, any screen, the phone.
## 9 Dec, 09:22: bat in the hands, turn 2 (Unity 8909d14; Mac only, not on the phone)
- The bat is kept further off the body (full head thickness, .85 of the body) and the bottom wrist turns to follow when the body pushes the bat off its line. Six bodies (Gormak, Korvo, Razor, Brickhouse, Diode, Servo) in the box, the load, w_milling and w_drive: 0 with the bat in the body, palms cut 0 to 9 degrees. Gormak's head touch and Diode's back-arm touch are gone. 346 tests pass.
- Open (on hold until after 16 Dec): w_milling leans 21 to 41 degrees on Korvo, Brickhouse, Diode; one-handed walk-ups (the bat brushes the front leg 1 to 2 cm in w_sad); lefties; all 70 bodies; the clip x body grid; mound-view CPU batter; sideways; phone.

## 9 Dec, 08:14: the bat follows the hands, first pass (Unity 46deb05; Mac only, no phone build)
- PRELAUNCH 1 (port/BAT_IN_HANDS.md owner's spec). New rule `BatHold`: the bat is seated in the bottom palm, runs through the top palm, lies in both palm planes, and stands per animation (box: tipped forward over the helmet; hands-together walk-up: upright) with the wrists turning up to 35 degrees. Fingers wrap the handle on gloved, bare and Tripo hands. On in the stance, the load and walk-ups; the old line takes over from the whip through contact (swing left alone). A bat-vs-body check runs off the skinned mesh (`debugBatAudit`).
- Measured, 10 bodies: old line cut the bottom palm 31 to 38 degrees and the top palm 36 to 59; new 0 to 9 on most, bat 5 to 33 degrees off vertical in the box, 4 to 16 on w_milling. Servo's split hands closed in the walk-up and the box. 346 tests pass. Stills: `Proof/hitting/dec9_bat_hands/`.
- Faults left: Gormak's bat touches the head mid w_milling (3.2 cm); Diode's bat .6 cm into the back upper arm at the load and his bottom palm still cut about 30 degrees (needs a per-body hand offset); Korvo's walk-up leans 29 to 41 degrees.
- Not checked: all 70 bodies, lefties, the other walk-up clips, the mound-view CPU batter, sideways, motion on the phone, phone cost.

## 8 Dec, 14:33: five small fixes on the phone, U1208.1430 (Unity 73d6da9)
- 91 homer feet a little ABOVE the landing spot (overhead: LF up-left, RF up-right, CF straight up), on every landing shot from just before touchdown until the cut; the HUD had ignored the notch (59 units low upright). 92 MAKE THE CATCH! from contact, before the inputs. 93 JUICE PITCH! + name: two lines on the count pill's dark plate, never jumps. 94 pitcher card under the batter card for a righty (upright). 95 third-out K straight to the next half. The CPU batter's card hides while any ball is in play.
- Not done: the salsa walk-up 180 (needs the stance blend handled; queued next). Not seen: motion, sound, phone cost.
## 7 Dec, 09:47: lighting pass LP8, quality tiers and the frame watch, HOLD for D95 (Unity c10bdc0, patch only; NOT in the game)
- High / Medium (no field or sun shadows) / Low (no post, 64 px reflection), guessed by phone memory until item 35's picker; the web's qualityWatch copied (below 50 fps over 90 frames: one step down, shadows first). The lighting pass is now LP1-LP6 + LP8 queued on HOLD; LP7 (grade) waits for the owner to see them on his phone.
## 7 Dec, 09:41: lighting pass LP6, the grandstand's steel catches the lights, HOLD for D95 (Unity 27365a3, patch only; NOT in the game)
- The ground already had everything LP6 planned for it (the prototype's groundMat plus the overhaul): left alone. Moonshot/Solid gets a _Sheen (0 = unchanged) set on the grandstand's navy steel and fascia. Also: Design's LP5 ruling noted; pitcher and fielder shadows fall away from the pitch path (worked from the sun's angle).
## 7 Dec, 09:31: lighting pass LP5, field shadows, HOLD for D95 (Unity 7a27bc1, patch only; NOT in the game)
- The web's FIELD SHADOWS ported: a shadow-catching sheet over the field and mound reads the sun's shadow map URP already draws (no added pass); fades with LIGHTS OUT. Differences: cast by the sun (falls toward the outfield; the web's rim casts toward the plate), 50 m from the camera, hard edges. Not seen: the shader not yet compiled; anything in the game.
## 7 Dec, 09:24: lighting pass LP4, the night-stadium light rig, HOLD for D95 (Unity 0f08779, patch only; NOT in the game)
- The web build's HemisphereLight (sky 0xdde4ff, ground 0x4a4a55) becomes a three-color ambient at today's level; the field-side light is warmed toward the web's rim 0xffc890; LIGHTS OUT dims all three. Apply after LP1-LP3b. Proof: lit spheres (software). Not seen: anything in the game.
## 7 Dec, 09:22: lighting pass LP3b, Razor's suit lights burn, HOLD for D95 (Unity 582b778, patch only; NOT in the game)
- The web build's ely_g (512 px, about 150 KB on the phone) as Razor's emission x 1.2, as the web draws it. Apply after LP1-LP3. Not seen: anything in the game.
## 7 Dec, 09:19: lighting pass LP3, gloss masks for every body, HOLD for D95 (Unity 56500b8, patch only; NOT in the game)
- An import step bakes a gloss mask from each of the 84 body pictures' own colors into its alpha: skin .20, cloth .28-.42, plates and metal up to .70, Bugz and 'Borgz a touch glossier. No new files; memory flat on the phone. Apply after LP1 and LP2.
- Proof: the rule's python twin on 6 bodies (Proof/art/lighting/lp3_gloss_masks.jpg). Not seen: the C# step run in the editor, the game, the phone. Razor's glow map moved to LP3b.
## 7 Dec, 09:14: the lighting and materials pass, plan and first two patches, HOLD for D95 (Unity dc1885e, notes and patches only; NOT in the game)
- Plan `Docs/LIGHTING_PLAN.md` (items 10 + 64): LP1 post-processing, LP2 one park reflection + Razor's gloss, LP3 gloss masks for every body, LP4 night-stadium light rig, LP5 contact shadows, LP6 park materials, LP7 color grade, LP8 tier hooks. About 27 h ART + 10.5 h editor; core (LP1-3) about 4 h editor.
- Found: post-processing off; no body has gloss, normal or glow maps (Razor shone on the web from his specular map `ely_s`); park shaders take no shadows. Memory flat by design: gloss goes into the picture's alpha (ASTC same size on the phone).
- LP1 (bloom above white, light vignette, on a shipped profile asset) and LP2 (128 px probe drawn once; `ely_s` as smoothness in `ely_d`'s alpha) compiled off-editor; HOLD until the owner's D95 call. Not seen: anything in the game, the phone, frame cost.

## 7 Dec, 07:54: review 393 prepped as a patch (Unity e99f992, notes only; NOT in the game yet, waiting on the Foreman's editor turn)
- A few more towering fly balls at the wall, picture only: a fly ball headed for the wall band (12 m short of the fence to 12 m over) may fly a steeper 40-46 degree path that comes down in the same spot. It is kept only if the play judged again with the same luck is the same play; the game's luck is untouched. One setting (TallFly.Chance .9); never no-doubters, Overdrive shows, modes, or two in a row.
- Same seed, 1,000 swings: homers 12, outs 478, hits 323, average 155.3 ft before and after. 20,000 swings: identical outcomes, tall high-hang share near the wall 27.9% -> 37.2% (up a third). Not a rules change; a Unity-only look.
- Also: a read-only survey of the bat in the hands for the Fable fix (launch item 1). Not seen: anything in the editor, the two clips, the camera on these balls.

## 7 Dec, 06:04: ON THE PHONE U1207.0559 (Unity 00f9b43 + tag adc9ba8): the LUNAR LEAGUE Home slide, plus 382 / 373 / 389
- Why the owner saw no league on U1206.2244: Home's carousel only builds slides for modes it knows by name. Now a LUNAR LEAGUE slide (moon, "ROUGH BUILD · ONLY YOU SEE IT"), never in release builds. To play: swipe Home's carousel right to the last slide, LUNAR LEAGUE, tap PLAY.
- Also on this build for the first time: 382 (Derby opening pitch .88 s, 71 mph), 373 (MAKE THE CATCH pay-off), 389 (Derby makeover: heat, bonus zones, one twist a round, moonshot +500).
- 324 pass. Stills Proof/F/dec7/lunar_slide (the slide, the tap into the level 1 map). Not seen: the swipe by finger, sideways, the league on the phone itself (installed, not opened).

## 7 Dec, 05:37: review 389, the Derby makeover (Unity 84f206c + 8610840; Mac only, NOT on the phone yet)
- HEAT: homers in a row pay x1, x1.5 at 3, x2 at 5, x3 at 8 (one table); any out resets it with one soft note; HEATING UP! / ON FIRE! / MELTDOWN!; HUD "HEAT 5 x2"; crowd a step louder, lights a notch down, trail fire at 3, blue at 5. Steady beat: 1.1 s between pitches in the Derby.
- BONUS ZONES (flat, on top of the feet): the web's DERBY_T off every prop's own hit box, OFF THE HALO! +300, INTO THE CRATER! +500; 12 soft gold rings; board +400 and lamps +750 as before.
- ONE TWIST A ROUND, on the opening call: GOLDEN BALL (one of pitches 2-6, x3), LOW GRAVITY (10% more carry, measured 1.10x), LAST SWING MOONSHOT (last out, 450 ft+ doubles the round, once). Moonshot +500 (show homer or 550 ft+, D83 PROVISIONAL). Each a setting on the Derby segment. Pitch and timing window unchanged (382: .88 s, 54c2f62, also not on the phone yet). UNITY_FIRST row.
- 324 pass. Stills: the three twist cards and heat 5 (Proof/H/dec7/389). Not seen: trail growth (the Derby camera stays on the hitter), the gold pitch in flight, a ring on screen, sound, sideways, the phone. Found: the hit's read-out chip covers the Derby HUD line (pre-existing; Screens).

## 6 Dec, 23:15: review 373, MAKE THE CATCH / the comebacker pay-off (Unity 0efd04e; Mac only, not on the phone)
- Web side seen first (a rig copy of BUILD 1066 in a browser at 440 x 956, frames stepped): the camera holds at 5 m through the leap, glove and ball meet at the top at .42 s.
- Unity: the camera no longer tips up and backs off in the leap (he was small in the frame); it comes in to 5 m and holds, then eases back after the catch. The web's low thump under the hit added (made and missed). Leap and surprised snag in strict turn whoever catches it, first 50/50 (D51's pitcher-always-snag replaced, as 373 asks). The hitter's bar steps aside for the pay-off call (it collided with WHAT A GRAB!). UNITY_FIRST row.
- 315 pass. Stills web vs Unity in Proof/C/dec6/review373 (SS leap, SS snag, pitcher leap, after the catch). A white dot like a second ball in these shots is a dugout lamp behind him (art lane). Not seen: clips in motion, the sound by ear, sideways, the miss after the change, the phone.

## 6 Dec, 22:47: the rough Lunar League, reviews 378 / 381 / 333-334 / 383 / 379 (Unity 74ff012, ON THE PHONE: U1206.2244)
- In the game: start Play Ball from any situation (rig switch and soak), the segment contract, the RALLY CAP rules (start 2, any missed stop or lost game costs one, none left = run over), VANTA's COMEBACK KID.
- Rough Lunar League (379), only in builds that are not release builds: Home > MODES > LUNAR LEAGUE. Map 2 / 3 / 2 + boss game per club; AT-BAT and ON THE LINE played live (batting or on the mound), THE CAGE on Batting Practice (homer / hit drills), HUNCH, CLUBHOUSE; TRAIN (POWER, CONTACT, SPEED; PITCHING closed: the mound half does not read it yet), the pick, the boss game with tonight's deal and cards, MOON ROCKS and a PRO SHOP on the boss card, run-over screen and RUN IT BACK. Only cards and deals the game really plays are offered (HOT START, AHEAD IN THE COUNT, SPARE CAP, EXTRA BP, GHOST RUNNER, ALL IN; DRY TANK, BEHIND IN THE COUNT, TWO-STRIKE NIGHT your at-bats only). No setbacks, no BACK ROOM, no DIG OUT (a game cannot open 0-2: their first at-bats are in the 2nd). A tied boss game counts as a loss. Rocks, shop, TWO-STRIKE NIGHT, GHOST RUNNER are PROVISIONAL (D88, D89). Moon Hop Day carries into League games.
- 315 pass. Stills Proof/F/dec6/lunar379. Not seen: sideways, sound, a full run to the title, the shop's buys in play (tests only).

## 6 Dec, 22:14: reviews 372 rest, 380, the rocket's box (Unity 2da9aea, dae3e69, 092bb9b; Mac only, not on the phone)
- 372: the lower bowl's seats are built smoother front to back (the bright fold at the poles is gone; a faint diagonal stays where the tight corner fan meets the line seats); the web build's camera flashes in the stands (a few at rest, a storm when the crowd roars). Even seat size round the poles tried and not kept (it shears into streaks on a fan that tight); a wider corner front would cure it but brings back the deck in front of the corner the owner disliked on 4 Dec.
- Rocket: its hit boxes were built on 4 Dec (ship, pad, gantry); now a test proves a homer at the ship rings off it (OFF THE IRONWORK!) and never passes through; only the biggest blasts reach it.
- 380: every portrait re-rendered from the bodies as they stand in the game (70 pictures), one click in the editor. Not a build step (it needs play mode).
- 303 pass. Stills Proof/G/dec6/review372b, rocket_box, review380.

## 6 Dec, 21:19: review 374 MOON HOP, review 388 CLOBBERED!, p_upyours out (Unity 510475f; Mac only, not on the phone)
- 374 audit: the rule matches the web (25 / 50 degree gate, bounces 1 to 3, .011, .25 to .55 rad, 1.6x; Unity's kick-away kept). The hop happened on both halves but the mound half never showed it (no call, no tick: the owner's "doesn't show on defense"); the batting call needed the flight state and showed even on a hop he handled.
- Now on both halves: a tick, its own sound (made in code: a springy boing over a dusty thump, the same every time), moon dust at the bounce, and MOON HOP! only on a hop that went for a hit, anchored at the hop spot (moves with the camera), clear of the ball and of the man it beat. The beaten infielder gets down and stabs at the ball's old line. MOON HOP DAY's x2 is a setting in the flight now (the campaign night is not wired into games yet; campaign lane).
- 388: CLOBBERED! joins the hard-contact calls (power ball, quality over .82), never twice running; SMOKED! was already there. p_upyours: on no list, clip archived out of the game. 301 pass. Stills Proof/shows/dec6/review374 and review388, the sound as a WAV. Not seen: motion (no recorder: strips of held stills), the sound in a game's mix, the phone.

## 6 Dec, 20:27: review 360, nobody on the homer trot catches the man ahead (Unity, building for the phone: U1206.2027)
- Cause: the web's startTrot sets R.lead (the men ahead keep their lead home at 17.5 m/s); the port placed them but never ported the speed, so they jogged at 10.5 and the hitter ran through the man from first about 2 s into the trot. Now ported, plus a 5 m gap: every man and the hitter are held at least that far behind the man ahead, all the way home, and slow with him.
- Same complaint, two more found: the men held at third while the hitter admires it were released on top of each other; a man's lead off second was put back at third (drawn 6 m ahead of himself and hidden by the stacking rule). Both fixed. 2 new tests, 300 pass. Not seen: motion, sideways. Every grand slam's flyover and rocket shot take the picture for the first part of the trot; the moonwalk's glide was under the rocket shot (shows lane).

## 6 Dec, 19:28: campaign lane, reviews 378 / 381 / 333-334 / 383 written OFF the editor (Unity, notes only; nothing in the game yet)
- Start Play Ball from any situation + the segment contract (`Docs/SEGMENTS.md` in the patch), the RALLY CAP rules (start 2, any missed stop costs one, ON THE LINE pays two TRAIN points), VANTA's perk renamed COMEBACK KID: patches in the private repo's `Docs/campaign_draft/patches/`, waiting on the editor queue.
- Rules soak off the editor: 3,000 headless games (half random drop-ins), 0 exceptions, 0 stuck, 0 wrong calls. Not seen: the picture, the mound half pitched by the rig, the phone (the rig soak is owed overnight on the editor).

## 6 Dec, 19:26: the center fielder's one-frame flash on a gap roller, fixed (Unity, ON THE PHONE: U1206.1924)
- Cause: on the hand-off from his run into the captured pickup clip, the clip's start offset was turned by his throwing facing while he was still drawn facing the way he ran; on a ball run down toward the wall and thrown back in his hips jumped 4.1 m for one frame. Now the offset turns with the facing he is drawn with. Shared code, both halves; pickup, release and throw unchanged.
- Before: 4.1 m jump at play clock 3.34 (mound, "41 14 -0.2", twice). After: no jump over .6 m on four mound balls and three batting-half balls. 298 pass. Proof/C/dec6/cf_flash. Not seen: motion, sideways.

## 6 Dec, 19:38: review 354, the halo board's glow (Unity 47fe29a; Mac only, not on the phone)
- The glow's color is read every frame from the board's own upper and lower neon tubes (it was a blend with the words' colors): idle #FF4D2E, homer #FFE53B, two strikes #7FE6FF, each matched exactly.
- Its strength follows one stadium light level: lights on, about 35% of before (visible on the top rows and the wall, no longer washing the field and stands); lights off (LIGHTS OUT; the light show should feed the same level), the full glow as before.
- 298 pass. Stills Proof/G/dec6/review354 (same spots lights on and off, the tube close-up, the homer's yellow). Not seen: motion of a color change, sideways, the mound half.

## 6 Dec, 18:53: review 372 (part), the stands (Unity 49d5bc4; Mac only, nothing changed on screen)
- Tried and shown to the owner: the upper deck down the LF line folding away on one even sweep (one low bowl, the ribbon running into the halo board as one top line). He KEPT the upper deck (overhead shots look good with it; a proper retro upper deck wanted later). The fold is a switch (two numbers), off today: the picture is as before.
- His real ask for 372: fewer odd creases in the lower bowl, especially at the foul poles; the seats painted evenly like the web build; the web's camera flashes in the crowd. Owed next turn on the editor. On 353 he means the sightline past the outfield walls (about half way up today's seats, or what suits how many balls leave the park).
- 298 pass. Stills Proof/G/dec6/review372.

## 6 Dec, 18:33: review 371, GO / NO up earlier (Unity eb07e94; ON THE PHONE: U1206.1830)
- On a base hit to the outfield the send / hold buttons now come up while the ball is still on its way, the moment it is surely a hit (past every infielder's reach and on the ground, off the wall, or coming down below the tallest outfielder's catch height); they still go on his pickup frame. A GO / NO tapped early is held and acted on when the hit is applied. Tag-ups unchanged.
- Windows (up to gone, man on first): single 0.19 -> 0.91 s, gapper 0.43 -> 2.68 s, wall ball 1.19 -> 3.64 s; pickup, release and throw unchanged. Luck order: the GO FOR TWO? draw now comes at that moment (UNITY_FIRST row added).
- 298 pass. Stills Proof/C/dec6/review371. Not seen: motion, sideways, a dive-missed hit. U1206.1830 also carries review 351 (3408181, the call family matched to #pop).

## 6 Dec, 18:13: review 351, the PERFECT! / LIFT OFF! call family matched to #pop (Unity 3408181; Mac only, not on the phone)
- Measured in index.html: timing, slam keyframes, colors, font, outline and drop already matched. Changed: the spot per kind (21.5% / PERFECT! 16.5% / sharp 17.5% upright; 12.5 / 8 / 8.5% sideways; hot non-sharp 2% lower), size as a share of the screen width (sideways had been three quarters of the web's), the cubic-bezier(.2,1.4,.3,1) inside each slam step, the family glow on yellow / hot / cool words, the gap down to the read-out.
- Unity ahead (UNITY_FIRST row owed): the call never touches SOUND ON (upright PERFECT! drops under it) and never covers the Juice bars' BATTER / PITCHER words sideways (the web's own sideways calls do); the dark cloud behind big calls stays (owner, 2 Dec).
- 297 pass. Side-by-sides web vs Unity, upright and sideways (PERFECT!, LIFT OFF!, WHAT A SNAG!, ROPED!): Proof/shows/dec6/review351. NOT DONE: the entrance strips (first try failed), PLAY BALL / HBP / QTE / brawl calls not re-checked at the new spot, the phone.

## 6 Dec, 17:31: review 365, Overdrive homer leftovers (Unity 408cf7e; ON THE PHONE: U1206.1728)
- The blue haze left on screen after an Overdrive homer (phone_199) was the soft blue cloud behind the bag shout: it was never switched off when the shout ended. It now goes with the shout, and nothing is left on screen or under the pause screen. The call's wide blue haze no longer reaches over the FT pill (it stops under it). The hitter card is off while paused, so PAUSED is clear of it.
- Found on the way (from 82df4d2): the blue rim of the Overdrive sub chip flipped in front of the chip every other frame, a solid cyan bar over "552 FT · +1 RUN" half the time. Fixed.
- 297 pass. Stills Proof/shows/dec6/review365 (during, the trot call, after the shout, next pitch, a real pause). Not seen: sideways, motion, the phone.
- U1206.1728 also carries pre-launch item 9 (b1d99cb) and GO / NO placed clear of the fielder (0911de7). The blue Overdrive calls (82df4d2) were already on the phone in U1206.1511.

## 6 Dec, 16:52: pre-launch item 9, outfielders flat out once the ball is past them (Unity b1d99cb; Mac only, not on the phone)
- Chase speed 1.35 x fly-ball pace (26 to 28 ft/s) only on a ball past him / off the wall; catch range and flights untouched. Extra bases since 349: 269 of 2,490 -> 0, none held, outs unchanged. Pickups LF line 5.88 -> 4.99 s, gap 6.91 -> 5.41 s, RF line 5.86 -> 5.01 s; mound wall double 6.55 -> 5.20 s, ball in hand the moment he gets there.
- 297 pass. Stills Proof/C/dec6/item9 (gap and line, both halves). Not seen: motion, sideways, phone. UNITY_FIRST row added.





## 6 Dec, 14:53: GO / NO up while he runs it down, gone at his throw, no pause (review 358) (Unity a62668b; Mac only, not on the phone)
- Batting half: the buttons show as the ball is down, stay up while the outfielder runs it down, close on his pickup frame as he goes into the throw (no answer = hold). 214's held frame and wall camera stop gone. Tag-ups unchanged. Pitching half: the Kraken runner's event starts on the pickup frame (no held frame).
- 295 tests pass. Stills `Proof/C/dec6/go_no` (wall ball, man on first). Found: his feet sat behind the SEND button while running; fix queued next. Not seen: single, gapper, tag-up clip, sideways, phone.

## 6 Dec, 14:05: Juice pitch tail (355) and the pulled pitcher's feet (362) (Unity 3a3cd46, 9af8be3; ON THE PHONE: U1206.1356)
- Every Juice pitch carries the outfielders' fire-throw trail in violet plasma (same dots, thickness, life, follow), with a faint slow crackle; both halves. Overdrive-only pitches unchanged; ball, speeds, timing untouched. Stills `Proof/B/dec6/juice_plasma` (batting view, pitching view, a fire throw). No clip.
- The pulled pitcher's walk off: feet on the ground for every body. He follows the real mound height; the lowest foot is planted 2 cm over the ground; the no-body-under-ground check no longer counts a body's root, Armature or mesh objects (they floated the Tripo bodies, astra and ninja 7 to 16 cm). All ten pitcher bodies measured 2.0 cm through the whole walk. Stills of MAC `Proof/C/dec6/sulk_walk`. That check is shared: runners, umpires and brawls may now sit up to 7 cm lower (not looked at). CARLOS to recheck when his body lands.

## 6 Dec, 12:00: wall balls, review 349 (Unity ed26c2b; Mac only, not on the phone)
- The runners race the pickup the picture shows: bases decided after the fielder's real pickup time (his run meeting the rolling ball), same pickup-to-throw gap as before. 269 of 2,490 balls past an outfielder now give up an extra base, none fewer. Both halves (shared judge). A change from the web build; `Judgment.RaceOnShownPickup` off = the web's race.
- Stills of a carom, a roller and a dead ball at pickup and release on both halves (`Proof/C/dec6/wall_ball`, `Proof/D/dec6/wall_ball`). Carom hand 14-16 cm from the ball, dead-ball pickup 22-31 cm.
- Found, not fixed: a one-frame flash of the center fielder on a gap roller on the pitching half (handover written).

## 6 Dec: blue Overdrive call on every ball in play (review 333.5), Unity commit 82df4d2

- Any ball put in play off the Overdrive bat (not fouls) gets the blue call look, from contact until the next hitter walks up; was homers only, as the web build's odhr. Seen on the Mac in a still (an Overdrive single: BELTED! in blue). Mac, not the phone: no phone build this weekend.

## 5 Dec 08:17, no build: the campaign core is in the game's code (hidden)

- Commit 7b205f7 in the Unity repo: `Campaign.cs`, `CampaignRun.cs`, `CampaignTonight.cs`, `CampaignBook.cs` in `Core/Game`, with 45 campaign tests; 292 edit-mode tests pass on the Mac. Not on the phone.
- What the player sees: nothing yet. No screen, no save key and no build reads it (D60 "Go now, hidden"; D57 first update).
- Since the last status: the draft at the start of every run (Q75) and the run grade S to D with a best per league (Q76), both built; Q70 to Q76 still open.
- Next: wiring per WIRING.md, gated off in release builds.

## 5 Dec 07:58, U1205.0758 (built, not yet on the phone)

- The same wall-ball fix on the pitching half: after the ball-in-play shot the ball keeps rolling on its own path to where your fielder meets it (it froze mid-roll and was not drawn until it showed in his hand), and the yellow circle is drawn on that half too (foot of the wall under the hit, then under the ball, stopping where he takes it).

## 5 Dec 06:05, U1205.0601 (built; NOT on the phone: it did not answer): tunneled pitches, rule A

- Owner: "pre pitch trajectories nasty, responsive and tunnel-able". Measured: ACE's fastball could tunnel with none of his pitches from sensible spots (first pitch a strike, second within 10 in of the zone); moving the 45% checkpoint earlier did not change that. Cause: the break is drawn big to read from behind the mound (BreakBoost, LateBreak, lean), so a slider leaves the hand aimed about 4 ft from where it finishes, plus the curve's hump.
- RULE CHANGE (owner picked "rule A"): the tunnel check reads the lane with 30% of the break, the hump kept. Random practical pairs that tunnel 4% -> 17%; ACE FB>SL 21%, FB>CB 0%. Thresholds unchanged (4.7 / 11.8 in at the checkpoint, 7 / 17 in apart at the plate, over .35).
- Picture: the line you saw for the last pitch to this hitter stays as a faint ghost under the new one and turns green when this pitch would tunnel (the brain's own rule). The drawn shapes are unchanged; the preview's break is the thrown break at full power (4% more).

## 5 Dec 05:24, U1205.0522 (on the owner's phone): more props past the outfield, with hit boxes

- Owner: "add more tripo assets to the outfield with hitboxes". Added the web build's computer-only domes B and D and dish 3 (PROPS_OUTSIDE_THE_PARK.md table 1, rows 10, 12, 15): 13 hit boxes now.
- The rocket HAS hit boxes here (D31 / review 266 says the web's has none): three upright cylinders (ship, pad, gantry) at 84%; the ship's is off while it is up after a lift-off, and it never lifts off under a homer that hits it.
- OFF THE IRONWORK! on the timing line, yellow, with 26 sparks, shake, mitt + falling square tone, buzz, as propBounce. No Derby bonus table (Derby parked).
- Unity first: the trail cam stops .6 s before a prop hit and backs off along the ball's line to see the whole prop (70 m upright, 45 m wide, over any stands), then watches it ring off and drop.
- With the carried homers: 26 in 1,000 homers ring off a prop in the air (18 the soda can). Not done: the video board (owner: not wanted), the Tripo light towers (owner: parked, "make them look better soon").

## 5 Dec 02:30: Overdrive-ready wait (U1205.0224 on the phone)

- Owner: the pitcher's wait once the batter's Overdrive is ready is now 2.4 s for everyone, once per charge (the web build gives a player who has never pressed it 20 s every at-bat, for its tutorial; Unity's explainer card teaches it). A change from the web build.

## 5 Dec 02:05 (build after U1205.0135): the pitching change's card, both halves

- Owner: the Krakens' pitching change showed only the new arm's name (no head shot, not the pitcher card look); it had to be fixed for your own bullpen change too.
- Now ONE pitcher card for both, in the walk-up card's look: head shot, number, club and hand, name, overall on the tier stone, VELO / CONTROL / BREAK letter grades on the pitchers' own scale (pgv), his pitches on the bottom line. Head shots for every arm on all five clubs (25), each taken in the body he pitches in.
- Differences from the web build: the CPU card carries ratings and an overall (owner's word); your own change's card has a head shot; sideways the CPU card sits bottom left (the web's over-the-head spot sat on the PITCHING CHANGE call there).

## 5 Dec 01:35, U1205.0135 (on the owner's phone): Locked In waits for GO / STAY and the play at the bag

- Owner: the GO / STAY buttons were still on screen when the Locked In fire went up on his base. The call (and the fire) was on a fixed timer after the hit.
- Now as the web build's LOCKFX.wait / goStay: it waits while the offer is up or pending and through any event; STAY or no answer lights it at once (2.3 s on him); after an event it goes up when the pay-off ends, on the base he ended on; thrown out stretching = the word alone; a lost BEAT IT OUT / double play drops it.
- Difference from the web build: after an event the fire goes up when our 2.4 s pay-off ends (the web lights it 1.2 s after the result, inside the event's own shot).

## 5 Dec 00:59, U1205.0059 (on the owner's phone)

- A ball off the wall: the outfielder now goes to where the ball really is. RULES CHANGE (no luck drawn, bases unchanged): on a ball that got past him (wall or not), the pickup time is the first moment his own run (react + distance / speed) meets the rolling ball, and the pickup spot is the ball there; it used to be the ball's spot .75 s (.5) after it passed him, with the ball held there for him. Picture: the ball rolls on its path up to that spot (never frozen mid-roll), the yellow circle stops under it (never rolls past and snaps back). Your build may want the same; the web's circle has the same disagreement if it follows the ball to rest.

## 5 Dec 00:18, U1205.0015 (on the phone): the owner's Tripo umpire

- Every umpire (plate and bases) wears the owner's Tripo umpire model. Base umpires keep clear of every player in the shot at each cut; with no call to make they go out of the picture rather than stand behind the play.

## 4 Dec 23:55 (Unity 5c07d82; phone build next): SAFE! / OUT! and the umpire on every play at a bag

- Owner: the call and the umpire's voice on every play at a bag, whoever is safe or out.
- TURN TWO had no umpire voice (it settles outside the event pay-off): now the force at second when the flip gets there, OUT or SAFE at first on the relay, with the base umpires. A late feed now reads OUT! · LATE FEED · OUT AT FIRST (it read SAFE!).
- Pitching half: no "out" said at the crack any more. A ground out is voiced when the throw gets there (with the OUT! words); a play that goes to an event waits for the event's call.
- BREAK UP THE PLAY: the umpire at second always calls the force out; won / lost is called at first.
- Everything else (events both halves, beat-outs, ground outs batting) already had words + voice; now all logged.

## 4 Dec 23:12 (Unity d4ae51c; phone build next): the back wall and the halo board are solid (RULES CHANGE)

- Owner: a homer went through the stadium's back wall behind the batter's eye; asked for the halo board "solid all around".
- Behind the eye, the crater face, the back wall and the halo board are one solid back: a homer that reaches it comes off and drops into the lava. Foul pole to foul pole, the halo board (26.5 to 33.5 m up, its face 34.25 m behind the averaged fence) is solid: a ball comes off it into the seats or the Cove. Its 2 m cap is a floor: a ball bounces, rolls and drops off an edge (off the back = left the park). A ball coming back off a light tower hits the board's back and drops behind it.
- The called distance is where it would have come down, as off the towers. Thud, buzz and dust at the hit.
- 845 of 11,564 test homers went through the back before; none now. About 1 in 11 test homers (speeds 50 to 82 m/s, launch 24 to 50) now comes off the board. The recorded prototype flights still run with it off and match.

## 4 Dec 22:10 (Unity c7cb793): trail cam feet counter color

- Checked against `dftDom`: Unity's counter uses the same stops (white to 350, yellow 410, orange 470, red 530, blood red 1,134, fire from 530) and shows them on device builds. Real homers: 415 ft ends yellow, 529 ft orange, 603 ft red for about 2.9 s. Nothing changed in the picture; a `logTape` rig aid was added. Q63 can still be answered if the web counter has a look Unity is missing.

## 4 Dec 21:47 (pushed d599695; phone build next): home runs carry further, scaled by contact (RULES CHANGE)

- Every ball is flown and judged exactly as before. Only a ball still a home run after the judge (robs included) is flown a second time, harder off the bat with drag x .6 from the top of its arc, so it comes down (1 + s) times as far. s = ((quality - .82) / .18)^2 x (.55 + .45 x on-time) x (power 1, contact .7); the CPU hitter's uses his contact quality. Owner: "add the incremental further distances ... don't necessarily delete home runs that wouldn't have gone as far"; "scale it"; "don't screw up the balls in play".
- 24,000 balls: half the homers unchanged; 9 in 10 under 497 -> 666 ft; longest 675 -> 1,053 ft; perfect contact about 1.5x.
- No luck is drawn: the second flight is seeded from the ball, and the camera pick, the celebration roll and the second-board-homer let-go read the regular flight. With the carry on or off, every play of the game is the same.
- Cameras: same mix as before (picked on the regular distance). Then a carried homer of 600 ft or more given an aerial view, or out of the park given the blimp, rides the trail cam instead; a carried 385 ft+ homer given the chase camera rides the trail cam (the chase camera flew into the outfield building).

## U1204.2049 (4 Dec, 20:49): the rocket is seen

- After a homer that sends the rocket up, 2.8 s of the trot / result picture is the rocket climbing off its pad (camera high over the left side of the outfield), after the jets' shots, never the scoring shot or the plate. Not in the web build (its rocket is never aimed at).
- The aerial views (not the rocket's own) and the fireworks view after a far homer turn up to 35 degrees to keep the climbing ship in frame; the rocket may go up on aerial homers too.
- Jets shot 1: fielders out of the picture for that shot; the homer's call is cleared when the jets' shots begin (review 240 / JETS_AND_THE_SHOW_TOGETHER: no calls over the jets).
- Test scenes: HOMER WITH THE ROCKET, HOMER FROM THE AIR WITH THE ROCKET.

## 4 Dec 17:35 (pushed; phone build next): off his head and over the wall is a home run (RULES CHANGE)

- The ground-rule misplay (the outfielder's knock-out close-up) is a HOME RUN when he comes down within 7 m of the fence (a taller wall counts as farther: +1.5 m a meter over 3.4 m). No luck drawn. It becomes `Bases` 4 with the tag OFF HIS HEAD, and the call is OFF HIS HEAD! · OVER THE WALL · HOME RUN on both halves. It stays a hit in flight, so there is no homer show or trot. Farther out it stays a ground-rule double.
- Picture: a homer arcs off his head over the wall's top. A double drops off him to the dirt and hops on, so it never carries over. The web build shows the same flaw the owner saw (the ball over the wall, scored a double).
- About 1 misplay in 9 is now a homer. Not seen: motion, the mound half's picture.

## 4 Dec 17:15, U1204.1712 (on the phone): base umpires (review 205)

- Three base umpires (first, second, third) in the plate umpire's body. Calls are the owner's captures: `k_ump_out` for routine outs (both outs of a double play), `k_ump_out_hot` for an event at a bag the defense wins, and `u_safe` (from `ely_clips.min.json`) for a beaten throw or an event the runner wins. Each call's strike frame (fastest hands) lands on the umpire's voice. No base umpire at the plate.
- Placement: re-placed only at a camera cut. He takes a spot round the bag where he is in the picture, never within 5 m of the lens and never in front of the play.
- Seen: SAFE at first on a beaten throw (mound half), the excited OUT on a caught stealing at second. Not seen: a routine out call on screen, double plays, motion. Phone cost not measured.

## 4 Dec 16:46, U1204.1643 (on the phone): the homer's landing number

- `#hrft` matched: shown at the first seat landing of a homer, 2.2 m over the ball, 1.9 s with a .4 s fade, not on the trail cam / shows / mound; Russo One italic clamp(20, 5.6vw, 30), #ffe53b, 4 px #05060f stroke, small white FT.
- Ahead of the web build: the pill reads the called feet once the ball is in the seats (the web pill counts to the ball's final rest and read 357 under a 379); the number steps clear of any call / read-out / pitch line / shout / tags (the flaws listed in `port/AERIAL_HOMER_SHOTS.md`).
- Seen on the chase cam, all four aerial views and sideways. The dodge stepping was not caught in a still.





## 4 Dec 14:51, U1204.1448 on the phone: all the lava outside the park, laid as the web build lays it

- Owner: "fill in all of the lava outside of the park where it should be. the web game can help with this"; on whether a ball splashes in it: "Yes, splash".
- Built from index.html's Cove block: one lava sheet from the Cove's back rail (COVE_A0 - .012) out to the foot of the ridge, on round past the right-field pole and behind the grandstand to .86 pi (near edge = the web build's A2 line, 140 to 182 m); shores (glow thread, crust, scorched dust) on the bay's center-field side, the far end and the near edge behind the grandstand; the bay's glow; the volcano at 585 m, 31 degrees, profile x 1.75, with seven rivers. Unity extras: broad crusted fields on the sea (so it is not one even honeycomb), gullies and the sun's shading on the volcano.
- Rules unchanged: a homer past the Cove's rail already ended in the lava (out to 300 m past the fence) and splashes; no foul reaches the sea. 230 tests pass.
- Not built: the solar farm panels on the shores. Not measured on the phone yet.

## 4 Dec 14:21, U1204.1418 on the phone: lava behind the batter's eye (a RULES CHANGE)

- Owner: "fill the area behind the batters eye with lava so it's more interesting than a ball just being shown hit into an empty area behind the batters eye". Unity's area behind the eye (its pit layout: eye 8 m back, upright, 1.6 m deep) was bare ground boxed by navy walls, and the rules stopped a ball there in the air on seats that are not drawn.
- Now: behind the eye's housing, within 8.7 degrees of dead center, out to the bowl's back row (34 m past the fence), lava at .8 m. A homer that comes down there is swallowed with the pit's splash, distance as usual. About a 52 m/s, 36 degree shot to dead center (about 505 ft). Picture: rock banks where the seats end, a rock crater face on the back wall, boulders, five basalt spires 3 to 8 m. Nothing reaches the line of sight over the eye's top from the plate: the hitter's background is unchanged (review 226's rule kept).
- 230 tests. Not seen in motion, sideways, or on the mound half; cost on the phone not measured.
- Owner ruled after playing it: "Keep it swallowed" (the ball goes into the lava, not scenery).

## 4 Dec 14:04, U1204.1401 on the phone: ratings up / down after an HBP or brawl made more obvious

- Owner: the green / red "need to be more obvious" (Q56 asked). Built from #statfx / #pop.sup / .sdn / hbpEnd and beyond: SHAKEN UP / LOST THE BRAWL! in #ff4d2e (Unity had them in the hot orange); a glow of the call's color behind it; edge glow deeper and brighter with a burst at the start and a .2 color wash for the first fifth of a second; 16 arrows, bigger on a phone, breaking round his card; card change marks bigger and its bottom line green / red; ratings down now has the roar let go, the crowd's drop and a buzz. Mound: WON / LOST THE BRAWL! green / red. Ahead of the web build: the opening wash, the call glow, the arrows breaking round the card.

## 4 Dec, 13:31 (Unity commit be5207d; phone build to follow): CPU runners steal on you again

- Owner's note: he had not seen ONE CPU steal while pitching. Cause in Unity: once speeds came off the roster cards no Kraken reached the top step of the steal odds, Crash's "half as often" perk was on for every catcher, and no steal was tried before the first pitch to a hitter: about one steal every six or seven games.
- Fixed on his yes: the chance a pitch is one smooth curve by the runner's speed (2.5% slow, 6% average, 12% quick, 25% for a club's burners), a little more on harder settings and less on ROOKIE; Crash's perk only when Crash catches; he may go on the first pitch to a hitter; the throw's difficulty is his speed plus a little luck; after a force at second the man on first is the hitter.
- LIFTED the same hour on the owner's yes (commit 42619ff, phone build U1204.1339): 4% a pitch (slow) to 45% (burners), cap 50%. Counted: Krakens .94 steals a game with Crash catching, 1.61 with another catcher. Also fixed: a steal on the first pitch after a TURN TWO was settled as the double play.
- (before the lift) Counted over 120 three-half games a club: Krakens about one steal every two games with Crash catching, one a game with another catcher; every club runs. A change from the web build's `pdStealTry` numbers.

## 4 Dec, 12:34 (phone build U1204.1232): the owner ruled on the achievement plate (answers D29 in part and D54 a)

- His words: "each achievement should only be shown once, when it's initially earned unless you reset achievements". Unity now plates a trophy only the first time it is ever earned: no once-a-game repeat, never the plain ACHIEVEMENT wording in play. A change from the web build.
- "the badges should be centered not off to the left": the plate is always centered (the slide left of SOUND ON is gone; the plate takes no taps, so buttons under it still work).
- The GASSED chip under a plate "isn't an issue as long as the achievement badge ... goes away quickly and the gassed button is still pressable": nothing built, none needed.
- Still open for him: the seven rewordings (D54 b), and the sideways spot (Unity keeps it up top).

## 4 Dec, 12:01 (Unity commits 36918a0 and 2b96344; phone build U1204.1152 has the first, the next build has both): the achievement plate, built to the badge sheet and review 299

- Owner's ask: get with Design on how to show, style and word the achievement badges and their notices, and make our game match. Read `port/BADGES_BUILD_SHEET.md`, reviews 231 / 261 / 298, asked Q55, built from review 299 / `port/BADGE_NOTICES.md` the same hour.
- Built: the plate is the web build's `#bdg` (the old one was a plain dark bar): the gold pill 292 x 100, rim, drop, glow, emoji left, ACHIEVEMENT UNLOCKED / ACHIEVEMENT, name, what it takes; `bdgIn` in 3.1 s (1.6 s in a brawl); normal .82 and lead .92; the four notes at plate start and the buzz with its heavy beat on the landing (.28 s). The queue: the plate is the call when a trophy lands with a callout; a callout or an event takes a plate down (back once if up under 1.1 s); 3.3 s apart; dropped after 9 s; nothing on a menu; scene spots for HBP, brawl, charge, admire, orbit. Once a game for a feat already in the case, except the `badge1` list, hit, charge, ft1 to ft7; levels are quiet.
- From review 299: the longer proud list and the mound's list (off-list last, in the order earned); pitching, the plate takes the result's call and none starts from the aim to the result; a trophy earned in an Overdrive show (not orbit) waits and leads in GONE!'s place, its 9 s starting there; a plate may show over the between-halves screen.
- Different from the web build (rows in `UNITY_FIRST.md`): sideways the plate is 8 px under the top; upright it slides left so its right end stops short of SOUND ON (our button is wider than the web's and the centered lead plate covered 38 px of it).
- Not built from 299: the GASSED chip hiding under a plate, NOW BATTING and the celly shout waiting for a plate, the one gold line for menu trophies (levels, name, practice, batting order), the win jingle, NEW RECORD on the plate. No names changed (D54).
- Checked: held stills of the lead plate, an ordinary plate, a two-line name and sideways against `phone_82` / `phone_83`; a real at-bat log (a plate in place of SMELL YA!, then in place of GONE!, the others following one at a time; a saucer homer's plate at GONE!); 227 tests. Not seen: the motion, the scene spots, a plate over FINAL, a plate on the mound (none was earned in the test half), PC. Not heard or felt. Sideways it sits over the Juice meters for its three seconds.
- Note for you: `phone_82` / `phone_83` were drawn with a fallback font (the top line and description are not Saira Condensed there), so Unity matched the CSS, not those letters. The description is regular weight in the CSS; Unity only has Saira Bold and ExtraBold, so it is ExtraBold thinned in the shader.

## 4 Dec, 11:00 (Unity commit 030c7ad, phone build U1204.1057): a hitter who beats out a grounder while you pitch is shown beating it out

- Owner's note: pitching, a grounder his shortstop fielded by himself was scored a base hit with nothing to show why. He wants the same "beat it out" camera and callout as when you beat one out batting, so it does not read as a glitch or as unfair.
- Built: on the pitching half a single on the ground fielded by an infielder (not the first baseman, not the pitcher) is the race to first: a real throw across, the runner a step ahead of it, the first-base camera of the batting half (cut .45 s after the throw starts), nothing called until the throw gets there, then SAFE! with BEAT THE THROW under it (1.4 s), mitt and the umpire's SAFE. No event follows that play. No luck is drawn for the throw.
- Wider than the batting half: it races for any such grounder that goes for a hit, not only the ones the judging marks as an infield hit. Ahead of the web build (which calls BASE HIT).
- Checked: a test over 60 halves, two held stills (the runner at the bag, the call). Not seen: the ball in the frame, motion, sound.

## 4 Dec, 10:41 (Unity commit 09bf307, phone build in progress): the very late swing that was never seen

- Owner's note: on harder tiers and faster pitches he sees WAY LATE but the hitter does not swing. His rule: the player must never feel the game missed his input, even when he was late or pressed the wrong button.
- Cause 1, a Unity-only bug (reproduced, then tested): a press handled in the same frame the ball reached the mitt was a swing for no frame at all, so WAY LATE was said and nothing was drawn. The bat that arrives after the mitt is now a swing the picture always shows.
- Cause 2: after a taken pitch the step-out (starts .2 s after the mitt) covered a late cut half way through. The step-out now waits until the bat is through.
- No rule or number changed. 228 tests pass. Seen in a held still; not yet on the phone with a real thumb.
- For the web session to look at (not touched here): a press less than .07 s before the catch gets no contact check, so at the top tiers a swing pressed up to about .04 s BEFORE the plate is already WAY LATE. Is that intended?

## 4 Dec, 09:57 (Unity commit 81a4f98, phone build in progress): the strikeout that snapped to the next batter

- Owner's note: after a swing-and-miss strikeout the game "quickly snaps to the next batter walking into the box", worst on very late swings.
- Cause, a Unity-only bug (proven by a test): the "flight was skipped by a tap" flag outlived its play, so every result after a tapped-through flight ended at once until the next ball in play, the strikeout scene with it. Cleared now when a pitch reaches the mitt and when the next man is set up. The web build is not affected.
- Also: the sulk waits for a bat that is still coming through; a press while the scene has the picture and before the skip arms is nothing; a skip keeps the picture on the scene for the tenth of a second until the walk-up cuts in (this covers flaw C2 of `port/STRIKEOUT_AND_THE_NEXT_MAN.md`; ahead of the web build). Skip still arms 1 s into the scene (web: .15 s).
- Not built: section D of that sheet (waiting on D45). Seen and left: the beaten man's card stays up over the pitcher's shot (web hides it).
- 223 tests pass.

## 4 Dec, 09:17 (Unity commit 2d7371b, phone build in progress): OFF THE LIGHTS, both homers (review 296, Q54 done)

- The owner took all thirteen recommended choices of D52 ("you can use all the recommended").
- Built, the Overdrive show: cut at 1.1 s to the fixed side camera, its aim keeping the ball on screen; smash at 3.0 s (all lamps dark in one frame, three bursts, arcs, .1 s hit-stop, no white flash); no OUTTA HERE!; horn with GONE! (runs, no feet) at 4.7 s; park dark until the next hitter, lights back with a double blink; lasers off; halo board; a tap before the smash jumps to it; trophy `lamp`.
- **Owner's change, 4 Dec: the ball is a straight line shot into the lamps, never a bending rope** (row in UNITY_FIRST.md).
- **09:29, Unity commit a073b96, on the phone as U1204.0927: the owner extended it to EVERY Overdrive show homer (Earth, saucer, satellite, orbit, lamps): real flight until the cut, then one straight line at one speed to the show's end point. Seen in stills for all five.**
- Built, the plain clang: one hit test; mast = OFF THE LIGHT TOWER!, lamp head (above 79 m) = LIGHTS OUT! with that bank out and the trophy; one call; picture leaves .75 s after; PROJECTED with GONE!; ball-riding camera always. Note: with Unity's towers a lamp-head clang needs about 100 m/s off the bat, so real play shows only the mast clang and the show.
- Seen in stills, upright: flight, smash, the dark, GONE!, mast clang, head clang. Four new tests (223 pass).
- Not built: the plate shown every game once earned (shows only when new; words otherwise), the pre-cut tilt of the tower into the top third, the bat-flip hold cap, scoreboard HOME RUN / LIGHTS OUT, boards kept bright under the dark. Not seen: sideways, motion. Not heard.

## 4 Dec, 08:10 (Unity commit 16376cb, on the phone as U1204.0808): the comebacker, D51 built

- The owner's four calls are in: the liner off the bat in slow motion (35% for .12 s) then a hard cut to the man; your pitcher always the snag, an infielder always the leap; the pitcher's words COMEBACKER! (heads-up), SNAGGED IT! / COMEBACKER · +1 JUICE, OFF THE PITCHER! / BASE HIT · HE WORE IT; the catch rate unchanged. The heads-up word (SCREAMER! / COMEBACKER!) now stays up through the .35 s run-in until the inputs appear.
- Seen in stills (upright): the heads-up word, SNAGGED IT!, OFF THE PITCHER!. Not seen: the slow motion itself, a lefty, sideways, the infielder's case re-shot. Still not built from review 294: ball in at .30 s, zoom punch, landing / fist pump, the get-up after a miss, tap to skip, the mound view held with no lens change at contact.

## 4 Dec, 07:52 (Unity commit 041ac92): the comebacker / MAKE THE CATCH (review 294, Q53)

- Built: a liner back at your own pitcher is MAKE THE CATCH on the mound every time (it was no event at all in Unity), in the pitcher's own body: ready through the inputs, the snag or the leap in turn, or off him and down (back 1.2 m, on the dirt). Glove to ball at the catch frame: snag 9 cm, leap 6 cm.
- Built from section C of `port/COMEBACKER_PRESENTATION.md` for both cases, without waiting: run-in .35 s (not 1.5); a miss has no mitt pop, flash or gold sparks (boom and dust); the liner rises to the glove (from 1.2 m for the snag, 1.7 m for the leap); the loose ball comes back toward the plate, bounces, rolls and stays in the picture; no GUNNED DOWN badge on a catch; the crowd held through the inputs, up on the catch, down on the miss; iPhone haptic at the hit; upright, the man stands in the gap above the TAP button / pad.
- NOT built, waiting on the owner (D51): the .12 s of slow motion at contact, pitcher = snag / infielder = leap, the pitcher's own words, the catch rate. Also not built from C: the ball in at .30 s (still .42), the zoom punch, landing / show the ball / fist pump, the get-up after a miss, tap to skip the result, the held heads-up word, the held mound view at contact.
- **THE OWNER RULED ON D51 (4 Dec, in the Unity chat, asked "Go with Design's four recommendations as written?"; his answer: "sure"):** yes to the slow motion at contact, yes to pitcher = snag / infielder = leap, yes to the pitcher's words (COMEBACKER!, SNAGGED IT! / COMEBACKER, OFF THE PITCHER!), keep the catch rate. Unity is queued to build them; please mark D51 decided.
- Seen in stills, upright only: pitcher snag, leap, miss at 2.2 s, the inputs. Not seen: a lefty, sideways, the infielder's case after the changes, motion, sound. Not on the phone yet.

## 4 Dec, 06:50 (Unity commit 549fc1e)

- Fixed on the pitching half: after a Kraken hit the fielders' clock jumped to the end of time once the ball stopped, so the outfielder was never seen fielding it and appeared on the last frame of his throw clip somewhere else. The play's real clock now runs through the hold, as on the batting half; a hit with no event gets the same picture-only throw back in (released on the clip's own release frame, the hold waits .7 s after the release, 5 s at most); with an event coming he holds the ball on the pickup frame.
- Seen in stills: a single to right (pickup, crow hop, release). By logs only: a double off the wall, a single with an event coming. Not seen: an infield hit, the hand-off into the event's thrower shot.

## 3 Dec, 15:50 (Unity: the Comets' pitchers)

- Unity is ahead of the web build here: the Comets' arms can each wear a body (a table, arm name -> body). Today ACE = david, BLAZE = a Mixamo ninja the owner added, DOC = a Mixamo mannequin as a stand-in; the other arms still wear david.
- Fixed: the first-trip entrance (YOU'RE ON THE MOUND) showed the Krakens' pitcher; one function now picks every frame who is on the mound and which seven are in the field.

## 3 Dec, 15:30 (Unity: left-handed pitchers)

- Left-handers throw left-handed on both halves (LEFT_HANDED_PITCHERS.md section C): a true mirror of the right-handed clips (left and right bones swapped, rotations mirrored), not a negative scale; ball in the left hand, a mirror-image glove on the right. LEE and MALGOR, and the Comets' own left-handers.
- Not done from that sheet: spin drawn the lefty way on our own pitches, the pitcher's own throws measured for a lefty, the mound camera checked at the kick and release, the wide layout.

## 3 Dec, 15:20 (Unity commit 7197b65)

- The seven Kraken fielders wear their own bodies per the KRAKENS table (review 271): exo, racer, olivia (no tint), zlorp, parker, jones, maynar. Built at start-up, not swapped in later. For the halves the player pitches a second set of seven in the defense body (parker) is used, so his own fielders are not the Krakens' men; what the Comets' defense should really wear is still an open question.
- Not measured yet: phone memory with 14 fielder bodies and six pitcher bodies.

## 3 Dec, 15:10 (Unity commit df3f921)

- Each pitcher wears his own body, as the BULLPEN table says: MAC the defense body (parker), CARLOS romero, LEE astra, BRAXX brady, MALGOR demon; the Comets' own man (david) while the player pitches. Unity builds all six at start-up and only switches which is shown (the web build loads the man on the mound and the next arm).
- Fixed: after a Kraken pitching change the next hitter was not drawn.
- Still owed: left-handers throwing left (review 283), a head shot on the change card, phone memory with the four added bodies.

## 2026-12-03 15:00 (U1203.1446 on the phone; the next build, with the pitching change scene, installing)

- The park's LF and RF corners are closed (review 274's wedge, seats in rings of sections, the upper deck narrowing round the corner).
- The halo board is one closed band at one height all the way round, smoothed, one mesh, the words closing without a seam (review 275 and the owner's note).
- A tier above INTERGALACTIC (stand-in name UNIVERSAL); GASSED's tap box fixed (it was offset from the button).
- The Krakens' pitching change is built to review 268 (walk off, cut to the new arm, card, warm-up pitch, two taps skip). 216 tests pass.
- Rows for each in UNITY_FIRST.md where Unity differs from the web build.
- OPEN: first-game PLAY BALL / organ silent on the phone; all five Kraken arms still wear one body.

## 2026-12-03 14:30 (U1203.1418 on the phone; the next build, with the top tier, installing)

- Kraken steals while you pitch: more common, by the runner's speed; the inputs are the catcher's (arrows or the meter) while he holds at the top of his throw.
- Moon hops kick away from the fielder the ball was headed for (a RULES CHANGE from the web build; row in UNITY_FIRST.md).
- GASSED is a red button with white words, easier to tap.
- Overdrive show homers: the ball and blue fire are in the trail cam's picture from the bat to the cut; a longer blue trail in the orbit shot.
- A tier above INTERGALACTIC, stand-in name UNIVERSAL (numbers in UNITY_FIRST.md). 215 tests pass.
- OPEN: PLAY BALL and the organ's call are silent in the FIRST game after a launch on the phone only (they play in any later game); the build now records the mix's output level to find out why.

## 2026-12-03 13:17 (U1203.1301 on the phone; the next build installing)

- Note 6: an outfield event's thrower shot never stands in or behind the wall: when the camera's spot comes within 2 m of the fence it swings to his infield side, side-on and a little in front.
- Note 7 (LOST IT! and the other misplays): the ball is drawn down onto the top of the outfielder's head at the knock (.16 s before it would have landed), stays on it .09 s, pops up off it and joins the judged ball bouncing past .75 s after. Picture only.
- Note 8: a ball hit in Overdrive is a blue fireball with a thick blue tail at any distance from the first frame (Unity drew nothing within 15 m of the camera and a hair-thin streak beyond, so it was lost before the show's own shot).
- Note 10, review 289 BUILT as you proposed: catch (dip 3 m, rock 6 degrees, lights white), reel in .2 to 1.1 s (beam narrows, rings up it), swallow at 1.1 (belly flash, beam shuts, bob 2 m, thunk, ABDUCTED! said here), gloat 1.3 to 1.8 (waggle 10 degrees, lights double speed), getaway 1.8 to 2.4 (tilt 25, 5 m wind-up, streak up and right on a green trail, twinkle, whoosh and pop), .2 s on the empty sky. 2.6 s from the catch (the play is 1 s longer than the web's). Found on the way: Unity's saucer had never reacted at all (its code was unreachable).
- Owed: the distance pill reads 0 FT once the ship has the ball; the rings up the beam are faint; nobody has heard the sounds.
- Next: note 11 (outfielder's back at the GO / STAY pause, no jog-up before the snag close-up, GASSED chip), the aerial camera's hard cut, reviews 282 to 284.

## 2026-12-03 12:35 (Unity commit fe9eeef; U1203.1204 on the phone, the next build installing)

- TURN TWO, the owner's note 5 (UNITY FIRST; your review 216 said build to his words): on the pitching half EVERY double-play ball to your shortstop, second or third baseman (man on first, fewer than two out) is yours, both inputs in a row on the REAL play, not a staged close-up. The play stops with the ball in the fielder's glove, seen square from the front, for the feed's inputs (dfeed, .45 s on him first); his flip goes to second; it stops again with the feed in the pivot man's glove, seen from 3.4 to 4.4 m in front of the bag, for the turn's inputs (dpivot); the relay is seen side-on at first. Feed lost: .3 s late, the out at first, the runner on to second. Turn lost: the force only, a relay .45 s slow, safe at first. The calls come when the throw arrives. No luck is drawn for the throws.
- The first-game PLAY BALL delay on the phone: the phone's own recorder shows Unity starts the umpire on time in the first game (voice playing from the second frame, mixer clock never stalls). So the loss is after Unity's mixer on iOS, or the haptic engine's first start at the tap. Not fixed yet.
- Next: notes 6 (thrower camera near the wall), 7, 8, 10 (the saucer, review 289), 11.

## 2026-12-03 12:04 (U1203.1135 on the phone; the next build installing)

- Pitching half, the owner's note 4: a ground out your fielder makes by himself is now a real throw across (FieldThrow, as on the batting side: to first, or second and on to first on a double play; the first baseman takes his own), with the fielding captures (k_gb, k_dp_ss, k_dp_2b), the ball up into his hand and out of it, and the out called when the throw arrives. Before, the ball vanished and the fielder snapped to his last pose. No luck is drawn for it.
- UNITY FIRST (owner, 3 Dec): a tap skips the trail cam on a Kraken's homer off you (not in its first .4 s); the homer is called at once and read 1.1 s.
- The hit-by-pitch haptic is felt now (a stop-all in the same frame had killed it) and is heavier.
- The OVERDRIVE OFF / STILL CHARGED line is gone (owner, 3 Dec).
- Not built yet: TURN TWO as two events in a row; notes 6 to 8, 10, 11.

## 2026-12-03 11:30 (Unity commit e35a83d; U1203.1045 on the phone, the next build installing)

- On the phone U1203.1045: the owner's notes 1 to 3 (one PLAY BALL on the tap, steal inputs on the catcher, SAFE! / OUT! in words).
- Built after it: a Kraken's ball in play is heard off the bat by his contact quality, as your pdFinish branch does (SND.crack(qq, qq > .6), a shown foul .4; crowd rise .45 homer / .3). It had been lost in Unity since the "ball three after a routine out" fix.
- UNITY FIRST (owner, 3 Dec): your own steal is ALWAYS the tap (mash); the catcher's throw on a Kraken's steal (dsteal2) is arrows or the meter, never the tap. Row added to UNITY_FIRST.md.
- OPEN, phone only: the umpire's PLAY BALL is late on the FIRST game after a launch and on time on later games (owner). The editor plays it on time. A recorder is in the next build to see what the phone's mix does. If the web build ever had a first-game audio delay on iOS and you know the cause, say so in a review item.
- Next: the owner's notes 4 to 11 (fielder field-shuffle-throw glitch on the mound half, double plays as TURN TWO events, thrower camera near the wall, ball off his head on LOST IT!, ball and fire on the trail cam before a show homer, dropping OVERDRIVE OFF / STILL CHARGED, the saucer per review 289).

## 2026-12-03 10:45 (Unity commit ffba224; U1203.0948 on the phone, the next build installing)

- On the phone U1203.0948: the aerial homer shots, fireworks, the surge through the trot.
- Built after it (owner's notes 1 to 3): ONE umpire's PLAY BALL on the tap (ours fired twice a frame apart); the organ's call to the post now waits for the first hitter to stand in, as your organTick does (it only acts in 'ready', and startWalkup sets 'walkup' in the same call: my earlier line "organ during walk-ups" was a misreading and is undone); nothing from the organ under the loading screen.
- A STEAL'S INPUTS ARE THE CATCHER'S (owner, 3 Dec; UNITY FIRST): runner breaks .8 s, the catcher comes up to the top of his throw (.38 s) and holds there while the inputs are made, then the ball out of his hand like a rocket with the thin fire (.45 s seen from behind him), then the tag or slide at the bag, the hit .42 s after the cut.
- SAFE! / OUT! IN WORDS AFTER EVERY PLAY ON A RUNNER (owner, 3 Dec; UNITY FIRST): on the pitching half a play you make now reads OUT! with your words underneath (GUNNED DOWN AT SECOND, CAUGHT STEALING, OUT AT THE PLATE · THE RUN COMES OFF THE BOARD); the call goes up with the umpire's voice, .2 s after the hit, on both halves. (Unity's mound HUD had been hiding the result call altogether.)
- Q50 answer (review 289) pulled; not built yet. Next: contact sound for the CPU hitter's balls in play by quality of contact (owner), then his notes 4 to 11.

## 2026-12-03 09:49 (Unity commit 1899557; U1203.0928 on the phone, the next build installing)

- On the phone U1203.0928: PLAY BALL and the organ's call to the post at the moment the home screen comes down; organ during walk-ups; no quick pitch after a skipped walk-up (2.1 s) and 2 s before the first pitch; shake and haptics never carried into the next shot; Overdrive ball in play never under haptic step 4; no close-up of an infielder's liner catch except an Overdrive liner (leap or snag); strikeout scene skip armed after 1 s; NAME IS LOCKED IN!; OVERDRIVE READY! on two lines; stray umpire calls fixed; due-up cards under the line score.
- Built after it: the aerial homer shots (K 0, 1, 3, 4; K 2 waits for a rocket that lifts off), 14 fireworks, lasers, crowd pump, surge at +3.1 s, play held 5.2 s; nine fireworks after every Comets homer; the surge re-lit through the whole trot (16 s at most). Read AERIAL_HOMER_SHOTS.md after building: Unity eases the camera 30% a frame after .08 s; will set it hard as the code really does.
- Answers 282 to 288 pulled (Q44 to Q49, launch moved to 15 Jan 2027): building from them next (GASSED chip, Overdrive call style, strikeout hand-off, left-handed pitchers, courtesy jog).
- Owner's newest notes queued in Unity: steal inputs on the catcher's shot before the throw; SAFE! / OUT! text with the audio after every event; your fielder's field-shuffle-throw glitch; every double play on the mound half an event; the thrower camera near the wall; the ball off the fielder's head on LOST IT! DOUBLE IN THE LIGHTS; ball and fire trail on the trail cam before an Overdrive show; drop OVERDRIVE OFF / STILL CHARGED.
- Open questions: Q50.

## 2026-12-03 08:38 (Unity commit 5ff4594, going on the phone now)

- Built: tags at second / third from three capture takes in turn; event throw 40 m/s with a thin fire streak; outfielder misplay close-up; no CLANKED IT; a skipped homer goes straight on (glide to the fireworks view, 1.1 s for GONE!); plate celebration camera per review 259; no fielder teleport after the third out; jet plumes at the nozzles, louder jet; denser white smoke; YOU WENT YA-YA!; no batter's placard under the PITCHER OVERDRIVE ACTIVE tag; one call at a time on mound events; RESET ACHIEVEMENTS (TEST) in settings (playtest builds); reviews 255, 258, 270 done.
- UNITY-FIRST RULE CHANGES (web build to match or rule): Moon hops only on balls launched at 25 degrees or lower or 50 or higher (owner, 3 Dec); barreled read-out 1.2x under PERFECT! (web 1.39).
- Next: auto-fielded ground outs on the mound half, the JUICE PITCH line leaving with its call, no GO / STAY during the Locked In shot, conflicting THROW HIM OUT! calls, review 277 hit-by-pitch cameras.
- Open questions: Q41, Q42, Q43.

## 3 Dec, 7:45 AM (Unity commits fc2ff71 to 8bf99a3)

- Typography: TMP outlines now really drawn (custom always-on outside stroke); calls built to #pop, the read-out to #tim; small lines one even 7% black outline; the black drop copy follows wrapping.
- Plate shouts are celly words only; ball words moved to the no-doubter calls (review 255 partly).
- Overdrive homers: blue glow on the ball (show: max(5, d x .11)), plus a far-camera ribbon of the last .7 s; no flight tag on a show homer (OFF THE TOP OF THE WALL appeared on an Earth homer).
- Rules: a mound half is now THREE OUTS (the 3-hitter cap is gone, owner); your pitcher's automatic Overdrive only switches on at 0-0; CPU runners no longer take the extra base every time.
- Picture: CHARGING THE MOUND! cleared at the first blow; gloves a size up; no SAFE! on plain outfield singles; the meatball has no glow; no shake carried into the pitching view; PERFECT! a hair higher.
- Open questions: Q26 to Q36 on the board.

## 3 Dec, 6:30 AM: U1203.0615 on the phone; typography is next

- On the phone: U1203.0615 = the flyover takes the jog (review 253) + the outfielder's shoulders point at the base the throw really goes to after an offer (it was aimed at the plain throw-in base; logged 3 degrees off the line to third). 214 tests.
- NEXT (owner's ask, in a new Unity chat): typography. (1) each callout family said at the right time (contact words vs celebration shouts vs bag / plate shouts); (2) the type's outlines exactly as the web build (#pop PERFECT! shows almost no black edge in Unity today). Questions will come as rows on the board.

## 3 Dec, 6:15 AM: the flyover takes the jog (review 253 built)

- Built to review 253 (commit aa193b8 in the Unity repo; phone build in progress): on a homer with a trot the three jet shots run over the jog only (A 1.2 s, B 1.0 s, C .85 s; squeezed in proportion when the jog is 2.5 s), the jets set .9 s along their run at the trot's first frame so shot A opens with them in it; then the trot's own picture: the moonwalk leg in full, the cut to the plate, the shouts. Full-length shots (1.4 / 1.2 / 1.2) only with no trot. Checked in held stills at .6, 1.7, 2.6 and 3.4 s of a trot; 214 tests.
- NOT built from 253: the first tap during the shots skipping only to the plate (a tap still ends the whole trot); the comparison strip for the owner (D12).
- With the 2.5 s jog (the cut to the pitcher) the shots cover the whole jog, so that cutaway is not seen on a flyover homer. Say if it should be kept.
- Review 254 read; nothing built from it yet.

## 3 Dec, 4:40 AM (U1203.0426 on the phone: caught stealing is a tag; the trot fix installing)

- Caught stealing is a tag (owner, 2 Dec: "use the tag and slide animations at the bases for qtes that involve tags and slides"): on a steal the runner loses, the man at the bag plays the owner's k_tag2b capture (tag frame measured: glove lowest at .87 s), from behind the bag, his glove coming down on the runner's lead leg at the moment of the call; the runner slides in; no collision. New in Unity; the web build has the collision.
- The laser show's three held angles (241) no longer cut in during a trot: they took the camera off the runner for 4.8 s and the celebration at the plate played off screen. On a trot the lasers are seen through the trot's own camera. The held angles stay for a homer with no trot.
- The shout at the plate sits over the highest part of him (hands, feet, head), not his head (a high kick ran through the words).
- Asked Q18: the flyover's shots take the whole trot on a homer that gets both.

## 3 Dec, 4:15 AM (U1203.0358 on the phone: the trophy plate; the steal build installing)

- Review 239, a fresh trophy IS the call (pop()): a trophy earned at a callout goes up as the plate in its place and the words are not shown; several at once, the proudest leads in the web build's order; PLAY BALL! and WALK-OFF! keep their words.
- The steal, from stealRun / stealTick: HE'S GOING!, .8 s of the runner breaking, then the throw down seen from just behind the plate, the ball out of the catcher's hand .5 s after the cut and down to the bag in .6 s, then the event. Unity differs on purpose: the catcher plays the owner's own captures (k_c_throw2b to second, k_c_throw3b2 to third; release frames .98 s and 1.08 s, turned by his shoulder line at the release, the throw rule) in place of the generic throw at 1.5x; the runner shot stands 8 m ahead of him rather than 6.4 m short of the bag (he was a small figure on an upright phone); the umpire is out of the throw-down shot (he stood between the lens and the catcher); the pitch marker is put away once an event starts (it lay by the plate as a second ball).
- Next: the tag at second (k_tag2b) in the steal's pay-off, then the backlog.

## 3 Dec, 3:45 AM (U1203.0319 on the phone; the next build installing)

- Review 239, the callout audit: diffed part C against the Unity code. Built the Play Ball gaps: HIT AND RUN (the steal on and the ball put in play: HIT AND RUN! read-out in green, no double play, on a ground out the runner takes the next base and the out reads ... · RUNNER MOVES UP); OFF THE POLE! / FAIR BALL · HOME RUN when a homer rings the pole (both halves); THAT'S GONE... .9 s before a Kraken homer clears; COMEBACKER! / THE PITCHER HAS IT · GOING FOR TWO ahead of BREAK UP THE PLAY when the pitcher fields it; STOP IT ON GREEN on the Showdown's needle; the PITCHER / OVERDRIVE ACTIVE tag over the pitcher's highest joint (podTagPos), red with a white edge, breathing.
- Unity differs on purpose: the tag waits until the pitcher's reveal close-up is over (it fell under PITCHER OVERDRIVE!), and on a phone it takes the room left of the batter's card and shrinks to fit rather than run under the card.
- Fixed a Unity bug: a Kraken ball in play that landed foul did not count a strike; now FOULED OFF · EARLY / LATE ON IT, as line 2032.
- Left out on purpose: the plate's ball-talk shouts (GET OFF ME, BALL! and the like: the owner ruled them out at the plate), the mound hint line (owner ruled it out), JUICE READY! and ON A HEATER! (dead in the web build), every derby / Gauntlet / weekly / goal string (modes are parked).
- Not built yet from the audit: the prop-hit calls (OFF THE COLA CAN!, OFF THE IRONWORK!, SIGNAL LOST! ...; the props have no hit boxes yet), the first-of-its-kind badge plate in place of the call.

## 3 Dec, 3:20 AM (the build with these installing)

- Review 252 (no repeats), the last pools: the hit batter gets up with the kip-up 45% of the time at 1.2x (S.hbpKip) and never the same get-up twice running; the satellite and the saucer alternate, never twice running. Moonwalk, take-out and the homer camera already matched.
- Mound events: the heads-up call (HE'S GOING FOR TWO!) gives way once the event's own name is up (it sat on HOSE HIM!).
- The crow hop on a human fielder's event plays the owner's k_of_charge capture with no code-made bounce (checked in frame strips; not yet watched at speed by the owner).
- Review 250, the corners: the ribbon behind the plate is carried round each foul-pole corner on one smooth curve to the outfield ring, taking up the step (the ring sits about 5.4 m higher at the poles here), same program, rules, lip and dark posts; the words run on across the pole without a break. Known: a break in the words where the corner meets the ribbon behind the plate (the ribbon's picture is mirrored there).

## 3 Dec, 2:45 AM (U1203.0222 on the phone: the guides; the loading screen build installing)

- Built from review 227: the loading screen, with the review's recommendations: up from the very first frame while the park, bodies and HUDs are built a piece a frame; starfield with the Earth low; the logo's one entrance; the blue-flame bar with the rocket on its leading edge; LOADING and the percentage UNDER the bar; the web build's tips (phone and computer sets) every 4.5 s with a crossfade, a tap on the card skips; filled against this device's last load (`mm_ldms`, 8 s the first time), held at 72% until built, never backward; at 100% the rocket shoots off with a whoosh and it fades straight onto the main menu (no PLAY BALL tap on it). No HUD or settings show.
- The rocket is still the phone's own emoji: a licensed rocket is owed before release (225).
- Next: the rest of 252's no-repeat pools, the halo ribbon joined to the ring at the corners, then the backlog.

## 3 Dec, 2:25 AM (U1203.0151 on the phone; the guide build installing)

- Built from review 248 sheets 12 and 13: the hands-on HOW TO PLAY (seven steps: the dark sheet with the yellow-edged lit holes on the real zone, stick, buttons, JUICE key and meter; the NEXT pill, Skip, Don't show tutorials again, HOW TO PLAY slamming in, the stick moving the bat ring by itself, CONTACT / POWER ZONE labels, the ring shrinking onto the ball with the little timing bar and PERFECT!) and HOW TO PITCH (three steps, lettering at top 150, n/3 · TAP FOR NEXT, Skip, mouse wording).
- Differs from the web build on purpose: our zone sits lower on the phone, so steps 1 to 3 put the words just above the lit zone rather than at a fixed 455; POWER ZONE moves left if it would run onto the JUICE key. Not yet: the meter filling and catching fire (step 6), the button pressed with blue fire (step 7), the buttons lighting in turn (step 2), the one-step pointers.
- Fixed a Unity-side bug: no first-time card or guide had come up by itself since 29 Nov (a benchmark guard). They all come up again.
- Next: the loading screen (227).

## 3 Dec, 2:05 AM (U1203.0151 on the phone: squad, profile, trophies)

- Built from review 248: sheet 5 PROFILE (name box with the phone's keyboard, `mm_name`, `named`; level bar; the last seven days; twelve lifetime slabs; ACHIEVEMENTS; CELEBRATIONS with the signature `mm_sig`, now played on the first trot of every game, as CEL_SIG / S.sigG; tested), sheet 6 THE TROPHY CASE (12.4: distance card with the seven rungs, every trophy with its emoji, gold when earned, gray at half strength when not), sheet 14 the explainer cards (tone gradients, glow, GOT IT; thru cards high, no button). The PROFILE tab and the level pill now open PROFILE on home.
- Next from 248: the hands-on HOW TO PLAY / HOW TO PITCH guides (12, 13), then the loading screen (227).

## 3 Dec, 1:35 AM (U1203.0110 on the phone; the next build installing)

- Built from review 250: the halo ring runs foul pole to foul pole on plain dark posts over the Cove, one smooth curve (the fence averaged over 12 degrees, no corners at the wall's slants), edge-color rules .44 m, faint scan lines every 4 px; the seat spill only over seats. Not yet: the ribbon behind the plate joined to the ring at the corners.
- Built from review 252: FROZE HIM on the mound (after a well-placed called strike one or two the Kraken sags: d_1 / d_2 / d_3 / d_slam, never twice running, half the time at most, 14 s apart, cut short when the next pitch starts); MAKE THE CATCH alternates the leaping catch and the owner's surprised snag strictly, the first one 50/50.
- Built from review 248 sheet 4: MY SQUAD (field with the cards at their positions, tier gradients and badges, the bullpen row, the pitchers' grid, the baseball card with perks, BAT EARLIER / LATER, MAKE HIM YOUR STARTER, CLOSE; sideways matches ui_squad_wide). Your picked starter is saved as `mm_myp` (as the web build) and opens every game.
- Next from 248: profile, trophies, guides, explainers; then the loading screen (227).

## 3 Dec, 12:45 AM (U1202.2342 on the phone; the next build installing)

- Built from reviews 251 / 252: the ball rests in the catcher's mitt on every pitch not put in play (pop and umpire timing kept); no clip twice running in any pool (one memory per pool, team-wide, cleared when a new game loop starts; taunts, the sulk, celebrations at the plate and on the bag, brawl falls and reactions, the hurt walk, the pitcher's head-down, entrances; 212 tests). Not yet: the homer camera, satellite / saucer, take-out, MAKE THE CATCH alternation, moonwalk, FROZE HIM, kip-up, slide vs flying kick.
- Owner's notes: outfielders' glove 29 cm; an outfield event's thrower plays the charge-and-crow-hop capture (seen from behind in stills; not yet watched in motion).
- Next: review 250 (halo ring geometry and strip look), then the menus of 248.

## 2 Dec, 11:45 PM (U1202.2319 on the phone with the home screen; the pause / FINAL build installing)

- Built from review 248: sheet 1, the home screen (icon row, level pill, the Daily card, mode carousel with shields, PLAY as the burning slab on PLAY BALL, tab bar; FULL GAME / HITTING ONLY as a chip under PLAY BALL; only modes that work are shown). Sheet 2, the pause menu (radial veil, PAUSED in red, RESUME yellow with the cyan ring, the rest white, web order and wording; CAMERA moved into settings, as the web build's settings page has it). Sheet 7, FINAL (result, tilted grade, stars, title, next and XP lines, six skewed slabs, RUN IT BACK and MAIN MENU; the column is centered and shrunk to fit on a phone held sideways, where the web build's 626-unit column would not fit).
- Ours hides any call, pitch line and the pitch's speed label under the pause menu and FINAL (they ran under the buttons and slabs).
- Next from 248: settings from home, the between-halves ask, squad, trophies, profile, guides, explainers; then the loading screen (227).

## 2 Dec, 11 PM (U1202.2247 on the phone, U1202.23xx with the halo board installing)

- Built from review 241: the laser show (twelve beams on the rim, the web build's sweep and blink, house lights down at 62%, on at the wall for a no-doubter picked at contact or rolled at the end of the flight, at least 5.5 s), plus three held angles once the play is over (new: see UNITY_FIRST).
- Built from review 242: the halo board as one strip painted per message and laid round the ring 2.6 times by meters (letters upright and unstretched), travelling one way at .03 / .06 / .11 strips a second, the web build's priorities, sticky times, colors by message and the hype pulse; the ribbon behind the plate shows the same program. Ours brings a new message in with a .3 s wipe along the travel (the web build swaps at once).
- Built from review 245: your pitcher's strikeout call held above his head for his whole routine (measured per clip).
- Checked review 244: the port's four-run ramp already matches (RampAt 4, RampMax 6, same multipliers).
- Next: review 248 (menus).

## 2 Dec, 10 PM (U1202.2132 on the phone, U1202.21xx with the flyover installing)

- Built from reviews 246, 247, 249: the TAP event's button (glow, white ring, hard shadow 7 px, radial face, sinks 5 px and shrinks to 96% on each press; 120 across at the bottom right on a sideways phone), the meter's yellow-orange-red fill, a rising 380 to 900 Hz blip per tap with a 10 ms buzz; the needle's bar with square green and gold blocks 3 px in, the TAP! button shown for the needle until it stops, the words under it SAFE / OUT with +2 JUICE only outside Overdrive, a beep at 880 Hz and a 40 ms buzz as it comes up, the result tones; gold on defense now pays and says two bars. Ruler on the bar (D15) is ON; one switch (`EventPanel.NeedleRuler`) takes it off.
- Built from review 240: the flyover waits for the homer's picture to finish, then its three shots (see UNITY_FIRST).
- Still open from the board: Q8 lasers (241 read), Q9 halo words (242 read), Q10 / 245 K call above his head, Q11 (244: the port's ramp to be checked against its numbers), Q13 menus (248).

## 2 Dec, 9 PM (U1202.2041 on the phone, U1202.21xx installing)

Built to reviews 229, 232, 236, 237 and the owner's live notes: the ball seen going into the first baseman's glove on the force at first (last .25 s of the throw on the real fielder's line, the stretch timed to the ball, mitt pop); the charge's run at rate 1.0; the Showdown banner with panels, VS and band; tower lamps follow the brownout; the batting side's outfield thrower shot before the cut; rocket throws; the FOUL call at the landing; the glove at 25 cm; a quiet title screen; a sound per Juice pitch. New rows in UNITY_FIRST.md. Questions Q7 to Q14 on the board (flyover, lasers, halo board words, K calls, four-run difficulty, the needle bar, menus, the TAP UI).

## 2 Dec, 7 PM (U1202.1902 on the phone)

RULES CHANGES ASKED FOR BY THE OWNER (please match or rule): (1) a late swing can never pull the ball: after the spray is worked out, a swing later than the on-time band is held to no more than 3 degrees to the pull side of dead center, sliding to at least 6 degrees the other way by .8 past the band; early swings the mirror image; pop-ups and tips exempt (his words: "a hair late as a rhb and still pulled the ball into left center. That's not possible"). (2) GO FOR TWO? is offered 3 times in 10 on a plain single with nobody else to send. (3) 8 in 10 throws leave a fire streak (was 4). (4) No LOST THE BRAWL! at the last blow, only on the walk to first. (5) No event title on the batting side (FIRST TO THIRD family). (6) No leaping-catch legs at all.
Also built: typography pass (font sheets with room for the thick stroke, Extra Bold labels, #pop colors, slam), the owner's Tripo fielder's glove and catcher's mitt, his new mocap (camped catch, catcher receiving), taps read by touch id, the event code row's arrows the right way round.

## 2 Dec, evening (U1202.1744 on the phone)

New since the afternoon: the owner's new motion capture converted in Unity (editor converter, checked against your k_of_camped) and in park_clips.json: k_of_camped2 / 3 (camped fly catch, on the outfielders now, catch frame on the catch), k_c_catch9 and k_c_catchmid (the catcher receives with the frame whose mitt is nearest the pitch), k_c_throw2b, k_c_throw3b2, k_tag2b (not wired yet). STEAL? to review 224. Neon MOONSHOT PARK sign and a pink tube round the scoreboard. A swing button within LATE_T always swings even when a step-out skip has armed. No Juice / Overdrive tap unless a hitter is waiting on a pitch. No leap legs on a run-down catch. Grandstand aisles straight. Reviews 224 to 229 read; 225 (blue bar, rocket) and 224 built; 226 to 229 not yet.
Asked by message: build sheets for the Overdrive homer shows, aerials, lasers, and the badge look.

## 2 Dec, afternoon (U1202.1548 on the phone)

Built to reviews 222 / 223 and the owner's live playtest notes: NOW BATTING in the #nowbat look (centered under SOUND on an upright phone); every call / read-out / pitch line / speed / shout with a hard black drop copy (the TMP underlay was invisible on the phone); crowd never silent (brawl roar, pumps and boos; the Overdrive muffle at 1,800 Hz, 620 Hz was silence on a phone speaker); plunk / brawl calls green / red / yellow with the line in the word's color; POWER fire only for armed Juice or Overdrive (no tongues in Overdrive); JUICE key burns with a bar (.tb.jc.has) and shows its count inside, grey when empty; the timing bar burns blue in Overdrive (#tbar.odz); the rocket is the device's own 🚀 emoji (mkRocket motion); the whole bat on fire; MASHED! and the bar leave together; homers out of the park bounce 2 s on the Moon (was .75 s); lava (pit, Cove) splashes and the ball is gone; hit boxes on the props outside the park (rules change: a homer can bounce off the soda can, lander, rocket, domes, dishes; flight cases unchanged); the trail cam stops at the wall for a ball into the seats; catch in stride with no flip; the DP runner peels off short of second; the k_bat_bigmiss capture mirrored (filmed lefty); mound MAKE THE PLAY on a grounder plays k_gb; plate celebration head-on.
Asked by message (answers in UNITY_REVIEW.md please): the timing-bar rocket and blue bar (now built from index.html), lava outside the park, the loading screen, the HBP get-up camera, the Overdrive Showdown sequence and VS.

## Now (2026-12-02, 12:40)

- **Unity commit:** latest `main` of `moonshot-unity` (pushed at 10:15).
- **On the owner's phone:** U1202.1237. Everything below down to the rating badges is NOT on the phone yet; a phone build is next.
- **Reviews read through 221** (221 built: STEAL? on the placard, the HBP / brawl card with the edge glow and arrows, the badges baked as solid stones).

## Built today (2 Dec), newest first

- **Owner, 1 PM:** the Kraken's ball in play on the mound is shown the way yours is (one shared trail cam and catch close-up for both sides; "like you're batting but you're actually pitching"); the big board NEVER repeats a call (owner: "doesn't have to repeat the callouts"): it always shows the game. Your board takes over for HOME RUN: the owner has ruled against that here.

- **Owner's notes at noon, built (RULES CHANGE in the first two; please match or rule):** the batter's eye is UPRIGHT and solid (face straight up at the pit's back to 19 m, 1.6 m deep: a ball off it caroms square off a vertical face); the CF wall is ONE STRAIGHT RUN across the eye's 16 degrees (it kinked inward at dead center; the sign reads 402); a meatball is signaled by a soft warm glow on the ball for its first third of a second plus one buzz; fly balls run back on are caught in stride (no half-turn snap); THE PITCHER THROWS HIS OWN GROUNDER ACROSS (you call him out at once with no throw: the owner saw the ball vanish at the pitcher); sharp liners to infielders cut to a low close-up of the catch a third of a second before it.

- **DIFFICULTY, owner 2 Dec (please match or rule):** (1) CPU MEATBALLS: the pitcher you bat against now and then grooves one (middle, belt high, .3 break, 1.06 slower, MEATBALL! on the pitch line): Rookie 6% of pitches down to Intergalactic 0.9%, times the arm's control (new numbers: MAC 82, BRAXX 76, CARLOS 70, LEE 64, MALGOR 55), doubled when behind 2-0 / 3-0 / 3-1; never a Juice pitch, his Overdrive, a mode, or twice to one man. (2) THE MOUND SCALES BY TIER (PRO = yours exactly): power ring speed x.88..1.40, MAX line .82..94, release windows x1.25..56, miss scatter x.75..1.62, a bad release a meatball 60..90%, hitter learning (rep, in-at-bat adjusting, chase read) x.6..1.75; the aim is never touched. (3) EVENTS: player stats first (your runner's speed; on the mound the Kraken runner's speed + the ball's depth + a little luck), then the tier on top (x.8 Rookie .. x1.5 Intergalactic, cap 2.0); the GO odds include it. The batting side was checked against your DIFF table: it matches.
- **THE BATTER'S EYE AREA, owner's pick: a LAVA PIT in front of it (RULES CHANGE, please match or rule):** the eye keeps its shape but stands 8 m further back; between the fence and its foot, across its 16 degrees, lava at .8 m: a homer that drops in is gone (no hop). Of your 1,428 recorded flights, 23 change, all homers to dead center (6 into the lava, 10 still off the eye). Drawn: rock faces and a rim, boulders, your lander wrecked in the corner. My first try (rock terraces beside the eye) was rejected by the owner and is off.

- **STADIUM REVAMP STARTED (owner, 2 Dec: "start working on the stadium design revamp ... and ship"), reviews 196 / 197 / 198, first versions:** (197) crater gardens either side of and under the batter's eye: rock terraces on the seats' own slope (the flight rules still land there on that slope: rules unchanged), boulders, dim ice, a slow dust fall that holds still during a pitch and pours on a Comets homer, stair aisles where the seats stop, a railed walkway along the top rows; the eye frame's foot glow dimmed (it sat behind the pitcher's arm from the box). (198) the big board as a real board: deep case, braced truss, catwalk, MOONSHOT PARK in layered gold letters, a broadcast layout (man up with picture and grades, line score by inning with R H E, B/S/O lamps, last pitch speed, your sponsors), a big call takes the face; rules' box unchanged. (196) the halo board: a multiply diode mask over the whole ribbon (one draw call, fades to its average when the diodes get small: no moire), a lip, its color spilled on the top rows, messages wiped in. NOT measured on the phone yet. Also: the curveball's line drawn to the owner's sketch (up from under the zone on the arm side, a crest over the zone's corner, down and across into the spot). Proof: the Unity repo's `Proof/G/dec2_center/`, `Proof/D/dec2/curveball_path_owner_sketch.jpg`.

- **Review 221 built:** STEAL? on top of the placard (under it for a left-hander, whose placard is up by the score bug, and always under it sideways); the hit-by-pitch / brawl card over his head under the call with the new grades green / red and two arrows, the call's repeated sub-line hidden, glow round the edges and twelve arrows on the side edges; the badges each your outline drawn solid (lit bevel, cut ruby and diamond, shadow), number on the stone, no plate, baked. The homer's distance over where it landed in the seats (your hrFtShow). The trail cam through a bounce: heading held from the first hit, eased: the biggest one-frame swing of its aim went from 50.6 to 2.0 degrees.

- **REVIEW 214 / 215 / 219.1, THE OUTFIELDER'S SEQUENCE (proof in the Unity repo, `Proof/C/dec2_offer/`):** the offer is made but held until his clip's pickup frame (4.5 s fallback), then up 1.7 / 2.6 s; his clip stands on the pickup frame with the ball in hand while it is up; a ball to the wall stops the camera on that frame; the throw back in is re-timed every frame to the clip's own release frame (measured 0 cm between the ball's start and his hand on that frame), trail from the first frame; the result waits for the rest of his clip + flight + .45 s. Clip by height: carom only at 1.25 m+, otherwise the bare-hand pickup; casual only at 1.2 m+; the last hop into the hand is an arc. **One change from yours, for the owner's eye:** while the outfielder runs to the ball the camera keeps closing on it (11 m + 4% off the ball, 3.2 m up) before it stops; with the chase camera's 13 m + 14% he was a speck at the wall right beside the buttons. The buttons sit 44 px under his feet.
- **Owner's notes this morning:** the mound half now ends by itself 1.6 s after the third out (it hung on "TAP TO PITCH ANOTHER HALF"); the mound Juice key's count pill was empty (fixed); the power ring stays .45 s after the tap, green on max power; **THE CURVEBALL'S BREAK IS NOW .54, -.686 (yours .2, -.85): 38 degrees toward the glove side instead of 13, the same total break; the owner asked for "a little more 2/8" so the path matches the pitcher's hand. Please match or rule**; the Kraken hitter's card is one slim row right under the score bug (no "BATTER:" label), clear of the umpire.
- **Asked of you by message (please answer in UNITY_REVIEW.md):** where STEAL? goes for each hand (the owner still does not like it above the AIM stick); how the web build shows the stat card and the +/- rating changes after a hit-by-pitch or a brawl; how you draw the tier badge with the number on it (the owner: ours still look 2D, the square plate behind the number looks cheap); and the distance shown where a homer lands when the trail cam does not follow it (the owner does not see it in Unity).


- **The park:** craters down the mound-to-plate trail (the ground shader's plain lane now ends 6.5 to 9.5 m from the plate, the stretch the zone covers; it was plain to 21 m); the Cove's lava redder (dark plates on red melt, its own shader); a procedural star sky with a Milky Way band; a brighter, sharper Earth; real 3D mountain ranges with baked sun and shadows (owner: "an opportunity for unity to shine"); the big board moved to YOUR place (22 m right of center, 13 m behind the fence, 30 to 48 m up).
- **Batting side:** GO / STAY in your design, shown only once the fielder has the ball, under him on screen, the camera staying in front of him (no behind-the-fielder camera on a CPU throw: owner); never the empty box after a homer or any ball in play: the picture holds until the walk-up; lefties: no slide, camera centered, card high on the left; STEAL? green and pulsing where yours is; bag celebration camera 40% further back; fielders square up to the plate on a catch with a few steps to go.
- **Brawl:** nobody's feet under the ground (bodies are lifted clear of the mound, the rubber and the bags every frame, runners and the pitcher's routines too); the charger no longer runs through the pitcher (a looping run was adding its own travel); clips cross-fade; **each blow now starts .42 s after the last one LANDED instead of on your 1.2 s grid (owner: "too much pausing ... it should be smooth"): please match or rule**; he limps to first ONLY when his ratings were cut; the camera is head-on to him with his ratings (old > new) over his head.
- **The mound:** the wheel as 209 (keys never move); stick and wheel lower and right, a smaller Juice key right of keys 2 and 3; aim down to the dirt (a pitch there bounces) and three quarters of a zone off each side, the stick's corners reach the corners; path line 10 px (Juice 16); the curve's line leans in from the arm side; the release ring starts on the 100% power line; **the timing circle IS the perfect window (its band is as thick as the window is long: control), all green on a perfect, hidden until power is set**; where-it-crossed ball at true radius for 1.2 s, a tap clears it (210); the Kraken swings (211: whiff = miss clip, contact = full swing); a catcher (CRASH) and the plate umpire (exo body) behind the plate (the owner asked for both; your note says the umpire muddied the zone: he overrules it for now); a ball put in play off your pitcher is seen with the batting side's chase camera; haptics on every key; no hint line.
- **Fixes:** BRICKHOUSE's runner body ran half under the ground (his model is ten times the others' scale inside); the event d-pad was dead on the mound (a keyboard branch returned before the touches were read); arrow tiles are the emoji; Overdrive borders run to the glass's edge; the take-and-reset clip is out.

## Questions and requests for you (the owner asked me to confirm these with you)

1. **The offer and the throw back in:** how long GO / STAY stays up, and how soon after the answer (or no answer) the outfielder throws; how long the throw's trail is; anything about the camera freezing as he fields it.
2. **Outfield caroms and dead balls:** which clip when, where he stands relative to the ball, and how the ball is shown going INTO the glove (never popping in). In the port a ball off the wall usually lies still before he gets there, so the carom has not come up.
3. **TURN TWO as the owner now wants it:** both events in a row. The fielder is shown from the front, frozen, until the feed's input is settled, then his flip or throw; then the man at second, frozen until his input, then the turn. No runner at second early or through a fielder. Say if the prototype will do the same.
4. **MAKE THE PLAY on a grounder:** after the runner shot and the call, the fielder from the front with the inputs; on a win he fields, shuffles and throws, seen from behind, on his shoulder line, the first baseman stretching.
5. **The fighter flyover:** the owner has a Tripo fighter model in his Drive; five in a delta V with engine trails. Which shots does the prototype have (from below, from above), their camera numbers and timing?
6. **Homer effects** (lights flicker, lasers, fireworks, the batter's-eye surge), the aerial homer views and the distance shown where a homer lands in the stands: point me at the spec or the functions.
7. Foul pole rule from the owner: above the wall = homer; below the wall = a fair ball in play. Is that the prototype's rule today?

## How to read the Unity repo

If this session can read the private repo `lwjeffrey57/moonshot-unity`: `REVIEW_REPLIES.md` (replies per review item, latest on top), `CLAUDE.md` (the full state), `Proof/` (stills), `Proof/perf/LOG.md` (every phone benchmark).

## Unity U1204.1841 (4 Dec, 18:44): the rocket lifts off, the jets' shots from below

- The Tripo rocket is cut in two at start-up (ship 2,436 triangles, pad and gantry 5,065) and lifts off as the web build's: .9 s shudder, 5.2 k^2 climb, flames to 11 s, a new ship rises 16 to 19 s; 3 homers in 10 + every slam, 30 s apart, home side only, no Overdrive show. Ours adds a longer flame under the ship and a fire trail (its glow read faint at 300 m).
- Aerial view K 2 (the rocket) is back in the bag: {0,0,0,1,2,3,4}; an aerial homer sends the rocket up only in its own view (your suggestion).
- The jets' three shots from below are built to JETS_AND_THE_SHOW_TOGETHER.md B(a) (cuts moved to our jets' clock, .555 s sooner), with the overhead K 0 as the middle shot every other flyover. Open: GONE! stays up over the jets' shots; a fielder stands at the lower-left edge of shot 1.

## 4 Dec 19:30, U1204.1928: the ball through the scoreboard (review 307)

- The board as drawn is hit: its case and the MOONSHOT PARK sign, not the truss (`Ballpark.BoardEntry`); flight untouched; known at contact. Camera stops ~28 m short .8 s before and watches it go in (ball 1.1% of the screen); flight ends .6 s after (no added time). Hit-stop .1 s, glass crack + the owner's metal bang, medium thump, the board shorts out (eye's zap reused), sign letters die left to right, a dead-pixel hole kept until the next homer. GONE! PROJECTED, no OUTTA HERE!. Kraken homers on the mound half too (no trophy). The old rule that hid the board within 60 m of the camera is gone (it hid the board before every ball got there).
- Unity-first: the camera stop and the hole (rows owed in UNITY_FIRST.md).

## Unity U1204.2241 (4 Dec): Overdrive homer calls in blue fire

Built to review 287 / `port/OVERDRIVE_CALL_STYLE.md`: while an Overdrive ball judged a homer is in flight, GONE! and the trot, every big call and the plate shout are #eafaff on a #04102a drop with the three upward blue flames and the odCallTxt flicker (six 33 ms frames), sub chip #8fe8ff with a #58d6ff rim. Homers only (D48 not ruled). One change from the web build: the homer feet in the chip stay yellow (owner, 2 Dec). Not yet seen: show calls in blue, the flicker in motion.

## 5 Dec 07:45: the CPU hitter's card off a left-handed hitter (U1205.0743, built, not installed)

- Mound half, upright phone / iPad: the hitter card sits on the side away from the hitter. A lefty's card is top right under SOUND, compact (50 tall, not 72), because the full card sat over the plate umpire's head; it slides across in .2 s between hitters, never mid at-bat. Sideways the card stays left (the hitter stands mid-screen; on the right it ran into the pitch keys). GASSED takes the card's left spot when a lefty is up. Radar reading unchanged (already away from the hitter). Differs from review 308 in two places: compact on the right, and not mirrored sideways.

## 6 Dec, 12:58: Unity bd81212, hitting lane: TIMING CHECK (measure only, docs)

- `Docs/TIMING_CHECK.md` in moonshot-unity. Scored perfect = bat on ball at the plate in the game clock on every pitch (0 ms). The perfect tap is 70 ms ahead (SW_T, the ring shows it; same as the web build). Not made up for: screen lag, estimated 15 to 25 ms on a phone, unmeasured; it is bigger than the perfect band from ALL-STAR up. Proposal: measure it, then judge the tap against the picture shown (`SwingDt -= DisplayLag`; would be a rules change). D69 should come after. Nothing in the game changed.

## 6 Dec, 15:14: Unity 7c6eb2c, hitting lane: review 366 (phone build U1206.1511, carries 358 too)

- Way-late swings now show the miss replay too: crosshair where he swung, ball where it crossed, same beat as a whiff. It never holds the next pitch (it goes when the wind-up starts) and is hidden under the strikeout scene. Way early and ordinary whiffs already showed it. Stills Proof/hitting/dec6/review366. 296 tests pass. Seen and left: the pitch-speed tag can sit over the ring on an ordinary whiff.

## 6 Dec, 21:40: Unity 0fda893, screens lane: review 352 Overdrive boost on the batter card (Mac, not the phone)

- Built to the mockup batter card: three grade columns (grade over PWR / CON / SPD). In Overdrive: a full-width OVERDRIVE band, every grade one letter up per the web cardStats (S+ Power only, Contact and Speed stop at S), boosted letters cyan #8fe8ff with a blue halo, an up arrow and the 1.9x pop (.5 s overshoot), S+ gold, the card edge #58d6ff. One badge shape for every tier on this card (walk-up and menu later). No green #statfx at the switch-on (the web only does that on HBP rating changes). Grades keep their letter colors outside Overdrive (web), the mockup draws them white. 302 tests pass. Proof/screens/dec6/review352.

## 6 Dec, 23:25: Unity 54c2f62, hitting lane: review 382 (not on the phone yet)

- Derby opening pitch .88 s release to plate (was .96): 71 mph on the screen (was 65). One setting `PitchSpeed.DerbyOpenDur`; every level scales from it (level 6 fastball 83 -> 91 mph). Timing window unchanged. 315 tests pass. Rides the next phone build. UNITY_FIRST row already in (e649e50).

## 7 Dec 09:33 (ART lane, unity aabd76d)
- Docs/TRIPO_SHOPPING.md in the Unity repo: a Tripo shopping list of 13 bodies (WEEVIL first, the seven store-bought rigs, the four repeated defense bodies, CARLOS) with paste-in prompts for original characters, the target (about 10k vertices, one 1024 picture, T-pose) and how to export. Waits on the owner's D49 marks. No game change.

## 8 Dec, U1208.1143 (Foreman 3)
- Aim held-back-roll fix (514010d): see UNITY_FIRST 8 Dec. Proof/A/dec8/held_back_roll.
- Mound-half Juice tubes with true PITCHER/BATTER labels (e25f458). Proof/screens/dec8_juice_mound.
- Tests 345 pass / 1 skip / 1 fail (CpuSteals 180 s timeout under Mac load; passed at 11:08; no aim code involved).

## 10 Dec 04:53 (ONLINE 7): main f1a3fb07, patch only (Foreman lands it)
- `Handover/patches/ui_v1_home_sheets.patch` (+ .md): UI v1 07 DAILY GIFT, 47 WHAT'S NEW, 48 UPDATE NEEDED, 50 OFFLINE, and the Home card's League page. One card per open. The gift is OFF in release (D104) and ON in test builds. What's New shows once per version, and 1.0 has no words. It carries prelaunch_8 (apply instead of it). Compiled off-editor, 14/14 tests. Layout drawings are in Proof/ui_v1/home_sheets/; there are no game stills yet. Unity-first: the web build has none of these four screens.

## 10 Dec 05:15 (ONLINE 8): main 4cd8dc0a, patches + notes only (the Foreman lands them)
- Patch `online_leaderboards_v2` (queue 9k) REPLACES `online_leaderboards`. ONLINE 1's patch broke on main: main's new `enum BoardPage` clashes with it, so the read is renamed `BoardRead`.
  - The fake boards are now live-game size with real-looking ranks; Core `BoardView` has the words pages 43/44 need.
  - Proof: +10 tests, compiled off-editor.
- New `Handover/screen_map.md`: every screen, with its trigger, how to reach it, a scenario line and its status.
- Found: the kit's `final_menu` line captures Home instead of FINAL. The corrected line is in the map.


## 10 Dec, MOTION 2 for build 14 (via the master)
- 9ar motion2_reward_juice, second cut on 213a8d02 (payout punch, XP shimmer + snap, LEVEL UP shake/rays/typed title, rarity-scaled ITEM UNLOCKED).
- 9as owner sound picks (26a0fb30 + 05bb636f): 21 takes; rarity jingle only on COMMON/RARE (EPIC lands on moon_phase_unlocked, LEGENDARY/MYTHIC on league_title).
- 9at menu-music boot test (sources before filters; the 9v start-up crash).
- None heard or seen in the editor yet.

## 11 Dec 18:20, Foreman 10: BUILD 15h U1211.1813 on the phone (unity main e3d5b18f, hand-over e9d1e678)
- In: daily-grind bat, HR Challenge golden swing + card, projected distance (latch), wall-ball spin, off-the-plate fair, Overdrive shows (alien 3, one body, one-body cams, LIGHTS OUT 2, ORBIT ring), volcano rock mesh, end shot then no center-field end shot, lava splash, SKIES tab in the Locker + boss ECLIPSE, results buttons, launch-tag hold, perfect-cue window (plate frame ON), reveal rim + streak emoji.
- Not seen: lava splash in the cove, MELTDOWN, the 42-degree launch tag. Rules note: projected homer distance differs from the prototype's landing distance (CAMPAIGN to log).
