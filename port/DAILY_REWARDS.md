# Daily login rewards (design, not built)

Asked for by the owner on 28 Nov: add a daily login reward system to the app design and launch plan. This is the web session's design for him to mark up. Nothing here is built, and the reward contents depend on things still undecided (the earned coin, XP, how cards are unlocked: `port/ROSTER_DRAFT.md`).

## What it is, and how it differs from the streak

Two different things that work together:

- **The streak** (already designed, `port/NOTIFICATIONS.md`): counts days you PLAYED. It is about habit and pride. Missing a day costs it (a freeze or a "rain delay" can save it).
- **The daily reward** (this file): a gift for OPENING the game each day. It is about a reason to tap the icon. **Missing a day never costs anything already earned.**

Keep them separate on screen: the flame and day count is the streak; the reward is a calendar of gifts.

## How it works

- **A 7-day card that repeats.** Each day you open the game you collect that day's gift with one tap. Day 7 is the big one. After day 7 the card starts again, a little better each lap for the first few laps.
- **Missing a day does not reset the card.** You pick up where you left off: day 3 is waiting whenever you come back. (Resetting people to day 1 feels like a punishment and is where they quit. The streak already carries the "do not miss" pressure; this does not need to.)
- **A monthly card on top (later):** collect on 20 of the days in a month and get a headline gift (a player card version, a trophy, a walk-up). Twenty, not thirty, so a busy week does not put it out of reach.
- **One gift a day, at the player's local midnight.** No timers to watch, no "come back in 4 hours".

## What the gifts are (proposal; depends on the open decisions)

| Day | Gift |
|---|---|
| 1 | A little of the earned coin |
| 2 | XP boost for your next game |
| 3 | A streak freeze (if you hold fewer than three) or coin |
| 4 | More coin |
| 5 | A look: a bat trail, a card border or a celebration (one you do not have) |
| 6 | Per-player XP for a hitter of your choice |
| 7 | **The big one: a trophy or a pick from three player cards you do not have** |

Rules for gifts:
- **You always see what is coming.** The whole week is shown. No mystery boxes, no random pulls (the owner's rule, and the law in some places for kids).
- **Never something you already own.** A duplicate becomes coin, and says so before you tap.
- **Nothing that changes who wins** beyond what playing would earn: no gift is stronger than what a week of games gives.
- **Nothing is sold.** No "buy the days you missed", no paid second gift, no ad to double it at launch. (A rewarded ad to double a gift is a later decision for the owner, with a lawyer, and never for players who may be children.)

## How it shows up (pace of play first)

- **On the title screen, not in the way.** A small gift icon with a dot when today's gift is waiting. Tap it, the week card opens, tap today's gift, a one-second pop, done. **It never blocks PLAY BALL and never opens by itself over the game**; a first-time player sees it once, after his first game, not before it.
- **Skippable and ignorable.** Uncollected gifts wait; nothing expires within the week.
- **It ties into the first minutes:** day 1 is collected right after the first game ends, on the results screen, so a new player learns it exists at a good moment.
- **The streak and the gift can share one "today" panel** on the title screen: flame and count on the left, today's gift on the right.

## The streak moment: the payoff animation (owner, 1 Dec; required before launch)

His words: "For the daily streak, we need to have a really cool animation like Duolingo has for theirs after you complete that day's challenge, that shows progression and gives the player a dopamine reward."

Duolingo's is the reference for the FEELING (a short, loud, satisfying beat that makes the number going up feel earned), not for the look: nothing from their design, characters or flame.

**Our version, in ballplayer terms: a hitting streak.** "12-DAY STREAK" reads like a 12-game hitting streak, which every ballplayer knows means something.

- **When:** right after the day's challenge result screen, the first time today's challenge is played (a day counts when it is PLAYED, win or lose, as already decided). Once a day, never again that day.
- **The beat, about 2.5 seconds, skippable with a tap at any point:**
  1. The streak counter drops in big, showing yesterday's number.
  2. It flips to the new number like an old ballpark scoreboard (a mechanical flip, a heavy thunk), with a punch of light and the crowd going up.
  3. A week strip under it (seven slots, Monday to Sunday) stamps today's slot with a baseball, one hard stamp.
  4. A line under it shows the next milestone and how close: "3 MORE TO THE 15-DAY BADGE". The bar fills to where today put it.
- **Sound and feel:** the flip has a heavy mechanical thunk, the stamp a mitt pop, then a short organ sting; one haptic thump on the flip and a lighter one on the stamp.
- **Milestones get more:** 3, 7, 15, 30, 50, 100, 200, 365 days: the same beat with fireworks, the horn, a reward revealed (a streak badge tier for the player card, a cosmetic, a streak freeze), and a bigger counter style that stays.
- **A freeze that saved the streak is shown, not hidden:** "STREAK SAVED BY A FREEZE" with the freeze icon cracking, before the number goes up.
- **A broken streak is never a shaming screen:** no sad animation, no guilt copy. A plain "NEW STREAK: DAY 1" and the longest streak kept on the player card ("BEST: 23").
- **Where else the count lives:** the title screen's today panel (flame or ball and the number), the player card.
- **Settings:** honors reduce motion (a simple fade and the number) and the haptics setting.

The look is for the branding session and a human artist (it is one of the moments players will screenshot); the beat and the rules above are the spec.

## Notifications

- One gentle morning line at most, only if he opted in and only if yesterday's or today's gift is uncollected: "Day 5 is waiting: a new bat trail." Never more than one a day in total across the streak, the daily challenge and the gift (see the limits in `port/NOTIFICATIONS.md`).
- Never a rating request, never a sale.

## Fairness, security and the stores

- **At launch (no accounts, no server):** the calendar lives on the phone. A player can cheat it by changing the phone's clock, and that is acceptable as long as gifts are cosmetic or small and nothing feeds a leaderboard or another player. Guard only against accidents: time zone changes and daylight saving must never lose a day or grant two.
- **Once there are accounts:** the server decides what day it is and what was collected; the app only asks. Gifts that others can see (rare cards, trophies) are granted by the server.
- **Kids and the law:** no purchase, no random paid reward, no pressure wording ("last chance!", countdowns). Plain and friendly. The privacy labels do not change: this collects nothing.
- **Apple:** fine as designed. It must not be tied to rating the app or to turning notifications on.

## Where it goes in the launch plan

- **Launch:** the 7-day card, on the phone, with gifts from whatever exists by then (coin and XP if those are decided, otherwise looks, streak freezes and trophies). The streak and the daily challenge alongside it.
- **First updates (with accounts):** server-checked calendar, the monthly card, gifts that include player card versions.
- **With seasons:** each season gets its own themed monthly card.

## Open questions for the owner

1. Is "missing a day never resets the card" right for you? (Recommended: yes.)
2. What is the day-7 headline gift before cards and coin are decided: a trophy, a look, or a player?
3. One shared "today" panel with the streak, or two separate things on the title screen?
