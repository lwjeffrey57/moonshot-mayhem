# Single-player modes: three ideas (owner, 1 Dec; not built, not decided)

His ideas: (1) a **tower**, like the Pokémon Colosseum battle tower: 100 challenges, harder as you climb, lose and you start over, maybe with a few lives; (2) a **galactic conquest**, like the old Battlefront games: a galaxy map of planets, each with its own club and stadium, conquer them all; (3) an **endless challenge path**, like Duolingo's scrolling path of lessons, so it feels like there is no end to the content.

These sit beside two ideas already written down: career mode (one player climbing the leagues, `CAREER_AND_PLAYER_CARD.md`) and cups as leagues (the Lunar, Galactic and Intergalactic ladder).

## The good news: all three are built from one thing the game already has

The Daily Challenge is a SITUATION: outs, runners, the score, the man up, a twist, a goal ("drive in the tying run", "strike out the side"), decided from a seed and judged by the real game. It is already built in both games. A challenge path, a tower and a conquest map are three different ways of arranging situations. Build the situation once as data, and each mode is a menu and a set of rules on top (the port's "one core, thin rule sets").

## 3. The challenge path (recommended first; possible at launch)

- **A path that scrolls down,** one node at a time, in themed sections: "learn to hit" (doubling as the tutorial), then each club, each skill (hitting to the opposite field, two-strike hitting, painting corners, getting out of a bases-loaded jam), each pitch.
- **Up to three stars a node** (did it, did it well, did it perfectly), so there is always a reason to replay.
- **A boss node closing each section** (the club's ace, a slugger with the bases loaded).
- **The "infinite" feeling, honestly earned:** hand-made sections for the first few hundred nodes, then new sections added in updates and events. A generator can vary the details (count, runners, pitcher) of a hand-made situation, but a path of obviously machine-made, samey nodes would earn the slop label; the promise of endless content only works if each section feels made.
- **Short:** a node is one to three at-bats or one inning; 30 to 90 seconds.
- Pays into the next-reward strip, the lifetime counters and the player card.

## 1. The tower (second; soon after launch)

- **100 floors,** each a challenge, getting harder; **a boss every 10th floor** (a monster lineup, an ace in Overdrive).
- **Lives:** three, as he suggested. Lose all three and the run starts over from floor 1. A life back at each boss beaten, so a strong run can recover.
- **A run lasts a while** (100 challenges of about a minute), so a run is saved and resumed, and quitting does not undo a loss (no closing the app to get a floor back).
- **Between floors, small choices** could make each run different (pick one of three boosts that last the run: a bigger contact ring, an extra Juice bar, a tougher pitcher), which is what keeps players starting over.
- **The reward is the brag:** a tower-only finish or title, and the best floor reached shown on the player card. Floor 100 should be genuinely rare.
- **Fair:** harder means tougher situations and better opponents, never cheap tricks the player could not see coming.

## 2. The galactic conquest (later; after launch)

- **A galaxy map** to scroll, planets and moons, each with a club; beat a club in a short series to take its planet.
- **Each planet plays differently,** one twist each: lower or higher gravity (the ball carries more or less), a short porch, a huge center field, thin air, a wall you cannot rob at. That is what makes a new planet worth playing, more than its look.
- **The cheap way to many stadiums:** one park kit re-dressed per planet (colors, the sky, the crowd, the scoreboard, what floats beyond the wall) plus the twist, instead of a new stadium each time. Fully new parks are the expensive add-on, one at a time.
- **A living map:** rival clubs try to take planets back between your games, like Battlefront's territory, so there is a reason to return.
- **It is the lore's answer** to "how far has baseball spread" (`LORE_QUESTIONS.md`), and it could be the cups-as-leagues ladder itself.
- The biggest cost of the three: many clubs, park dressings, a map. Not for launch.

## How they fit together, and what to choose

| Mode | Plays like | Built from | When |
|---|---|---|---|
| Challenge path | Bite-size, endless, casual | Situations (exists) | Launch, if one mode is added |
| Tower | A run, high stakes, bragging rights | The same situations, harder, with lives | Soon after launch |
| Career | One player's story over seasons | Games and situations | After launch |
| Galactic conquest | A campaign across a map | Clubs, park dressings, twists | Later |

Too many modes at launch spreads the work thin and makes each feel smaller. One added mode at launch (the path) is plenty, on top of Play Ball, the Daily, the Derby and the Gauntlet.

## What to keep true now so these stay cheap

- A challenge is DATA (situation, goal, twist, opponent, stars), never code written per challenge.
- The core stays deterministic (same seed, same result), so a challenge plays the same for everyone and can be checked.
- Rule twists (gravity, porch, Juice everywhere) are settings on the core, not new code paths.

## The owner's open decisions

- Which one first, and whether any is at launch.
- Tower: lives or one life? Boosts between floors or a pure test?
- Conquest: is it the same thing as the cups ladder and career, or separate?
- Who writes the first few hundred challenges (the owner's situations from real baseball are the best material).
