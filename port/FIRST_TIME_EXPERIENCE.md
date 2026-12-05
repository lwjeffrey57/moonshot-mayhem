# The new player's first experience (launch plan, app design)

Owner, 3 Dec: "how we go about handling new player first experience. What they see, what they do, what happens upon downloading the app, etc. We'll get there eventually but important for this to be extremely good."

This is a design need, not a build order. Nothing here is built until he says so. It is on the launch plan (`UNITY_MASTER_PLAN.md` section J, `BACKLOG.md` "Before going public") so it cannot be forgotten, and it tells whoever designs the app's screens what the first ten minutes must do.

## THE WALK-OFF OPENER (owner, 5 Dec: this replaces steps 2 to 5 for a brand-new player)

The owner, in his words: early success and "a very big wow moment as a hook" are "unbelievably important"; the hitting is different from MLB The Show, so the first thing a player does must make him think "wow, I'm pretty good at this game, actually"; it must read for someone who only vaguely knows baseball as well as for diehards; it can be "blatantly obvious that it is an easy kind of tutorial", with the difficulty ramping after. His scene: bottom of the ninth, tied, three outs to win it; hitting only; great hitters with great ratings and cards; easy timing and easy pitches; a homer very likely; the player made to tap OVERDRIVE so it triggers one of the special Overdrive homer shows; if he somehow fails, he never feels bad.

### The asks before play: none
Tap the icon, a short splash, straight into the opener. No terms screen (Apple's standard terms; links in Settings and the store page), no name, no notification ask, no tracking ask, no Game Center screen (Apple's own "Welcome back" banner only). Each ask comes later, at its own moment:
- **Notifications:** our own screen first, when it obviously helps him ("Want a heads-up when tomorrow's challenge drops, so your streak stays alive?"), after his first Daily Challenge or the start of a streak; Apple's one-time box only if he says yes. "Not now" saves Apple's ask for later.
- **Tracking ("allow tracking?"):** right before the first ad, which the ad guardrails put on day two (`port/MONETIZATION.md`). No reward or pressure for a yes (Apple rejects that). A no only lowers what an ad pays.
- **Age:** one neutral question ("What year were you born?", a scroll wheel) at the first natural break before any ad, so younger players get kid-safe ads and no tracking prompt. Worth a lawyer's check once there is money.

