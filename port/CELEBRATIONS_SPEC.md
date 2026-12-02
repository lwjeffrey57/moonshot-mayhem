# Celebrations and reactions in the prototype (index.html, read 2 Dec)

Line numbers are for `/home/user/moonshot-mayhem/index.html`. The global gate is `WALK.on` (walk-ups on) and `!S.mode`: in practice, the Derby and the Gauntlet nothing below plays (homer hold 1.3 s instead of 3.1, L5167). `PLAY_NEWEST_FIRST=!RELEASE` (L2221) is the playtest rule: the newest clips are forced first, once each (`S.newSeen`), and it must be off at release.

## Pools (L3915-3926, L2221)
- `WILD_CEL` (31): the homer-at-plate pool. `celPool()` = `WILD_CEL` filtered by `celOK` (in release, `CEL_START` 8 are open and `CEL_LADDER` unlocks one per level; in playtest everything is open).
- `CEL_FAV` (11): weighted x3. `BASE_CEL` (16): only on the bag (and some also in the pitcher's K routines). `WALK_ONLY`: `w_milling w_drive w_golf w_sad w_drunk`, never a celebration (`celClip` swaps them out).
- `WILD_TAUNT`: `p_twerk p_chicken p_backflip p_bboy p_macarena p_runman`. `NEW_T` / `NEW_K`: newest-first lists for the trot and the mound.
- `earlyShow(n) = n < (gamesPlayed<=3 ? 2 : 1)`: "flavor first" for the first homer, K, and double of a game (first two in the first three games).
- `CEL_SIG` (`mm_sig`): the signature, always the first trot celebration of a game (`S.sigG`).
- Pitcher dejection `P.defs` and fielders' `f.defActs`: every `d_` clip **except** `d_mad`, `d_disbelief`, `d_slam` (L6027, L6161).

## The owner hitting

| Moment | What plays (clips) | Length / hold | Camera / cut | Skip | How often |
|---|---|---|---|---|---|
| **No-doubter, ADMIRE or SHOW** (in `tryContact`, L5033-5040) | Holds his follow-through; bat let go at 1.0 s (ADMIRE: a drop) or 0.75 s (SHOW: a full flip) (L5890). `flight.cel`: SHOW with no trot = his own routine via `celClip` (never `w_boxing`); otherwise `a_look` 60%. Fades in 1.25 s after contact. `c_fist` only under `DBG.fist`. | `flight.A` = clamp(endT-1.3, 1.2, 2.5); 3.9 for SHOW with no trot | Stays on the hitter, then cuts to ball / aerial / board | Tap sets `flight.A` to now (L5335) | First homer of each game always SHOW (`earlyShow(S.hrs)`). Juice swing or 500 ft+: SHOW 34%, ADMIRE 16%. 440 ft+: ADMIRE 30%. Never cove-bound or 600 ft+ (not orbit). |
| Calls on it | 3 in 4 the swing's own word (`promo`), else a list, never same twice (`ndLast`). PIMPED IT! waits 1.0 s. SHOWBOAT badge at 1.1 s. Lasers 45% (`lasWant`). | | | | |
| **Fielders sag** (L6592) | `f.defActs` (outfielders; everyone during the trot) | from 1.1 s after contact + stagger `(f.ph%1)*.5` | | | Every ADMIRE/SHOW homer |
| **Kraken pitcher, head down** (L6479-6481) | random `P.defs` clip | from 1.3 s after contact | | | Every ADMIRE/SHOW homer |
| **The trot + plate celebration** (`startTrot` L4145-4160, `updateTrot`) | Runner jogs from 1.7 to 3.5 bases; at the plate `TROT.clip` takes the hitter's own model. Pick order: signature (first of game) > newest-first `NEW_T` > wild pool (`wildTrot`, flavor first) > `w_flair` 24% > `w_bboy` 30% > `p_loser` 22% > own walk-up routine 35% > anything in `celPool` (CEL_FAV x3). Never `celLast`; `p_joy` never first of game (`S.celN`). `p_hype` fires `hypeUp()` at 0.6 s. Moonwalk (`c_moonwalk`) 30%, never twice running, call MOONWALK!. | `celT` 3.05 (2.5 with the pitcher cut, +3.3 moonwalk); `dur` = celT + 2.8 (4.25 for `p_loser`) | Ahead of him up the line `(1.5,.6,2.7)`; `p_loser` `(1.1,1.35,-3.6)`. Cut at the plate: `flash(.4)`, `crowdPump()`. `TROT.pcut` 35% (not with loser or moonwalk): the trot is not shown, camera on the pitcher (`P.defs`) until celT. After `p_loser`, cut to the pitcher wearing it at celT+2.1 (`pitCut`). Shout over his head (`SHOUT_H`, GRAND SALAMI! on 4 RBI, OPPO TACO! 85% on oppo, hot calls on 3+ streak). | Tap: `S.t=now-TROT.dur` (L5326) | Only on ADMIRE/SHOW homers (`f.admire && WALK.on && !S.mode`, L5170) |
| **Other homers** | No hitter clip. State `celebrate`, `readyDur` 3.1 s (camera stays on the ball/board). | 3.1 s | | Tap after 0.25 s (L5337) | |
| **Grand slam** | No own clip. Call GRAND SLAM! (pop) / GRAND SALAMI! (trot shout); rocket lift-off and flyover always (L6766). | | | | |
| **Walk-off** (`addRuns` L5070) | No clip. 1.3 s after: WALK-OFF! call, 16 fireworks, gold edge (`woff` 4.2 s), roar; then `end` state 1.6 s (L4249). | | | | |
| **Double / triple on the bag** (`celly2`, L5202-5204) | `celPool()+BASE_CEL` minus `p_loser`, `w_lift`; not `celLast`; CEL_FAV x3; newest-first `BASE_CEL`; wall double: `w_pushup` 60% ("hit the weight room"). `p_joy` never first. Air horn 50% (double) / 75% (triple). `p_hype` -> `hypeUp()` 0.6 s. Shouts `SHOUT_A`, then `SHOUT_B` or `+N RBI!` | `D2.dur` 2.9 s | Triple: `B+(3.6,.8,1.2)`; double: `(1.7,.8,-35.4)` | Tap (L5327) | Triples always; doubles 40%, or first double (earlyShow), or a wall double 50% when push-ups exist |
| **Pitcher wearing an RBI hit** (`pdef`, L5206) | random `P.defs` | `PDEF` 2.0 s | `(1.3,1.25,-15.4)` on the mound | Tap | 40% after an RBI hit or triple, never twice running (`S.pdLast`), never on top of the bag show |
| **Locked In** (L5153, L2077-2091, L5850) | Fire on him (on the bag during `celly2`, or at the plate); at the plate he plays one of the first 3 of `p_boogie c_fist w_flair w_bboy p_fist` | plate hold >= 4.2 s; bag >= 3.4 s | | Not skippable for its first 0.9 s at the plate | Second hit in a row by the same man |
| **Strikeout** (`strike`, L5112-5118) | Hitter: a `d_` clip (`d_mad` swinging only, `d_disbelief` looking only; each forced once under newest-first). Pitcher: a `p_` taunt from `MX.pit.taunts` minus sadwalk/dying/step/mound/facefall/kogut/groin/stagger/upper/loosen/letters/spell; flavor-first K uses `WILD_TAUNT`. Call STRUCK OUT; boos on looking. | `DEFEAT` 3.5 s; `afterPA(4.25)`; starts +0.15 (look) / +0.45 (swing) | Close on hitter from the pitcher's side until `DEF_CUT` 1.6 s, then the pitcher from the plate side (L6868-6871) | Tap after 0.15 s (L5339, `cornerTap` L5425) | Every K when walk-ups are on (else 1.5 s hold, nothing). No separate inning-ending K treatment. |
| **Taunt after strike 1/2** (L5120-5122) | `p_` taunt, same filter | 2.1 s (+0.75 s hold) | Normal batting view | Tap | 40%, never twice running (`S.stLast`); boo at 0.5 s |
| **Step-out after a take** (`stepOut` L5125) | `c_stepout` (rv 1.5) or `c_stepout2` 50% (rv 2); played forward then back. `k_bat_take` is off (`TAKE_RESET_ON=false`, L6072) | clip + reverse | Batting view | Tap | 30% on called strikes 1/2 with no taunt, 20% on balls; never back-to-back (`S.soLast`) |
| **Big miss** (L4919) | `k_bat_bigmiss` | | | Tap | 50% on a power swing missing by >2.2 of the window or >2 rings |
| **Walk** (L6712) | Runner jogs from 1.4 m up the line | call 1.9 s | | Tap | Ball four |
| **Robbed homer / diving catch / great grab** | Hitter's `d_` reaction code exists but is switched off (`if(false&&...)`, L5150) | | | | Never |
| **Double play** | Call only (DOUBLE PLAY!). No clip. | | | | |
| **Comebacker** | Pitcher in `f_ready`, call COMEBACKER! (L5144) | 1.55 s | Mound | | Comeback DP |
| **Hit by pitch / brawl** (L4273-4303) | `c_hbpfall`, `c_hbpup` / `c_kipup`; brawl `b_*`; cutaway `b_ready` / `p_mound` / `p_step` 65%, never same twice; winner straight into `p_fist` (loop) 0.38 s after the knockout; calls MURKED HIM! / LOST THE BRAWL! | `BRW.dur` | | Tap (L5329-5331) | First HBP of a game always a brawl, then 30%. First homer of a game: the next man is plunked (`forceHbpBi`); an ADMIRE or 470 ft+ homer sets `retalBi`. |
| **Walk-ups** (`startWalkup` L4093) | `WALK.by` own routine; game opens with a plain walk; rare surprises ~3.1% each; second hitter in a player's first three games always a surprise; 25% a ballplayer walk-up (`w_time w_dig w_loosen w_cuts w_stretch`, newest first) | `WALK.dur` 3.4 s | | Tap after 0.35 s | Every hitter every time up (`walkWant`). Full rules: `PORT_SPEC_WALKUPS.md`. |
| Knocked-out Kraken pitcher | `p_sadwalk` off the mound, then the new arm | | | First tap skips the walk-off, second the new arm | |

## The owner pitching (vs the Kraken hitters)

| Moment | What plays | Length / hold | Camera | Skip | How often |
|---|---|---|---|---|---|
| **Strikeout** (`pdResolve`, L1995) | Your pitcher: `S.sTaunt` from `p_(twerk|chicken|macarena|fist|threat|clap|bboy|backflip|runman|boogie|joy|shuffle|wavy|town|chick2|outta|dosido|shrug|shimmy|bfreeze|pump|sflip|twist|lock|samba|nono|bfoot|hype|tut|upyours|swing|headspin)`, not `PD.lastCel`; newest-first `NEW_K`. `p_hype` -> `hypeUp` at 0.8 s. Air horn 30% (80% on the third K). Call `pdKCall` (second K: YOU'RE DEALING / SHOVING / CARVING). | `dur:12, k:1`: loops/holds until the picture leaves him; cut 0.4-0.55 s after the call (`PD.celA`), held to the next man's walk-up (`celHold`, `kCelOn` L2054) | `(2,1.4,-13.5)` easing in, looking at the mound, framed so the call is above his head (L6834); pitching controls hidden | Any touch during the next hitter's walk-up (L5433). A skip of the routine itself: not found | Every K |
| Kraken hitter on a K | Nothing (no `d_` clip). | | | | |
| **Froze him** (called strike 1/2, good pitch) | Kraken hitter plays a `d_` clip (not mad/disbelief), not twice same | 1.7 s | Pitcher's view | Lets go when you start the next pitch | 50%, extra >= .6, 14 s cooldown |
| **Your entrance / pitching change** (L1842) | `p_loosen` (always on a change, 40% first time), `p_spell` 30% of those, else `p_clap` / `p_fist` / `p_threat` | 2.3 s (3.6 spell) | | Tap | |
| **Perfect release** (L1811) | Effects only (gold burst, kick, chord, crowd). No clip. | | | | |
| **Drill him / brawl** (`brawlNeedPD` L4272) | Same brawl as above | | | | First per game, then 30% |
| Kraken homer off you | No celebration found; result held 2.2 s (`pdFinish`). | | | | |

## Owner's rules from UNITY_REVIEW.md and the port docs
- `a_admire` is OUT (item 144, BUILD 1033). Earlier: never stack the admire with a bat flip (item 135). No-doubter in the box = hold the finish, flip or drop, sometimes `a_look`.
- No punching in the box after a no-doubter (`w_boxing` excluded, L5860); the fist pump is no longer used in the box.
- Hitter-only reactions (`d_mad`, `d_disbelief`, `d_slam`) never on the pitcher or fielders: "Don't show the frustrated after strikeout for the pitcher" (item 142). `d_mad` only after a swinging K; `d_disbelief` only on a called third strike.
- The pitcher's K routine runs until the cut, never back into the stretch (item ~145, L919 of the review).
- A pitcher's taunt is only one of his own `p_` routines, never brawl / fielding / throw clips (item 164). `p_float` is removed everywhere.
- Air horn only WITH a celebration as it starts (bag celly, your K routine), never on homers, never within 40 s (item 117; `AIRH`, L3686).
- When he pumps up the crowd (`p_hype`), the crowd gets louder: `hypeUp()` as an event on the clip (item 132).
- `p_headspin` loops for as long as the celebration is held, like every clip under 2.5 s (item 134).
- A tap skips everything, including the step-out, the sulk, the taunt and the walk, from a touch anywhere (items 137, ~139a); skip arms 0.15 s in; never during a GO/STAY offer or a live ball.
- Never the same celebration, taunt, walk-up or camera twice running (`PORT_SPEC_FLOW.md` rule 7). Joy jump never first of a game. Signature first.
- Flavor first: first homer and first K of every game get the full treatment (`earlyShow`).
- "YEAH!!" removed from the bag shouts. LOST THE BRAWL! wording (28 Nov).
- New celebration captures: start and end in a neutral stand, 2.5 to 4.5 s, within half a meter (`port/ANIMATIONS_TO_CAPTURE.md` line 76).
- `k_bat_take` removed by the owner, 2 Dec (item at L705 of the review).
- The daily streak payoff moment: a 2.5 s skippable beat, required before launch (item 192, `port/DAILY_REWARDS.md`).
- The game's vibe: pimping homers, taunting batters, huge celebrations (`port/VIBE.md`, item 160). The one crude taunt waits behind a switch until the age rating (VIBE.md); no such switch found in the code (`p_upyours` is in the K pool and `NEW_K`).

## Missing / asked for but not built
- Hitter's reaction after being robbed / a diving catch: built, switched off (L5150).
- Walk-off: no clip celebration (no pile at the plate, no team moment).
- Grand slam and inning-ending K: no celebration of their own.
- Kraken hitter's celebration after a homer off you, and a Kraken hitter's reaction to your strikeout: not found.
- Celebration for a double play, a diving catch, or a perfect release: not found.
- `p_pump` for a pitcher after a strike: wanted, not wired (item 129).
- `c_frontflip` (front flip touching home), `x_blown`, `x_linedrive`, `u_safe`: in the clip file, not used.
- `b_sprint`'s second camera from the pitcher's eyes: idea only (item 130).
- Captures still owed (ANIMATIONS_TO_CAPTURE 31-35): showy walks out of the box, admire versions, a set of bat flips, sweet follow-throughs, baseball celebrations at the plate / on the bag / for the pitcher, the losing side (pitcher hands on knees, catcher head down, outfielder slumped at the wall), team and dugout moments.
- The bat flip is one physics toss (drop or flip by kind), not a set; head tracking is not built.
- The daily streak payoff moment: not found in `index.html` (only the `mm_streak1` counter).
- The crude-taunt age switch: not found.
