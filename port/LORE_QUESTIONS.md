# World-building: the questions to answer (owner, 1 Dec; not a top priority)

His words: "From a lore perspective I'd like a list of things I need to answer and think through for world building... It's not a top top priority but I think we can shine if we build a compelling narrative."

This is a list of questions, not answers. The lore is the owner's to write: the sessions can offer options when asked, clearly marked as options, but never write canon on their own (review item 172). Each section starts with what the game already says, so new answers fit what players have already seen.

## What already exists in the game

- **The league:** the Lunar League, eight clubs named for where on the Moon they play, each with a color: Tranquility Comets (orange), Kepler Krakens (ice blue), Tycho Thunder (yellow), Apollo Aces (red-pink), Mare Mammoths (violet), Crater Kings (gold), Eclipse Outlaws (steel), Darkside Djinn (green). Only the Comets and Krakens are playable.
- **A conflict to settle:** the launch roster draft (`ROSTER_DRAFT.md`) proposes four clubs, two of them new (Dusters, Phantoms), which are not in the game's list of eight.
- **The park:** Moonshot Park, with Zapp Cola Cove (the lava pool in right), the batter's eye, the light towers, the Earth over the scoreboard, a lander at the old Apollo site.
- **The corporations:** Zapp Cola ("official thirst of the workforce"), Burger Barn, Turbo Tire, Mega Arcade, Lunar Loans. Players have sponsor lines ("a Zapp Cola athlete", "seeking sponsor", "financed by Lunar Loans", "14 sponsors and counting").
- **The tone, already on screen:** "Sponsored by: air", "Must be present on the Moon to win", "Property of the League", "The Commissioner is watching. Wave!", and the hitters' did-you-know lines ("Makes 40 million a year. Sees about six of it."). That is the satire, and it is working.
- **The players:** the Comets (Razor, Xenon, Vrel, Brickhouse, Vanta, Draak, Zephra, Crash, Gormak), the Krakens' hitters and arms, each with ratings, perks, a sponsor line and trivia.

## 1. The big picture

- When is it? How far in the future, and does the year ever appear on screen?
- How did people get to the Moon in numbers: a colony, a mining town, a company town, a theme park that got out of hand?
- Who lives there besides ballplayers? Humans only, or the aliens and robots the bodies suggest (Zlorp, the exo-suits, the crash-test dummy)? If aliens, where are they from and why do they play baseball?
- Who runs the Moon: a government, the League, the corporations, or the League and the corporations as one thing?
- What is Earth now? Does it watch? Is it a rival, a market, a memory?

## 2. How baseball took over the solar system

