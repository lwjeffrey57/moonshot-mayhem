# Wednesday 9 Dec plan

**16 Dec: START FROM LANE_PACKS.md (one paste-ready block per lane). Lanes take jobs from RULED_TO_BUILD.md rows (R1-R26 from 14 Dec PM) first; first cheap job after reset: BACKFILL older DECIDED rulings not yet built (see that file).**

HOLD LIFTED 9 Dec morning: owner said go on Fable (bat in hands) and the Foreman's queue. Earlier: HOLD (owner, 8 Dec night): "Don't start the queues until I say so." He is choosing the order from the numbered list of 38 jobs. Nothing starts until his order arrives.

Owner asked 8 Dec: "start drafting the plan to fire as soon as fable resets tomorrow at 6:01 am". Models and effort per LANES.md "Model and effort per job". Every job note carries est/actual minutes. One editor (Foreman 3); lanes write patches or take loaned turns.

## 0. Dispatcher, first 10 minutes
- Re-enable the stall alarm (trig_01Ep7jq1VHGoUq1DRFzwxkPK) and the perf check (trig_0187r779eQFcHcmuvmPddJqt).
- Push the owner one line: what's starting, first phone build guess.
- Read LAUNCH_TIMELINE.md, update rows, log slips.

## 1. Foreman 3 (session_0188FLK2D8nXgbd9y5efLYhX, Opus medium), the editor queue in order
1. Queued build: pitcher placard hides in play (97), salsa walk-up faces the plate (blend-safe), restart-game picks the right mode.
2. D75 stills: Juice pitch key fire, look A (flames lean up) vs B (even ring). 5 min.
3. LUNAR LEAGUE STUCK (82) + HUMAN-vs-CPU refactor (Opus high): find why the league match never starts/hands back; every game has a human side and a CPU side; no hard-coded Comets/Krakens anywhere; hide debug state words. Prove it from Home.
4. 96 lost in the lights on defense (same close-up as the CPU, clean sequence).
5. ANIMATION REVIEW GALLERY (87): every clip in context, slow-mo/scrub, GOOD/FIX/CUT, REV badges, changed-only filter.
6. Lend the editor to Fable (section 2) in ~90-minute turns between these.
Phone build every 2-3 jobs; push note each time.

## 2. Fable: HITTING lane (new chat, Fable, default effort)
- PRELAUNCH 1: bat in the hands (walk-ups, stances, swing; Tripo and Mixamo bodies). Spec from the owner's worksheet section 7 (grip, 45-degree angle, walk-up carry) and his reference photo/clip if sent.
- Then the owner's Rokoko stances (Handover/mocap): quiet ones first, feet planted, hands on the bat, blend into the swing, mirror for lefties.
- Then 86: bat waggle built in code, per-hitter size/speed.
- Loaned editor turns from the Foreman; patches otherwise.

## 3. Fielding lane (new chat, Opus high for bugs; Fable for glove/hand/IK feel)
- FROM ASTRA (14 Dec, master 5): (a) portrait pcF: mthr look toward the runner overrides the pickup look; keep glove + incoming ball framed through secure possession, then widen. (b) At 1B both outcomes animate from a fixed 2.6 m on fixed curves: tie the shown separation to the earned margin (Astra job 9 margin table), QTE result untouched. (c) Staged 1B stretch bypasses the normal plant: Astra job 8 first, Fable if it fails 2 passes. Also: OF wall pickup->throw prototype by Astra (owner-authorized per Astra, OFF row): check its patch/handoff before touching the wall; MAKE THE PLAY behind the infielder (glove + grounder through pickup, then runner, bang-bang only on truly close plays).
- FROM ASTRA (13 Dec), Fable: low line-drive/below-waist running catches (review 359; owner phone: glove between the legs, snap overhead). Astra stopped at 28.4 cm pocket error at the out event (needs <15, no root lift); attempt + numbers in moonshot-unity branch outside/astra Handover/patches/astra_job10_lowcatch.*. The out is marked by PitchingDuel Finish at Play.EndT, not HasBall. Running catches (job 10) are all yours now. Handoff commit ee953783; also the owner's concern about a sideways head/shoulder roll at +151 ms (Proof/astra/run10/lowCstrip.png; Astra suspects stacked spine lean, test with lean off).
- FROM ASTRA (13 Dec), owner phone: CF on a double off the wall picks the ball up low, then the close-up re-charges a NEW grounder (FielderBodies.cs ~996/656, BattingPractice.cs ~4281/4425 stages a fresh .42 s roll); also skating and crow hops that don't gain ground. Astra does findings tonight (maybe a fix behind an OFF row); check its handoff before starting 89d.
- 89 fielding smoothness: (a) ball in the glove/hand through the transfer (Fable); (b) base QTE shot: ball only when thrown, fielder sets up as a target; (c) courtesy jog always; (d) no double spin off the wall; (e) crow hop gains ground; (f) MAKE THE PLAY camera pulled back/left, seeds to first; (g) DP throws straight, no rise; (h) surprised snag variations (owner checks Drive for the 2 missing files).
- 80: CPU infielders never collide on a liner (forced test).
- Hook up unused clips through the gallery once it exists.

