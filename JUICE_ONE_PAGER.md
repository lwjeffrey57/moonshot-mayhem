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

## 6. Update 14 Dec PM (master 6): how Juice fits the climb, the boosts and the money
Why it matters now: the owner is leaning toward the campaign as a CLIMB with seasoning (D117: a twist on each stop, pick 1 of 3 boosts before each boss, higher tiers after the boss). Juice is the easiest lever for all three, so the base rule has to be simple and stable first.

- **The base rule stays dead simple (calls 1-4 above).** A new player should be able to say it in one breath: "you earn Juice by playing well, and you spend it when it matters." Every exception lives on a card you can see.
- **Boost cards that touch Juice (examples for the stop & twist deck):** START HOT (begin the boss game with 2 bars); JUICE ON A WALK (+1 extra bar on walks); CLOSER'S SURGE (Juice pitches cost half in the 9th). Why: a boost should change how you play that game, not just add power quietly.
- **Twists that touch Juice:** DRY STOP (no Juice earned until your first homer); POWER OUTAGE (Overdrive lasts one swing); FULL TANK (both teams start at 3 bars, a slugfest). Why: stops feel different without new art, and each one asks a different question of the player.
- **Higher tiers:** start bars go 1 → 0 as tiers climb (call 1), so the climb gets harder for a reason players feel and understand.
- **Money and the loop:** Juice is NEVER sold and never a currency (D121 rule spirit: no pay-for-power). A rewarded ad may give ONE "start with 1 bar" on a boss retry, the same spot as the rally-cap ad (D143); one per attempt, the free replay is always there. Why: Juice you buy would make homers bought, which kills leaderboards and trust; a single ad-for-a-bar at a close boss loss is the kind of help players thank you for.
- **Catch-up (call 3) helps the loop:** a team down 3+ still has a reason to keep swinging instead of quitting the game early, and quitting early is the worst thing for the loop.
- **What the owner rules:** calls 1-4 above, plus "Juice boosts/twists go in the deck: yes/no", plus "one ad-for-a-bar on boss retries: yes/no".
- **Owner 14 Dec PM:** weaker bats' PERFECT-PERFECT homers can be made more common on the GOLDEN SWING in HR Challenge (already ~90-95% for any batter per D146; confirm the weak-bat number in the sim). Asked what D106 means: explained (Juice/OD wider PERFECT timing window, parked 8 Dec).
- **Owner 14 Dec PM (weak bats):** unlocking players not decided (D149); worried weaker bats need at least a slim chance in HR Challenge, especially if the game ever puts players in a spot where they must homer with one; he personally likes the challenge of nuking with weak bats; decide by what's most fun for most players + best for loop/money. Master 6 rec: (a) PERFECT-PERFECT floor for every bat outside Golden Swing, weak bats ~20% at PRO (avg 35-40%), with Juice ~60%+; (b) UNDERDOG BONUS: homers by weaker bats score more (e.g. x1.5 for the weakest tier), shown on the card, so nuking with a weak bat is a choice that pays; (c) any forced weak-bat moment (twist, daily) always has Golden Swing/Juice as the out; (d) weak bats + earned upgrades (D149, never sold) = the growth players chase.

## 7. Owner's principle, 14 Dec PM (THE POWER LADDER)
"Fair to generally make a weaker power bat need Juice to get it out vs a stronger power bat... but still fun to have the smaller moments where a normal swing does hit one out, especially if the campaign is chopped into stops... a lot of it is good as is."
- WEAK bat: Juice is the usual way out; a plain perfect swing goes out rarely (~10-15%: the 'did that just happen' moment).
- AVERAGE bat: a plain perfect swing sometimes (~25-35%); Juice makes it likely.
- STRONG bat: a plain perfect swing often (~60%+); Juice nearly sure and deeper.
- Change as little as possible from today (owner: mostly good as is): the R16 test switch checks whether the weak-bat floor needs a small bump (6% today) and whether anything else moves. Distance must scale with power too (strong bats land deeper).
- Perfecting it for the loop is not done before launch: feel test (Wed-Fri) -> sim table -> difficulty review (19/24 Dec) -> gameplay events after launch -> remote settings, tuned weekly.
- **Owner 14 Dec PM:** likes that Juice is REQUIRED at the higher levels. So: keep the Juice timing boost full (x1.35+) from LEGEND up; any trim (x1.2) only tested at ROOKIE/PRO/ALL-STAR. Higher tiers: plain perfect swings rarely go out for anyone but strong bats; Juice + OD carry the homers.
- **RULED 14 Dec PM (owner):** call 2 YES (likes both: 10 Swings = OD until a non-homer; Outs/Marathon = 3 OD swings, refill on 5 in a row); principle: EACH MODE HAS ITS OWN JUICE/OD RULES (he likes that). Call 3 catch-up: wants to SEE it in action before deciding (test switch). Money: YES Juice boosts/twists in the stop deck; YES one rewarded ad for 1 bar on a boss retry (one per attempt, free replay always there). Call 1 (start bars) not answered yet. Also: add the TARGET VARIANT (HR Challenge BULLSEYE mode, BACKLOG) 'at some point'.
- **RULED 14 Dec PM (owner 'sure'):** call 1 YES: start 1 bar at ROOKIE/PRO, 0 from ALL-STAR up; boss cards may break it on purpose and say so. Bullseye (R20): first update (master rec, owner 'sure').
- **Owner 14 Dec PM:** HR CHALLENGE gets its own small buff to the perfect-perfect homer rate before the Golden Swing; still some perfect-perfect screamers that don't go out (rockets, never lazy flies). Fits 'each mode has its own rules'.