- Why baseball and not another sport? (Low gravity makes 1,000-foot homers: the game's own physics is a ready answer.)
- Was it the sport that came with the first colonists, a marketing decision, or an accident that caught on?
- What happened to baseball on Earth: still played, banned, dwarfed by the Moon game?
- How far has it spread: the Moon, Mars, the outer planets, other stars? (This is the cups-as-leagues ladder: Lunar, Galactic, Intergalactic.)
- What makes the Moon's version different: the rules that changed (Juice, Overdrive, the brawl as an accepted part of the game), and who allowed it?

## 3. The League

- When and how was it founded, and by whom: a person, a company, a merger?
- Why eight clubs, and how are new ones added (bought, won, built)?
- The season: how long, how a champion is crowned, what the trophy is called.
- The rule book: is Juice legal, regulated, sponsored? Why is charging the mound allowed?
- The higher leagues: who runs them, how a club or a player moves up.
- Records and legends: the first homer off the Moon, the longest ever, the player everyone measures against.

## 4. The Commissioner

- Who is the Commissioner: a person, a dynasty, an AI, a board, a mascot nobody has seen?
- How did they get the job and how do they keep it?
- What do they want: money, ratings, chaos, a legacy?
- How do they appear in the game: never seen, only heard (announcements, the halo board), or a character with a face?
- Running jokes: fines for everything, rules changed mid-game for ratings, "the Commissioner is watching".

## 4b. The umpire: a character of his own (owner's idea, 1 Dec)

His words: "From a world building and 3D model perspective it might be fun to have a model uniquely for umpires. Kinda how Sonic has Omochao for tutorials. Maybe it could be a robot or something like that."

Today the umpire wears a stock Mixamo body. A character of his own could be the game's face, and a robot fits:

- **The joke writes itself for ballplayers:** real baseball is arguing about robot umpires calling balls and strikes. Here the League already replaced the humans with one, owned by a corporation, covered in sponsor decals, booed by everyone, and absolutely certain he is right.
- **He can be the guide,** the way Omochao is in Sonic: the voice of HOW TO PLAY, the explainer cards and the tutorial path. One known face teaching the game is warmer than plain cards.
- **Careful with the guide role:** Omochao is remembered as one of the most annoying characters in games because he interrupts. Ours speaks only when the player is learning or asks, every line is skippable with a tap, he never repeats a tip the player has seen, and he never talks between pitches.
- **Where else he lives:** his calls (STRIKE THREE, SAFE, OUT) with his own animations and voice; the challenge path's guide; the halo board ("THE UMPIRE HAS REVIEWED THE PLAY. THE UMPIRE IS CORRECT."); a cosmetic or two (his firmware edition).

Questions to answer:
- What is he: a robot built for it, a repurposed machine (a mining bot, a vending machine), one unit or a whole crew of identical units?
- His name and model number; who made him; who owns him (the Commissioner, a sponsor).
- His personality: deadpan, smug, glitchy, overly polite, a stickler.
- Does he make mistakes (and can the player challenge a call, ABS-style), or is he never wrong, which is the joke?
- His look: what reads instantly as "umpire" (the chest protector, the mask, the black and blue, the pointing arm) on a machine.

Building him: a robot is one of the easier characters to make well with Tripo (hard surfaces, clear shapes), but he still needs a humanoid skeleton so the umpire calls retarget, and a human finishing pass (item 156: a generated model is a starting block).

### The guide: the umpire, or a skipper of his own? (owner's question, 1 Dec)

His question: "Do we need a mascot that represents the game, kinda like Omochao, mainly for explaining stuff in the menus or tutorials? MLB The Show has the coach, and Pro Spirit has the guy with the block head. Or is this not really a big deal?"

Not needed for launch (the game teaches itself through the guide cards), but worth having: a face makes the menus and tutorials warmer, gives the brand a character for marketing, and is a small cost if done the cheap way.

- **The cheap way:** a guide needs no 3D model at first. A portrait (a few expressions) beside his lines on the cards and menus is enough; a full body only if he ever appears on the field.
- **Two candidates:** the robot umpire above (satire, the ABS joke, one character doing two jobs) or a **skipper**: a grizzled old manager who teaches like a real coach. The skipper fits the game's strongest asset, a ballplayer's voice: his lines can be the owner's own way of explaining the game.
- **A possible split:** the skipper teaches (warm, in the dugout, on the cards); the robot umpire calls the game (the comic foil the skipper argues with). Two characters, but the skipper is a portrait and the umpire is already on the field.
- **Same rules either way:** speaks only when the player is learning or asks, every line skippable, never repeats, never between pitches; written by the owner; finished by a human artist (one of the faces the public sees first, `COSMETICS.md`).
- Decide in the branding session (`BRANDING.md`).

## 5. The corporations and the satire

- Which companies own what: the clubs, the park, the players' contracts, the air?
- One company that owns too much (Zapp Cola is already the obvious one)?
- How deep the joke goes: sponsor patches, sponsored moments ("This strikeout brought to you by..."), players paid in coupons, debt to Lunar Loans as a plot?
- Guardrails for the satire: punch up at made-up corporations and the system, never at real companies, real people, real brands or real politics; nothing mean about the players or the fans; still fun for kids (the jokes land on adults, nothing crude).
- Where it shows up without slowing play: the halo board, sponsor lines, trivia, ads on the wall, the loading screen, the store page. Never a wall of text between pitches.

## 6. The clubs

For each club:
- Where it plays, its park, its crowd.
- Its owner (a company, a family, a fan cooperative, the Commissioner's nephew).
- Its reputation in play (dirty, fast, filthy arms: `ROSTER_DRAFT.md`), its colors, its logo, its mascot.
- Its rivals and why (a trade, a brawl, a stolen sponsor).
- Its history: champions, collapses, curses.
- Its sound: what its fans chant, its organ riff, its walk-up music.

## 7. The players

For each player:
- Where he comes from (Moon-born, Earth import, alien, robot, lab-grown, a suit with nobody inside).
- How he got here: drafted, bought, escaped, won in a card game.
- His personality in one line, and how it shows in play (his walk-up, his celebrations, his taunts, his perk).
- His contract and sponsors (the satire lives here too).
- A rivalry, a nickname, a career moment.
- A line to keep: real people's names or likenesses, never; real ballplayers, never.

## 8. Moments the story can live in (cheaply)

- The walk-up card's did-you-know lines.
- The halo board between pitches.
- The loading screen.
- Trophies and badges (their names and blurbs).
- The trophy room statues.
- Event themes (Halloween at the Crater, the Commissioner's Cup).
- Career mode (one player climbing the leagues is a story in itself).
- Store page text and social posts.

The rule from `VIBE.md` and `WHAT_THE_OWNER_HATES.md` applies: never a scene that makes the player wait for the story, always skippable, and written in a ballplayer's voice.

## 9. Before any of it ships

- Names checked for trademarks and real-world matches (club names, the league, companies, players): `LEGAL_DUE_DILIGENCE.md`.
- One owner-written "bible" of the answers, so every line of text, every sign and every event matches it.
- Every line reviewed by the owner (the TEXT tab, review item 172).

## Owner lore note, 10 Dec
"Lunar League baseball is different than major league baseball." It has its own rulebook, which is good for lore: LOCKED IN (a hot hitter is lent Overdrive once a half), Juice and Overdrive, moonshots, and a possible 7-run mercy rule per half if pace still runs long ("worst comes to worst"). Use it in the story panels, the HOW IT WORKS cards and the announcer: "Lunar League rules" explain why the game plays differently from Earth ball. Keep it original; do not borrow any other game's sport, names or rules text.
