# Juice one-pager (master 3, night of 11 Dec)

Settles three open calls together: **D110** (Juice economy: start at zero? catch-up?), **D120** (HR Challenge Juice spam), and the **D149 perfect-swing floor**. Owner's question (11 Dec): "the purpose of juice in the game and the juice economy, which I'm not sure we ever perfected."

## 1. What Juice is for (one line)
Juice is the **"make it count" button**: you earn it by playing well, you spend it when the moment matters, and it turns a great swing into a homer. If a plain perfect swing already homers most of the time, Juice has no job.

## 2. How it works today (web build reference; Unity may differ, check UNITY_FIRST.md)
| | Today |
|---|---|
| Meter | 4 bars; full = OVERDRIVE |
| Earn | hit +1 bar, homer +2, walk / good take +1, QTE showdown win +1 (+2 gold), strikeout when pitching +1 |
| Spend | a Juice swing costs 1 bar |
| Overdrive | full meter: lasts until that hitter makes an out; LOCKED IN hitters get it lent every time up |
| Start | depends on mode (exhibition starts low; some modes start at 3 bars) |
| HR Challenge | streak bar feeds the meter; full = Overdrive until a non-homer (no cap); 2,000-round sims: Juice spam beats skill |

## 3. What's wrong
1. **Hot hands snowball.** Hits earn Juice, Juice makes homers, homers earn double. Fine for an arcade game, but nothing slows a runaway.
2. **HR Challenge can be farmed.** Unlimited Overdrive means 50 in a row; the score measures the streak, not the skill.
3. **Without Juice, a perfect swing rarely homers** (21% at PRO with a 1.00 bat; 6% with a .85). So Juice feels required, not a choice.
4. **Starting bars differ by mode** with no rule a player could explain.

## 4. Proposal (recommended)
1. **Start rule, every mode:** start with **1 bar** at Rookie and Pro (a taste in game 1); **0 bars** from All-Star up (earn it). Boss games can break the rule on purpose, and say so on the card.
2. **Earn (keep today's):** hit +1, homer +2, walk / good take +1, K when pitching +1. Simple and already learned.
3. **Spend:** a Juice swing costs 1 bar. (Bigger perfect window for Juice stays parked, D106.)
4. **Overdrive:**
   - Exhibition, League, Gauntlet: until an out (today's rule), it's the story of an inning.
   - HR Challenge **10 Swings**: until a non-homer (unlimited); 10 swings caps it anyway.
   - HR Challenge **outs / marathon**: **3 Overdrive swings** (tunable 3-5), each spends one, a non-homer ends it early, the next 5 homers in a row refill the bar. Already built (378a4ba7, held).
5. **Catch-up (D9):** the team behind by **3+ runs** earns **+1 extra bar on any hit**. CPU plays by the same rules. Small, honest, never a free homer.
6. **Perfect-swing floor (D149):** a PERFECT-PERFECT swing at PRO with an average (1.00) bat: **~35-40% homer without Juice, ~85-90% with Juice**. Weak bats lower, strong bats higher. Golden Swing (~90-95% for anyone) stays an HR Challenge special.
   - Numbers set by a sim before shipping (CAMPAIGN, after the Wed reset): ~1 h.

## 5. Your calls (yes / change)
1. Start: 1 bar at Rookie/Pro, 0 from All-Star up? **Rec: yes.**
2. Overdrive split: unlimited in 10 Swings, 3 swings in outs/marathon? **Rec: yes.**
3. Catch-up: +1 bar per hit when down 3+? **Rec: yes.**
4. Perfect floor: ~35-40% without Juice, ~85-90% with, at PRO, average bat? **Rec: yes, tuned by sim.**

**Cost if all yes:** about one lane-day after the Wed 6 am reset (CAMPAIGN: rules + sim; SCREENS: start-bar wording on mode cards). Nothing changes on his phone until he says yes.
