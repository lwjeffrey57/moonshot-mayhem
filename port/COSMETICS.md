# Cosmetics: bats first (owner's idea, 29 Nov; not built)

His words: "Another thing that would be cool for us to do is cosmetics like different types of bats. Not sure if they should impact gameplay or not. Maybe it depends on the mode. But we could come up with tons of neat bat ideas. Slugfest did a great job with this. Tripo could probably help us here too."

## Recommendation: looks only where it counts, a little spice where it does not

- **Any mode with a score that is compared with other players** (daily challenge, leaderboards, cups, anything online): bats are looks only. A bat that hits harder is pay-to-win the day there is a store, and it breaks the fairness rule the game is built on (contact decides the result).
- **Offline fun modes** (an exhibition with "house rules", a party mode later): a bat MAY carry one small, plainly stated quirk (more carry and more strikeouts; a little more contact and less power). Always a trade, never a pure upgrade, always shown on the bat's card.
- **What a cosmetic bat can still do everywhere:** its own trail color, its own crack sound, its own contact flash, a different bat flip. That is where a bat feels special without changing a result.

## How they are earned

- By playing: badges, cups won, a hitter's milestones, the daily reward track (`DAILY_REWARDS.md`, "progress that never runs out" in `ROSTER_DRAFT.md`).
- If any are ever sold: a clear price for a named bat. No loot boxes, no paid random draws, no paid currency (`SECURITY_AND_LAUNCH.md`). Unlocks are decided on the server once accounts exist; a save on the phone can be edited.

## Bat ideas (to pick from; every one original)

- **Materials:** maple, ash, black lacquer, chrome, carbon, glass (see-through), moon rock, meteor iron, gold.
- **Space and the park:** a rocket (fins at the knob, flame out the end on a homer), a comet with a tail, a satellite antenna, a moon-rover axle, an oxygen tank, a light-tower pole.
- **Silly things that are not bats:** a fish, a French loaf, a street sign, a guitar, a hockey stick, a table leg, a giant pencil, a boat oar, a cactus, a plunger.
- **Energy:** a plasma blade (no real-film lookalike), a lightning rod that arcs on contact, a neon tube, an ice bat that leaves frost, a lava bat that drips.
- **Earned and rare:** a club's own bat for each league, a cup winner's bat, a "500-footer" bat, a bat signed by the player's best hitter.
- **Juice and Overdrive:** every bat keeps the same fire (orange for Juice, blue for Overdrive) so the player always reads the state.

## Building them

- A bat is a rigid prop that rides in the hands, like the gloves, so Tripo (or any model tool) is a good fit. Rules for every bat so it drops in: the same length and handle thickness at the grip as the standard bat (about 86 cm; the hands must still fit), the long axis the same way, the grip at the origin, low-poly with one texture. Odd shapes keep a normal handle.
- The game should hold "which bat" as one setting per hitter or per club, and the bat should be a swappable prop from the start (sent to the Unity session as review item 154).
- The grip, the two-hand hold and the "bat never goes through the head" checks must run on every bat.

## More things that could be cosmetic (owner asked for ideas, 29 Nov; nothing decided)

Ordered by how much the player sees them in a game.

- **Home-run shows:** what happens when it leaves the park. Fireworks set, the horn, the color of the trail, what the ball does on the Moon (a crater, a flag planted, a lander knocked over). The most-seen cosmetic in the game.
- **Celebrations and walk-ups:** each hitter's walk-up routine, his bat flip, his dance on the bag, the pitcher's strikeout routine. The clips already exist; choosing them is the cosmetic.
- **Ball trails and contact effects:** smoke, fire, lightning, confetti, ice; the flash and shock ring at contact.
- **Uniforms:** home, away, alternates, throwbacks, a cup-final set, a gold trim for a champion. Helmets, cleats, batting gloves, eye black, wristbands, chains.
- **Gloves and catcher's gear:** colors and patterns (the same prop rule as bats).
- **The park's dressing:** the wall ads, the scoreboard skin, the mascot, the crowd's signs and colors, what flies overhead, the pitcher's mound logo.
- **The player's card:** frames, backgrounds, a title under the name ("MOONSHOT ARTIST"), badges shown on it.
- **Sound:** the walk-up riff, the home-run horn, the organ set, the crowd chant.
- **The strike zone and timing marks:** colors and styles only where they stay just as readable (never a cosmetic that makes hitting easier or harder to see).
- **The screen around a big moment:** the Overdrive border's flame style, the callout lettering style.

Rule for all of them: a cosmetic never hides the ball, the zone, a fielder or a control, and never makes a read-out harder to read.

## Gem bats (owner, 1 Dec)

His words: "For bat cosmetics an idea could be to have stonelike shiny bats. Examples: diamond, emerald, ruby, sapphire, amethyst, etc. These could be rarer than others. Big thing is making sure they're rendered very nicely and they have an obvious shine/glint to them when light hits them."

