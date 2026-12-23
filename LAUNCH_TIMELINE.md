# Launch timeline: in the App Store by Friday 15 January 2027

The owner first set 1 January, then moved it on 3 Dec ("let's go with jan 15") so there is enough to play and it is polished enough to show in clips. Friday 1 January is now the date the test build is in friends' hands. He asked to be held to it. This page is the clock. The web-build chat keeps it current: every date below is either DONE, ON TRACK, AT RISK or LATE, and a slip is called out the day it happens. 43 days from 3 Dec.

## The honest read (3 Dec)

- **Everything in the plan by 1 Jan: no.** Gauntlet, Derby, the daily challenge and streak, My Squad, 149 achievements, accounts and purchases cannot all be built, tested and through Apple in four weeks.
- **A cut-down "Opening Day" build by 1 Jan: tight, but there is a path**, if the scope is cut this week and the rulings come fast. Opening Day build = the three-inning game against the CPU (hit and pitch), the one park, the first-time experience, settings. Everything else comes in updates after launch (`BACKLOG.md`, `port/AGENTS_AFTER_LAUNCH.md`).
- **Three things can sink the date on their own, and none of them is game code:**
  1. **The Apple account.** A company account needs a D-U-N-S number, which takes time. If that is not already under way, the fallback is to ship under his personal account and move the app later (a nuisance, and a question for a lawyer).
  2. **Rights.** Every sound in `sfx/` is a placeholder taken from online sources and cannot ship (`CREDITS.md`). The characters and clips are Mixamo, some models have "source and license to confirm". Each one must be cleared or replaced.
  3. **Apple's review.** Plan on up to a week, and the holidays are slow. A first submission is often sent back once.
- **Not known from this chat:** how far the Unity build really is. The Unity chat must say plainly whether a full three-inning game can be on his phone by 11 Dec (asked in `UNITY_REVIEW.md` item 276).

## The dates