- LOOP QUICK WINS lane (L4 ads by game count), owner 14 Dec: the placeholder-ads build needs a test-only counter (ads seen this session / today, games played) so he can playtest ad frequency himself; strip from release. See MONEY_GUIDE.md conservative math.

- COSMETICS (Fable for the look), owner 14 Dec: BAT MASTERY V3 from port/look/mastery_target_canva_v3.jpg (D166): shared steps 1 GLOW, 2 ENERGY FLOW, 3 SWING STREAK (swing only + contact burst), 4 AURA (stance), all stacking; step 5 ASCENDED per family (wood fire grain, gem crystal core without whiteout, metal plasma arcs). Must read at the PLATE camera. Mastery also on WOOD bats. MOON ROCK + INLAY become standalone bats. Astra's pass = Proof/astra/mastery166 (what not to do). Then D171 Locker trail preview (trail cam angle) and trail mastery v3 (target to come).

## 4. Screens lane (Sonnet high; Opus where judgment is needed)
- First-time experience: the three beats (location, aim, timing), "watch the zone", a one-line tip the first time each control shows (AIM, CONTACT, POWER, JUICE, OVERDRIVE).
- 85 parts 2-3 (HBP/brawl after-effects like the web, outline to every edge).
- Copy review sheet 2: every Unity-only string (menus, Lunar League, cards, badges) as CSV for the dispatcher.
- Canva mocks (dispatcher): bullpen screen (88), Lunar League hub/matchup/standings (83).

## 5. Shows lane (Opus)
- 99 ball size on homers (objects, radar, lava pit): one true size, glow/trail if needed.
- 90 bag cellies survive a skip.

## 6. Campaign lane (Opus high), after 82 lands
- ADDED 14 Dec PM (master 6): LEAGUE MAP above the 10-stop boards. Canva target first (original art): leagues as nodes on one glowing path (Lunar -> Galactic -> Intergalactic -> Universal), CONQUERED stamp on beaten ones, future leagues clouded with 'UNDISCOVERED · Something's out there. Keep climbing.' (D62), tap = teaser card only, side-mode cards on the map. Owner's reference: port/look/campaign_board/ref_owner_league_map_other_game.jpg (reference only, never copy).
- 83 Lunar League presentation (hub, matchup card, standings, matchup intro, results).
- Resume saves R5-R8 patch (already written).

## 7. Dispatcher work (this chat)
- Launch-readiness research check (what top mobile games do vs our plan).
- 98 analytics plan (events, funnels, day 1/7/30, tool, privacy).
- D110 Juice economy one-pager (start-at-zero by mode/difficulty, catch-up).
- D93 short must-replace sounds list (org_neenaa first).
- Social clipping plan (on SHARING.md).
- D95 re-estimate once a few days of est/actual exist.
- Bring the owner rulings still open: D38 (individual now, recommended), D105 Easy Swing, D66, D62, D84-D87, D97.

## Waiting on the owner (not blocking the morning)
D38 Apple sign-up; Easy Swing yes (D105); worksheet answers; copy review; Rokoko stances in Handover/mocap; the 2 missing snag files; Tripo plan screenshot.

