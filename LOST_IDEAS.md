# Lost ideas: pitching, fielding, cameras/presentation, HR Challenge (sweep 16 Dec)

These are things the owner asked for, or OK'd, in these four areas that have no row in RULED_TO_BUILD.md (R1-R153), or only a vague mention. This is a read-only sweep by a helper agent. Nothing here is ruled or queued yet. The master decides which ones become rows.

Sources read: GRIEVANCES.md (row # = sheet row; file line = row # + 14), BACKLOG.md, OWNER_DECISIONS.md (OPEN + DECIDED), TASTE.md, WEEKEND_LOG.md, DISPATCHER_HANDOVER.md (top), UNITY_QUESTIONS.md, MOCAP_LIST.md, OPEN_CALLS_SHEET.md, and in moonshot-unity main: Handover/FABLE_SHOWS_BRIEF.md, TARGETS_MAP.md, celly_audit.md, derby_6_screens_plan.md, derby_76_spray_plan.md, shows.md, queue.md. I also read Handover/astra.md on outside/astra (it had nothing new in these areas). Where a row says "no code found", that means a `git grep` of Unity main Assets/*.cs for the obvious name came up empty. It is not proof that nothing was built.

Lanes: FABLE 1 = fielding and catcher motion · FABLE 2 = shows and cameras · ASTRA = jobs with a clear spec and a pass/fail test · MASTER = design, words and owner rulings.

## PITCHING

| # | Idea in plain words | Where found (file + line or heading, date) | Owner's words if quoted | Closest RULED_TO_BUILD row | Launch or after | Suggested lane |
|---|---|---|---|---|---|---|
| 1 | Juice pitch trails (his and the CPU's) are thin and not nasty, and some breaks go jagged mid-path. Keep the web build's per-pitch colors and designs, but make each one a visible fire trail, the same in every view | GRIEVANCES #65, #200 (Theme 3); TASTE.md l.34 (9 Dec); WEEKEND_LOG l.141 | "Keep them, just make them more visible (fire)" | R118 covers the shared fire look and R22 the pitch-key fire only. No row covers the pitch's own flight trail or the jagged breaks | unclear (grievance open) | ASTRA (jagged-break fix, test) + FABLE 2 (fire look) |
| 2 | Fatigue should change the pitch: a GASSED pitcher's pitches look tired, and GASSED gets more punishing with every pitch you leave him in; stamina UI | GRIEVANCES #207, #227 (PL23); OWNER_DECISIONS l.180 (6 Dec: items 20-26 "punishing GASSED") | (6 Dec pre-launch tiers: "those tiers work for now") | none | launch (pre-launch tier list) | ASTRA |
| 3 | No reward for a great pitch, nothing like squaring one up | GRIEVANCES #68 (Theme 4) | | R100 (K cellys) and R102 (feedback readability) only partly | unclear | MASTER (design) then FABLE 2 |
| 4 | Juice and Overdrive on the mound feel like an afterthought, and there are too many Juice pitches | GRIEVANCES #70 (Theme 5, P13) | | R129 (haptics, ball on fire) and R118 only partly | unclear | MASTER (design one-pager) |
| 5 | A lefty pitcher is cut off at the left edge of the pitching camera | GRIEVANCES #73 (Theme 7) | | R59 is placards only | unclear (open bug) | ASTRA |
| 6 | CPU batters: an S-power hitter feels the same as an F | GRIEVANCES #76 (Theme 2) | | R92 (swing timing) and R6 only vaguely | unclear | ASTRA (sim + test) |
| 7 | PERFECTs must take skill: no timing rhythm you can repeat every pitch (ring speed varies by pitch, count, fatigue, control), and a pitcher's command should make PERFECT easier | GRIEVANCES #202 (P4), #203 (P14b) | | R9 covers P14 parts 1-3 only, not P4 or P14b | unclear | ASTRA |
| 8 | Pitching input not final: the left-thumb scheme is undecided, and hold-and-release as built felt unintuitive | GRIEVANCES #201 (P2, P3, P11) | | none | unclear | MASTER (owner ruling from Controls V2) |
| 9 | Human and CPU pitches must fly and look the same in every view (one flight model) | GRIEVANCES #209 (P9); TASTE.md l.156 (13 Dec) | "Any change to break amounts ... must also say whether it applies to the CPU's pitches" | none | unclear | ASTRA |
| 10 | TUNNELED! call when two pitches tunnel back to back (with anti-cheese) | GRIEVANCES #226 (PL22; owner OK'd the pre-launch items 6 Dec) | | R9 has the tunnel lane, not the call | launch (pre-launch list) | ASTRA |
| 11 | JUICE PITCH! callout plus pitch name hard to read and jumping mid-pitch. He asked twice (8-9 Dec) to drop the callout and keep NAME · MPH; check that it's gone in Unity | GRIEVANCES #244 (PL93); WEEKEND_LOG l.48, l.60 | "drop 'JUICE PITCH' from the post-swing pitch line too" | none | launch | ASTRA (verify + remove) |
| 12 | After wider/open stances are captured, re-run the pitch-cam stance contact sheet (tall / crouched / open, RHB + LHB) so the broadcast pitching camera stays clean | BACKLOG l.297 (owner 13 Dec) | | R123 / M22 (stances) don't include the camera check | launch (with M22) | ASTRA |
| 13 | A perk that reveals the CPU's Juice pitch (the only exception to "you don't know what's coming") | OWNER_DECISIONS l.214 (D2, 5 Dec) | "In baseball, you don't know what the pitcher is throwing" | none | after launch ("idea for later") | MASTER |

## FIELDING (and QTEs on defense)

| # | Idea in plain words | Where found | Owner's words if quoted | Closest RULED_TO_BUILD row | Launch or after | Suggested lane |
|---|---|---|---|---|---|---|
| 14 | Defensive QTE when a CPU runner gets aggressive (stretches a hit, tags up, goes first to third): you throw him out | GRIEVANCES #272; BACKLOG l.213, l.218 | | none | unclear (backlog) | ASTRA (rules) + FABLE 1 (throw) |
| 15 | Plays at the plate: runners are never thrown out at home; needs a real slide and tag, the catcher taking the throw, and the scissor-kick play-at-the-plate QTE | GRIEVANCES #93; BACKLOG l.83, l.89-94 (QTE section) | | R132 (proof includes a home tag) and M13 (catcher tag mocap) only partly | unclear | FABLE 1 |
| 16 | THROW-TIMING QTEs: a throw meter on close outfield plays (timing bar in the hitting style, one-time coach line) and a needle-timing QTE on defensive throws | GRIEVANCES #270 (Plan 12 Dec), #247 (PL100) | | none | unclear | FABLE 1 (feel) + ASTRA (timing test) |
| 17 | Ring-catch + combo QTE on hard plays (in the hole, diving, backhand) | GRIEVANCES #271 (Plan 12 Dec) | | none (R113 is the dive animation) | unclear | FABLE 1 |
| 18 | No automatic "ate him up" on defense: you get the QTE (Moon hop excepted) | GRIEVANCES #252 (PL110) | | R60 is how an error looks, not who decides it | launch (pre-launch list) | ASTRA |
| 19 | QTE SCREENS POLISH before launch: needle-bar ticks, inputs that look better and feel responsive, a clear win/lose (safe or out, did you make it), showdown wording less detailed, showdowns that don't drag | OWNER_DECISIONS l.186 (D15, 5 Dec); GRIEVANCES #231 (PL31), #267, #268, #269 | "I'll want to perfect the qte screens before launch" | none | launch | MASTER (Canva target) then ASTRA |
| 20 | QTE haptics: inputs and results should be felt (hit, miss, safe, out) | GRIEVANCES #275 (PL46) | | none | unclear | ASTRA |
| 21 | Steal QTE camera skips the second runner's shot | GRIEVANCES #274 | | R114 (catcher throw) doesn't cover it | unclear | FABLE 1 |
| 22 | Wall balls: the outfielder gets there faster without looking goofy (pre-launch item 9, to win back balance after the "runners race the pickup" fix) | OWNER_DECISIONS l.174 (6 Dec, "MORE DOUBLES OFF WALL BALLS"); GRIEVANCES #222 (PL9) | "Let's do this now" | R56 is dive-and-miss only; R80 is general locomotion | launch | FABLE 1 |
| 23 | CPU outfielder throws with no throwing motion (only the fire trail), mostly after NO on a tag-up | GRIEVANCES #239 (PL84); WEEKEND_LOG l.249, l.255 (8 Dec) | | none | launch (pre-launch list) | FABLE 1 |
| 24 | 1B floating / not planted on force outs; stretch not timed to the ball | GRIEVANCES #86 (F2, job 8) | | R115 / M21 only vaguely | launch (M21 is launch mocap) | FABLE 1 |
| 25 | Infielders fielding grounders not smooth: no athletic angle, poor transfer, throw not on one line | GRIEVANCES #88 (Plan 12 Dec) | | R80 / R97 only vaguely | unclear | FABLE 1 |
| 26 | Awkward frame or two after a throw (floating, frozen in ready), and after a running catch a settle/slide/freeze before the throw (should flow catch, plant, throw on one line) | GRIEVANCES #84 (F7), #308 (F7) | | R97 (grounding) only vaguely | unclear | FABLE 1 |
| 27 | Running catches: the glove rises late in rhythm with the stride, body and glove turn to meet the ball, the ball goes into the glove (not the chest); low line-drive catch on the run misses the glove by ~28 cm | GRIEVANCES #25 (Job 10), #307 (Job 10, P/lowG) | "Never change the ball flight or the fielding circle" | R113 (catch on the arrival frame) and R80 partly | unclear | FABLE 1 |
| 28 | Outfield throws: first frame clips the wall | GRIEVANCES #83 (F6) | | R117 (throw-in) doesn't name it | unclear | ASTRA |
| 29 | Stray ball in the baserunning QTE at a bag (seen at 3B) | GRIEVANCES #82 (F5) | | none | unclear (bug) | ASTRA |
| 30 | Lost-in-the-lights error plays an awkward pick-up-off-the-ground clip | GRIEVANCES #245 (PL96) | | R60 lists other error types, not this one | launch (pre-launch list) | FABLE 1 |
| 31 | Big catch at the wall: a catch-at-the-wall close-up (his wall-catch capture) and a ROBBED-homer moment / QTE at the wall | GRIEVANCES #214, #251 (PL109); BACKLOG l.83, l.91 | | M16 (mocap) only; no presentation row | unclear (PL109 is pre-launch) | FABLE 1 (catch) + FABLE 2 (presentation) |
| 32 | Defense cameras the same quality for CPU and human defense | GRIEVANCES #199 (F9) | | R69 doesn't say both sides | unclear | FABLE 1 |
| 33 | BEAT IT OUT at first: use the 1B stretch and catch whatever the QTE result, show the correct model running through the bag, camera from behind first looking up the line | UNITY_QUESTIONS Q43 (3 Dec); OWNER_DECISIONS l.55 (D42 open, 14 Dec "doesn't know what this is: explain") | "let's use the 1b stretch and catch regardless of the qte outcome and show the correct model running through the bag" | R132 (whole play at a bag) only vaguely | unclear | FABLE 1, after the MASTER explains D42 |
| 34 | SWING-TO-RUN: the batter flows from the swing finish into the run to first (blend now, his swing-to-run mocap later) | BACKLOG l.279-280 (11 Dec, Wed push); GRIEVANCES #95 | | none (no SwingToRun code found) | launch (Wed push) | FABLE 1 |
| 35 | True relay through the cut-off man (launch has one straight throw past him) | OWNER_DECISIONS l.191 (D43 courtesy jog, 5 Dec) | "Yes mostly" | none | after launch | FABLE 1 |
| 36 | Foul pop-ups (catcher pops, mound foul pops) were scrapped behind a switch "unless we find a better way"; a rework with a better camera | OWNER_DECISIONS l.155 (9 Dec) | "Bad camera ... let's scrap it ... unless we find a better way to do it" | none | after launch | FABLE 1 |

## CAMERAS AND PRESENTATION (homer shows, cameras, celebrations, replays)

| # | Idea in plain words | Where found | Owner's words if quoted | Closest RULED_TO_BUILD row | Launch or after | Suggested lane |
|---|---|---|---|---|---|---|
| 37 | HITTING CAMERA LOWER/CENTERED OPTION, all 4 parts ruled: (1) a test switch for a lower, centered camera, batter fully in frame; (2) depth cues on the default (ball shadow on the dirt, size/glow ramp); (3) an onboarding line ("the ring is where you swing, the ball tells you when"); (4) A/B it on the 1 Jan friends build | OWNER_DECISIONS l.29 (D154, decided 12 Dec); GRIEVANCES #190 | "I like that, let's get that in the works for Wed" | none (no code found by name) | launch (A/B on the 1 Jan build) | FABLE 2 (camera) + ASTRA (cues, A/B) |
| 38 | APOLLO show "THE EAGLE HAS LANDED": STALE, IT IS BUILT (Fable 2, 16 Dec: BattingPractice.Apollo.cs picture, HittingLoop call at first touchdown, ShowCams landing cam, ApolloCallTests, patches od_apollo/apollo_call/shows_earned_apollo). Only left: web side-by-side, folded into the R86 strip. R156 = ERUPTION then BLACK HOLE | FABLE_SHOWS_BRIEF.md section 5b (l.220) + parity row 6 "GAP"; Contact.cs has the trim only | "we didn't even code the APOLLO show into our game" (10 Dec) | R86 / R36 only vaguely (web parity) | launch (6 Dec: every OD show ported by the freeze) | FABLE 2 |
| 39 | BLACK HOLE Overdrive show: a monster OD homer tears open a black hole (sky warps, lights bend, ball spirals in, flash, silence, release). Its sibling, the Black Hole SKY, shares the effect | BACKLOG l.263 (10 Dec), l.290 (11 Dec); GRIEVANCES #182 | "Black hole would be a great sky cosmetic" | none (only a Black Hole trail exists in code) | unclear (6 Dec: "one or two new ones saved for the first update") | FABLE 2 |
| 40 | ERUPTION show: an OD homer that really strikes the volcano anywhere wakes it (rumble, lava fountain, smoke lit from below, crowd) | BACKLOG l.275 (ruled 11 Dec, option 1); GRIEVANCES #163 | | none (no show code found) | launch "if it fits" (BACKLOG rec) | FABLE 2 |
| 41 | IN ORBIT has no trip round the Moon (Unity shows a park wide instead), and NEXT STOP: EARTH has no arrival payoff. He asked for these to match the web | FABLE_SHOWS_BRIEF parity rows 1-2; UNITY_QUESTIONS Q21 (3 Dec) | "match the web build" | R94 (Orbit tilt only), R86 vaguely | launch (show parity) | FABLE 2 |
| 42 | LAVA RULE: every ball that lands in lava (Cove, the pit, the volcano's lava rivers) gets the splash AND the lava_hit sound. Volcano rivers were "in progress" 11 Dec | BACKLOG l.277 (11 Dec); GRIEVANCES #107, #164 | | none | unclear | ASTRA (sweep every lava surface, test) |
| 43 | ROCKET outside the park: the camera is yanked to the lift-off and back ("force pan"; the rocket shot is "too jarring in between other cameras"), and the lift-off is unconvincing. Rule from the brief: the lift-off is its own beat after the landing, or a planned matching cut, held at least ~0.8 s | FABLE_SHOWS_BRIEF section 1 (l.61-100, owner 9-10 Dec); BACKLOG l.278 | "the rocket lift-off camera sometimes is too jarring in between other cameras during home runs" | R118 covers flame + smoke only, not the camera or the lift-off | unclear (Wed push in BACKLOG) | FABLE 2 |
| 44 | WALK-OFF: a cool stadium moment/segment instead of (or until) the mob-at-the-plate clips | OWNER_DECISIONS l.110 (D102, owner 14 Dec); GRIEVANCES #117 | "maybe a cool stadium animation/segment instead" | none | launch (the walk-off opener is every new player's first moment) | MASTER (pick) + FABLE 2 |
| 45 | OUTTA HERE! and the horn land mid-show on Overdrive shows (known flaw D7). Also D52 "off the lights": no OUTTA HERE! on the show and the horn moves to GONE! (rec, not ruled) | GRIEVANCES #101 (D7); CLAUDE.md state note; OWNER_DECISIONS l.57 (D52) | | none (R58 is suspense on rare high flies only) | launch | FABLE 2 (+ MASTER to explain D52) |
| 46 | FOUL-BALL camera and presentation polish: follow the ball until it lands, short beat, smooth return, never a snap; corner fouls take ~3.3 s even with tap-skip; the web's foul-pole homer camera is missing in Unity | OWNER_DECISIONS l.69 (D76, 8 Dec "polish later"); BACKLOG l.255; TASTE l.153 (11 Dec); GRIEVANCES #102, #213; FABLE parity row 25 | | none | unclear | FABLE 2 |
| 47 | HR card / callouts cover the hitter or the ball at contact; how the HR card fades at contact never decided (rec: snaps clear on the cut) | GRIEVANCES #103, #211 | | none | unclear | MASTER (ruling) then ASTRA |
| 48 | HR CHALLENGE CARD "= the headline of the sales page": centered and lower, gone at contact, comes back on long-ball trail cams counting points up beside the distance counter, target bonuses added live, jackpot animation + count-up sounds | TASTE.md l.149 (11 Dec) | "Like racking up a massive high score at an arcade or hitting a jackpot. It's a show, a spectacle." | R14 is the menus only | unclear | MASTER (Canva) + FABLE 2 (motion) |
| 49 | TWO WAYS INTO EVERY HOMER: the opening beat of any homer (special shows too) is either the no-doubter in-the-box shot or an organic ball cam, then the rest; never the same opening 3 times running | BACKLOG l.272 (11 Dec); GRIEVANCES #165 | | R95 (in-box celly) + R122 (organic picks) only vaguely | launch (Wed push in BACKLOG) | FABLE 2 |
| 50 | NEW IN-THE-BOX CAMERA FROM BEHIND the batter for normal and OD homers: shows the flight going out with the batter's swaggy exit framed fully (bat drop/flip landing in frame, no foot slide) | BACKLOG l.271 (11 Dec); GRIEVANCES #167 | | R86 names a behind-the-batter cam for OD shows only; R121 has the animations | launch (Wed push in BACKLOG) | FABLE 2 |
| 51 | The held finish on OD show openers reads as a frozen frame; it needs a real admire clip | GRIEVANCES #210 (od_finish) | | R100 owes an admire clip "for R95" (no-doubters), not the OD openers | unclear | FABLE 2 |
| 52 | Front flip on the way home: his Drive clip c_frontflip ("running to front flip, great for the batter scoring at home after a homer") was never imported | Unity Handover/celly_audit.md l.17 (11 Dec; missing since 29 Nov) | "great for the batter scoring at home after a homer" | R121(3) wants more scoring-at-home clips from new mocap; R100(2) inventories Drive cellys | launch (cheap: already captured) | ASTRA (import + tag PLATE) |
| 53 | PERFECT swings get their own look (blue fire stays OD only); he is open to a better perfect, with MLB The Show as the reference | OWNER_DECISIONS l.215 (D3, 5 Dec) | "Perfects get their own look ... open to a better perfect" | none | unclear | FABLE 2 |
| 54 | NEW RECORD! called mid-play the instant you beat your own best (longest homer and best HR Challenge round first), one per play, never over the main call | BACKLOG l.238 (owner idea 3 Dec) | "a good one for the launch build if it stays small" (dispatcher's note) | none (no code found) | launch if small | ASTRA |
| 55 | Stadium light show: the park goes properly dark, then a real show (match the web, go further) | GRIEVANCES #236 (PL47) | | R86 vaguely; parity row 5 (LIGHTS OUT "whole park dark") | launch (pre-launch list) | FABLE 2 |
| 56 | Jets, lights, lasers and aerials playing together on one homer timeline | OWNER_DECISIONS l.188 (D41, 5 Dec); BACKLOG l.43; GRIEVANCES #168 | "Yes" (after launch) | none | after launch | FABLE 2 |
| 57 | Bat meets ball at contact: the bat is 60-80 cm from the ball on the contact frame, visible in the close behind shots. Fix the swing plane, never move the ball, never change hitting feel | BACKLOG l.294 (11 Dec, Wed push); GRIEVANCES #98, #318 | | none | launch (Wed push) | FABLE 1 (motion) |
| 58 | Hitters look at the zone, not the ball (real hitters track the ball) | GRIEVANCES #256 (PL125) | | none | launch (pre-launch list) | FABLE 1 |
| 59 | Home-run show idea bank (source not clear; may be the old chat's list, not his): a UFO beams the ball up, a ring of fireworks on Earth, a moon buggy victory lap, a crowd card stunt spelling the hitter's name, low-gravity confetti, a scoreboard cartoon takeover | BACKLOG l.42-57 | | none | unclear | MASTER (ask him if any are his) |
| 60 | "Save that clip" / clean-HUD replay and a highlight reel after games, for sharing (owner asked for a gap check vs proven games; share plans started; D125 still open) | BACKLOG l.119-120; WEEKEND_LOG l.54, l.520; OWNER_DECISIONS l.103 (D125) | | none (R153's spray-chart replay is a different thing) | unclear | MASTER (explain D125) |

## HR CHALLENGE

| # | Idea in plain words | Where found | Owner's words if quoted | Closest RULED_TO_BUILD row | Launch or after | Suggested lane |
|---|---|---|---|---|---|---|
| 61 | The HR Challenge gets its own in-play look: no fielders/ghost throw-back animations, no fielding callouts like ROBBED!, its own HUD (keep the controls and both Juice bars, drop the Exhibition HUD), its own homer presentation. "ROBBED" still appears in 5 Unity .cs files, so check it | WEEKEND_LOG l.43 (10 Dec); GRIEVANCES #221 (PL6, open) | | R14 (menus) only | launch (pre-launch list) | ASTRA (verify + finish) |
| 62 | HR Challenge Juice economy: Juice can be spammed and decides scores more than skill. Only the OD charges got ruled (R17); D120 option A (earn it, start with 1 bar, a Juice homer doesn't refund) was never ruled. He feels Juice is NECESSARY for weak batters | OWNER_DECISIONS l.99 (D120); GRIEVANCES #155, #395 | "OK for HR Challenge to be tougher for them, but never unfun" | R17 (OD split), R125 (weak-batter buff) only partly | launch (before the freeze) | MASTER (ruling) + ASTRA (sim) |
| 63 | HR Challenge default mode (10 Swings vs Outs/Marathon) still not decided | OWNER_DECISIONS l.35 (D146); GRIEVANCES #187 | | none | launch | MASTER (ruling) |
| 64 | 3D spray chart, far homers break the scene: frame the park plus most of the round (e.g. 85th-percentile distance), give an outlier an edge marker ("2,416 FT · THE MOON") with its arc running off-frame, de-clutter labels, always show the stadium | BACKLOG l.281 (11 Dec, screenshot); GRIEVANCES #104 | | R78 / R52 are arc look only | launch (Wed in BACKLOG) | ASTRA |
| 65 | 3D spray chart arc SOUND: a rising whoosh per arc that climbs with height, a landing pop, a signature sound for the round's longest, arcs layering musically | BACKLOG l.283 (11 Dec) | "a cool, addictive sound" | none | launch (with the spray chart fix) | ASTRA (wire) + sound lane |
| 66 | SHARE THE SPRAY CHART: a one-tap share of a clean image or a short clip (home runs, points, longest, logo) through the phone's share sheet; frame mocked in Canva first | BACKLOG l.292 (11 Dec eve); derby_76_spray_plan l.63 (share sheet not built) | | none | launch (before the 29 Dec freeze) | MASTER (Canva frame) + ASTRA |
| 67 | HR CHALLENGE SHORT SHOW: after a round's 3rd homer, cut the flight 0.5 s after it clears the wall, show distance/points over the next windup (ELITE rounds ~6.5 to ~2.5 min) | BACKLOG l.259 (10 Dec) | "keep it in the back pocket" | none | unclear (pull out if rounds feel long) | ASTRA |
| 68 | "RNG so no two tries feel the same" for HR Challenge rounds: never assigned; the lane asked what he thinks repeats | Unity Handover/derby_6_screens_plan.md l.6, section 7 | "RNG so no two tries feel the same" | none | unclear | MASTER (ask him one question) |
| 69 | "You beat X% of players" at the end of a round (one big number, progress bar to the next reward); needs a real server score | BACKLOG l.237 (3 Dec); GRIEVANCES #191 | | none | after launch | ASTRA |

## Checked and probably built in Unity (verify on the phone, no new row needed)
- HR Challenge escalation (more location variety after 10, regular pitches after 20, Juice/OD after 30), ruled 10 Dec: `ModeRun.Escalate()` + ChallengeRulesTests exist.
- HR Challenge free-swing version (10 Dec): looks like the MARATHON preset covers it (D146). Confirm with him.
- Visible CPU pitching change after a big inning (D13, 5 Dec) and the dejected walk-off (Q32/Q31): PitchingChange and Dejected code exists.
- Jump kick at home on won races (owner 10 Dec, queue m6): PlateFinish code exists.
- Ball never swells (queue s12k) covers the "ball size on homers" grievance #246; distance tag at the landing spot is BUILT (parity row 17) for grievance #242. Check the overhead shots.
- Comebackers mix snag and leap, never 3 in a row (7 Dec): landed U1207.0828.

## ALREADY COVERED (a row clearly covers it)
- Ground cam outside the stadium, more out-of-park presentations, spray chart as a special OD show + homer replay from the 3D spray chart: R153.
- LEAVING SHOT on some normal homers (BACKLOG l.270): R107.
- Landing-spot cam, mini-park view, switching angles mid-flight on long homers: R107.
- Owner's low down-the-line DERBY/LINE/WALL cams (shows.md l.94, l.109): R65 step 2.
- Side-angle homer landing cam "poorly executed" (WEEKEND_LOG l.21): R122.
- In-box celly on no-doubters / homer swagger (TASTE l.96, BACKLOG l.293): R95 + R121.
- K cellys, ump ring-ups, Drive cellys, celly at the bases (D179): R100, R99, R121, R45.
- Pump-up rounding first and scoring at home: R121.
- OD show web parity, behind-the-batter cam, ball held rising out of the park, air props out of frame: R36, R85, R86.
- Into Orbit tilt: R94. Trail cam hitch: R104. Trail cam cut on RF concourse homers: R147. Scoreboard slow-down: R105.
- Scoreboard hit spectacle (8 Dec: ball size, short-out, angles): R32 + R105.
- Halo board hype while you pitch (D18): R106.
- Suspense on high deep flies (D157): R58. Homer camera variety / D158: R65.
- Rocket flame and smoke, Overdrive screen-border flames, ball on fire in the pitcher's hand: R118, R129.
- Lit-bat ghost fire trail (PL3): R42.
- Locked In on homers: R43.
- Defense camera plan (tracking cam on throws, catch cam, bag close-up at first, MAKE THE PLAY pan): R69, R133.
- Throw speed out of the hand: R133. Crow-hop throw-ins, one-handed catch, camped catches: R117.
- Dive timing, dive close-up, dive-and-miss backup: R113, R56.
- Double play turn, 2B/SS flip mocap: R51 (M1/M2).
- Steals, catcher throw, tag at 2B, fist pump: R114. Plays at the bag too bang-bang, force vs tag bug: R115. Whole play at a bag: R132.
- Errors, eaten-up close-up (BACKLOG l.291): R60. Comebacker snag readability: R53. QTE comebacker presentation + ball-ride shot: R142.
- OFF THE BAG: R130. Moon hop (D28): R131. Third-out snap-back: R101. Baserunning one clock + runner diamond + GO/HOLD timing: R109.
- Catcher receiving (owner's 9-quadrant set): R152. Stretch delivery revisit: R149.
- CPU batter loads/swings, "defeated" strike reaction: R92. Pitching feedback readability: R102. Placards over pitcher: R59, R54.
- Pitch preview path, graded miss, tunnel lane: R9. Signature pitch per pitcher: R10. Wheel strength cue: R11. Juice pitch key fire: R22.
- Pitching camera zoom off: R91, R61. Landscape pitching view: R127. Overdrive duel faceoff (D6): R35. CPU OVERDRIVE ACTIVE callout: R55.
- HR Challenge: perfect-perfect buff (R16, R125), OD split (R17), Bullseye (R20), skipped homers keep flying (R72), start tap leak (R57), spray chart look (R52, R78), streak/milestone callouts (R145), Target Practice (R140), distance counter (R84).
- Brawls, benches, fight captures (BACKLOG l.76): R108. Crowd on defense, home/away crowd (BACKLOG l.22): R96. Umpires: R98, R99.
- Ball flight variety (slices/hooks, screamers, hang-time scrapers, top-of-wall bounce): R111, R112, R137.
