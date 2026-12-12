# LOOP.md: the loop is king (owner, 12 Dec)

The loop = the fastest, simplest path from opening the app to playing, and from one game into the next, so players stay in and see ads at natural breaks. The menu stays: it dangles the carrot of what's coming, but it is never a required stop and is always one tap back to the action. First-time players go straight into a tutorial (next week). Rule text: TASTE.md "THE LOOP IS KING".

## THE PLAN (master's recommendations; each one becomes a brief for Wed once he rules)
| # | Fix | Why (audit gap) | Size | Rec |
|---|---|---|---|---|
| L1 | RUN IT BACK after a WIN is as fast as after a loss: no walk-up on a replay; the walk-up plays on the first game of a session only | winners wait 5.7 to 8.4 s, losers 4.1 s (gap 1) | small | YES, launch |
| L2 | Home's PLAY = CONTINUE: same mode, same clubs, no TEAM SELECT unless he taps CHANGE CLUBS | 2 taps + 9 to 12 s cold open; team select every time (gaps 2, 3) | small | YES, launch |
| L3 | ONE rewards card on FINAL: all level-ups and unlocks on one screen (EQUIP / ADD TO ROTATION per item, CLAIM ALL), RUN IT BACK live under it the whole time | 3 to 12 taps of cards in front of the next game, first taps swallowed (gap 4) | medium | YES, launch |
| L4 | Ads by game count, not clock: forced ad at most every 3rd finished game, never after a loss by any route, never in the first sessions; WATCH TO DOUBLE live once D121 is ruled | 9-min clock, a loss then MAIN MENU still shows one (gap 6) | small | YES, launch |
| L5 | HR Challenge: one tap ends the spray chart; GO AGAIN visible on the chart | 1 to 3 taps before GO AGAIN (gap 5) | small | YES, launch |
| L6 | RESUME: save on app switch, reopen into the same at-bat | quit mid-game is lost (gap 2) | medium-large | launch if Wed allows, else first update |
| L7 | The endless grind: decide the launch campaign (D117 League vs tower) and the rolling mode (D108 Weekly Cup) | no CONTINUE loop in release (gaps 5, 8) | ruling first | his call |
| L8 | Home carrots: one CLAIM dot (D153) + the next-goal line on the progress card ("2 games to the GOLD bat") | carrots exist, no claim signal (gap 7) | small | YES, launch |
| L9 | One cap on stacking: at most ONE stop between games (rewards card OR ad, never both back to back) | up to 9 stops can stack (section 2) | small | YES, launch |
Targets: cold open to first pitch, 1 tap and under 8 s; game end to next pitch, 1 tap and under 4 s, win or lose.

## THE AUDIT (helper draft, citations spot-checked by the master: loss-only quick retry, 9-minute ad gap, League hidden in release, the FINAL tap handler)

Read-only audit of moonshot-unity HEAD adb45a7 (tag U1212.1512) against TASTE.md (LOOP IS KING, META SERVES THE LOOP) and OWNER_DECISIONS.
Tags: [V] read in code, [D] taken from a doc only, [E] estimate. Paths are under `Assets/Game/` in moonshot-unity. "Tap" = a required finger press; "wait" = seconds the player can't act, no human reaction time counted.
Phone status: the phone has 16f U1212.1512 (DISPATCHER_HANDOVER 12 Dec). The clone has one commit, so which items reached the phone comes from the Foreman's notes, not from the code. RUN IT BACK has been in since 15i. Ads are fake only (see below).

## 1. THE PATH TODAY