| By | What | Who | Status |
|---|---|---|---|
| Sat 5 Dec | Rule on the launch cut (D37). Say where the Apple account and the company stand (D38). Rule on the new player's first game (D20 to D24). | Owner | D37 RULED 5 Dec (with the Lunar League added); D38 and D20 to D24 OPEN |
| Sat 5 Dec | If not started: D-U-N-S number and company; a trademark search on "Moonshot Mayhem", "Krakens", "Comets". | Owner | Search: FIRST PASS DONE 5 Dec by the web chat (`port/TRADEMARK_CHECK.md`); one close use found, lawyer pass recommended this month (D68). D-U-N-S and company: OPEN. |
| Mon 7 Dec | Unity's honest read on the dates below, and its list of what is built and what is not for the launch build. | Unity chat | DONE early (6 Dec, Unity Docs/audit/DATES.md): must-haves are about 4x one editor's hours; cut decision D95 |
| Mon 7 Dec | The rights list: every sound, model, clip and font marked keep (with proof) or replace. | Web chat drafts, owner confirms | DONE early (6 Dec, Unity Docs/audit/RIGHTS.md); owner confirms via D92, D93 |
| Fri 11 Dec | A full three-inning game, both halves, on his phone (checkpoint 3). | Unity chat; owner plays it that weekend | **MET 11 Dec** (owner: full 3-inning game on the phone; not polished, mainly pitching and defense, passable because hitting carries it). Pitching + defense polish carried as open work. |
| Fri 18 Dec | First-time experience in. Home Run Derby playable on his phone. | Unity chat | SPLIT 14 Dec: HR Challenge playable = still 18 Dec; first-time experience MOVED to 21-27 Dec (owner parked the coach until core fun lands, D122) 16 Dec (MASTER 9): HR Challenge has been playable on his phone for days (spray chart, distance ladder): MET unless the owner names a gap; remaining HR Challenge items are polish rows (R158 Juice economy, R121 weak-batter buff). |
| Fri 18 Dec | **WEEK GOAL (owner, 11 Dec): HE'S HOOKED.** He plays on his own because he wants to, not to check how something looks. Tracks: (1) homers look right (no bend, no swell, OD shows to web parity); (2) the loop lands (15f progression stack, D141 one more shot, welcome-back); (3) a chase worth chasing (D121 coins spend, mid-ladder marks/tiers, personal bests to beat); (4) his captures in (stances, follow-throughs, trot). Test: 3 days in a row he opens it for fun; 1 line a day on what pulled him back or pushed him out. | master + all lanes | OPEN |
| Wed 23 Dec | **PITCHING + DEFENSE AS SMOOTH AS HITTING (owner, 14 Dec: 'would have something really special').** Owner plays 3 full games on the phone and says yes/no on: pitch feel (R9-R11, R16, R59, R61), the defense camera + plays (R69, R51, R53, R56, R60, the fielding pack). A 'no' names what's still rough; fixes before the 29 Dec freeze. | Pitching + Fielding lanes; owner judges | OPEN |
| Sat 19 Dec | **DIFFICULTY REVIEW part 1 (owner, 14 Dec: serious pre-launch review).** (Owner 16 Dec: ZONE BALL SOONER 'might feel a little more fair at harder difficulties': consider SOONER as the default on the top tiers, OLD below; decide here.) (a) Curve sheet: every stop and tier (D135 ROOKIE..UNIVERSAL) with its jump in pitch speed, movement, hitter brain, fielding, and where the bosses spike; flat stretches padded with new pitch types/mechanics instead of pure speed. (b) Bot runs: an automated batter at fixed skill plays each tier ~50 times; win rate and closeness per tier. Target: early stops ~80% wins, bosses ~40-50% first try, top tier hard but winnable, no tier decided by luck. (c) LOOP + MONEY lens (owner, 14 Dec: 'important'): where each spend/ad moment sits on the curve (rally caps, rewarded boost, Starter Pack after first boss, Pass), session length per stop, losses-before-quit, rewards per stop vs cosmetic prices; rule: spend moments sit at close losses, never at walls; nothing paid is ever required. | Master drafts curve; Unity lane runs the bots | OPEN |
| Thu 24 Dec | **DIFFICULTY REVIEW part 2.** Owner plays the top two tiers and two bosses on his phone: fun? fair? competitive? Rulings feed the remote settings before the 29 Dec freeze (numbers stay tunable after launch). | Owner | OPEN |
| Mon 21 Dec | **UNPARK THE NEW-PLAYER COACH (D122).** Owner 14 Dec: core fun first (pitching, defense). Built last, 21-27 Dec, teaching the final controls; its text lands by the 22 Dec freeze or ships EN-only. Owner check: the Level 0 check (27 Dec). | Screens lane | OPEN |
| Tue 22 Dec | **TEXT FREEZE for Spanish (D86, owner 14 Dec: 'let's do our best for english and spanish').** Every player-facing line final in the language system; Spanish drafted, owner checks it (~2-3 h) by 27 Dec. Text added later ships English-only until the first update. | Unity lane drafts ES; owner checks | OPEN |
| Wed 23 Dec | Daily Challenge with the streak playable on his phone. Every placeholder sound replaced or cleared. | Unity chat | OPEN |
| Mon 21 Dec | **QA lane starts (owner, 10 Dec: 'we need it the closer we get to the full version and the slower we start shipping builds; right now we need to ship fast').** Opus lane: start-up smoke test gating every build (launch, every screen, every mode, FINAL; no exception, no stuck loading), a monkey test over the scenario kit, crash logs pulled from the phone after each playtest (TestFlight crash reports once D38 is done), release checks, a 2 h soak on an older iPhone, the pre-freeze checklist. Until then the Foreman's own 20 s play check per build stands. | Dispatcher starts it | OPEN |
| Sun 27 Dec | **Level 0 check (owner, 9 Dec).** A fresh profile in a RELEASE-style build (test unlocks off): list exactly what a brand-new player can play, see and equip at level 0 (modes, clubs, hitters, celebrations, bats, trails, music, Juice pitches, shows), and what unlocks when; the owner signs it off. | Dispatcher + Foreman, owner signs | OPEN |
| Tue 29 Dec | **Feature freeze.** Nothing new after this, fixes only. Rig switches and debug menus stripped. | Unity chat | OPEN |
| Mon 28 Dec | **Upright and sideways review (owner, 4 Dec).** Every screen and every play looked at both ways on a phone, and on PC: how it looks, the inputs, the UI. Checklist below. Anything that fails is fixed before the freeze or the app is locked to upright for launch. | Unity chat shoots the stills both ways; web chat checks them against the list; owner plays both ways | OPEN |
| Tue 29 Dec | Store page drafted: name, description, screenshots, age rating, privacy policy. First clips cut for social. | Web chat drafts, owner approves | OPEN |
| Fri 1 Jan | **Test build (TestFlight) in the hands of 5 to 10 people**, at least three who have never seen the game. | Owner invites, Unity builds | OPEN |
| Thu 31 Dec | Trademark filed on "Moonshot Mayhem" (backup: Moonshot Legends), by the owner or a flat-fee lawyer. | Owner | OPEN |
| Thu 7 Jan | Testers' must-fix list closed. One pass with a lawyer done. | Unity chat, owner | OPEN |
| Tue 5 Jan | **Sent to Apple for review (moved up from 8 Jan, 9 Dec: ONLINE's updates plan).** A brand-new app's first review runs long and Apple's holiday break is about 22-27 Dec; set to MANUAL release so it still goes live on 15 Jan. Needs D38 (the paid Apple account) well before. | Owner, with the Unity chat | OPEN |
| 9 to 14 Jan | Cushion for one send-back and a second review. | | |
| Fri 15 Jan | **Live in the App Store.** | | |

If the store date slips for a reason outside the game (the account, Apple's review), the fallback for 15 Jan is the game in more hands through a public test link, with the store launch the day Apple clears it.

**What the two extra weeks are for, and nothing else:** the Daily Challenge with the streak and Home Run Derby (a reason to come back tomorrow), a week of testers before Apple instead of three days, and clips for social. The cut is still the owner's to confirm (D37).

## Upright and sideways checklist (owner, 4 Dec: add to the prelaunch list)

Run on a phone held upright, the same phone held sideways, and a PC window. One still of each item both ways, then the owner plays a full game each way.

1. **Nothing covers a player or a control.** Calls, chips, cards, badges and the read-out against the hitter, pitcher, catcher, the strike zone, the buttons, the stick and PAUSE.
2. **Nothing is cut off or off screen**, including under the notch, the home bar and rounded corners (safe areas), on the smallest and largest phones.
3. **Every button is reachable with the thumbs** in both grips and big enough to hit (44 points or more); the stick and the swing buttons do not sit under each other.
4. **Inputs feel the same both ways:** swing timing, aim, the pitch wheel, the release tap, the mash in events, swipes on menus. Left-handed hitter layouts too.
5. **Every camera frames its subject both ways:** batting, mound, ball in flight, events at a bag, strikeout, walk-ups, celebrations, the aerial and show shots.
6. **Text is readable both ways** and the biggest calls fit the screen width.
7. **Every screen:** home, team select, settings, pause, result screens, Derby, the Daily Challenge, the first-time experience, loading.
8. **Turning the phone mid-game** does not break the layout, lose a tap, restart a scene or move the camera wrongly; turning it during a pitch or an event is safe.
9. **Performance** holds both ways.
10. **Clips for social:** the upright view is the one that gets posted, so it gets the first and hardest look.

Known sideways flaws already found in the web build, for Unity to make sure it does not repeat: the GASSED chip on the strike zone (review 286), OUTTA HERE! across the scoreboard and PAUSE on aerial shots (285), the ratings card over the runner on a hit by pitch (277), the aim stick's ring over the batter card (290), the Showdown banner wider than the phone (D6).

If sideways cannot pass by 28 Dec, lock the launch build to upright and bring sideways back in an update. That is the owner's call that day.

## The rule for new requests until the freeze

From now to the 29 Dec freeze, every new ask gets one question first: **does the launch build need it?** If not, it goes on the after-launch list and is not built now. The owner can overrule that any time; the cost in days gets said out loud when he does.

## Social voice (owner, 3 Dec)

The owner's call for clips and captions: trendy, talks like the people watching, lets the clip do the bragging. His example: "what kinda baseball game is this bro 💀". Captions read like a stunned viewer, not an ad. One short line, lowercase is fine, one emoji at most, no feature lists, no hashtag walls. Every clip is one wild moment (saucer takes the ball, satellite blown up, brawl, 500 ft off the batter's eye) with the game's name only at the end card. Clips and captions are due with the store page on Tue 29 Dec. The store page itself stays plain and clear; this voice is for social only.

## Marketing plan (owner asked for it on the timeline, 3 Dec)

Market before launch, small at first, building to launch day. The build comes first: no clip is worth a day off the build dates above. Marketing is the owner's lane (about 20 to 30 minutes a day), with the web chat drafting captions and the store page.

| By | What | Who | Status |
|---|---|---|---|
| Sun 6 Dec | Claim the handles for the game's name (TikTok, Instagram, X, YouTube). Save 10 to 15 clips and captions he likes from other games. | Owner | OPEN |
| Fri 11 Dec | First teaser posted: one wild moment, "coming soon", no date. | Owner posts, web chat drafts captions | OPEN |
| 11 to 29 Dec | 2 to 3 short clips a week, one wild moment each, in the social voice above. Note which moments get the reaction. | Owner | OPEN |
| Tue 29 Dec | Store page drafted; a bank of 10 launch clips cut from the Unity build. | Web chat drafts, Unity build supplies, owner approves | OPEN |
| Fri 1 Jan | Test build out: ask every tester to post his own reaction. | Owner | OPEN |
| Fri 8 Jan | Sent to Apple. Pre-order page up if Apple allows. From here every clip ends with the date and the link; daily posts. | Owner | OPEN |
| Fri 15 Jan | Launch day: best clip pinned with the download link; testers asked to post and rate. | Owner | OPEN |
| 15 to 29 Jan | Daily posts, reply to every comment, share players' clips. | Owner | OPEN |

**Guerrilla play (owner, 3 Dec):** reply with clips from the game under viral baseball posts, and comment steadily under MLB and the top baseball accounts. How to do it so it works and the account does not get flagged: match the clip to the post (a bench-clearing post gets the brawl clip, a monster homer gets the 500 footer); be funny first and never paste a link in the reply (the name is on the profile and the end card); a few good replies a day beat fifty copies; never use MLB, team or player names, logos or footage in our own clips or imply any tie to them. Starts with the first teaser on 11 Dec; goes hard from 8 Jan when there is a link to land on.

**Making the clips (owner, 3 Dec):** record gameplay once it is polished enough, then pick out the most viral moments. How: screen-record whole games on the phone, upright, sound on (iPhone screen recording, no extra gear); play a lot and let the moments come, then cut. A clip is 6 to 12 seconds, starts one beat before the wild thing, ends on the reaction, no intro. First picks to hunt for: the saucer taking the ball, the satellite blown up, the brawl, a 500 footer off the batter's eye, an Overdrive homer in blue fire, a Moon hop, a robbed homer, a walk-off. "Polished enough" means the Unity build passes the owner's eye on that one moment, not the whole game; a moment can be clip-ready before the game is. Placeholder sounds cannot go out in a public clip (same rights problem as the game): mute them or lay a cleared sound over until they are replaced on 23 Dec.

Rules: no firm public date until the build is sent to Apple (8 Jan). Clips come from the Unity build once it looks right; the web prototype's show moments are fine as early teasers if the owner is happy with the look.

## Log

- 3 Dec: target set. Nothing on the list done yet.
- 3 Dec, later: the owner asked whether mid-January is better. This chat recommended Friday 15 January with 1 January as the test-build date, adding the Daily Challenge with the streak and Home Run Derby to the launch cut, freeze about 29 December. Waiting on his word; the dates above stand until he says.
- 3 Dec, evening: answered Unity's Q44 to Q49 (aerial homer shots, GASSED, strikeout hand-off, Overdrive calls, left-handers, the courtesy jog; review 282 to 287). New owner asks D43 to D48. No date moved. Still waiting on the owner: Jan 1 or Jan 15, then D37 and D38 by Sat 5 Dec.
- 3 Dec, night: **the owner moved the date to Friday 15 January** ("let's go with jan 15"). Table reworked: freeze Tue 29 Dec, test build to friends Fri 1 Jan, to Apple Fri 8 Jan, live Fri 15 Jan. The first four rows (5, 7 and 11 Dec) did not move: the extra time is spent at the back, not the front.
- 3 Dec: owner set the social voice (stunned-viewer captions, "what kinda baseball game is this bro"). Written above; nothing to build until the clips on 29 Dec.
- 3 Dec: marketing plan added at the owner's request. Build first, marketing alongside in his own time.
- 3 Dec: owner added the guerrilla play (clip replies under viral baseball posts). Written into the marketing plan.
- 3 Dec: owner added content generation (record polished gameplay, pick the most viral clips). Written into the marketing plan.
- 4 Dec: answered Unity's Q50 to Q53 (saucer, body ratings, team select, the comebacker; review 289 to 294). New owner asks D49 to D51. Team select (D50) is the first request that could cost launch days; waiting on his ruling. No date moved.
- 4 Dec: owner added an upright and sideways review to the prelaunch list. Dated Mon 28 Dec, the day before the freeze, with a ten-point checklist.
- 4 Dec: Q54 answered (homer off the lights, review 296, D52 opened). No dated row moved. Still waiting on the owner for D37 and D38, due Sat 5 Dec.
- 4 Dec: owner is out of town this weekend (5 to 6 Dec). The Sat 5 Dec rulings (D37, D38) are at risk; asked him to answer the two from his phone before he goes. If they come Monday, the slip is two days and nothing downstream moves yet; the Fri 11 Dec full-game check is his first hard date back. Unity and this chat keep working the board over the weekend.
- 4 Dec: owner ruled the campaign (D56, D57, relayed from the Unity campaign chat): four leagues as roguelike runs, Unity's five clubs canon, ships in the first update after launch. Unity is building the core now, kept out of release builds. Not on the launch path; no date moved.
- 5 Dec: before leaving, owner ruled D60 (daily run and heat, first update) and gave the campaign chat the go to move its draft into the Unity project, hidden in release builds. D37 and D38 still open: Sat 5 Dec slips. The web chat coordinates the Unity chats this weekend (messaging the Mac sessions approved today); owner will send his weekly usage %, and everything winds down at 80%.
- 5 Dec: owner ruled the campaign into the launch build: the Lunar League only (4 clubs to beat, 4 or 5 stops each, boss game last, harder each club), Galactic, Intergalactic and Universal teased as coming soon. This adds work before the 29 Dec freeze; the Unity chats' Mon 7 Dec read must now include it. Stops reuse game slices and Derby, so building those well serves both. Rest of D37 (Derby, daily challenge, first-time experience at launch) still to confirm.
- 5 Dec: D37 ruled: the launch build is the three-inning game, the park, the first-time experience, settings, the Daily Challenge with streak, Home Run Derby, and the Lunar League campaign. D38 (Apple account) still open: he asked how hard switching from personal to company is later; told him it can be done, and that a personal account shows his legal name as the seller.
- 5 Dec: owner added Batting Practice to the launch build (the web build's BATTING PRACTICE tile: no outs, no score, swings only).
- 5 Dec: D38 leaning: his own name on the Apple account for now (company later if he wants). Not done and not this weekend; stays OPEN until he signs up.
- 5 Dec: making money ruled for launch (`port/MONETIZATION.md`): optional ads alternating with between-game ads, the MVP Pass, a cosmetic store, all at launch, never power. Adds Unity work before the freeze (ads, purchases, store, Pass screens) and owner tasks that hang on D38: paid apps agreement, bank and tax info, Small Business Program, an ad network account and a simple website with the privacy policy. D38 is now blocking money as well as testers.
- 5 Dec: Game Center added to the launch build as a push (sign-in, Daily Challenge leaderboard, two or three more boards). Needs the Apple account to set up in App Store Connect.

- 6 Dec (night): the rights list and the model and stance count, both due Mon 7 Dec, were done a day early by a Unity audit chat (Docs/audit/RIGHTS.md, COUNTS.md). Owner calls D92 to D94 opened.
- 6 Dec (night): AT RISK: the honest dates read says the must-have list is about four times what one editor can finish by the 29 Dec freeze. 15 Jan holds only with a cut (D95) or a second editor.
- 9 Dec: Apple submission moved up to Tue 5 Jan (first-review length + holiday break), manual release on 15 Jan. Save version + migrations added as a launch must (ONLINE). D38 is now blocking review submission, TestFlight, leaderboards and ads.
- 11 Dec: checkpoint 3 MET (full 3-inning game on his phone). Pitching and defense are the weak spots (owner). New week goal set for Fri 18 Dec: he's hooked.
- 11 Dec: D148 weekly divisions via Game Center (recurring weekly board, your neighborhood view, tiers by percentile) planned for closer to launch; needs D38. Schedule it before the 29 Dec freeze.
- 13 Dec (Sun, master 4): pause day (89% usage; Claude lanes asleep to Wed 6 am). Added ASTRA 1 (outside Codex agent) as a bridge lane on paused days, under the master's review (ASTRA_LEDGER.md); it stops before the 29 Dec freeze. LOOP.md audit + plan L1-L9 (loop is king). Pitching/defense notes P1-P10, F1-F9 captured for Wed. D38 (Apple account) still open: free signing re-signed by hand today; TestFlight (1 Jan) and Apple review (5 Jan) both need it.
- 14 Dec PM (master 6): owner ruled D126 (no coin packs at launch, $2.99 Starter Pack, 13+), D124 (gameplay events, no tracking), D86 (English + Spanish at launch). New row: Tue 22 Dec text freeze for Spanish.
- 14 Dec PM: D170 ruled for now (fixed campaign climb, picker elsewhere); owner wants a serious pre-launch difficulty review: rows Sat 19 Dec (curve sheet + bot runs) and Thu 24 Dec (owner plays top tiers).
- 14 Dec PM (master 6) SLIP CHECK: past due and still open: D38 Apple account (due Sat 5 Dec, 9 days late, blocks TestFlight/Game Center/purchases); D-U-N-S + company (due 5 Dec); social handles (due Sun 6 Dec); first teaser (due Fri 11 Dec) and 2-3 clips/week since; master-owed: the short must-replace SOUND list (D93, owed since 8 Dec; needed for the 23 Dec 'every placeholder sound replaced' row). First-time experience moved from 18 Dec to 21-27 Dec (D122).
- 21 Dec ~1:25 pm (MASTER 17): owner OK'd R255: tonight's text freeze = mechanical wrap only; master builds a KEEP/CUT/REWRITE sheet from the string table on Tue 22; owner edits to Sat 26; Spanish check moves 27 -> 28 Dec (still before the 29 Dec freeze).
- 21 Dec ~9:20 pm ET (MASTER 17): owner gave the editor back to Astra (R44 lights first) before the Foreman's text freeze ran; TEXT FREEZE (due Tue 22) moves to the Foreman's next window (after Astra's lights tonight or Tue morning). Not yet a slip; R255 sheet follows the freeze.
- 21 Dec ~10:20 pm ET: TEXT FREEZE DONE ON TIME (FOREMAN 35, #52 U1221.2213): 770 literals in the string table, strings_en.csv 772 rows; R255 keep/cut sheet next.
- 22 Dec ~8:30 am ET: FOUND no real store on main (release = NoStore); PREP 1 pushed a StoreKit 2 store the same morning (moonshot-unity d71abd75, TEST row APPLE STORE launch 0), in review, lands Wed. Real products need D38. #53 benchmark 115.6 fps avg.
- 22 Dec ~8:45 am ET: store review (fresh reviewer) = FIX: 3 serious (paid buy lost if the app dies before save; Ask to Buy answer missed at launch; offline launch kills the store all session) + 4 smaller; the MVP Pass isn't wired to the store or to ads-off in release. All to PREP 1; row stays 0 until re-reviewed.
- 22 Dec ~9 am ET: store v2 (550afcdf) re-reviewed: 7/7 fixed, cleared to land at row 0 Wed; Restore button HELD (taps read while Shop closed) + 3 smaller items to PREP 1. Still needed: Xcode StoreKit run, D38 products, MVP Pass wiring.
- 22 Dec ~10:05 am ET: store v3 + restore v2 reviewed PASS (land Wed, row 0). MVP Pass page patch = FIX (trial could be promised without an Apple offer; stale prices; no way to open the page in release). Astra asked for the Pass entry in UI v2.
- 22 Dec ~10:10 am ET: WHOLE MONEY STACK REVIEWED PASS (store, restore, Starter Pack card, age question, MVP Pass page), lands Wed at row 0. Left to sell: Xcode StoreKit run on the phone, Astra's Pass button, Terms/Privacy pages, D38 products.
- 22 Dec ~10:50 am ET LAUNCH BLOCKER FOUND (PREP 1, confirmed by MASTER 17): a RELEASE build has NO LUNAR LEAGUE (BattingPractice.Campaign.cs:43 LunarOn = !BuildInfo.Release) and 188 of 221 TEST rows are ON in playtest but OFF or compiled out in release. PREP 1 is building LEAGUE IN RELEASE (row, launch 0). Table: moonshot-unity Handover/launch_defaults_22dec.md: 124 ship on, 24 owner's call, 34 leave off, 14 set, 25 compiled out. NEW GATE: a RELEASE-FORM build on the owner's phone by SUN 27 DEC, played through a League run, before the 29 Dec freeze and the 1 Jan friends build.
- 22 Dec ~11:35 am ET: LEAGUE IN RELEASE built the same morning (PREP 1, main 2d354066, patches 1 + 1b; 16 seeded runs match playtest). NEW: 63 rows can be set at launch but a release guard still blocks their code; PREP 1 fixing next + a test so it can't recur. Lands Wed as #57 after review.
- 22 Dec ~11:50 am ET: ~48 blocked rows un-gated (d3160c03) + tools/release_gates.py in check.sh so it can't recur; 10 rows left (part 3). Fresh review of the League-in-release stack running. Weekly 88%.
- 22 Dec ~12 pm ET: League-in-release review = FIX. Two blockers with the row ON (results never settle; changing opponent loops to Home) + the gate checker missed ~11 blocked rows. All to PREP 1; launch gate = an Editor run through the real League screens in release form, not only Core sims.
- 22 Dec ~1:05 pm ET: release stack re-review = DON'T LAND: static-init crash would kill every release build at launch; 4 of the 119 launch values wrong or dead (PITCH CAM, GLOVE FIT, HIDE GLOVE HAND, GLOVE TRUE HAND); the launch-gate tool can pass falsely and touch the real save. PREP 1 fixing. #57 may slip Wed -> Thu; Sun 27 Dec gate holds.
- 22 Dec ~1:30 pm ET: third review of the release stack: no crash or save loss for players; 2 dead rows, launch-gate tool can't pass and can touch the Editor save, League needs its companion rows set. Small fixes to PREP 1. Lands Wed/Thu after a gate pass.
- 22 Dec ~2:35 pm ET: sprint chats started (Prep 3, Fable A/B/C). Risk: Mac disk ~4 GB free, below the 20 GB line for a phone build; cleanup waiting on the owner and lanes. No film slot (memory); films go through the Foreman in Claude hours.
- 22 Dec ~2:50 pm ET: League-in-release pieces and the TASTE TEST page built a day early (Prep 3), code reviewed, not run. Gate walk = first editor job Wed.
- 23 Dec 12:40 am ET: #55 landed on main; suite 1,621 pass / 15 old fails, one looks like a real bug (OFF THE PLATE can bounce foul), to Prep 2 at 6:10 am.
- 23 Dec 6:35 am ET: League package landed; first full League walk in player form: 34 of 38 checks, stuck on quit-to-menu (slow or hang, unknown). LUNAR LEAGUE stays 0 until it passes.