## Added Sat 12 Dec (owner yes): D154 hitting camera option + depth cues
- SHOWS: a second hitting camera on a switch (hitCam DEFAULT / LOW): lower, centered behind the plate, closer to the zone, batter FULLY in frame; same aim system; default untouched.
- SHOWS/SCREENS: depth cues on the default camera: ball shadow on the dirt, subtle size/glow ramp as it arrives.
- SCREENS: onboarding line in the first at-bats: "the ring is where you swing, the ball tells you when."
- Jan 1 friends build: A/B the two cameras; first-10-at-bat hit rate decides the default (needs the analytics event).
- Order: after the pitching overhaul's current major change ships (one major change at a time).

## Next week's usage split (proposed Sat 12 Dec, owner to confirm)
Owner: "this next week is going to go to fielding heavily; I'd love as much as we can to progression and screens, but pitching and fielding need love too; progression is getting there."
- 40% PITCHING + FIELDING: Fable fielding job (infield grounders + throw to 1B first, then catcher/outfield throws, throw-to-base play, QTEs, defense cams) + pitching overhaul steps (camera done -> input prototype -> catcher/batter reactions -> pitch looks).
- 30% PROGRESSION + SCREENS: claim signals (D153), welcome-back (D151), level ladder/pass column, results/payout polish, Home, Locker pass (PRELAUNCH 119).
- 15% OWNER'S PHONE REPORTS: same-day fixes (best value per token).
- 10% SHIP-READY: D38 Apple account follow-through, ads at natural breaks, analytics events, ship-clean lane.
- 5% master + reports.
Rules: one major change at a time, proof-first builds, batch installs, lanes stand down on push.
- (BEING FIXED BY ASTRA 13 Dec night at the owner's ask, own commit; Wed: land it, just verify) PRE-EXISTING BUG found by Astra (13 Dec): `Assets/Game/Sandbox/Resources/MoonshotBatSkin.shader`, the _SKIN_GEODE variant, fails on Metal (iPhone) with 3 errors at lines 404 and 409 (a local named `point` is a reserved word; lerp then fails). Last edited on main e3d5b18f. Likely the geode gem bat draws wrong (pink/missing) on the phone. COSMETICS lane Wed: rename the local (e.g. crystalPoint) on both lines, verify a clean Metal export, still of the geode bat on the phone.
- OWNER PHONE REPORT (13 Dec, U1213.1200, screenshot): LEFTY pitcher (SOUTHPAW) vs a righty batter on the broadcast pitch cam: the pitcher's head sits over the batter's legs (he blocks the hitter). His own refs (pitch_cam_reference*.jpg, both LHP) show the pitcher in the lower-left third with the batter fully clear. MOVED TO ASTRA (owner, 13 Dec) as job 2b behind a test row; SHOWS reviews/lands Wed if it passes. CORRECTION (owner, 13 Dec, with the ref beside it): the batter's back leg being covered by the pitcher's upper body is FINE (the ref does it too). The real issue: 'the camera angle isn't quite right, maybe too far? maybe angled lower?'. Master's measure, ref vs ours at the same phone width: [re-measured with a 3rd ref, RHP, same evening: catcher ~28% ref vs ~25% ours; the big gap is pitcher/batter height ~1.2 ref vs ~1.5-1.6 ours (camera too close to the pitcher, lens too wide)], and the pitcher's head sits at the batter's hip-to-knee in the ref vs his knee in ours (our camera is a bit HIGH). Fix: a longer lens from a bit farther back (plate area bigger, pitcher about the same size: the compressed TV look) and a slightly lower camera, then check RHP and LHP against both refs side by side (stills next to the refs).
- OWNER PHONE REPORT (13 Dec, U1213.1200 = 16f + Astra job 1, switches OFF): on the MOUND half the base diamond (top right) clips the yellow PAUSE button. Pre-existing in the main copy (same in Astra's prototype-OFF still; Astra's diff doesn't touch the diamond or pause). MOVED TO ASTRA as job 1c (13 Dec): keep PAUSE's spot, nudge only the diamond.
- Owner (12 Dec eve): THE LOOP comes first in the 30% (LOOP.md L1-L9 once he rules). NEW CLUBS NEXT WEEK: the 3 Tripo clubs waiting since 4 Dec (D116: THE BOTZ, THE FISH, THE GIFTED; bodies in his Drive) get imported, same recipe as Vixen's club; ~5% taken from the 30% unless he says otherwise. Los Dominicanos + Los Venezolanos (D155) follow the same recipe after them (no Tripo bodies yet).
- Owner (12 Dec): plan is loose, adjust as we go. HITTING: the OVERDRIVE SHOWS need the most work (besides more animations and camera angles). Add an OD SHOWS pass (Fable, OD SHOWS lane 2): grade each show against TASTE (straight off the bat, ball in view, no two alike, payoff, pace) and fix the weakest first; owner to name his 2-3 weakest.

## FROM 13 Dec: MASTERY LOOK REDO (D166, owner), COSMETICS lane, Fable for the look
- Base bats must look great alone; the 5 steps visibly better each time at the PLATE camera; step 5 incredible; replace NAMED with a visual step; MOON ROCK a showpiece finish; live on wood bats too (StandIns.PickBat applies steps to the gem renderer only today). Start from the dispatcher's Canva target mock (owner OK first). Proof: the same two sheets Astra made (Proof/astra/mastery on outside/astra) before/after.

## FROM 13 Dec night: STRETCH DELIVERY (owner: 'keep going with Astra; if it comes down to it Fable can take a look Wed')
- Astra's editor retry (39ab9b1a, port/look/astra/stretch_retry_batting.jpg) strides home now but misses: shoulders 9.8° off (bar 5°), plant foot slides, ball origin 79 cm from Drive's. Astra gets 5 more passes (owner); if still short, Fable picks up Handover/patches/astra_stretch.md.

## FROM 13 Dec night: speed readout covers the catcher's mitt at the catch (mound view, Receiving V2 proof Take.png on outside/astra)
- Breaks "text never covers players". Astra's finding: keep it by the crossing but move it to the outside edge of the zone on the open side at the same height, checking the projected mitt and player bounds; if neither side clears, show it only once the glove settles. Small HUD job (PitchingHud radar row).

## FROM 13 Dec night: GLOVES (job G, Astra plan 7685770678)
- Finding: every glove is the same scale though palms run 8.6-12.2 cm; glove sits on the wrist with fixed cuff depth. Astra builds a per-body palm socket behind GLOVE FIT (ON in -ASTRA). Finding 2: LEFTY FIELDERS (11 of 35 roster slots) always animate as RIGHT throwers; mirroring the pose/transfer/throw needs its own proof. Fable Wed: whatever fits/clips failed + the lefty-fielder mirror path, from Astra's handoff.

## FROM 13 Dec night: LOW CATCHES after glove fit (Astra 82bdf3dd, proof only)
- From 76 cm to 40 / 19.7 / 14.9 cm at the out in 3 passes, but REJECTED by Astra: the lead knee blocks the glove in view (Proof/astra/lowG/C-incoming.png). Fable: finish from that attempt (body/knee clearance), plus the 11 lefty-fielder slots. Also small glove-fit nits: a HOPPER fleck, mm-scale ball/leather overlap in some hands.
- STRETCH after 5 Astra passes (d0e83970, Handover/patches/astra_stretch.md): set, shoulders, release point and plant foot all on target; remaining for Fable: the lead leg sweeps and the hands end 42 cm off the glove pocket at the reset. Owner judges the look from port/look/astra/stretch_try4_batting.jpg / stretch5 strip before it goes live.

## FROM 13 Dec night: COMEBACKER (review 404), Astra test 815ff4a7 behind Pause → COMEBACKER (TEST), OFF by default
- Fixed: batter/catcher/ump in frame, a grounded landing (feet down), no camera jump out of the slow-mo, no duplicate batter, landscape arrows clear. Still for Fable: a dead empty-dirt frame mid-transition; the payoff shot is too far (the owner wants to SEE the bullet caught: closer angle, impact punch); web comparison not done. Handover/patches/astra_comebacker.md.