### (a) Cold open to first pitch, returning player, last mode EXHIBITION (Play Ball)
1. Tap app icon. No Unity splash: `m_ShowUnitySplashScreen: 0` [V ProjectSettings/ProjectSettings.asset:20]. (The 4 Dec doc said splash on; it is off now.) Wait 0.
2. LOADING screen (flame bar, tips). No tap, not skippable. It ends when 8 frames have drawn and the park is built [V Sandbox/BattingPractice.Title.cs:472]. Time = this phone's real build time. 4.35 s on 4 Dec, not re-measured since [D Handover/comeback_plan.md:8]. The bar's default guess is 8 s for a new install [V LoadingScreen.cs:67 (mm_ldms default 8000)]. Use 4.4 s [E, stale]. Then leaves in 0.55 s + 0.30 s fade [V LoadingScreen.cs:115]. Wait about 5.3 s.
3. HOME (carousel opens on the last mode played, PLAY says PLAY) [V HomeScreen.cs:639, Core/Game/MenuStart.cs]. No card pops in a release build (section 2). TAP 1: PLAY.
4. TEAM SELECT, always, for Exhibition [V BattingPractice.Title.cs:93]. TAP 2: PLAY BALL. Wait 0.25 s accept pause [V TeamSelectScreen.cs:113] + 0.5 s dip [V Core/Motion/Seam.cs:37]. If the club pair changed since last time, the whole scene reloads with a second loading screen [V Title.cs:88], 4 s or more [E].
5. Walk-up to the plate: 3.4 s [V Core/WalkUps.cs:12]. TAP 3 (optional): any tap skips after 0.12 s, then a 2.1 s wait [V HittingLoop.cs:1837, :28]. Unskipped: 3.4 + 1.5 [V WalkUps.cs:14].
6. Wind-up 1.0 s [V HittingLoop.cs:30], then the pitch.
TOTAL: 2 required taps (3 with the walk-up skip). Waits: 5.3 + 0.75 + 3.2 = about 9.3 s with the skip, about 12 s without [E on the load time]. If the last mode was Gauntlet or Batting Practice: 1 tap, no team select, no walk-up [V Title.cs:96-99, HittingLoop.cs:2234], about 8 s [E]. First pitch ever on a phone: a 7 page HOW TO PLAY guide, every touch is NEXT, SKIP ends it [V BattingPractice.cs:2314, InfoCards.cs:51].

