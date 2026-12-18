# Grievances (FROZEN 18 Dec: BACKLOG only. Owner OK: JANK_LIST.md is the one scoreboard; live rows moved there. Do not update this file or the sheet.)

Source of truth for the OWNER is the sheet: https://claude.ai/artifact/KAZ3qiL2BevSUF2i2k9HPq . This file mirrors it for the agents (Claude master/lanes and ASTRA 1). Exported 2026-12-15 at sheet revision 90 (statuses synced from Astra 15 Dec ~5 pm); 16 Dec playtest verdicts synced at sheet revision 94 (rows touched: 31, 32, 34, 39, 45, 64, 75, 86, 87, 111, 204, 226, 279, 280, 305, 328, 359-361, 363, 390; new rows 401-407). Rows not touched may lag the sheet.
Status values: Open, Being built, On your phone: check it, Fixed (you OK'd), Still wrong, After launch.

## How Claude and Astra use this (owner, 15 Dec: "so you and codex can freely communicate there")
- **Where:** this file lives in `lwjeffrey57/moonshot-mayhem` on branch `claude/serene-allen-b7ek6h`. ASTRA 1 reads it with `gh api "repos/lwjeffrey57/moonshot-mayhem/contents/GRIEVANCES.md?ref=claude/serene-allen-b7ek6h" -H "Accept: application/vnd.github.raw"`.
- **Claude (the master) owns this file and the sheet.** New owner complaint = new row in the sheet AND here, same turn; status changes land in both.
- **Astra writes back in its own file** `Proof/astra/GRIEVANCES_ASTRA.md` on `outside/astra` (no merge fights): one line per update, `#<sheet row> · R<n> · <new status> · <what changed, commit hash, proof path>`, or a question/disagreement on a row. The master folds those into the sheet and this file at every review and answers questions on PR #1.
- **Status rules:** "On your phone: check it" only after a master PASS + install; "Fixed (you OK'd)" only on the owner's word; "Still wrong" when he says so. Never mark your own work Fixed.
- **Row** = the RULED_TO_BUILD.md row that is the build spec. Build from that row, not from this summary.


| # | Grievance | Area | Status | Who's on it | Owner notes | Row |
|---|---|---|---|---|---|---|
| 2 | Swung at a ball out of the zone and it was called BALL | Hitting | On your phone: check it | Astra |  | R46 |
| 3 | Contact buzz missing or too weak on homers | Haptics | On your phone: check it | Astra |  | R82, R70 |
| 4 | Stick / hitting circle feel: no grab pulse, can't feel the zone edge | Haptics | Fixed (you OK'd) | Astra |  | R71 |
| 5 | Distance counter stopped at 2300 ft mid-flight | Homers | Being built | Astra | Ridge hits now match the drawn mountain; counter fix next build | R84, R27 |
| 6 | Skipped homer: stand-in dot, line and puff instead of the real fireball | HR Challenge | On your phone: check it | Astra |  | R72 |
| 7 | Skipped trail lingers into the next pitch after it landed | HR Challenge | On your phone: check it | Astra |  | R72 |
| 8 | Fire trail stops at the first bounce (concourse, seats) | Homers | On your phone: check it | Astra |  | R93 |
| 9 | Spray chart: circles around the ball and landing, flat 2D ball | HR Challenge | Being built | Astra |  | R78 |
| 10 | Overhead homer trail too thick / doesn't match the trail cam | Homers | On your phone: check it | Astra |  | R79 |
| 11 | Locker trail preview sucks: flat ball, no real trail | Locker | On your phone: check it | Astra |  | R24 |
| 12 | Trail mastery steps barely look different (Base vs 3 vs 5) | Locker | Open | Fable (Wed+) |  | R23 |
| 13 | Ground outside the park flat, uniform and boring (spray view, end card, past the mountains) | Look | Being built | Astra | Pass 1 sent back: spray view barely changed | R77 |
| 14 | Roofless convenience store outside the stadium | Look | Open | Astra |  | R87 |
| 15 | Alien cruise liner should float in the lava in deep right | Look | Open | Astra |  | R83 |
| 16 | Into Orbit camera tilted too far down | OD shows | Open | Astra |  | R94 |
| 17 | Overdrive high cam cuts away before the ball climbs | OD shows | Open | Astra |  | R85 |
| 18 | Every special OD homer has the same opener off the bat (web build does this better) | OD shows | Open | Fable 2 (Wed) |  | R86 |
| 19 | Awkward gap between shots; above-the-ball sequence needs work for all homers | OD shows | Open | Fable 2 (Wed) |  | R86 |
| 20 | In-the-box celly gone on no-doubters | Homers | Open | Fable 2 (Wed) |  | R95 |
| 21 | Game resets to Razor stepping in after a game or challenge ends | Flow | Open | Astra |  | R90 |
| 22 | Mocap players don't feel CONNECTED to the playing surface: skating and sliding feet, floating, run cycles not matching ground speed, fielders gliding into catches and throws, batters/pitchers not planted, umpires drifting | Animation | Open | Fable 1 (FIRST job Wed) | One shared grounding system: foot plants locked, hips set so feet reach the ground, slope-aware, stride matched to speed | R97 |
| 23 | Fielders skate in place; gaining ground isn't believable | Fielding | Open | Fable 1 (Wed) |  | R80 |
| 24 | Defense camera hand-off from the pitching cam is weak | Fielding | Open | Fable 1 (Wed) |  | R69 |
| 25 | Running catches: timing off: glove comes up at the wrong moment (should rise late, in rhythm with the stride), body and glove don't turn to meet the ball, the ball vanishes into the chest instead of the glove | Fielding | Open | Astra (its job 10 research) + Fable 1 | Never change the ball flight or the fielding circle | Job 10, R80 |
| 26 | Dive and miss: fielder takes way too long to get up and get the ball, but speeding him up risks looking goofy (sprinting/sliding unnaturally) | Fielding | Open | Fable 1 + Astra (its dive research) | Real-ball fix: the nearest teammate backs up the play and gets the ball; diver pops up athletically (roll to feet, M4 mocap); camera cuts to the backup so nobody has to run unnaturally fast | R56, PL111 |
| 27 | Double play: 2B teleports to the bag | Fielding | Open | Fable 1 |  | R51 |
| 28 | Comebacker snag by the CPU pitcher not clearly a catch | Fielding | Open | Fable 1 |  | R53 |
| 29 | Errors on defense aren't clear | Fielding | Open | Fable 1 |  | R60 |
| 30 | Big swing-and-miss: too quick, twirls instead of losing balance | Animation | Open | Fable (after fielding) | Recapture the mocap if the retime can't sell it? | R81 |
| 31 | CPU batter loads and swings: timing not believable | Pitching | Still wrong | Pitching lane (Fable feel) | 16 Dec: hitters' timing, swings and bat speeds not believable; timing maybe a little better. CPU swings and timing saved for Fable | R92 |
| 32 | Pitch preview path bows away from the real flight | Pitching | Still wrong | Astra (its research) | 16 Dec: some progress, but pre-pitch trajectories and break paths still not there. Next: the tunnel target job (target picture first, then build to it) | R9 |
| 33 | Speed-change reward only counts four-seamers | Pitching | On your phone: check it | Astra (its research) |  | R10 |
| 34 | HUD covers the pitch in flight | Pitching | Fixed (you OK'd) | Astra | 16 Dec: YES, likes HUD clearance on by default | HUD clearance |
| 35 | Crowd isn't in it on defense | Sound | Open | Astra (audio pass) / Claude |  | R96 |
| 36 | Streak screen and animation suck | Screens | Open | Master (Canva) + Screens (Wed) |  | R88 |
| 37 | Streak only counts the daily challenge | Progression | Open | Screens (Wed) | Ruled: any finished game counts | R89, D176 |
| 38 | Milestones: clearing a notification instead of claiming XP; hard to find ones below | Screens | Open | Screens (Wed) |  | R76 |
| 39 | Contact swing button (ruled: one swing, POWER becomes SWING) | Hitting | Fixed (you OK'd) | Astra | Test switch first, you playtest. 16 Dec: YES, likes One Swing | R64, D180 |
| 40 | Menus for every mode need a heavy rework (mode menu, HR Challenge, bullpen, My Squad) | Screens | Open | Screens + Canva |  | R14 |
| 41 | Loading screen rocket fire faces the wrong way | Screens | Open | Screens (Wed) |  | Wed queue |
| 42 | Copy: wordy tips, LV vs LVL, hard-coded THE, renames | Copy | Being built | Screens (Wed) | Batch 2 logged; re-copy pending | copy sheets |
| 43 | Mode presentation before each league stop is jumbled | Leagues | Open | Screens + Campaign |  | R50 |
| 44 | Light towers still disliked | Look | Open | Master mocks |  | R44 |
| 45 | Playing surface ugly up close on mobile (pitching view) | Look | Still wrong | Fable | 16 Dec: field still looks very ugly (see row 363) | R48 |
| 46 | Backstop wall + fans | Look | Open | Fable |  | R49 |
| 47 | Scoreboard gets hit too often; needs a hard repass | Look | Open | Shows + Canva |  16 Dec: keep as is for now (as long as flights read true); the scoreboard needs a full rethink later: location, design, how often it is hit (goes with the R135 stadium layout pass). | R32 |
| 48 | Juice/OD bat fire doesn't read as real fire; ignition is boring | Look | Open | Fable |  | R42 |
| 49 | CPU OVERDRIVE ACTIVE callout competes with the pitcher | Screens | Open | Screens |  | R55 |
| 50 | Locked In: missing on homers, awkward stand at the base | Shows | Open | Fable |  | R43 |
| 51 | Cosmetic clips through the upper chest, too big | Locker | Open | Cosmetics |  | R15 |
| 52 | Pause and sound buttons: design and placement before launch | Screens | Open | Screens |  | copy sheet |
| 53 | Umpires get in the way of shots | Umpires | Open | Fable 1 (with defense cams) |  | R98 |
| 54 | Umpire positioning on calls at the bases and the plate | Umpires | Open | Fable 1 |  | R98 |
| 55 | Umpire sizing feels off | Umpires | Open | Fable 1 |  | R98 |
| 56 | Home plate ump sometimes skips the STRIKE animation | Umpires | Open | Astra (bug) |  | R98 |
| 57 | Need more home plate umpire animations + a few ring-up mocaps | Umpires | Open | You (mocap) then Fable | On your mocap list | R99 |
| 58 | No strikeout (K) celly animations when pitching | Pitching | Open | Astra (bug) |  | R100 |
| 59 | Celly mocaps from my Drive missing from the game (taunt, pump up the crowd, swing dance, shimmy, admire...) | Animation | Open | Astra |  | R100 |
| 60 | Fielders snap back into position for a frame or two after the 3rd out, before the between-innings transition (should be a smooth pan into it) | Fielding | Open | Astra (snap bug) + Fable 1 (pan) |  | R101 |
| 61 | Missing flair and taunting (pitcher K cellys, hitter bat flips/admires/taunts) before launch | Animation | Open | You (mocap by ~21 Dec), then Astra/Fable | Shot list: MOCAP_LIST M6-M12 | M10, M11 |
| 62 | Every pitch feels about equally effective; no skill in the input | Pitching | Being built | Astra (P14 research) + Pitching lane | Graded miss, true preview, tunnel lane, signature pitches | R9, R10, R11 |
| 63 | Pitching controls placement (two-thumb, floating stick, wheel up-left) | Pitching | On your phone: check it | Astra (V2) |  | P11 |
| 64 | Pitches don't look alive / nasty out of the hand; no 2-seamer | Pitching | Still wrong | Astra (phase 2) + Fable feel | 16 Dec: generally better but not quite there yet; perfect pitch trajectories and break (late bite the same); flight needs another pass to feel nasty as Astra envisioned 16 Dec (later): "honestly the pitch trajectories and break paths just suck right now with the most recent changes astra made to them." Tonight's #1 Astra job, target first. 16 Dec: TUNNEL V2 OFF A/B: "old paths feel better but they're not perfect" -> V2 default OFF next build; Fable 2 builds from the web formula toward port/look/targets/pitch_refs. | P7, P8 |
| 65 | Juice pitch trails thin, some Juice breaks jagged mid-path, fatigue doesn't change the pitch | Pitching | Open | Pitching lane |  | Theme 3 |
| 66 | Juice pitch key fire: Look A vs Look B | Pitching | Open | Pitching lane (stills for you) |  | R22 |
| 67 | Pitch strength cue on the wheel (thin ring vs tiny marker) | Pitching | Open | Pitching lane + Canva |  | R11 |
| 68 | No reward for a great pitch (nothing like squaring one up) | Pitching | Open | Pitching lane | K cellys (R100) help | Theme 4 |
| 69 | Never get an Overdrive showdown as the pitcher / OD duel faceoff | Pitching | Open | Screens + Shows |  | R35 |
| 70 | Juice/Overdrive on the mound feel like an afterthought; too many Juice pitches | Pitching | Open | Pitching lane | Hold-to-Juice is on your phone | Theme 5, P13 |
| 71 | GASSED too quiet; count hard to keep track of | Pitching | On your phone: check it | Screens |  | Theme 6 |
| 72 | Placards cover the pitcher / the ump (righty vs righty, lefty batter) | Pitching | On your phone: check it | Astra |  | R59, R54 |
| 73 | Lefty pitcher cut off at the left edge of the pitching cam | Pitching | Open | Pitching lane |  | Theme 7 |
| 74 | Delivery pauses before release instead of throwing gas | Pitching | On your phone: check it | Astra (Drive delivery) |  | P15, D160 |
| 75 | Catcher receiving doesn't feel like playing catch (mitt drifts, stiff low catches) | Pitching | Still wrong | Astra (V3 finish) | 16 Dec: better (Astra's spine/hips fix) but needs way more work 16 Dec (U1216.0742): ball NOT in the mitt, palm clipping through (port/look/phone_270.jpg); glove angle not believable, ball goes through the laces instead of the pocket (phone_271.jpg). 16 Dec: sometimes the ball TELEPORTS into the mitt from where it lands (forced into the glove) instead of the catcher beating the ball to the spot; kills the pitch break/life. | P5 |
| 76 | CPU batters: an S-power hitter feels the same as an F | CPU batters | Open | Pitching lane |  | Theme 2 |
| 77 | CPU batters: rushed strike reactions, robotic takes | CPU batters | Open | Pitching lane (Fable feel) |  | R92 |
| 78 | CPU batters' bats should catch fire on Juice/Overdrive (see the threat from the mound) | CPU batters | Open | Shows |  | R42b |
| 79 | CPU chases outside pitches with two strikes too often (49 of 59 in Astra's test) | CPU batters | Open | Difficulty review 19 Dec |  | R6 |
| 80 | QTE throw to 1B too slow out of the hand (should be a rocket like throw-ins) | Fielding | Open | Astra (phase 2) |  | F2 |
| 81 | Make-the-play QTE cam jerky; doesn't show the infielder fielding cleanly | Fielding | Open | Fable 1 |  | F4 |
| 82 | Stray ball in the baserunning QTE at a bag (seen at 3B) | Fielding | Open | Astra (F7) |  | F5 |
| 83 | Outfield throws: skating, first frame clips the wall | Fielding | Open | Astra + Fable |  | F6 |
| 84 | Awkward frame or two after a throw (floating, frozen in ready) | Fielding | Open | Fable 1 |  | F7 |
| 85 | Crow-hop scoops look like stumbling; no proper route around the ball | Fielding | Being built | FABLE 3 |  16 Dec owner: the ball pops into his glove while he is several feet to the side of it; he does not charge through the ball, he skates in place. Fable 3: route onto the ball's line, charge through it, the ball into the pocket on its own path. | F8 |
| 86 | 1B floating / not planted on force outs; stretch not timed to the ball | Fielding | Still wrong | Astra (phase 2) | 16 Dec: better about being on the base, but the stretch doesn't seem to play or be timed with the ball. Passable for now; smoother once defense-cam ball tracking is perfected | F2, job 8 |
| 87 | Gloves: improved by Astra but need another pass: angle on the hand, the RIGHT-HANDED glove for the hand it's on (lefty vs righty), size, 1B hand clipping the glove | Fielding | Still wrong | Astra (Glove Fit v2) + Fable review | Your 15 Dec check: better, not done. 16 Dec: some infield glove angles still off; MAKE THE CATCH still (port/look/phone_269) shows the glove tilted at an angle instead of his hand resting in it as an extension of the hand. Pitcher glove: row 407 16 Dec: camped catch stills (port/look/phone_272.jpg): outfielder glove looks OVERSIZED and the angle is off on the overhead catch. | F3, R116 |
| 88 | Infielders fielding grounders not smooth: no athletic angle, poor transfer, throw not on one line | Fielding | Open | Fable 1 + Astra (its research) |  | Plan 12 Dec |
| 89 | Not enough defense camera angles on balls in play (low side cam, 1B cam for bang-bang plays) | Camera | Open | Fable 1 |  | R69 |
| 90 | Outfield throw-ins: not smooth, same angle and same animation every time | Fielding | Open | Fable 1 + Astra |  | Plan 12 Dec |
| 91 | Outfield throw to a base never shown as one complete play (field, throw, flight, tag) | Fielding | Open | Fable 1 | Our weakest area (your words) | Plan 12 Dec |
| 92 | Throws not shown all the way (routine throw to 1B, catcher throws on steals) | Fielding | Open | Fable 1 |  | Plan 12 Dec |
| 93 | Runners are never thrown out at home; no real slide or tag animation | Base running | Open | Fable + mocap |  | Backlog |
| 94 | Runners sped up, teleporting or passing each other to catch up (one clock broken) | Base running | Open | Astra (timing audit) |  | Timing audit |
| 95 | Batter doesn't flow from the swing into the run to first (no swing-to-run blend) | Base running | Open | Fable + mocap |  | Backlog |
| 96 | Plays at the bag: fielder not squared to the throw, ball not shown coming | Base running | Open | Astra (phase 2) |  | F5, job 5 |
| 97 | Skipping a ball in play can leave runners mid-base or skip the celly at the bag | Pace | Open | Fielding lane | Smart skip needs your OK | R45, D173 |
| 98 | Bat is 60-80 cm from the ball on the contact frame | Presentation | Open | Hitting/bodies lane | Must not change hitting feel | Backlog |
| 99 | Same homer camera too often; little variety off the bat on regular homers | Camera | Being built | Fable 2 |  | R65, R86 |
| 100 | Calls land too early on rare high, long-hang deep flies (no suspense) | Presentation | Open | Astra |  | R58 |
| 101 | OUTTA HERE! and the horn land mid-show on Overdrive shows | Presentation | Open | Fable 2 |  | D7 |
| 102 | Corner foul balls take too long (~3.3 s) even though tap skips | Pace | Open | Shows |  | foul_smooth |
| 103 | HR card / callouts cover the hitter or the ball at contact | Presentation | Open | Screens |  | HR card |
| 104 | 3D spray chart breaks on far homers (park tiny, arcs lost, empty band) | HR Challenge | Open | Screens |  | Backlog |
| 105 | Stadium outside is a plain grey shell from high cams (needs a retro-classic facade) | Look | Open | Fable |  | Backlog |
| 106 | Rocket outside the park: weak flame trail, no smoke | Look | Open | Shows |  | Backlog |
| 107 | Every ball into lava needs the splash and the lava sound (volcano rivers too) | Presentation | Open | Shows |  | Lava rule |
| 108 | Effects (homer burst, trails) not yet as good as store packs; side-by-side owed | Look | Open | Shows |  | R12 |
| 109 | Spoken call missing on special landings (e.g. MELTDOWN! at the Cove) | Sound | Open | Shows + sound |  | R29 |
| 110 | CPU batter 'defeated' reaction on a strike starts too late and looks rushed (fix without slowing pace) | CPU batters | Open | Pitching lane (Fable feel) | Start it on the call/mitt, shorter clips that overlap the next pitch's setup, never a wait | R92 |
| 111 | Pitching feedback (PERFECT! etc.) hard to see; use the room freed by the placard fades | Pitching | Still wrong | Pitching lane (Screens help) | Bigger, clear of the pitcher and the ball's path. 16 Dec: contact and cards better and timed well; could be more visible, maybe a little larger/lower and centered | R102 |
| 112 | Grandstands and upper decks look hollow from above (not solid) | Stadium | Open | Fable |  | D138 |
| 113 | Outside of the stadium needs real design (layout of structures, how it reads from high cams) | Stadium | Open | Fable + Astra (R77) |  | Backlog |
| 114 | Black crescent shows inside the stadium on wide high shots | Stadium | Open | Astra (with R77) | Spotted in Astra's 15 Dec stills | R77 |
| 115 | Most aerial Tripo props don't look good | Stadium | Open | Tripo hard pass |  | R66, R33 |
| 116 | Every Tripo model needs a keep/redo/cut pass (contact sheet) | Stadium | Open | Astra (R33 sheet) |  | R33 |
| 117 | Walk-off needs a cool stadium moment (instead of the mob clip) | Presentation | Open | Shows |  | D102 |
| 118 | HR Challenge menu needs a ton of work | Menus | Open | Screens + Canva |  | R14 |
| 119 | Mode menu + its sub-settings (hitting only vs full game) confusing | Menus | Open | Screens + Canva |  | R14 |
| 120 | Bullpen screen needs a serious UI overhaul | Menus | Open | Screens + Canva |  | copy sheet |
| 121 | My Squad needs a heavy UI overhaul (cards, perks, what's shown) | Menus | Open | Screens + Canva |  | copy sheet |
| 122 | Home: menu fatigue; milestones, rewards and XP not worth chasing yet | Menus | Open | Screens + Canva |  | R14, D153 |
| 123 | Tutorial needs a rethink (default swing, PCI, one swing) | Menus | Open | Screens |  | copy sheet, D180 |
| 124 | Loading tips too wordy; Overdrive needs a cooler explanation | Copy | Open | Screens |  | copy sheet |
| 125 | Gauntlet needs more design time | Modes | Open | Master + Campaign |  | copy sheet |
| 126 | League mode name undecided (Campaign? Conquest? Career? Season?) | Modes | Open | You |  | D181 |
| 127 | Early progression pacing: new player's first week not rewarding enough | Progression | Open | Astra (pacing sheet) + you (fresh profile) |  | R47 |
| 128 | Streak freeze system wording/design not right | Progression | Open | Screens |  | R28, R88 |
| 129 | Postgame 'this game' badges clutter: keep or cut? | Progression | Open | You |  | R75 |
| 130 | ALMOST THERE needs a visual, not just words | Progression | Open | Screens |  | copy sheet |
| 131 | Level titles stop at 50; need more | Progression | Open | Campaign |  | copy sheet |
| 132 | Welcome-back gifts for returning players not built | Progression | Open | Campaign |  | R30 |
| 133 | Hitting timing doesn't feel quite perfect; hard tiers need to stay fair | Hitting | Open | Difficulty review 19 Dec |  | R67 |
| 134 | Bat path + zone aim need a revision (you play zone a lot) | Hitting | Open | Hitting lane |  | R37 |
| 135 | Bat passes through the hands on some swings | Animation | Open | Fable | From the status sweep list | Sweep |
| 136 | Lefty hitters sit off-center in the batting view | Animation | Open | Astra (F4 handedness) |  | Sweep |
| 137 | Walk-ups end side-on instead of set in the box | Animation | Open | Cosmetics/Fable |  | Backlog |
| 138 | Gem bats look like glitter, not real gems; bat skins need a pass | Locker | Open | Cosmetics (Fable look) |  | Backlog |
| 139 | Locker celly preview doesn't show box / plate / bases facing | Locker | Open | Cosmetics |  | Backlog |
| 140 | HR Challenge start tap leaked into a swing | HR Challenge | On your phone: check it | Astra |  | R57 |
| 141 | Scripted opener replayed outside the first game | Flow | On your phone: check it | Astra |  | R26 |
| 142 | Pause menu: couldn't reach MAIN MENU | Menus | On your phone: check it | Astra |  | R73 |
| 143 | Spray chart arcs hard to see | HR Challenge | On your phone: check it | Astra |  | R52 |
| 144 | Backstop wall behind the plate needs a hard redesign (seen on every pitch from the broadcast pitching cam) | Stadium | Open | Fable (Canva target first) | Separate from the fans row | R49 |
| 145 | Lunar League feels like an endless grind; no clear board of stops up to the boss | Lunar League | Being built | Astra (board test) + Campaign lane |  | D169, R8 |
| 146 | No clear reason to replay the same content vs move on; maybe not enough leagues/teams for launch | Lunar League | Open | Master (stop & twist deck) + you |  | D117, R13 |
| 147 | Stops and twists need to be fun, each with a reason (rate the deck) | Lunar League | Open | You (rate keep/cut) |  | R13 |
| 148 | Progression pace: too grindy / not rewarding enough | Lunar League | Open | Difficulty review 19 Dec |  | D142, R6 |
| 149 | Screens, exposition and presentation for the league mode need a deep overhaul (rally cap, run over, cards) | Lunar League | Open | Screens + Canva |  | R50, copy sheet |
| 150 | Completing a challenge played PLAY BALL! with Razor back in the box | Lunar League | On your phone: check it | Astra |  | R63 |
| 151 | HOT CORNER card almost never comes up (needs a grounder to their 3B, ~1 game in 40) | Lunar League | Open | Campaign | Asked to explain it | D113 |
| 152 | Boss loss flow: no ad before RUN IT BACK, free replay, rally cap / 1-bar ad options | Lunar League | Open | Screens + Campaign |  | R7, R19 |
| 153 | Start scrappy: one club at lower ratings, earn clubs and stars | Lunar League | Open | Campaign |  | R41 |
| 154 | Can't pick to be the road team in Play Ball (team select revamp) | Modes | Open | Screens |  | D99 |
| 155 | HR Challenge: Juice can be spammed and decides scores more than skill | HR Challenge | Open | Campaign |  | D120 |
| 156 | Unity's special OD shows are far below the web game's (target: web side by side, then beat it) | OD shows | Open | Fable 2 (Wed) |  | R36 |
| 157 | Behind-the-batter OD cam showed the waiting spaceship/satellite (felt scripted) | OD shows | On your phone: check it | Astra | Keep them out of that shot | R36a |
| 158 | OD shows cut before the ball rises up and out of the stadium | OD shows | On your phone: check it | Astra | Plus the high-cam hold (R85) | R36b, R85 |
| 159 | Air props move into the ball's path / hit boxes too big (felt rigged) | OD shows | On your phone: check it | Astra |  | R66B |
| 160 | Air prop placement weird; add stationary hovering structures only monster flights can reach | OD shows | Open | Shows + Art |  | R66C/D |
| 161 | Regular homers: mostly straight-down overhead; picker reweighted, more cams never landed | Camera | Being built | Fable 2 / Shows | Step 1 on your phone | R65, D158 |
| 162 | Overdrive bat fire and flame/sound don't read as real fire | OD shows | Open | Fable |  | R42 |
| 163 | Volcano: an OD homer that really hits it should make it erupt (new show) | OD shows | Open | Fable 2 |  | Eruption |
| 164 | Juice/OD homers into lava: splash + lava sound everywhere (Cove, pit, volcano rivers) | OD shows | Open | Shows |  | Lava rule |
| 165 | Two ways into every homer: no-doubter in-the-box shot OR an organic ball cam opener | OD shows | Open | Fable 2 |  | Backlog |
| 166 | Leaving shot (above the ball as it leaves) wanted sparingly on some normal homers | Camera | Open | Fable 2 |  | Backlog |
| 167 | New in-the-box camera from behind the batter (swaggy exit from the box) | Camera | Open | Fable 2 + mocap |  | Backlog |
| 168 | Jets, lights, lasers, aerials should be able to play together on one homer | OD shows | After launch | Shows | From-below jet shots at launch | D41 |
| 169 | OD buzz / haptics during shows | Haptics | On your phone: check it | Astra |  | OD buzz |
| 170 | Props outside the stadium placed randomly; no logic to the layout (should read like a real moon base around the park, reachable by plausible drives) | Stadium | Open | Fable + Shows | Ties to R77 terrain and R66 air props | Outside layout |
| 171 | The game just looks ugly at times (lighting, materials, textures, some angles) | Look | Open | Master (look audit) + Fable | Plan: a gallery of the ugliest frames from your phone + targets for each | Look audit |
| 172 | Certain Tripo assets (bodies and props) don't look good next to the rest of the game | Look | Open | You (keep/redo/cut) + Tripo/Fable | Astra's photo sheet R33 sets up your calls | R33 |
| 173 | Bat mastery: the final step must look incredible next to the base (v3 Canva target) | Mastery | Open | Fable (Cosmetics) |  | D166 |
| 174 | Trail mastery to the v3 target (Fire / Aurora / Lightning x Base..Ascended) | Mastery | Open | Fable (Cosmetics) | Mock approved (D172). Build notes: keep each trail's colors at every step, ball always visible | R23, D172 |
| 175 | Locker mastery preview from the trail cam, on screen | Mastery | Being built | Astra/Cosmetics | Locker preview reframed today | D171, R24 |
| 176 | Base trails not consistent with the Juice trail they came from | Cosmetics | Open | Cosmetics |  | R24 |
| 177 | Equipping is per player and tedious: equip for the whole lineup, 'just for him', shuffle per slot | Cosmetics | Open | Cosmetics + Screens |  | R25 |
| 178 | ITEM UNLOCKED reveal should show the item live (animated trail, real bat) and feel exciting | Cosmetics | Open | Cosmetics |  | Reveal |
| 179 | Unlock pacing: an unlock or reward every session in week 1, level-up after game 1 | Progression | Open | Campaign |  | R47 |
| 180 | Is level 50 enough? Assess progression pace and feel (grindy vs rewarding) | Progression | Open | Difficulty review 19 Dec |  | D142 |
| 181 | Starter Pack, Pass contents and store not built yet (13+ rating, age question) | Progression | Open | Campaign/purchases |  | R1, R2, D97 |
| 182 | Blue Day sky needs a polish pass (kept; serviceable for now); Black Hole sky wanted | Cosmetics | Open | Cosmetics (closer to launch) | D182: keep Blue Day, polish nearer launch | D168, D182 |
| 183 | Fireworks Locker kind (ten looks) not built | Cosmetics | Open | Cosmetics |  | Backlog |
| 184 | Trophy and badge icons are phone emojis (look different per device, off-brand): need our own icon set | Menus | Open | Screens + Canva |  | R76 |
| 185 | Floating BACK button covered list rows (Trophies) | Menus | On your phone: check it | Astra |  | R76 |
| 186 | Every mode not fleshed out yet: own reason to replay, screens to UI v1, spectacle moment | Modes | Open | Screens + Campaign |  | Backlog |
| 187 | HR Challenge default mode still undecided | Modes | Open | You |  | D146 |
| 188 | Gauntlet doesn't feel fair yet (timing and strike location control) | Modes | Open | Hitting lane |  | Backlog |
| 189 | Runner diamond on balls in play (you'll send an example) | Presentation | Open | You (example) then Screens |  | D152 |
| 190 | Hitting camera lower/centered option (ruled, Wed) | Camera | Open | Shows |  | D154 |
| 191 | Results screen: no 'you beat X% of players' moment; NEW RECORD! only small | Menus | After launch | Screens |  | Backlog |
| 192 | First-time experience must be extremely good (store page to first swing) | Menus | Open | Screens |  | FTE plan |
| 193 | Settings / pause menu crowded with test rows; release build must be clean | Menus | Open | Ship-clean lane (from ~21 Dec) |  | Backlog |
| 194 | Tap mode design page owed | Menus | Open | Master |  | D105 |
| 195 | In-play camera is jerky on balls in play | Camera | Open | Fable 1 (after fielding is smoother) |  | R69, Theme 8 |
| 196 | Smooth TRACKING CAM on throws: follow the ball fielder to fielder at its real speed, not the same shot every time | Camera | Open | Fable 1 |  | F1 |
| 197 | Catch camera: show the glove meeting the ball clearly on tough catches | Camera | Open | Fable 1 |  | R69 |
| 198 | Close plays need a short slow-mo beat and a camera that shows the bang-bang moment | Camera | Open | Fable 1 |  | Plan 12 Dec |
| 199 | Defense cams the same quality for CPU and human defense | Camera | Open | Fable 1 |  | F9 |
| 200 | YOUR (human) Juice pitch trails look weak: thin, not nasty, some breaks jagged mid-path | Pitching | Open | Pitching lane (Fable look) | Same ball and trail look in every view | Theme 3, R22 |
| 201 | Pitching input not final: left-thumb scheme still undecided; hold-and-release as built felt unintuitive | Pitching | Open | Pitching lane | Controls V2 on your phone | P2, P3, P11 |
| 202 | PERFECTs must take skill: no timing rhythm you can repeat every pitch | Pitching | Open | Pitching lane | Ring speed varies by pitch, count, fatigue, control | P4 |
| 203 | Inputs feel too alike: a pitcher's command (and each pitch's) should make PERFECT easier | Pitching | Open | Astra (P14) + Pitching lane |  | P14b |
| 204 | Chasing PERFECT isn't a hook yet: a small miss should visibly separate aim from result | Pitching | Still wrong | Astra (graded miss, hollow ring) | 16 Dec: command maybe a little better, but the PCI/timing system needs work; not intuitive how/why you miss (without spelling it out) | P14c, R9 |
| 205 | Unique wheel per pitcher (3-4 pitches + signature) not built | Pitching | Open | Astra (R10) + Pitching lane |  | Plan call 3, R10 |
| 206 | Hold-to-Juice: which Juice pitch pairs with each regular pitch, and how to cancel, still open | Pitching | On your phone: check it | Astra | Hold built; pairs/cancel to settle | P13 |
| 207 | Fatigue doesn't change the pitch shape (GASSED should look tired) | Pitching | Open | Pitching lane |  | Theme 3 |
| 208 | Pitching haptics: Juice power-up, pick tick, PERFECT location vs power | Haptics | On your phone: check it | Astra |  | P13b-e |
| 209 | Human and CPU pitches must fly and look the same in every view | Pitching | Open | Pitching lane |  | P9 |
| 210 | Held finish on OD show openers can read as a frozen frame (needs a real admire clip) | OD shows | Open | Fable 2 + mocap |  | od_finish |
| 211 | HR card at contact: how it fades (keep 2 s / 1 s / tag waits / snaps clear on the cut) never decided | Presentation | Open | You | Rec: snaps clear on the cut | Card fade a-d |
| 212 | OD vs OD showdown banner wider than a phone at its stamp; needs the faceoff redo | Presentation | Open | Screens + Shows |  | D6, R35 |
| 213 | Foul-ball camera and presentation polish | Presentation | Open | Shows |  | D76 |
| 214 | No robbed-homer moment at the wall (big catch presentation) | Presentation | Open | Fable 1 + Shows |  | Backlog |
| 215 | Celly at the bases after extra-base hits rarely shows / no variety | Presentation | Open | Fable + mocap |  | D179, M11 |
| 216 | Announcer: decide if, how and who (must not be filler) | Sound | Open | You (voice test) |  | D87 |
| 217 | Specific shows each need a polish pass vs the web build: Lights Out, Laser, Satellite, Orbit, Earth/Blue Fire, Jets | OD shows | Open | Fable 2 |  | Show docs |
| 218 | Level-up and XP bar moments should feel bigger (count-up, veil, sound) | Presentation | Open | Screens/Motion |  | XP bar |
| 219 | Payout page and postgame flow: too many screens, needs to feel rewarding and fast | Presentation | Open | Screens |  | Payout |
| 220 | Lit bat (Juice/OD) should leave a ghost fire trail on the swing | Hitting | Open | Shows (Fable look) | From the prelaunch list (8-11 Dec); may be partly done | PL3 |
| 221 | HR Derby/Challenge: no fielders on the field; its own homer presentation | HR Challenge | Open | Screens + Shows | Prelaunch list | PL6 |
| 222 | Wall balls: outfielder should get there faster without looking goofy | Fielding | Open | Fable 1 | Prelaunch list | PL9 |
| 223 | Lighting: every model as well lit as Razor (PS2/PS3 feel), materials + post-process push | Look | Open | Look audit + Fable | Prelaunch list | PL10, PL64 |
| 224 | More walk-ups and more batting stances (incl. a waggle that keeps the hands on the bat) | Animation | Open | You (mocap) + Fable | Prelaunch list | PL16, PL18, PL86 |
| 225 | Every player card has the right position and handedness (bats/throws) | Menus | Open | Astra (F4 handedness) | Prelaunch list | PL20 |
| 226 | TUNNELED! call when two pitches tunnel back to back (trails merge) | Pitching | Still wrong | Astra (R9 tunnel lane) | Prelaunch list. 16 Dec: tunneling needs a lot of work (green streak + overlays: row 403) | PL22 |
| 227 | GASSED should get more punishing each pitch you leave him in; stamina UI | Pitching | Open | Pitching lane | Prelaunch list | PL23 |
| 228 | Reward screen after every win/stop: XP earned, bars filling, unlocks, great-looking | Progression | Open | Screens | Prelaunch list | PL25 |
| 229 | ADVANCE / HOLD buttons come up late with a pause; should be timed into the live play | Base running | Open | Screens + Fielding | Prelaunch list | PL28 |
| 230 | Comebacker QTE animations and outcomes still behind the web game | Fielding | Open | Fable 1 | Prelaunch list | PL29, PL107 |
| 231 | QTE screens and inputs: look better, feel responsive | Menus | Open | Screens | Prelaunch list | PL31 |
| 232 | Hands in close shots look wrong (e.g. open throwing hand on a fist pump) | Animation | Open | Fable | Prelaunch list | PL34 |
| 233 | Older iPhones: frame-rate floor, quality setting; memory jumped 170 to 320 MB | Performance | Open | Astra (F6 frame cost) | Prelaunch list | PL35 |
| 234 | Ball flights: not enough variety ('I've seen all the ways the ball comes off the bat') | Hitting | Open | Hitting lane | Prelaunch list | PL44 |
| 235 | Haptics sweep: stronger, more responsive, scaled to the moment, everywhere | Haptics | Being built | Astra (F5) | Prelaunch list | PL46 |
| 236 | Stadium light show: park goes properly dark, then a real show (match web, go further) | Stadium | Open | Fable 2 | Prelaunch list | PL47 |
| 237 | Halo board: full-width ribbon animations like a college stadium | Stadium | Open | Shows | Prelaunch list | PL48 |
| 238 | Skybox: the Earth should be brighter and stand out (Earthrise) | Look | Open | Shows | Prelaunch list | PL70 |
| 239 | CPU outfielder throws with no throw animation (fire trail only) | Fielding | Open | Fable 1 | Prelaunch list | PL84 |
| 240 | After an HBP or brawl the rating arrows stay on the card | Menus | Open | Screens | Prelaunch list | PL85 |
| 241 | Animation review gallery so you can approve animations without hunting for them in play | Tools | Open | Astra/Cosmetics | Prelaunch list | PL87 |
| 242 | Homer distance label should sit at the landing spot in overhead shots | Presentation | Open | Shows | Prelaunch list | PL91 |
| 243 | MAKE THE CATCH! shows too late on defensive comebacker QTEs | Fielding | Open | Screens | Prelaunch list | PL92 |
| 244 | Callouts inconsistent: JUICE PITCH! + pitch name hard to read, jumps mid-pitch | Presentation | Open | Screens | Prelaunch list | PL93 |
| 245 | Lost-in-the-lights error plays an awkward pick-up-off-the-ground clip | Fielding | Being built | Fable 1 | Prelaunch list 16 Dec owner: the OF does the pick-up-off-the-ground frame while the ball is still hitting him in the head; Fable 1 today (row LOST IN LIGHTS V2). | PL96 |
| 246 | Ball size on homers inconsistent across views | Presentation | Open | Shows | Prelaunch list | PL99 |
| 247 | Needle timing QTE on defensive throws | Fielding | Open | Fielding lane | Prelaunch list | PL100 |
| 248 | Theme song and theme sting not found yet | Sound | Open | You + Sound | Prelaunch list | PL104 |
| 249 | In-between moments must be as good as the core game (every moment between pitches/plays) | Presentation | Open | Screens + Shows | Prelaunch list | PL105 |
| 250 | Outfield diving catches: readable from the high view, polished close-up by launch | Fielding | Open | Fable 1 | Prelaunch list | PL108 |
| 251 | Catch at the wall close-up (you send a wall-catch capture) | Fielding | Open | You (mocap) + Fable | Prelaunch list | PL109 |
| 252 | No automatic 'ate him up' on defense: you should get the QTE (Moon hop excepted) | Fielding | Open | Fielding lane | Prelaunch list | PL110 |
| 253 | Player portraits should become each player's baseball card; Tripo chins still odd | Menus | Open | Screens + Art | Prelaunch list | PL117, PL118 |
| 254 | Locker UI looks obviously vibe-coded: needs a real design pass | Locker | Open | Screens + Canva | Prelaunch list | PL119 |
| 255 | Trail sounds (Stardust twinkle, Rainbow crackle, Aurora airy...) | Sound | Open | Sound | Prelaunch list | PL120 |
| 256 | Hitters look at the zone, not the ball (real hitters track the ball) | Animation | Open | Hitting lane | Prelaunch list | PL125 |
| 257 | Sound: replace the placeholder sounds (must-replace list owed) | Sound | Open | Master (list) + Sound |  | D93 |
| 258 | Trail cam does an awkward 'pan up' hitch when the ball clears the halo or any object (anti-clip dodge); should stay smooth | Camera | Open | Fable 2 (with OD shows) | Better after Fable's earlier pass, not perfect. Fix: plan the camera path ahead (look-ahead), ease over obstacles early, or let thin objects fade instead of dodging | R104 |
| 259 | Ball slows down too much before hitting the scoreboard (only a genuinely dying ball should look slow) | Homers | Open | Astra (small) | Keep real speed into the board; any slow-mo only AFTER impact | R105 |
| 260 | Scoreboard getting hit: better than before but still weak (needs a real spectacle) | Stadium | Open | Fable 2 + Shows |  | R32 |
| 261 | Scoreboard visuals in general are weak (design, graphics, how it's lit) | Stadium | Open | Shows + Canva target |  | R32 |
| 262 | Halo board needs better animations and pump-up graphics (HOME RUN!, crowd prompts, big moments) | Stadium | Open | Shows + Canva target |  | PL48, R106 |
| 263 | Halo board looks bland like the web game: lighting, what's shown on it, how it reads, plus copy | Stadium | Open | Shows (Fable look) + Canva target |  | R106 |
| 264 | Long homers can feel dragged out: need more variety so you WANT to sit and admire them (landing-spot cam, 3D spray-chart mini-park, switching tracking angles mid-flight, leaving shot) | Homers | Open | Fable 2 (with OD shows) | Trail cam stays the default, but not every time | R107 |
| 265 | Brawls still use weird combo-punch animations that don't fit | Brawls | Open | Fable + your fight captures | Your Drive has jab step, hook, headbutt, body block, taking a punch, flying kick, fight idles | R108 |
| 266 | Brawl presentation in general needs another pass (staging, camera, reactions, the charge to the mound) | Brawls | Open | Fable |  | R108 |
| 267 | QTE pacing: showdowns and plays at the bag drag or interrupt the flow | QTE | Open | Screens + Fielding |  | Theme 8 |
| 268 | Showdown at the bag inputs (arrows / hammer / needle) don't feel great; wording too detailed | QTE | Open | Screens |  | Tip 12, PL31 |
| 269 | QTE win/lose not always clear on screen (was he safe or out, did you make it) | QTE | Open | Screens |  | PL31 |
| 270 | Throw meter QTE on close outfield plays (timing bar in our hitting style, one-time coach explainer) not built | QTE | Open | Fielding lane |  | Plan 12 Dec |
| 271 | Ring catch + combo QTE on hard plays (in the hole, diving, backhand) not built | QTE | Open | Fielding lane |  | Plan 12 Dec |
| 272 | Defensive QTE when the CPU runner stretches a hit or tags up (you throw him out) | QTE | Open | Fielding lane |  | Backlog |
| 273 | Comebacker QTE: slow-mo off the bat, the snag, COMEBACKER! call still behind the web game | QTE | Open | Fable 1 |  | D51, PL29 |
| 274 | Steal QTE camera skips the second runner's shot | QTE | Open | Fielding cams |  | History |
| 275 | QTE haptics: inputs and results should be felt (hit, miss, safe, out) | QTE | Open | Astra (F5 audio/haptics) |  | PL46 |
| 276 | Cellys at the bags don't play if you skip (tap to skip a ball in play loses the celly) | Pace | Open | Fielding/baserunning lane | Ruled (D173): smart skip, as smooth and well timed as possible | R45, PL90 |
| 277 | Baserunning timing vs the ball in play vs the fielder feels off (runner, ball and fielder not on one believable clock) | Base running | Open | Astra (timing audit) + Fable 1 |  | R109 |
| 278 | Runner diamond UI on balls in play (done well) + rework the GO / HOLD system around it | Base running | Open | Screens + Canva target | Needs a design first; your example from another game helps | D152, R109 |
| 279 | Yellow center dot in the PCI may cover too much of the ball (too big when Overdrive is on); keep a solid aim reference without hiding the ball | Hitting | Fixed (you OK'd) | Astra (with R64 one swing) | Test options side by side: smaller dot, hollow dot, a tiny 3-dot/short tick, dot that thins as the ball arrives; fix OD size. 16 Dec: YES, likes the solid center dot | R110 |
| 280 | With Overdrive on, the bigger green timing ring covers the ball icon (feels like a disadvantage) | Hitting | Still wrong | Astra (with R110) | Visual only: keep the timing window and OD buff exactly as is. 16 Dec: thicker ring easier to time but still covers the center mass of the ball icon in the zone; keep the thin one (maybe for the pitching timing ring or another setting) | R110 |
| 281 | Batting view: the CPU pitcher's OVERDRIVE ACTIVATED callout competes with the pitcher and feels unfair; should hit big once, then shrink into his placard as a red OD badge, with a one-time line on what it does and what ends it | Hitting | Open | Screens |  | R55 |
| 282 | Overdrive duel today vs the vision: today a plain banner (wider than a phone at its stamp); vision = a 1-on-1 FACEOFF, pitcher vs batter, both cards side by side with boosted stats, real tension and drama, works on a phone | OD shows | Open | Screens + Shows (Canva target first) |  | R35, D6 |
| 283 | Top-tier PERFECT window is close to frame luck (one 60 Hz frame above LEGEND): floor it at ~1.5-2 frames, make top tiers harder through the pitcher instead | Timing | Open | Difficulty review 19 Dec |  | R67 |
| 284 | Longest shots almost all go dead center; PERFECT should come earlier on inside pitches and later outside so perfect swings can pull bombs into the gaps/lines (test only) | Timing | Open | Hitting lane (test switch) | Your call: 'big decision, let's revisit' | R31, D69 |
| 285 | HR Challenge: small homer-rate buff on PERFECT-PERFECT swings before the Golden Swing; Juice timing buff trimmed only at low tiers (test switch) | Timing | Open | Pitching/hitting lane (test switch) |  | R16, R18 |
| 286 | Mishit homers: a strong bat + Juice/OD can muscle one out; measure how often, tune it rare, give it its own call (test only) | Timing | Open | Hitting lane |  | R68 |
| 287 | Touch-to-swing latency on your iPhone not measured; timing windows vs human reaction on small screens | Timing | Open | Astra (R71 measure) + Hitting lane |  | Gauntlet fairness, R71 |
| 288 | Two-strike protection could become a PERK (Razor already has it), not a base rule | Timing | Open | Campaign/perks |  | D175 |
| 289 | Tap mode timing (an easier control option) design page owed | Timing | Open | Master |  | D105, R67 |
| 290 | Rarely see a big SLICE homer anymore, and never a HOOK: want them back as rare, unique homers (don't break contact outcomes) | Homers | Open | Astra (built D163) | Check the 5% bonus slice/hook actually fires (both directions, both hands); target rare but seen | R111, D163 |
| 291 | Want more SCREAMERS: frozen ropes that get out in a hurry or bang off the wall; the top end of hard, sharp-line contact can still go up (not goofy) | Homers | Open | Astra (with R111, test switch) | Sell the speed with the camera + a call | R112 |
| 292 | Dive TIMING looks goofy (leaves too early/late, hangs, or lands off the ball's path) | Fielding | Open | Fable 1 + Astra (dives research) | Dive starts so the glove meets the ball on the right frame | R56, R113 |
| 293 | Human fielder diving plays: shown from an awkward HIGH camera because the dive animation isn't trusted for a close-up; a close-up is preferred once the dive looks right | Fielding | Open | Fable 1 | Order: fix the dive animation + timing, then build the close-up camera | R113, PL108 |
| 294 | Lunar League navigation is very confusing: no clue what's going on, where you are, what's next, or why | Lunar League | Open | Screens + Campaign (board + intro) | Fix = the board of stops (D169), the broadcast-style intro before each stop (R50), clear goal text | R50, D169 |
| 295 | Twists and boosts should feel like well-animated SEGMENTS: cards revealed properly and quickly (flipped like baseball cards, rarity backgrounds), not thrown-in text | Lunar League | Open | Screens + Canva (Fable for the flip) |  | R39 |
| 296 | Cards should STACK over a run (max 3 held, duplicates upgrade rarity) so every run feels unique | Lunar League | Open | Campaign + Screens |  | R39 |
| 297 | THE GOAL for every league run: 'a highlight reel into key moments of winning each league; each run a unique story'. Every stop fun, easy to understand, a reason to go again, grinders can't blow through it | Lunar League | Open | You (rate the deck) + Campaign | The yardstick for every league change | STOP_TWIST_DECK |
| 298 | League shape: 10 stops + boss (mini-boss at 5 optional), free RUN IT BACK, conquer then re-climb at higher tiers; Endless sectors after the first title | Lunar League | Open | Campaign | From the deck; your 5 calls at its bottom still open | D117, STOP_TWIST_DECK |
| 299 | Steals: catcher throw is abrupt; we see him right before the throw instead of the full catch, transfer and throw from your mocap | Steals | Open | Fable 1 | Your capture: catcher throw to 2B (on Drive). Show catch -> transfer -> throw cleanly | R114 |
| 300 | Steals: throw, catch and tag at 2B not aligned: the trail hits the fielder, then a delayed tag instead of one smooth catch-and-tag | Steals | Open | Fable 1 | Your capture: catch and tag at 2B | R114 |
| 301 | Tag-out fist pump still looks weird with an open hand | Animation | Open | Fable 1 |  | R114, PL34 |
| 302 | Fielders sometimes have arms/shoulders pressed together: uncomfortable, awkward, unathletic | Animation | Open | Fable 1 (with grounding pass) |  | R114 |
| 303 | Out celebrations should look like believable, pumped-up moments | Animation | Open | Fable 1 + mocap (M10/M11) |  | R114 |
| 304 | Plays at the bags feel too bang-bang too often (worst on groundout QTEs): should only be close when the QTE result and speed/arm make it close; otherwise clearly safe or clearly out | Timing | Open | Astra (margins + sim) + Fable 1 |  | R115 |
| 305 | BUG: non-force plays at a base use the FORCE-OUT animation instead of a TAG | Base running | Open | Astra (rules bug) | 16 Dec: tags at third: haven't checked | R115 |
| 306 | Catches at the bag (taking throws, tags at each base) need more mocap | Animation | Open | You (mocap) then Fable | On your mocap list as M13 | R115, M13 |
| 307 | Low line-drive catch on the run: glove misses the ball by ~28 cm on the catch frame (target under 15 cm) | Fielding | Open | Astra (job 10 lowcatch patch) + Fable |  | Job 10, P/lowG |
| 308 | After a running catch: settling, sliding or a frozen frame before the throw; should flow catch -> plant -> throw on one line | Fielding | Open | Fable 1 |  | F7 |
| 309 | Catch arrives a beat early or late vs the ball (fielder 'waits' for it or the ball snaps into the glove) | Fielding | Open | Fable 1 + Astra (measure the gap per catch) | Glove meets the ball on its arrival frame, CPU and human | R113, PL27 |
| 310 | Outfield CAMPED-UNDER fly catches: your captures (camped catch 1-3) not fully or accurately in: catch frame, variety, picked by situation | Fielding | Open | Astra (audit k_of_camped 1-3) + Fable 1 | Your camped catches were converted 7-8 Dec; check they're all wired and timed | R117 |
| 311 | The one-handed fly-ball catch looks good but shows rarely: use it more (still varied, never twice running) | Fielding | Open | Astra (selection weights) | You mentioned it yesterday; it never got logged (my side's miss) | R117 |
| 312 | Field-and-crow-hop on throw-ins looks STUMBLY (janky, unathletic); should be a clean scoop on a proper route, a crow hop that travels, one-line throw | Fielding | Open | Fable 1 |  | F8, R117 |
| 313 | Bat in hands, remaining: walk-up (w_milling) leans 21-41 degrees on Korvo, Brickhouse, Diode | Animation | Open | Fable (hitting bodies) | From the 9 Dec pass; on hold until after 16 Dec | PL1, BAT_IN_HANDS |
| 314 | Bat in hands, remaining: one-handed walk-ups brush the front leg (1-2 cm in w_sad) | Animation | Open | Fable (hitting bodies) |  | PL1 |
| 315 | Bat in hands, remaining: LEFTIES need a mirrored grip (not a right-hander's grip flipped) | Animation | Open | Fable + Astra (F4 handedness) |  | PL1 |
| 316 | Bat in hands, remaining: check ALL 70 bodies (only 6-10 checked), every clip x body, the mound-view CPU batter, sideways, on the phone | Animation | Open | Fable (hitting bodies) |  | PL1 |
| 317 | Bat in hands, remaining: Tripo hands do a 'wavy' thing as the bat clips through; Servo's hands split apart (walk-up + box); Diode's bottom palm still cut ~30 degrees | Animation | Open | Fable (re-rig/finger bones if needed) |  | PL1, BAT_IN_HANDS 25-26 |
| 318 | Bat on the contact frame is 60-80 cm from the ball (swing clip) | Animation | Open | Hitting/bodies lane | Must not change hitting feel | Backlog |
| 319 | Flames in general don't read as real fire: many fire effects are chains of glowing dots/particles instead of a continuous, licking flame with a hot core | Flames | Open | Fable (look) + effects pack test (R12) | One shared fire look across bat, trails, throws, HUD | R118 |
| 320 | Juice / Overdrive bat fire: not fully flamed or animated; the IGNITION moment is boring | Flames | Open | Fable |  | R42 |
| 321 | Overdrive screen-border flames (the blue flame frame around the screen): look cheap/repetitive and may cost frames; should feel like a real energy surge | Flames | Open | Fable + Astra (frame cost) |  | R118 |
| 322 | Fire trail on homers: reads as dotted sparks at distance, not a fireball; should keep a hot head and a smooth tail at every distance | Flames | Open | Fable | Trail cam look is the reference (R79) | R118 |
| 323 | Fire trail on outfield throw-ins and QTE throws: weak, doesn't sell a rocket | Flames | Open | Fable 1 |  | F2, R118 |
| 324 | Juice/Overdrive meter flames in the HUD look flat | Flames | Open | Screens + Fable |  | R118 |
| 325 | Juice pitch key fire (Look A vs B) on the pitch wheel | Flames | Open | Pitching lane (stills for you) |  | R22 |
| 326 | Rocket outside the park: weak flame trail, no smoke; loading screen rocket fire faces the wrong way | Flames | Open | Shows + Screens |  | Backlog, Wed queue |
| 327 | Some sound effects carried over from the web game still sound bad; the Sound Review worksheet is only partly done | Sound | Open | You (finish the worksheet, Copy my picks, paste) then the sound lane | Picks save on your phone only: I can't see them until you paste | R119 |
| 328 | Menu music: the switches between songs aren't smooth (bad mixing). Fallback: each song plays whole, back to back, with a clean transition | Sound | On your phone: check it | Screens / sound lane | Your bar: a clean transition every time. 16 Dec: haven't listened yet | R120 |
| 329 | Not enough in-the-box finishes after a homer: more follow-throughs, bat drops, bat flips | Presentation | Open | You (mocap M11) then Fable 2 | Pairs with in-box cellys on no-doubters (R95) | R121 |
| 330 | No pumped-up animations of you rounding first after a homer | Presentation | Open | You (mocap M14) then Fable 2 |  | R121 |
| 331 | Not enough animations of you scoring at home (touching the plate, celebrating) | Presentation | Open | You (mocap M15) then Fable 2 |  | R121 |
| 332 | Need more camera angles for homers and plays (variety, like the web build's off-the-bat cuts) | Presentation / Cameras | Open | Fable 2 | Goes with R86 and R107 | R122 |
| 333 | The side camera angle tried a week or two ago needs fixing | Presentation / Cameras | Open | Fable 2 | If unsure which one we mean, send a screenshot | R122 |
| 334 | BIG GAP: Pitching and defense don't feel as smooth as hitting yet. Your bar: 'something really special' when they match. Today: receiving, CPU swing timing, fielder skating, bang-bang plays, catches on the run all fall short | VISION GAP: Feel | Open | Fable 1 (fielding) + Astra (pitching) | Hitting is the bar every pitching/defense job is judged against | R97, R80, R92, R102, R109, R115, R117 |
| 335 | BIG GAP: The 'one big highlight reel' isn't there yet. Too many plays still look like filler; homers repeat the same few looks; in-box swagger, rounding-first and scoring moments are thin | VISION GAP: Presentation | Open | Fable 2 + your mocap | Every moment a highlight, never 'getting it over with' | R86, R107, R121, R122, R95 |
| 336 | BIG GAP: Each league run doesn't yet tell its own story (rivals you lost to, your guy's clutch homer, the boss you finally beat). Runs feel too alike; twists and cards don't make you care about beating X team | VISION GAP: Loop / Lunar League | Open | Campaign lane + master (stop & twist deck) | Waiting on your deck ratings | Lunar League rows |
| 337 | BIG GAP: The loop isn't 'king' yet. Targets: app open to first pitch 1 tap and under 8 s; game end to next pitch 1 tap and under 4 s, win or lose. Today about 9-12 s cold open and longer after a win; rewards and ads can stack between games | VISION GAP: Loop | Open | Screens lane (LOOP L1-L9) |  | LOOP.md L1-L9 |
| 338 | BIG GAP: The grind test. You don't yet want 'one more game' every time without getting tired of it. No endless mode or campaign ruled for launch (League vs tower, Weekly Cup) | VISION GAP: Loop / Replay | Open | You (D117, D108) then lanes | Answer after each build: wanted one more? what made you stop? what got old? | D117, D108 |
| 339 | BIG GAP: The Earned Rule isn't fully true yet. Some shows, cameras and props still feel pre-coded (camera pans, slowdowns before the board, air props that seem to meet the ball). Every outcome must read as earned by your swing | VISION GAP: Feel / Fairness | Open | Fable 2 + Astra (guard tests) | Drawn path must equal the physics path | R86, R104, R105 |
| 340 | BIG GAP: Ball-flight variety. Slices/hooks almost never happen; not enough screamers and frozen ropes; long homers can feel samey | VISION GAP: Gameplay | Open | Astra |  | R111, R112, R107 |
| 341 | BIG GAP: Contact feel / feedback. Homers barely buzz; it isn't always clear and obvious what happened (PERFECT feedback, counters, calls) without spelling it out | VISION GAP: Feel | Open | Astra + screens |  | R82, R84, R102 |
| 342 | BIG GAP: The in-between isn't as good as the core yet: menus, payout, streak screen, Locker, level up, unlocks still feel bland or choppy next to hitting (motion, sound, music transitions) | VISION GAP: In-between | Open | Screens lane + master (Canva targets) | Same care as hitting | R88, R76, R24, R120 |
| 343 | BIG GAP: The look isn't at the target. Terrain, stadium outside, some Tripo models, fire/flames, umps and gloves can look ugly or cheap; 'at least PS2' is the floor, push as far as the phone allows | VISION GAP: Look | Open | Fable + Astra + effects pack |  | R77, R103, R118, R98, R116 |
| 344 | BIG GAP: Players don't feel connected to the ground: mocap skates and slides, hands off the bat, grounding off on every clip | VISION GAP: Animation | Open | Fable 1 (first job Wed) |  | R97, R80 |
| 345 | BIG GAP: Personality and swagger. Not enough cellys, taunts, flair and reactions on either side (pitcher K cellys, hitter flair, ump ring-ups, brawls) to make the game feel alive | VISION GAP: Presentation | Open | Your mocap (M6-M15) then lanes | Capture by ~21 Dec | R100, R99, R108, R121 |
| 346 | BIG GAP: Sound isn't at the level of the picture yet: leftover web SFX, menu music mixing, crowd only partly reacting on defense, announcer voice not tested | VISION GAP: Sound | Open | You (worksheet paste) then sound lane |  | R119, R120, R96 |
| 347 | BIG GAP: Progression doesn't hook yet. Milestones should feel rewarding to clear (claim for XP), the streak should pull you back daily, and unlocks should hit hard | VISION GAP: Progression | Open | Screens + cosmetics lanes |  | R76, R88, R89 |
| 348 | BIG GAP: Store-ready. The game should 'sell itself': store screenshots and the trailer need the terrain, the shows and the swagger in place first, so store art is made after the look pass | VISION GAP: Marketing | Open | Master (Canva) after the look pass | Needs D38 Apple account for the store | D38 |
| 349 | BIG GAP: Players and their cards don't feel unique enough yet. (1) The CARDS: each should read as its own guy at a glance (portrait/pose, frame by rarity, colors, standout stat/trait, a line of personality). (2) The PLAYERS THEMSELVES in the game: body type and size, face/hair/gear, stance, swing, walk-up, cellys, how they carry themselves, so you can tell who's up without reading the name | VISION GAP: Players / Cards | Open | Master (Canva card targets + a player identity sheet) then cosmetics + animation lanes | Card frames x5 already owed by the master | R123 |
| 350 | BIG GAP: Balancing and power scaling not settled before launch: how ratings, tiers, Juice/Overdrive and upgrades scale; how hard each tier is (one swing raised Universal Ks 38% to 48% in Astra's sim) | VISION GAP: Balance | Open | Master + you (talk), Astra (sims) | Set for the 19 Dec difficulty review | R124 |
| 351 | HR Challenge modes: buff the homer rate a little on PERFECT-PERFECT contact for weaker batters, so a perfect swing with a weak guy still pays off | Gameplay / HR Challenge | Open | Astra (sim first) | HR Challenge only; regular games unchanged | R125 |
| 352 | Our players don't wear baseball uniforms. Might fly, but you're not sure; worried code-painted uniforms would look cheap | Players / Look | Open | Master + Fable (one-player test first) | Decision D183: test one player in 3 ways, then pick | R126 |
| 353 | Unsure about launching with Mixamo players: many look better than most Tripo models, but stock characters can look/feel cheap (players and reviewers recognize them as 'asset flips') | Players / Look | Open | Master + Fable (fold into the uniform test) | Decision D184: keep, disguise, or replace | R126 |
| 354 | Landscape (sideways phone) needs a polish pass: some screens and views look off sideways. Worst: the PITCHING view is way too far away in landscape | Landscape | Open | Astra or screens lane (later) | Not a priority now, but must be fixed before launch | R127 |
| 355 | LOCKED IN: the celly and the LOCKED IN call play as separate pieces; should be ONE smooth sequence (celly plays, flame erupts, the call lands where he stands) | Locked In | Open | Fable 2 | Reference clip + storyboard stills first | R43 |
| 356 | LOCKED IN fire: the blue fire looks bad and unbelievable (dots, not real flame); needs the same fire pass as the bat flames | Locked In / Flames | Open | Fable 2 (with the fire pass) |  | R43, R118 |
| 357 | LOCKED IN animation: no real 'locked in' body moment for the hitter; the moment of locking in (the ignition) is boring and doesn't feel earned or hype | Locked In | Open | Fable 2 (+ your mocap if needed) |  | R43 |
| 358 | LOCKED IN presentation: the call/graphic doesn't land hard enough (placement, timing, sound, haptic), and it must never slow the pace or cover the player | Locked In | Open | Fable 2 + screens | Skippable, no dead wait | R43 |
| 359 | Hitting: Juice activated needs a sharper haptic (less than Overdrive's, but you should clearly feel it) | Haptics | On your phone: check it | Astra | 16 Dec: Juice on (batting) generally better | R129 |
| 360 | Pitching: selecting a Juice pitch needs the same sharper haptic (below Overdrive) | Haptics / Pitching | Still wrong | Astra | 16 Dec: step in the right direction; a little more vibration too | R129 |
| 361 | Pitching: the ball in the pitcher's hand should light on fire when a Juice pitch is selected, like the bat does for hitting | Pitching / Flames | Still wrong | Astra (then the fire pass) | Astra already knows this one. 16 Dec: step in the right direction; fireball animation could be sharper. Juice SFX: row 401 | R129, R118 |
| 362 | Pitcher OVERDRIVE flame needs to be MUCH better: on the pitcher, the ball and the screen it should look like a real power surge, a clear step above Juice | Pitching / Flames | Open | Fable 2 (fire pass, with LOCKED IN) | Same fire look as bat, ball in hand and LOCKED IN | R118, R129, R43 |
| 363 | BIG: the playing surface is SO ugly up close, worst from the mound view (smeared grey swirl, no grass/dirt read, blocky lines). Moved to the top of Astra's line | Field / Look | Still wrong | Astra (U1215.0856: technical pass; color pass after the Wed target) | On screen every pitch: top look priority. 16 Dec: the infield detail setting was awful; field still looks very ugly. Home menu field: row 405 | R48 |
| 364 | OFF THE BAG! needs another pass: not clear or convincing what happened (the ball off the base, the carom, the call) | Presentation / Plays | Open | Fable 1 (fielding cams) + Astra (physics check) | Must look earned: real bounce off the real bag | R130 |
| 365 | Moon hop is better but still needs at least one more pass | Gameplay / Presentation | Open | Astra |  | R131 |
| 366 | Outfielder throw-ins: after the crow hop and throw, he floats in the air at an angle for a frame or two. Feet must land and plant | Fielding / Animation | Open | Fable 1 (with grounding, first job Wed) |  | R117, R97 |
| 367 | Fielding, QTEs and cameras must be able to show the WHOLE play at a bag: the throw, the fielder catching it at the base, and applying the tag (or the force), in one readable shot or clean cuts | Fielding / Cameras / QTE | Open | Fable 1 (cameras) + Astra (play timing) | Needs your catches-at-the-bag mocap (M13) | R132, R114, R115 |
| 368 | Fielding cameras: missing angles and smooth TRACKING cams (follow the fielder to the ball, ride the throw, high home, 1B-side low, over the shoulder, diamond high for DPs, bag close-up), picked by play type with variety | Fielding / Cameras | Open | Fable 1 |  | R69 |
| 369 | MAKE THE PLAY: the pan behind the fielder is too jarring. You like that it shows the runner coming down the line, but you can't see the infielder field the ball and work through it. Keep the runner in the story without losing the fielder (smooth move, or show the field first, then the runner) | Fielding / Cameras / QTE | Open | Fable 1 | Keep: runner coming down the line | R69, R133 |
| 370 | Throws out of the hand feel slow and floaty on infield throws (to 1B and other bags). Standard to match: the outfield THROW-INS, which feel good | Fielding / Throws | Open | Fable 1 + Astra (throw speed) | Throw-ins are the bar | R133 |
| 371 | No proper debug/QA testing yet from Claude or Astra before launch. We need a clean release: a smoke test gating every build (launch, every screen, every mode, no stuck loading), a monkey/soak test, crash logs from your phone, a bug list triaged before the freeze | VISION GAP: Quality / QA | Being built | Astra (automated tests, starts now) + QA lane (from Mon 21 Dec) | Launch-critical: a clean game | R134 |
| 372 | Seats that don't look functional: the seats in left behind the big wall (should it be a pavilion instead?) | Stadium / Fans | Open | Master (Canva target) then Fable/Astra | Part of the stadium layout pass | R135 |
| 373 | Seating down the lines needs a plan: how we treat the foul-line seats | Stadium / Fans | Open | Master (Canva target) |  | R135 |
| 374 | Awkward strip of seating to the right of the batter's eye | Stadium / Fans | Open | Master (Canva target) |  | R135 |
| 375 | Batter's eye: keep it, or replace with a unique CRATER area that doubles as the batter's eye, with something in it that goes off on every homer (our own Moon idea, like a homer feature other parks are known for) | Stadium / Homers | Open | You (D186) then Fable 2 | RULED 15 Dec: YES to the crater, behind a switch and/or as a field-variant cosmetic | R135, D186 |
| 376 | The angled strip of 2D fans above the RF wall looks bad | Stadium / Fans | Open | Astra (fix) after the target |  | R135 |
| 377 | RF concourse is boring and needs more thought overall; the '3D fans' carried over from the web game look bad | Stadium / Fans | Open | Master (Canva target) then Fable/Astra |  | R135 |
| 378 | Inner bowl needs polish: visible creases in certain areas | Stadium / Look | Open | Astra |  | R136 |
| 379 | Camera flashes in the stands are dead compared to the web game: make them more pronounced | Stadium / Fans | Open | Astra | Web game is the bar | R136 |
| 380 | Park variants (variable dimensions for cosmetics, twists, new ballparks) need a real system: ground rules per variant, ball flight against different walls, hitboxes that match what you see, how fans sit and react, plus cameras/shows/spray chart reading each park's real shape | Stadium / Park variants | Open | Master (design page) then Astra (system + guard tests) | Crater batter's eye is the first variant | R38 |
| 381 | More homer variety: balls with REAL HANG TIME that just barely get out (earned, not forced) for drama on non-no-doubters; plus every other homer type we haven't built yet (flights, landing spots, trajectories). Endless variety: no two homers feel or look the same | Gameplay / Ball flight | Open | Astra (homer catalog sim) then Fable 2 (cameras for the drama) | Goes with slices/hooks, frozen ropes, long-homer variety | R137, R107, R111, R112 |
| 382 | Never seen a homer bounce off the TOP of the wall and go over. Should be rare, a nice surprise (and the reverse, off the top and back in play) | Gameplay / Ball flight | Open | Astra | Real rounded wall-top collider, pure physics | R137 |
| 383 | Ball bounces on balls in play aren't perfected (off the wall is fine). Some should bounce more times; balls hit with english down the line should kick sharper, even into the stands; hard liners and sharp grounders should play more interesting given their exit speed and angle. Must stay fair and balanced | Gameplay / Ball physics | Open | Astra (sim + test row) | Wall caroms are fine: don't touch | R138 |
| 384 | Want an analysis of where balls hit the wall, how (angle, speed, spin) and how often, plus caroms off the wall, to find gaps in flights/trajectories/spins | Gameplay / Ball flight | Open | Astra (one-pager with a wall heat map) | Comes out of the homer catalog sim | R137 |
| 385 | Playtesting feels a little GRINDY right now (not awful). Needs: more interesting stuff happening between level-ups, faster/easier leveling (early especially), more free stuff given away, more variety. Lunar League and the loop not done yet; early-game reset, MVP pass and ads not tried yet | VISION GAP: Grind / Progression | Open | Astra (pacing sheet, moved up) + master (plan) + you (fresh-profile playtest) | Your grind test 15 Dec. 15 Dec ~1 pm: progression could move a little faster generally; CLAIM on records/milestones paying XP and/or Moon Rocks (R76) should help | R139, R47 |
| 386 | TARGET PRACTICE HR Challenge (and its field setup) is missing: a mode/variant where you aim homers at targets (the web build's Derby had bonus targets beyond the wall: cola can, big board, tower lamps, Moon Mart, ironwork...), with clear targets on the field and points for hitting them | Modes / HR Challenge | Open | Master (Canva target of the field setup) then Astra (mode + targets) | Hit boxes match what you see; hits earned | R140 |
| 387 | BIG GAP: Too many elements feel 'vibe coded': certain menus, UI pieces and copy look generic, inconsistent or unfinished instead of designed by a pro team | VISION GAP: Polish / UI / Copy | Open | Master (design system + screen audit + copy voice) then screens lane | One look everywhere: fonts, colors, buttons, panels, spacing, motion, words | R141, R14 |
| 388 | BIG: the QTE COMEBACKER catch presentation (you pitching, MAKE THE CATCH): still well behind the web game. Slow-mo off the bat, the camera, the snag, the ball into the glove, the call and the reaction all need a hard pass | Fielding / QTE / Presentation | Open | Fable 1 (right after the grounding pass) | Your idea: a ball-ride shot of the liner screaming at the right fielder (like the overhead OD homer cam, at a line-drive angle), fast but readable, before the catch / input screen | R142, R53 |
| 389 | Ball-off-the-chest animation (comebacker miss) sucks: the fielder slides back several feet, not believable. Use the KNOCKOUT animation instead, with the ball caroming off his chest/body by real physics | Fielding / QTE / Animation | Open | Fable 1 (with the comebacker pass) |  | R142 |
| 390 | Default hitting setting not chosen yet (one swing vs two buttons, PCI dot style, aim mode, OD ring): what a new player gets out of the box | Hitting / Settings | Open | You (pick from the test switches) at the 19 Dec sitting | 16 Dec: likes One Swing, the solid center dot and HUD clearance on by default; OD Perfect ring still needs work | R143 |
| 391 | Harder difficulties not validated: Pro, All-Star, Universal etc. haven't been proven fair and beatable | Hitting / Balance | Open | Astra (sims per tier) + you (playtest each hard tier) | Part of the 19 Dec balance sitting | R143, R124 |
| 392 | Tap hitting mode ('tap baseball') not created yet | Hitting / Modes | Open | Master (D105 design page) then Astra | Built on the timing revision (R67) | R143, D105 |
| 393 | Cosmetic bats: base designs need a proper pass. Some look 'bleh' / vibe coded | Cosmetics / Bats | Open | You (review page: keep / redo each bat) then master (Canva) + cosmetics lane |  | R144 |
| 394 | Bat shapes: only one bat model/shape today. Does it make sense to have more than one? | Cosmetics / Bats | Open | You (D187) | Rec: yes, 3-4 shapes, look only; hitting identical | R144, D187 |
| 395 | Juice/Overdrive rules for HR Challenge aren't perfect yet (each mode has its own rules: 10 Swings = OD until a non-homer; Outs/Marathon = 3 OD swings, refill on 5 in a row). You're still playtesting and judging | HR Challenge / Juice | Open | You (playtest) then Astra (tuning) | You like Juice as a strategy choice + enhancer, but it feels NECESSARY for weaker batters. OK for HR Challenge to be tougher for them, but never unfun. Ties to R125 (perfect-perfect buff for weak batters) | JUICE_ONE_PAGER |
| 396 | HR Challenge needs streak callouts that escalate the deeper the streak goes, plus milestone callouts for total homers (inspired by multiplayer-shooter announcer sprees; our own Moon words). Simple, adds a ton | HR Challenge / Callouts | Being built | Astra (callout ladder + triggers); words from you | Draft ladder in the master chat; voice later with the announcer test | R145 |
| 397 | General lack of EXPOSITION before starting a game, mode or challenge: you jump in without being told what it is, the rules/goal, what's at stake or how to win (Exhibition, HR Challenge variants, campaign/boss games, Lunar League, etc.) | Onboarding / Modes / Screens | Open | Master (one-pager + Canva target for a pre-game 'what this is' card) then screens lane | Must stay skippable and fast (pace of play): one card, a line or two, tap to go | R146 |
| 398 | On some TRAIL CAM homers into the RIGHT-FIELD CONCOURSE, the trail cam stops before you see the ball land and the ball disappears. Don't take this away from the player | Homers / Cameras | Open | Astra (sweep of RF concourse homers + fix); Fable only if it needs a new angle | Trail cam always holds until the ball lands + a beat; ball never vanishes; tap still skips | R147 |
| 399 | Awkward FOLD in the stands at the corner by the FOUL POLE (seats crease where the line seats meet the outfield seats). Left field and right field both | Stadium / Seating | Open | Master (Canva target with the seating pass) then stadium lane | Seen on a double off the LF wall (port/look/phone_267). Fix as part of stadium design/config/seating | R135 |
| 400 | BIG: the in-game info line (e.g. '2 MORE HITS TO BEAT YOUR BEST GAME') is unreadable: thin orange text on a see-through strip over the busy scoreboard. It carries several important messages, so the game feels confusing | UI / Exposition | Open | Master (list every message + Canva target, with the design system) then Screens lane | Solid, high-contrast banner, bigger type, icon per message type, holds long enough to read, never over players/controls. Ties to the pre-game card (R146). port/look/phone_268 | R150 |
| 401 | Juice activated SFX not settled (in general) | Sound / Juice | Open | Sound lane | 16 Dec: need to settle on Juice activated SFX in general | R129 |
| 402 | Unaimed pitches: just pressing pitch buttons without a location gets away with too much, but default trajectories should still feel nasty | Pitching | Still wrong | Astra (P14) + Pitching lane | 16 Dec: needs work | P14 |
| 403 | Tunneling presentation: a green streak showing the shared lane (animated properly, disappearing smoothly) + pitch overlays for presentation, maybe on some punchouts | Pitching / Presentation | Open | Astra (R9 tunnel lane) + Fable look | 16 Dec: new ask, from the tunneling check | R9, PL22 |
| 404 | Lefty Juice pitches | Pitching | On your phone: check it | Astra | 16 Dec: haven't checked | P13 |
| 405 | The field behind the Home menu should use your saved field settings | Menus / Look | Open | Screens | 16 Dec: wants saved settings to carry over to the field shown behind Home | R48 |
| 406 | Saved settings carry over between sessions | Settings | On your phone: check it | Astra | 16 Dec: haven't checked | Settings |
| 407 | Pitcher's glove too big, maybe on the wrong hand | Fielding / Gloves | Still wrong | Astra (Glove Fit v2) + Fable review | 16 Dec: glove too big on the pitcher, maybe wrong-handed | F3, R116 |
| 408 | Grounder to the pitcher, double play: pitcher throws to the 2B standing in his normal spot, not to the bag; turn at second not smooth | Fielding | Open | FABLE 1 | 16 Dec (U1216.0844): auto play. Turn smoothness later | R142 |
| 409 | Comebackers and hard-hit balls fielded BAREHANDED (Astra's comebacker work) | Fielding | Open | FABLE 1 | 16 Dec: must be the glove, never the bare hand | R142 |
| 410 | Overdrive homer shows still feel FORCED (flight steered to the prop / show fires when not earned) | Homers | Open | FABLE 2 | 16 Dec: shows must be earned by the real trajectory (ERUPTION: earned only, no loosening) | R156, R86 |
| 411 | Stretch delivery at the SET (U1216.0906): back foot NOT on the rubber (a balk); glove looks wrong (size/angle); throwing hand not in the glove, ball visible outside it | Pitching | Still wrong | FABLE 1 | 16 Dec: port/look/phone_273.jpg; reference port/look/targets/ref_set_position_broadcast.jpg Owner: "it does feel better than the default delivery in several ways, just a bit rough around the edges and not smooth/explosive/loose/athletic enough, but I could see this working if polished": the R149 pilot passes, polish is a GO. | R149 |
| 412 | Infielder "eaten up" errors happen on balls that don't look sharply hit; confusing why the error | Fielding | Being built | FABLE 1 | 16 Dec: errors only on genuinely hot balls / bad hops, and the play must read that way | F |
