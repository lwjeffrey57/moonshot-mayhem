# Player against player without playing at the same time (to research; owner, 29 Nov)

His words: "Research how competitor apps handle PvP if it's not done in real time with real time inputs and if we could do something similar. It may not be at launch unless it's absolutely necessary but I know gamers will want to compete against other humans too and not just AI. Not to say it can't be successful only as PvE but I think it's something to consider."

Status: a research task and a set of options. Nothing is built or decided. The "how others do it" part below is from general knowledge and must be checked by actually playing the current versions before anything is designed from it.

## Why not simply real time

Live head-to-head needs both players online together, matchmaking, servers in several regions, and code that hides lag in a game decided by hundredths of a second of timing. It is the most expensive thing this game could add, and a bad version of it (lag on a swing) breaks the fairness rule the game stands on. Everything below gets "I beat another person" without it.

## The patterns to look at (verify each in the real apps)

1. **Same test, compare scores.** Both players face the identical challenge (the same pitches in the same order, the same situations) and the better result wins. No need to be online together. Golf, racing and puzzle games use it widely; home-run derby modes fit it naturally.
2. **Play the other player's team, run by the computer.** You play a full game against a real person's roster, lineup and settings, but the computer plays it. Your result moves you both on a ladder. Common in mobile sports and card-collecting games.
3. **Recorded opponent ("ghost").** The other player's actual inputs are saved and replayed against you: the pitches he chose and where he put them when he pitched his half; his swings when he batted. You are beaten by what he really did, not by an AI.
4. **Taking turns, hours apart.** A game played in halves: you bat your half-inning against his recorded or AI pitching and send it; he answers when he opens the app. Word and strategy games work this way.
5. **Short live duels only where lag does not matter.** A simultaneous home-run derby where each player hits his own pitches and only the totals are compared live. Real time in feel, but no shared ball.
6. **Leagues and seasons on top of any of the above.** Weekly divisions, promotion and relegation, club-against-club totals (see the community goals in `LIVE_EVENTS.md`).

## What fits this game best, in order of cost

- **First: the same-pitches duel.** The game already has a weekly challenge and a derby; the core already takes its luck from a seed. Give two players the same seed (same pitcher, same pitches, same wind of luck), let each play when he likes, show both player cards and the two results. Needs a small server and accounts, nothing live.
- **Then: ladder games against real players' squads,** computer-run, with their player card shown before and after ("you just beat ...").
- **Then: recorded halves.** His pitching half (pitch, location, release quality) replayed against your hitting, and yours against his: the closest thing to really facing him. Possible here because pitching is a short list of choices per pitch that can be stored.
- **Last, if ever: live.** Start with the side-by-side derby before any shared-ball mode.

## What every version needs

- Accounts and a server that decides or re-checks every result (`SECURITY_AND_LAUNCH.md`: never trust the app). A same-seed duel can be re-played on the server from the stored inputs to catch cheating, which is a strong reason to prefer the recorded-input designs.
- Level terms: in anything compared between players, ratings, bats and perks are equal or matched; cosmetics only (the same rule as bats and career).
- Names and cards safe for kids (preset names or a filter), blocking and reporting, no open chat at first.
- The game core staying deterministic: the same seed and the same inputs must always give the same result, on every device.

## Questions the research should answer

- Which of these do the leading mobile baseball and sports games actually use today, and what do their players complain about?
- How do they stop edited apps and bots?
- How long does one match take, and how many a day do players play?
- What do they reward, and how do they avoid pay-to-win?
- Is player-against-player needed at launch for this audience, or is a ladder against real squads enough until the game has players?