- **Rarity:** gem bats sit at the top of the mastery ladder (the finishes above gold), earned by the hardest objectives; amethyst as the rarest echoes the top tier he likes in The Finals. Never sold at random.
- **The look that sells it:** faceted like a cut stone (flat faces catching light at different angles), deep color with lighter edges, a clear specular glint that travels across the facets as the bat moves, a sparkle on the swing and at contact, and a soft glow of its own color. The glint must read on a phone at the plate's camera distance, not only in a close-up.
- **On a phone:** real-time reflections are expensive; the gem look comes from a cut-stone shape, a bright environment reflection map, sharp highlights, a little bloom on the brightest points, and a glint sweep timed to the swing. Measured against the frame budget like everything else.
- **Shown off:** the player card, the walk-up, the bat flip after a no-doubter (a gem bat tumbling end over end in the light is the moment players clip).

## Earned, not bought: a mastery ladder (owner's idea, 29 Nov; not built)

His words: "We could use the old school COD camo system with prestige, XP, completing objectives... hit X lifetime home runs, win Y lifetime games. That way certain cosmetics feel earned and rarer than others."

How it could work here, using things the game already counts (badges in `ACHIEVEMENTS.md`, overalls and tiers, the daily track):

- **Finishes on a ladder.** Every bat (and later gloves, trails, uniforms) has the same ladder of finishes, each unlocked by an objective with THAT item or hitter: for example wood, then painted, chrome, gold, moon rock, and a last animated one (plasma, lava). Seeing the last finish tells everyone what it took.
- **Objectives a ballplayer respects**, by kind so there is always one close:
  - Counting: 25 / 100 / 500 lifetime homers; 50 wins; 100 strikeouts thrown.
  - Skill: 10 no-doubters over 500 feet; a cycle; an immaculate inning; three robbed homers; win a brawl.
  - Per hitter: 50 hits with Razor unlocks his gold bat; per pitcher: 25 strikeouts with the curve unlocks its trail.
  - Situational: a walk-off homer, a comeback from three down, a shutout on the hardest tier.
- **A master finish** for completing a whole set (every bat to gold unlocks one animated finish for all of them), like the old completion camos.
- **Prestige.** XP from every game fills a level bar; at the top the player may reset it for a prestige mark (an emblem on his card, a border, one exclusive cosmetic per prestige). Nothing that affects play is ever reset or locked behind it.
- **What is rare stays rare.** Skill and situational unlocks are never sold and never handed out; if anything is sold it is a separate, clearly priced line.

Rules:

- Looks only (see the recommendation above): mastery never makes a hitter better.
- Objectives never push the player to play badly to grind (no "strike out 50 times"), and none need daily log-ins to finish.
- Progress shown plainly: what the next finish is and how far away.
- Counted on the server once accounts exist; until then it is for fun and can be edited on the phone (`SECURITY_AND_LAUNCH.md`).
- Kids will play: no pressure timers on mastery, nothing that expires.

Open, the owner's: how many finishes on the ladder; whether prestige exists at launch or arrives later; which stats are tracked from day one (anything not counted from launch cannot be credited later).

## The quality bar: no "AI slop", ever (owner, 29 Nov)

His words: "We have to remember the general public's sentiment towards AI is neutral to slightly negative and we DESPERATELY need to avoid the 'AI slop' tag on anything we do whether it's big or small. That's why the game needs to have soul, flair and look sick so people genuinely don't care we created it with AI." His reference for cosmetics done right: The Finals.

What gets a game called slop, and the rule against each:

- **Looks generic or mismatched.** One art direction, written down and held to: one palette, one way of drawing shapes, one lighting mood, one lettering family. Every asset, however it was made, is redone until it looks like it belongs with the rest. A model straight out of a generator is a starting block, never a finished asset.
- **Tell-tale flaws.** Melted or uneven details, nonsense text on signs, warped logos, extra fingers, textures that do not line up, seams. Every asset is looked at up close, from every camera that will see it, before it ships. Nothing with garbled lettering goes in, even on a far wall.
- **Too much, too thin.** Fifty bats that are one bat recolored is slop. Ten bats that each do something (their own sound, trail and flip) are not. Fewer, finished things.
- **No point of view.** The soul is the owner's: a ballplayer's game, in ballplayer's words, with jokes a ballplayer gets (push-ups on second after one off the wall). Keep writing the calls, the names and the bits by hand.
- **Janky motion.** Clipping, sliding feet, snapping between poses read as cheap faster than anything. The animation rules already in the port (blending, hands on the bat, nothing through a body) are part of this bar.
- **Cheap sound.** Original, cleared, mixed sound; nothing that sounds like a stock library.

Two practical points:

- **A human pass where the public looks first.** The logo, the app icon, the store art, the key characters and the trailer are what people judge in three seconds. Paying a human artist or art director for those, even once the rest is made with AI tools, is the best money the project can spend against this tag.
- **Be straight about it.** Do not claim it was made without AI. Some stores ask for a disclosure and people find out anyway; "a ballplayer built the game he wanted with AI tools, and it plays great" is a better story than getting caught hiding it.

## Rules that carry over

- Nothing that looks like a real bat maker's logo, colors or model names; no real team or league marks; nothing copied from another game (Slugfest is inspiration for the spirit, not for designs).
- Kids will play: nothing shaped like a weapon in a way that changes the age rating without the owner deciding it.

## The owner's open decisions

- Looks only everywhere at launch, or quirks in an offline mode?
- Per hitter or per club?
- Which ten bats first?
