# Team select for Play Ball (idea, not decided; 1 Dec)

The owner's idea: a team select screen before Play Ball, in the spirit of the classic arcade baseball games he grew up on (he sent two stills of one): away club on one side, home club on the other, each club's logo big on a spinning baseball, an overall rating badge, bars for batting / pitching / fielding, BACK and ACCEPT. Scroll through the clubs, and every scroll has its own animation. His words: "not something other Claude needs to do right now, but something for us to think about." Not built anywhere yet.

## What has to be settled first
- **Which clubs.** The game's eight (Lunar League) or the roster draft's four, and whether "Krakens" and "Comets" stay (both names are taken by real teams). Already on the decisions list.
- **Logos and colors for every club.** From the branding session; nothing resembling a real club's.
- **What changes between clubs.** Ratings only (a different lineup card and pitching staff on the same bodies), or their own players, bodies and park. Eight full rosters is a lot of bodies and animation.
- **Their own park or one park.** Ties to the owner's earlier question about more ballparks.
- **Unlocks or not.** All open from the start, or some earned (progression). Keep it fair: no club can be bought with money if it plays better.

## A first sketch (for when it is built)
- **Phone upright first:** away on top, home below (side by side does not fit), each a big logo ball; swipe left or right on a club to change it, or tap its arrows. Wide screen: side by side, like the stills.
- **The scroll:** the ball rolls out and the next one rolls in with the new logo, a whoosh and a light haptic tick per club. Fast: one swipe is about a quarter second, a second swipe cuts the animation short (never wait on it); holding an arrow runs through them.
- **On each side:** the overall badge (our `Tiers` overalls), HITTING / PITCHING / DEFENSE in our own letter grades or bars, the star player's card, the park name. A RANDOM pick and "your club" remembered on the device.
- **ACCEPT** goes to the FULL GAME / HITTING ONLY choice (review item 199), then straight into the walk-up; no extra screens.
- **Belongs in Unity** (it is a screen) once the club list, names and logos are decided; the prototype could mock one up first so the owner can feel the scroll.

---

# BUILD SHEET (3 Dec, answer to Unity Q52). Phone upright first.

Nothing below exists in the web build: there the player is always the Comets (home, bats in the bottom half) against the Krakens, and nothing about a team is saved. So this is a design to build in Unity, not a port. Sizes are for a 440 x 956 point phone; scale by width. Colors are the web theme's values (`:root` in `index.html`): ink #0b0a1a, navy #10122a, chrome #f2f5ff, dim #9aa3c7, heat #ff4d2e, ice #3ad6ff, volt #ffe53b, turf #3ddc6a. Fonts: display = Russo One (italic, dark stroke), text = Saira Condensed 800.

**Not known here:** the owner gave his stills and UI direction to the Unity chat, not this one. Section 4 holds only what he said on 1 Dec. Where his direction to you differs from this sheet, his wins.

## 1. Where it sits

- Home screen: the big PLAY BALL button stays the primary button. Tapping it opens TEAM SELECT. No second button on the home screen.
- Under PLAY BALL, one small line shows the last matchup with the two logo balls at 28 px ("COMETS vs KRAKENS"), so a returning player sees what he is about to play.
- Flow: PLAY BALL, then TEAM SELECT, then ACCEPT, then straight to the first walk-up. If the FULL GAME / HITTING ONLY choice survives (review 199, still open), it is a small two-way switch ON this screen above ACCEPT, not a screen of its own.
- Returning player: the screen opens on his last pick with ACCEPT already live. One tap and he is playing. That keeps the one-tap rule of review 291: RUN IT BACK after a game skips this screen and replays the same matchup.
- Derby and the Daily Challenge do not show this screen at launch.

## 2. Layout (upright)

Top to bottom:

| Block | y | Height | What |
|---|---|---|---|
| Header | safe top + 8 | 44 | BACK chevron left (44 x 44 hit area); title CHOOSE YOUR CLUB centered, display 20 px, chrome |
| Away panel | 64 | 330 | the club you play AGAINST, label VISITORS (text 11 px, letter spacing .14em, dim) |
| VS strip | 398 | 36 | VS in display 26 px volt, a thin chrome line each side; RANDOM die button at the right end (36 x 36) |
| Home panel | 438 | 330 | YOUR club, label HOME · YOU (text 11 px, volt) and a 3 px volt outline so it is never unclear which side is his |
| Mode switch | 776 | 40 | only if review 199 keeps it |
| ACCEPT | bottom safe + 24 | 64 | full-width less 24 px margins, turf green, display 24 px, 3 px ink border, 4 px hard drop. BACK is the header chevron only |