### (b) End of a Play Ball game to the next game's first pitch (RUN IT BACK)
1. Last out. FINAL card appears after 1.6 s [V HittingLoop.cs:2341]. Grade, slabs, then the payout page takes the column at 1.9 s [V ResultScreen.cs:88]. A tap anywhere skips the payout's count-up [V Payout.cs:64].
2. RUN IT BACK and MAIN MENU only take a tap from 2.0 s after the last out [V BattingPractice.cs:5170]. TAP 1: RUN IT BACK. Dip 0.5 s, then straight into the game. Team select is skipped [V BattingPractice.cs:337].
3. After a WIN: full opening walk-up 3.4 s, TAP 2 to skip it (3.2 s to the pitch) or wait (5.9 s).
4. After a LOSS: no walk-up, first wait 0.6 s [V RunItBack.cs:13-16, HittingLoop.cs:1839-1840], no ad [V RunItBack.cs:14], pitch about 1.6 s later.
TOTAL win: 2 taps, about 5.7 s (2.0 + 0.5 + 3.2); 1 tap and about 8.4 s if the walk-up is watched. Loss: 1 tap, about 4.1 s (2.1 s after the tap, which meets D141's "under 3 s").
MAIN MENU instead: 1 tap to Home, then 2 more to start (PLAY, PLAY BALL) = 3 taps, plus any interstitial.

### (c) End of an HR Challenge round to the next round
There is no "next round" in this mode: one round = one run; GO AGAIN restarts the same hitter and rules [V BattingPractice.cs:728, :337]. No walk-up in modes [V HittingLoop.cs:2234].
1. Last swing, FINAL delay 1.6 s [V HittingLoop.cs:2341].
2. If he hit any homer, the 3D SPRAY CHART plays first (ON by default, owner 10 Dec) [V BattingPractice.Spray.cs:22]. It runs up to about 24 s plus a 3 s hold [V Core/Game/SprayChart.cs:300]; each tap = skip to the next homer, then all landed, then on (so up to 3 taps; 2 for a 9+ homer round) [V SprayScreen.cs:164-171]. A 5 homer round is about 12 s if watched [E].
3. FINAL page, payout step comes in at 2.4 s [V BattingPractice.cs:728]. TAP: GO AGAIN. Dip 0.5 s.
4. First pitch: 1.5 s + 1.0 s wind-up = 2.5 s [V WalkUps.cs:14, HittingLoop.cs:30], more if the round has a twist card (1.6 s + 1.9 s hold) [V HittingLoop.cs:2241].
TOTAL with homers: 4 taps (3 chart + 1 GO AGAIN), fastest about 6.5 s, about 17 to 31 s if the chart is watched [E]. No homers: 1 tap, about 5 s (2.0 + 0.5 + 2.5); retry after a zero-homer round is faster, about 1.6 s of wait [V RunItBack.cs:13-16].
From Home, starting this mode costs 2 taps (PLAY, then GO on the setup screen with the hitter pick) [V Title.cs:145-151]; a different club reloads the scene [V Title.cs:153].

### (d) A level-up or unlock in the gap (on the FINAL, after a Play Ball game)
1. LEVEL UP takes over the payout for 1.2 s [V PayoutPanel.cs:41]. With several levels, up to 5 cards, 0.9 s each, tap = next [V Core/Game/Payout.cs:107, PayoutPanel.cs:150]. During it RUN IT BACK is dead: the tap is NICE!, "never RUN IT BACK" [V BattingPractice.cs:5170, Payout.cs:63]. TAP 1 (per card).
2. ITEM UNLOCKED reveal follows, up to 3 items [V Reveal.cs:58-75]. A tap before landing skips to the card (lands at 1.0 s, buttons at 1.5 s, 1.75 s plus up to 0.6 s hold for rare ones) [V Core/Game/UnlockReveal.cs:37, UnlockRevealScreen.cs:119]. TAP 2: skip to landing. TAP 3: NEXT or any tap elsewhere; EQUIP is one more tap and stays in place [V UnlockRevealScreen.cs:165].
3. Back on FINAL, RUN IT BACK is live.
TOTAL, one level with one item: 3 taps (4 with EQUIP), about 1.5 s if tapped through, about 4 to 5 s if watched [E]. Each extra item adds 2 taps and 1.5 to 2.4 s; extra level cards add a tap and 0.9 s. So a big XP jump can sit 8 to 12 taps in front of the next game [E]. Level-up EQUIP-to-Locker (a Home trip) is switched off in practice: it needs `_reveal == null`, but the reveal is built at start-up [V Payout.cs:61, Reveal.cs:17-20].
Off-field claims also exist: a challenge claim that crosses a level opens the same reveal over Home [V BattingPractice.Challenges.cs:63-68].

## 2. MENU STOPS (everything that can appear between games)
| Stop | Forced? | Built? | Note |
|---|---|---|---|
| LOADING screen | forced, no skip | on phone | cold open only, plus a second one if the club pair changes |
| TEAM SELECT | forced for Exhibition from Home | on phone | skipped by RUN IT BACK [V Title.cs:93] |
| Daily gift (7 box) | tap to close | OFF in release [V BattingPractice.Gift.cs:65], on in test builds | D104 open |
| WHAT'S NEW | tap to close | built but empty: the 1.0.0 notes list has no rows [V Core/Game/HomeCards.cs:51] | once per version |
| Welcome back (D151) | n/a | NOT BUILT, no code | design only |
| RESUME card | n/a | NOT BUILT: `ResumeWaiting = false` [V Sheets.cs:58]; no mid-game save, no pause on app switch [V grep OnApplicationPause: bench and haptics only] | comeback plan C3b |
| Rate the app, notification ask, DAY 1 card | n/a | none in code [V grep] | D6 |
| Interstitial ad | forced when due | fake only; `NoAdSlot` today, no SDK [V Ads.cs:18]; test builds show a 2.5 s fake card [V Ads.cs:82] | pacing: never day one, 9 min apart, never MVP Pass [V Core/Ads/AdSlot.cs:61-73]; fires only on RUN IT BACK after a win and on MAIN MENU / LevelUp EQUIP [V BattingPractice.cs:5170, Locker.cs:47]; skipped after a loss retry and in the League |
| WATCH TO DOUBLE (rewarded) | optional | never shows in release: `DoubleAmount => 0` [V Ads.cs:23, :63]; D121 open | |
| LEVEL UP takeover + queue | forced, 1 tap each | on phone [D queue.md:54-57] | up to 5 cards |
| ITEM UNLOCKED reveal | forced, skippable | on phone | up to 3 items per payout |
| Spray chart (HR Challenge) | forced but tap-skippable | on phone | 1 to 3 taps |
| Streak page after a Daily | forced after DONE on a day that counted [V Title.cs:65-70] | on phone | Daily only |
| Achievement plates on Home | none (they play by themselves, one at a time) [V Title.cs:300-306] | on phone | wait 0.6 s on a settled Home |
| Daily card (2nd screen before a Daily) | forced | on phone | PLAY there |
HOW MANY CAN STACK IN ONE GAP (release build, after a Play Ball win, then RUN IT BACK): LEVEL UP queue (1 to 5 cards) + ITEM UNLOCKED (1 to 3 cards) + the interstitial (0 today, 1 per 9 min once real ads exist) = up to 9 stops; typical 2 to 3. The "one card per open" rule only covers Home cards (gift, What's New) [V Core/Game/HomeCards.cs:36]; nothing caps level, item and ad together. Cold open stack today: loading only (0 cards). Welcome back, gift and What's New would stack with each other only via the one-per-open slot (D151 wants them sequenced, not stacked).

## 3. GAPS vs the loop rule (each with the evidence)
1. A WIN waits longer than a LOSS to replay. Quick retry (no walk-up, 0.6 s first wait) is loss-only [V RunItBack.cs:13-16]; a win replays through a 3.4 s walk-up (a second tap to skip it) [V WalkUps.cs:12, HittingLoop.cs:1837]. Winners are the players we most want to replay. 4.1 s vs 5.7 to 8.4 s.
2. COLD OPEN LANDS ON HOME, never on the game, and a quit mid-game is lost. No RESUME, no pause when the app goes to the background [V Sheets.cs:58, grep OnApplicationPause]. TASTE: "jump into action as soon as the app loads; resume exactly where they left off." Cold open to first pitch is 2 required taps and about 9 to 12 s.
3. TEAM SELECT sits on every Exhibition start from Home (a pointless stop for a returning player on the same clubs) [V Title.cs:93, TeamSelectScreen.cs:113], and a new club pair reloads the scene with a second loading screen [V Title.cs:88]. Daily (card then PLAY) and HR Challenge (setup then GO) are also 2 taps [V Title.cs:37-42, 145-151].
4. LEVEL UP and ITEM UNLOCKED can put 3 to 12 taps between the last out and RUN IT BACK, and the first taps are eaten (the takeover swallows the RUN IT BACK tap by design) [V BattingPractice.cs:5170, Payout.cs:63]. Each item is claimable only through this stack or the Locker. It is one stop at a time, not "one tap from the next game". No "claim all and go" or "NEXT GAME" on the card.
5. HR CHALLENGE has no next round and a 1 to 3 tap chart before GO AGAIN [V SprayScreen.cs:164-171]. The endless rolling grind (D108 Weekly Cup, D72) is not built [D OWNER_DECISIONS D108].
6. ADS ARE NOT SHAPED LIKE THE RULE. Pacing is by clock (9 min) [V AdSlot.cs:61], not "every 3rd game"; no "never after a tough loss" (only the retry skips it: a loss then MAIN MENU still gets one) [V BattingPractice.cs:5170]; the one natural-break rewarded offer (double) is dead until D121 is ruled [V Ads.cs:23]. No real SDK, so every ad number here is a plan, not a measurement.
7. Home carrots: the progress card, next-unlock and challenge pages, NEW badges exist [V HomeScreen.cs:462-478, BattingPractice.NewThings.cs], but there is no CLAIM chip on Home and no READY stamp with CLAIM on the payout (D153 open, not built) and no welcome-back (D151). Claiming a level-up reward today happens on FINAL (forced), never optional.
8. The Lunar League (the planned launch campaign, D117) is hidden in release: `LunarOn => !BuildInfo.Release` [V BattingPractice.Campaign.cs:34]. So there is no campaign "CONTINUE" loop in a release build as the code stands. The Home order set 5 Dec (Rookie contracts / Daily / League on top) is not what the carousel does: it opens on the last mode played [V Core/Game/MenuStart.cs].
9. First-time flow: guide pages before the first pitch [V BattingPractice.cs:2314]; no coached first five minutes (D122 parked) and no first-session ad guard beyond "not on day one" [V AdSlot.cs:73].

## 4. VERIFIED vs INFERRED
VERIFIED in code: everything tagged [V] above (timers, tap handlers, flags, pacing rules).
ESTIMATED: the loading time on today's build (last measured 4 Dec), spray chart watch time, level-up and reveal totals when watched, the 8 to 12 tap worst case.
FROM DOCS ONLY: that RUN IT BACK and the payout page are on the phone (queue and foreman notes, clone is one commit), WHAT'S NEW and gift intent, D104 to D153 status, comeback plan C3b/C4.
IN CODE BUT OFF OR TEST-ONLY: daily gift (off in release), fake ads, Lunar League, WATCH TO DOUBLE.
DESIGN ONLY (no code): welcome back (D151), CLAIM chip and READY stamp (D153), Weekly Cup (D108), RESUME (C3b), first-five-minutes coach (D122), rate-the-app, notification ask.
Not checked: the League stop screens (CONTINUE), Daily result PLAY AGAIN flow, pitching mode, sideways layout, sound/haptic timing.