### The opener, beat by beat (about 90 seconds to 2 minutes)
1. **The scene (about 5 s, skippable after the first second).** Night game, lights on, crowd loud. The board: BOTTOM 9TH · TIED 3-3. One line, plain words for anyone: **ONE RUN WINS IT.**
2. **Batter one, his best contact man** (gold card, high ratings). One instruction only, on the real screen: the timing ring and "SWING WHEN IT TURNS GREEN" (aim is held for him or wide open). Slow pitches down the middle, a very wide window. Contact = a clean single (THAT'S IT!). A miss is a strike; strike three cannot happen in the opener: after two strikes a miss becomes a foul ("FOUL · STILL ALIVE"), and each miss slows the pitch and widens the window.
3. **Juice fills on the hit**, all the way, with a quick bright fill.
4. **Batter two, his slugger** (best power card in the game). Before the pitch the game stops and points at the lit **OVERDRIVE** button: "TAP OVERDRIVE". Nothing moves until he taps it (forced, as the owner asked).
5. **The pitch: a meatball, slowed**, window wider still. Any contact in it is the walk-off homer, played as one of the **special Overdrive homer shows**, full and uncut (the best one; the web build's admire camera and show order are the reference). Same miss rule as above: never strike three, the window keeps widening until he connects.
6. **The walk-off.** WALK-OFF! The team mobs him at the plate, fireworks, the board: FINAL · YOU WIN.
7. **The reward and the honest ramp (one screen, a beat each):** his first trophy plate (WALK-OFF HERO), experience and LEVEL 2, and one line: **"THAT WAS THE EASY ONE. THE PITCHERS GET NASTIER FROM HERE."** One bright button: **PLAY BALL** (his first real game, hitting only, D22). Now, and only now: his name ("What do we put on the scoreboard?", pre-filled from Game Center or ROOKIE, skippable).

### If he somehow fails
He can't lose the opener: no strike three, no outs, the window widens with every miss. If after about six misses he still hasn't connected, the next swing is auto-timed (the batter does it) and the show plays anyway, with no "you failed" word anywhere. Never a fail screen.

### Rulings this settles (5 Dec)
- **D20:** straight to the plate, through the opener. Menu after.
- **D21:** the first homer is guaranteed: it is the opener's walk-off.
- **D22:** the first game is hitting only; pitching is taught in game two.
- **D24:** the first real game is short, about five minutes (owner: "quick is good"; the game is known for pace of play: a lunch break, before a meeting, and something to sink time into too).
- **After the first game:** the Daily Challenge and DAY 1 of the streak, then the notification ask (rules in `port/NOTIFICATIONS.md`, 5 Dec section).
- Still open: **D63** (which special Overdrive show plays in the opener: not picked until the shows are fully ported and any new ones are made).

## THE ROOKIE CONTRACTS (owner, 5 Dec): the first-time checklist and the daily habit

His idea: an easy, quick checklist like contracts; the tutorial counts as day one's challenge so the streak starts right there; rewards with visuals, haptics and sound; a reason to come back tomorrow; never locked out when he has 30 minutes and wants to keep going.

- **Five ROOKIE CONTRACTS, each a short checklist (about five minutes).** Finishing one opens the next straight away: they go at the player's own pace, never one per calendar day.
  1. Walk it off (the opener, ticked by itself) · play your first game.
  2. Pitch your first inning (pitching taught here) · try Home Run Derby.
  3. Your first stop in the Lunar League.
  4. Beat a real Daily Challenge.
  5. CONTRACT COMPLETE: the big reward (a bat skin to show off).
- **The streak is separate and counts once a day.** Finishing any contract (or the Daily Challenge, or a game) is that day's streak action. CONTRACT 1 stamps DAY 1 with the flame. A player who blasts through all five on day one has nothing held back; tomorrow's streak action is simply the Daily Challenge.
- **Every ticked box:** a stamp, a sound and a haptic tap (`port/HAPTICS.md`, review 298 for the jingle). Each finished contract names the next one in one line ("NEXT: YOUR FIRST PITCH"), and at the end of a session one line says what tomorrow brings for the streak.
- **Modes (was D23):** every mode tile is shown from day one, each with one line on what it is ("HOME RUN DERBY: 10 swings. How far can you hit it?") and a NEW tag until tried. Open at once: the three-inning game, Batting Practice, Home Run Derby, the Daily Challenge. The **Lunar League opens once he has pitched** (its boss games need it). Nothing else is locked.

## The one test

**A stranger downloads the game, and inside 60 seconds of opening it he has squared up a baseball and felt like a hitter. Inside 5 minutes he has hit one out and seen the park go off. He closes the app knowing what he wants to do tomorrow.**

Everything below is judged against that. If a screen, a pop-up or a question stands between the download and the first swing, it has to earn its place or move later.

## Rules for the first session

1. **Play first, everything else after.** The first thing he does is swing. Not a menu, not a sign-up, not a team picker, not a store.
2. **Show, then let him do it.** One idea at a time, taught at the moment he needs it, with his own thumb doing it. No wall of text before the first pitch.
3. **He cannot fail the first minute.** The first pitches are hittable. A miss costs nothing and says what to fix ("EARLY", "LATE"), never "you lose".
4. **The first homer is staged, not left to luck.** The game makes sure a new player gets a no-doubter with the full show early. That is the moment he tells a friend about.
5. **Never ask for anything before he has had fun.** No account, no email, no notifications, no tracking prompt, no rating prompt, no purchase in the first session. (Apple's and Google's own required prompts are the only exception, and each comes as late as the rules allow.)
6. **Every teaching card can be skipped with one tap, and never comes back uninvited.** Pace of play applies from the first second.
7. **Nothing he does in the first game is wasted.** It counts toward his level, his first trophy, his first daily gift.
8. **He always knows the next thing to tap.** One bright button per screen in the first session.
9. **It works with the sound off and with the sound on.** Most first sessions are on a phone on mute; the haptics and the pictures have to carry it. With sound on, the first crack of the bat and the horn must be the best the game has.
10. **It works on a bad connection.** The first game must be playable from what came down with the app.

## The first ten minutes, step by step

### 0. Before the download: the store page
- **What he sees:** the icon, the name, three to five screenshots, a 15 to 30 second video, one line of pitch.
- **What it must do:** show the swing and a homer leaving the park in the first three seconds of the video. Upright phone footage, real play, big type. The first screenshot is the batting view with the ball coming in.
- **Needs:** icon, screenshots and video (`port/MARKETING.md`, `port/BRANDING.md`); the one-line vision (decision D1) is the pitch line.

### 1. First open: the load
- **What he sees:** the logo up at once (no black screen, no engine splash longer than the store rules force), the park behind it, a bar that never stalls, one tip that teaches the swing ("Tap when the ring turns green").
- **What he does:** nothing. It takes him to the next step by itself.
- **Target:** playable in under 10 seconds on a three-year-old phone. If more content must download, the first game ships inside the app and the rest comes down quietly while he plays.
- **Never:** a log-in, a "choose your region", an age wheel he has to scroll (if an age question is legally needed, one tap on a year range, and only where the law asks), an "allow tracking" prompt, an "allow notifications" prompt.
- **Has today:** the loading rules in `port/LOADING_SCREENS.md` and review 227 (no tap can start a game until the load is done; the bar fills against the last load on this device).

### 2. The first screen: straight to the plate (decision D20)
- **Recommended:** the very first time, there is no main menu. The load ends on the park, the crowd up, his hitter walking to the plate, and the words PLAY BALL. The menu is met after the first game, when it has something to show him (his level, his first gift, the modes).
- **Second choice:** a main menu with one big button, PLAY BALL, and everything else dimmed with a small lock and "after your first game".
- **Never:** eight tiles of modes he cannot judge yet.

### 3. The first swing (0:10 to 1:00)
- **What he sees:** the batting view, the zone, his thumb controls. A short guide points at one thing at a time on the real screen: aim, the timing ring, swing.
- **What he does:** takes three or four practice pitches thrown down the middle, slow. The game waits for him to do each thing once: move the ring onto the ball, swing when the ring turns green. Each success gets a loud, clear "that's it" (PERFECT, the crack, the buzz).
- **What happens:** as soon as he has put two balls in play, the guide gets out of the way and the game starts for real, mid-count, no reset.
- **Never:** more than two lines of text on screen at once; a guide that plays itself while he watches; a step he can get stuck on (after two misses the pitch gets slower and the window wider, and after four the game moves on anyway).
- **Has today (web build, keep all of it):** the HOW TO PLAY guide that blacks out everything but the control being taught (aim, red and green zones, timing ring, swing buttons, Juice), with NEXT, Skip and "Don't show tutorials again"; the first at-bat of a new player's first three games is easier (zones and timing x 1.3); no special pitches in a new player's first inning and none to the first three hitters of his early games.
- **To improve on the web build:** its guide is a run of cards read one after another before the first pitch. The app's should be done with the hands, one step per pitch.

### 4. The first at-bats (1:00 to 3:00)
- **What he sees:** a real half-inning: walk-up, count, crowd, calls.
- **What he does:** hits. CONTACT first; POWER is pointed out after his first hit; Juice after it first fills.
- **What happens:** new things arrive one at a time, each with a one-card explainer the first time only: Juice, Overdrive, the pitcher's Overdrive, a showdown at the bag, Locked In.
- **Has today:** the one-time explainers (`mm_jtut`, `mm_otut`, `mm_podx`, the first event gets 1.2 s longer and keeps its set arrows), the second hitter of a new player's early games always brings a surprise walk-up, and the first homer of a game always gets a show (the first two in his first three games).
- **Needs deciding (D21):** whether the first homer is guaranteed by a set time (for example: if he has not hit one by his fifth at-bat, the next ball he squares up on POWER goes out). The web build only makes it likelier, it does not promise it.

### 5. The first homer (the moment)
- **What he sees:** the full show, once, uncut: the horn the instant it clears, the camera riding the ball, the distance, the trot, the celebration, the board saying HOME RUN!.
- **What happens after:** a first trophy plate, and nothing else on screen fighting it.
- **Never:** a pop-up, a level-up card or a reward chest over the trot. Rewards wait for the results screen.

### 6. The first time on the mound (decision D22)
- Pitching is a second game to learn. **Recommended:** the first game is hitting only (three innings of at-bats or a short "first game" of nine outs), and pitching is introduced in the second game with its own hands-on guide. A new player who is taught two control schemes in five minutes remembers neither.
- **Has today:** the pitching guide (`PORT_SPEC_PITCHING.md`), TAP! prompts on every pitch of the first half he pitches and through his first three games, one bar of Juice to start.

### 7. The end of the first game (about 5:00 to 8:00)
- **What he sees:** FINAL, his line (hits, homers, longest), what he earned, in that order, each landing with a beat: experience and his first level, his first trophies, day 1 of the daily gift (`port/DAILY_REWARDS.md` already puts day 1 here).
- **What he does:** one tap per reward, then one bright button: PLAY AGAIN. A second, quieter button: HOME.
- **Now, and only now:** ask his name ("What do we put on the scoreboard?", one field, ROOKIE filled in, skippable), and let him pick his club if clubs exist by then (`port/TEAM_SELECT.md`).
- **Never here:** a store offer, a "rate us", a notification ask (those rules are in `port/NOTIFICATIONS.md`: not in the first session, and only after 5 games across 3 days).

### 8. The first look at home
- **What he sees:** the main menu for the first time, with a short guided look, three taps at most: here is PLAY BALL, here is your squad, here is today's challenge. Anything not open yet shows when it opens ("Derby: after 3 games"), so the menu grows with him instead of dumping everything at once (decision D23: which modes open when).
- **Has today:** the home menu and its sheets (`port/UI_BUILD_SHEETS.md`).

### 9. The reason to come back tomorrow
- Before he leaves the first session he should have seen **one thing that is waiting for him**: tomorrow's gift on the week card, the daily challenge's clock, or a trophy one step from done ("2 of 3 homers").
- No push notification is needed for this, and none is asked for yet.

### 10. The second and third day
- Day 2 opens straight to the menu with the gift dot lit and the daily challenge up. Pitching is taught if it has not been. Day 3 opens the next mode. The teaching is finished by the end of game three; from then on the game only explains things that are new.
- The notification ask, the save-your-progress ask (`port/GROWTH_INCENTIVES.md`) and anything to do with money (`port/MONEY_AND_ENERGY.md`) all sit after this point.

## What must exist for this to be built

| Need | Who | Where it lives |
|---|---|---|
| The first-session script above, signed off | Owner | this file, decisions D20 to D24 |
| A hands-on batting guide (three or four pitches, one step each) | Unity | new; replaces the card-by-card guide |
| A hands-on pitching guide for game two | Unity | from `PORT_SPEC_PITCHING.md` |
| The "first game" format (length, hitting only or both) | Owner, then both builds | D22 |
| A promise of the first homer | Owner, then both builds | D21 |
| The results screen with rewards landing one at a time | Unity | `port/UI_BUILD_SHEETS.md`, `port/DAILY_REWARDS.md` |
| The menu that opens up over the first days | Unity | D23 |
| Name entry after the first game | Unity | web build has it on the profile screen |
| Store page: icon, screenshots, video, one-line pitch | Owner with outside help | `port/MARKETING.md`, `port/BRANDING.md`, D1 |
| Required prompts mapped (age, privacy, tracking) and placed as late as allowed | Owner with legal advice | `port/SECURITY_AND_LAUNCH.md`, `port/LEGAL_DUE_DILIGENCE.md` |
| First game playable from the install, no extra download | Unity | `port/DEVICES_AND_PERFORMANCE.md` |
| Left-handed and accessibility choices reachable without leaving the first game | Unity | `port/ACCESSIBILITY.md` |
| Counting where new players drop off (below) | Unity, with the owner's go-ahead on any data leaving the phone | `port/SECURITY_AND_LAUNCH.md` |

## How we will know it is extremely good

**Watch real people.** Before launch, five people who have never seen the game (at least two who do not follow baseball, at least one under 14 and one over 50) are each handed a phone with a fresh install and nothing is said. Someone watches and writes down: where they hesitate for more than three seconds, what they tap that does nothing, when they first smile, whether they hit a homer, and what they say when they hand the phone back. Fix what was seen, then five new people. Repeat until nobody gets stuck. The owner's own playtests cannot do this job: he knows the game too well.

**Count it** (only with his go-ahead, and nothing that names a person):

| Step | Target for a first try |
|---|---|
| Opens the app and reaches the first pitch | 95% |
| Puts a ball in play | 90% |
| Finishes the hands-on guide | 85% |
| Hits a homer in the first session | 80% |
| Finishes the first game | 70% |
| Starts a second game in the same sitting | 50% |
| Comes back the next day | 40% |
| Still playing a week later | 15 to 20% |

The targets are a starting line to argue with, not promises. The step with the biggest drop is the next thing to fix.

## What the web build already does for a new player (keep; do not rebuild from scratch)

- The HOW TO PLAY guide and the pitching guide, both skippable, both with "don't show again" (`mm_tut`, `mm_ptut3`, `mm_tutoff`).
- Easier first at-bats: the leadoff hitter of the first inning in a player's first three games gets zones and timing x 1.3 (`PORT_SPEC_DIFFICULTY_AND_CONTACT_ZONES.md`).
- No special pitches in his first inning; none to the first three hitters of his early games.
- One-time explainers the first time something big happens (Juice, Overdrive, the pitcher's Overdrive, a Showdown, Locked In).
- Longer clocks on his first event of each kind; TAP! prompts while he is new to pitching.
- A show on his early homers and a surprise walk-up for his second hitter, so the first game shows off the best of the park.
- It counts games played (`mm_games`) and uses "first three games" as the line for most of the above.

What it does not have: a hands-on guide, a promised first homer, a first-game format, rewards on the results screen, a menu that opens up over time, any store or prompt handling. Those are the app's to design.

## Open questions for the owner

- **D20:** first open goes straight to the plate (recommended), or to a main menu with one big PLAY BALL?
- **D21:** promise the first homer inside the first session (recommended), or leave it to the player?
- **D22:** first game is hitting only, pitching taught in game two (recommended), or both from the start?
- **D23:** which modes are open on day one, and what opens the rest (games played, days, level)?
- **D24:** how long is the first game (recommended: short, about five minutes, so the results screen and the "play again" button are reached before he puts the phone down)?
