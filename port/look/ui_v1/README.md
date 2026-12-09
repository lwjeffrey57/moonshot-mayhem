# UI v1 suite (APPROVED by the owner as the build target, 9 Dec)

50 pages, each a phone screen plus build notes, in flow order. 00_overview.jpg shows them all. The Home LOADING screen and MODE SELECT are NOT redesigned (owner's rule: leave them as they are). Build each screen to its page when your lane touches it; measure fonts, colors and spacing off it; real game data replaces the sample numbers; motion follows Handover/motion_spec.md in the Unity repo.

## Inventory (from the helper's read of code + plans)

| # | Group | Screen | Status | Mock | Source |
|---|---|---|---|---|---|
| 1 | First launch | Loading (Home loading screen) | BUILT | NO (owner likes it; unchanged) | LoadingScreen.cs |
| 2 | First launch | Age check + name pick (Game Center name) | PLANNED | YES | PRELAUNCH 69, 72 |
| 3 | First launch | How to play (tutorial cards: LEFT THUMB: AIM etc.) | PLACEHOLDER | YES | InfoCards.Guide.cs, ui_tut1 |
| 4 | First launch | Notifications permission ask (soft ask before iOS) | PLANNED | YES | prelaunch_26 plan |
| 5 | Home | Home / mode select carousel (EXHIBITION, HR CHALLENGE, DAILY, LUNAR LEAGUE) | BUILT | NO (owner likes it; unchanged) | HomeScreen.cs, ui_home |
| 6 | Home | Home progress card (top spot: what to do now) + daily gift | PLACEHOLDER | YES (as the card + gift calendar) | home_card.md, comeback_plan, prelaunch_8 |
| 7 | Home | Daily login gift calendar (7 days) | PLANNED | YES | prelaunch_8 plan |
| 8 | Exhibition | Team select | PLACEHOLDER | YES | TeamSelectScreen.cs |
| 9 | Exhibition | In-game HUD (reference overlay) | BUILT | YES (reference only) | BattingHud, ui_hud |
| 10 | Exhibition | Pitcher card + GASSED, bullpen | PLACEHOLDER | YES (bullpen) | PitchingHud.PitcherCard, bullpen_88_plan |
| 11 | Exhibition | QTE event panels (needle, arrows, tap) | PLACEHOLDER | YES (needle) | EventPanel.cs, qte_31 plan |
| 12 | Exhibition | Between halves (line score, DUE UP) | PLACEHOLDER | YES | BetweenScreen.cs |
| 13 | Exhibition | Pause | PLACEHOLDER | YES | PauseMenu.cs, ui_pause |
| 14 | Exhibition | FINAL (result, grade, stat slabs) | BUILT | YES (+ sideways) | ResultScreen.cs, ui_final |
| 15 | Exhibition | Payout (shared reward loop: XP lines, bar, chips, next) | PLANNED | YES | PayoutPanel.cs, prelaunch_25 |
| 16 | Exhibition | LEVEL UP + unlock | PLANNED | YES | prelaunch_25 |
| 17 | HR Challenge | Setup: pick a club, then a hitter | PLACEHOLDER | YES | PickScreen.cs, ui_derby_pick |
| 18 | HR Challenge | In-play Derby panel (multiplier, outs pips) | PLANNED | YES | derby_6 plan |
| 19 | HR Challenge | FINAL | BUILT (busy) | YES | phone_229, ui_derby_end |
| 20 | HR Challenge | 3D spray chart frame | PLANNED | YES | derby_76 plan |
| 21 | Daily | Daily card (today's situation) | PLACEHOLDER | YES | Daily.cs, home card |
| 22 | Daily | Daily result (NAILED IT, stars, streak) | BUILT | YES | ui_daily_end |
| 23 | Daily | Streak + streak freeze, milestone card | PLANNED | YES | NOTIFICATIONS.md (Duolingo model) |
| 24 | Lunar League | How it works (3 panels) | PLANNED | YES (merged in hub page note) | campaign_83 plan |
| 25 | Lunar League | Hub (team card, matchup, standings, CONTINUE) | PLANNED | YES | campaign_83 plan |
| 26 | Lunar League | Standings (full table) | PLANNED | YES | campaign_83 plan B |
| 27 | Lunar League | Map / stops (level cards) | PLACEHOLDER | YES | CampaignScreen.cs |
| 28 | Lunar League | Pro Shop (Moon Rocks) | PLACEHOLDER | YES | campaign_83 |
| 29 | Lunar League | The Back Room | PLACEHOLDER | YES | Campaign.cs stops |
| 30 | Lunar League | Continue card (OUT OF RALLY CAPS, watch an ad) | PLANNED | YES | league_grind_plan 3 |
| 31 | Lunar League | Run over (what it paid) | PLANNED | YES | league_grind_plan 1b |
| 32 | Lunar League | Title: LUNAR CHAMPS + CLEAN RUN / FLAWLESS stamps | PLANNED | YES | league_grind_plan 3 |
| 33 | Lunar League | MOON PHASE unlocked + phase pick | PLANNED | YES | league_grind_plan 2 |
| 34 | Progression | Profile / career line | PLACEHOLDER | YES | ProfileScreen.cs |
| 35 | Progression | Player card (3 badge slots) | PLANNED | YES | CAREER_AND_PLAYER_CARD.md |
| 36 | Progression | Squad (field diamond of cards) | BUILT | NO (works; restyle later) | SquadScreen.cs |
| 37 | Progression | Trophies / achievements list | PLACEHOLDER | YES | TrophyScreen.cs |
| 38 | Collection | Locker: bat skins / trails / celebrations | PLANNED | YES | COSMETICS.md |
| 39 | Collection | Jukebox | PLACEHOLDER | YES | "JUKEBOX" in Sandbox |
| 40 | Store | Shop (looks) + Moon Rocks | PLANNED | YES | MONEY_GUIDE.md |
| 41 | Store | MVP Pass | PLANNED | YES | MONEY_GUIDE.md |
| 42 | Social | Leaderboards (everyone / friends) | PLANNED | YES | leaderboards_plan |
| 43 | Social | Leaderboards signed out | PLANNED | YES | leaderboards_plan |
| 44 | System | Settings | PLACEHOLDER | YES | ui_settings |
| 45 | System | Reset profile (type-to-confirm) | PLACEHOLDER | YES | ProfileReset.cs |
| 46 | System | WHAT'S NEW | PLANNED | YES | updates_plan 4 |
| 47 | System | Update needed | PLANNED | YES | updates_plan 1 |
| 48 | System | Ad dip interstitial (between games) | PLANNED | YES | LANES.md Ads in the flow |
| 49 | System | WATCH TO DOUBLE (rewarded, on payout) | PLANNED | YES (on payout page variant) | LANES.md |
| 50 | System | Offline notice | PLANNED | YES | leaderboards_plan offline |
| 51 | System | Credits and licenses | PLANNED | NO (plain text list) | PRELAUNCH 37 |