Each club panel (330 tall, 16 px side margins, navy panel, 2 px border in the club's color, 12 px corners):

- **Logo ball**, 150 px, centered at the panel's left third: a baseball (white, red seams) with the club mark on its face, slowly turning (one turn in 8 s) and bobbing 3 px.
- **Arrows** left and right of the ball, 44 x 44, chrome chevrons. Swiping anywhere on the panel does the same.
- **Club name** right of the ball: place name in text 12 px dim (TRANQUILITY), nickname in display 26 px in the club's color with the dark stroke (COMETS).
- **Overall badge** next to the name: the gold shield from the player cards (`tgem`), 44 px, the club's overall number.
- **Three bars** under the name: HITTING, PITCHING, DEFENSE. Label text 10 px, bar 120 x 8 px with a 1 px chrome border, fill in the club's color, and our letter grade at the bar's end in display 16 px in the grade's own color. Bars fill from 0 in 0.25 s on arrival.
- **Star player strip** across the bottom of the panel (56 tall): his head shot 48 px, name, overall badge 30 px, one line (CF · POWER). Tap for his full card later; not at launch.
- Dots under the ball show how many clubs there are and which is showing.

Home and visitors can never be the same club: scrolling one side skips the club showing on the other.

**Wide screen and sideways:** the two panels side by side with VS between, ACCEPT bottom center, same parts.

## 3. The scroll

- One swipe or arrow tap = one club. The ball rolls out to the side it was pushed (0.12 s, one full turn, ease in) while the next ball rolls in from the other side (0.14 s, ease out, a 6 percent overshoot and settle). Total 0.26 s.
- The name, badge and bars cross-fade in 0.1 s; the bars then fill (0.25 s); the panel border and bar color tween to the new club's color in 0.2 s.
- A second swipe during the roll cuts it short and starts the next one. Never queue, never make him wait. Holding an arrow steps every 0.18 s.
- Sound: a short leather-and-air whoosh per club (pitch up 3 percent each step in a run, reset after 0.5 s still), and a soft bat-knock when the ball settles. Haptic: a light tick on the settle; a medium tick on ACCEPT.
- RANDOM: both balls spin through three clubs each (0.1 s per step) and land; one haptic at the end.
- ACCEPT: the two balls slide together and clack at the VS (0.25 s), the screen wipes to the walk-up. A tap during it skips it.
- Each club may add one touch of its own on arrival (Comets: a spark tail behind the ball; Krakens: a tentacle curls round it; third club: a wisp of green smoke). After launch if short on time.

## 4. His direction, in his words (all this chat has)

- 1 Dec: a team select screen before Play Ball "in the spirit of the classic arcade baseball games"; away on one side, home on the other, each club's logo big on a spinning baseball, an overall badge, bars for batting, pitching and fielding, BACK and ACCEPT; every scroll has its own animation.
- 3 Dec (through you): "now that we're adding teams this might be good to have. make up logos for the teams if you have to".
- From `port/WHAT_THE_OWNER_HATES.md`, which applies here: nothing generic or AI-slop looking, players well lit and facing the camera in portraits, no text over the players, no dead waits.

## 5. Logos (made up; placeholders he can rule on)

Files: `port/look/ui/logos/comets.svg`, `krakens.svg`, `djinn.svg`; all three on one sheet: `port/look/ui/logos/logos_sheet.jpg`. Each is a round mark made to sit on the face of the logo ball. Nothing is taken from or modeled on a real club.

| Club | Colors | Mark |
|---|---|---|
| TRANQUILITY COMETS | orange #ff8a3a, volt #ffe53b, heat #ff4d2e on navy #10122a | a baseball as the comet's head with a three-streak tail and one star |
| KEPLER KRAKENS | ice #7fe6ff on deep teal #06303a | a kraken's head with four curling arms, angry eyes, holding a baseball |
| Third club: proposed DARKSIDE DJINN | green #5dffb0 on ink #0b0a1a | a horned green spirit with a grin, its tail curling to a baseball |

The third club's name: the lore already lists eight clubs (`LEAGUE` in `port/data/TABLES.md`): Comets, Krakens, Tycho Thunder, Apollo Aces, Mare Mammoths, Crater Kings, Eclipse Outlaws, Darkside Djinn. Proposed for the new alien bodies: **Darkside Djinn** (green). It fits a club of strange bodies, and unlike Thunder, Aces, Kings and Mammoths it is not the name of a well-known real team. His to rule (D50). "Comets" and "Krakens" being real team names is already on his decisions list.

## 6. What is saved, and what a pick changes

- Saved on the device: `mm_team` (his club's id) and `mm_opp` (the last opponent). Nothing like it exists in the web build.
- What a pick changes: which lineup bats for him and which staff pitches for him; which club he faces (its lineup, its bullpen, its fielders' bodies); the two names and colors on the scoreboard and cards; the logo on the home screen line.
- What it does not change at launch: the park (one park), the rules, the announcer words, the crowd.
- Home and away: his club is always home at launch (bats in the bottom half, as the web build has it). Letting him play as visitors is a later option.
- Ratings on the panel come from the real rosters: overall = the average of the nine hitters' and the starter's overalls; HITTING from the lineup's power and contact; PITCHING from the starter plus four; DEFENSE from the fielders' range and arm. Never typed in by hand, so the panel cannot disagree with the players.
- Playing AS the Krakens or the third club means their hitters need everything the Comets' hitters have (stances, walk-ups, celebrations, cards). That is the real cost of this screen, not the screen.

## 7. Needs the owner (D50)

1. Is team select in the 15 January build at all? It is not in the launch cut (D37).
2. The third club's name.
3. The made-up logos: good enough as placeholders, or hold for the branding session?
4. Can the player play as any club at launch, or only pick his opponent?
