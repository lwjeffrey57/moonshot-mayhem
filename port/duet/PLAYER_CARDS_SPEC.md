# Player baseball cards (PRELAUNCH 117): spec v1

Written 10 Dec for the owner's OK. Nothing is built yet. Once he says yes, SCREENS and COSMETICS build to this page and the mock.

**Mock:** `port/duet/player_cards/player_cards_tiers.jpg` (the five tiers side by side) and `port/duet/player_cards/player_cards_anatomy.jpg` (field callouts, the card back, every size).
**Sources read:** `TASTE.md`, `PRELAUNCH_LIST.md` 117/118, `port/TIERS_AND_OVERALLS.md`, `port/ROSTER_DRAFT.md`, `port/VISUALS_AND_FILES.md` (card art), `PORT_SPEC_WALKUPS.md`, `port/CAREER_AND_PLAYER_CARD.md`, UI v1 pages 19 and 37, `port/look/frames/`.

## What it is

Every roster player gets one baseball card: his pose, framed by his rating tier. The card replaces the head-shot portraits everywhere a player is shown (walk-up card, My Squad, the pick screens, bullpen, pitching change, the big card). It also settles item 118 (odd chins), because the card shows a full pose, not a face close-up.

The card always uses the same layout. Only the frame, crest, backdrop, gem and finish change with the tier, so a player can tell at a glance how good and how rare the card is.

## Two kinds of frame, kept apart

| | Rating frame (this spec) | Cosmetic League frame (D129) |
|---|---|---|
| Goes on | every roster player's card | the player's own profile Player Card (UI v1 page 37) |
| Set by | his overall, automatically, never by hand, never sold | League titles won (earned cosmetic) |
| Tiers | BRONZE, SILVER, GOLD, DIAMOND, RUBY | ROOKIE, BRONZE, SILVER, GOLD, MOON |
| Art | `port/look/frames/` bronze, silver, gold + the new diamond and ruby | `port/look/frames/` all five |

- Bronze, Silver and Gold use the same art in both systems. That is fine, because the two never sit on the same card.
- **Diamond and Ruby are new frames**, drawn by `port/duet/player_cards/frames_plus.js`. It loads the existing `gen.js` drawing code and adds the two tiers. Nothing is copied, so once the frames are approved, the two tier entries fold into `gen.js` and one script draws all seven frames.
- **MOON stays the League champions' frame.** Using it for Diamond players would blur what it means.
- **ROOKIE (default)** is used on roster cards for one case only: a player not yet signed or unlocked (see Locked card).

## What changes per tier

Overall bands come from `port/TIERS_AND_OVERALLS.md`. Never set a tier by hand.

| | BRONZE | SILVER | GOLD | DIAMOND | RUBY |
|---|---|---|---|---|---|
| Overall | under 75 | 75 to 79 | 80 to 84 | 85 to 89 | 90 and up |
| Colours (main / dark) | #dd9a5e / #7a4418 | #d9dfee / #7c869e | #ffd23b / #b9770a | #8fe8ff / #2b7fd6 | #ff4d6d / #8a0f2a |
| Frame (9-slice) | `frame_bronze_9s` | `frame_silver_9s` | `frame_gold_9s` | `frame_diamond_9s` (new) | `frame_ruby_9s` (new) |
| Band at L size | 10 pt | 11 pt | 13 pt | 12 pt, cut corners | 14 pt + gold rails |
| Corner ornament | riveted plates | moon rocks | gold blocks with amethyst | cut diamonds + stars | rubies set in gold |
| Crest | seamed ball | star | crossed bats + laurel | brilliant-cut diamond | crossed bats + laurel + ruby |
| Backdrop | warm dusk over the park | steel night, stars, a moon | navy with gold rays | ice-blue crystal shards | crimson with light streaks and gold sparks |
| Gem badge | shield | shield | shield | cut diamond | faceted hexagon |
| Finish (menus only) | none | still sheen | light sweep every 4 s | sweep + corner glints | sweep + slow inner glow (2 s) + drifting sparks |
| Pose breaks out over the frame | no | no | no | yes | yes |

Finish rules:
- Finishes run only in menus. Cards on in-game placards are still.
- The Reduce Motion setting makes every card still.
- No flames and no blue fire on any card, because those colours are the game's Juice and Overdrive signals (PRELAUNCH 24 rule).
- One shared card shader takes a tier parameter, so a change shows on every card.

## The L card, field by field (300 x 420 pt, 5:7, a real card's shape)

The safe inset is **15 pt on every tier**, so content sits in the same place whatever the frame's band. Coordinates are in pt from the card's top left.

| # | Field | Data | Place / size | Type |
|---|---|---|---|---|
| 1 | Frame | tier | 9-slice over the whole card; 128 px source corners drawn at 46 pt | art |
| 2 | Crest | tier | 104 x 52 pt, centred, top 1 pt (sits on the top band) | art (`frame_<tier>_crest`) |
| 3 | Position chip | position (CF, SP, RP...) | circle r 15 pt, centre (37, 240) | display 12.5 pt on a tier-colour ring |
| 4 | Pose + backdrop | pose render, tier backdrop | art window x 15 to 285, y 15 to 262 | art |
| 5 | Name | name | baseline (27, 292), 26 pt | display, skewed -10 degrees, ink outline |
| 6 | ID line | "#27 · CF · BATS R" (pitchers: "THROWS R") | baseline (28, 305), 11 pt, tracking 1.6 | label, #b8c2e6 |
| 7 | Three grades | hitters: POWER / CONTACT / SPEED; Krakens: EYE in place of SPEED (as on the walk-up card); pitchers: VELO / BREAK / CONTROL | three slanted slabs, y 316 to 360, 8 pt gaps; label 9.5 pt, letter 22 pt | letters only, with + and - |
| 8 | Signature perk | perk name | baseline (19, 378), 12 pt | label, gold, a star in front |
| 9 | Tier gem | overall + tier name | 44 pt wide at (227, 37); tier name 9.5 pt under it | number dark on the bright gem, display face |
| 10 | Club · set number | "TRANQUILITY COMETS · S1 · CMT 01" | centred, baseline 398, 9 pt | label, #6f7aa8 |

- The nameplate (y 262 to 310) is a gradient from the tier's dark colour to navy, with a 2.5 pt top line in the tier's main colour.
- Fonts are the build's own theme faces today: Russo One for display and Saira Condensed for labels. If the branding session changes the fonts, the theme tokens change and the card follows.
- Grades in the mock are worked from `ROSTER_DRAFT.md` ratings using the game's `statGrade` bands. The + and - split in the mock is approximate, so SCREENS uses the game's own grade function.
- For pitchers, each grade is his average across his pitches of that rating (the same inputs as the pitcher overall). SCREENS should check this with the dispatcher before wiring it.
- The set number is the club's three-letter code plus roster order, with a season tag. It gives the cards a collector's feel and costs nothing.
- **Every word and number is live game text, never baked into art** (owner's rule on Canva vs game code).

## The back (L only)

Tapping the card flips it with a 0.25 s turn.

- **Signature perk:** the name and the full description (from `PERKS`).
- **WITH YOU (since your first save):** four lifetime numbers from the counters that already exist. For hitters: games, homers, average, longest. For pitchers: games, strikeouts, wins, fastest pitch. If a counter doesn't exist yet, leave that row out; don't add counters just for this.
- **DID YOU KNOW?:** one line from his `TRIVIA`, never the same one twice running.
- The gem goes top right at 34 pt, without the tier name.

## Sizes, and what each shows

| Size | Shows | Where it goes |
|---|---|---|
| **L** 300 x 420 pt | everything above; finish; breakout; flips | tap a player in My Squad (replaces today's big card), a new hitter's unlock reveal, the profile |
| **M** 150 x 210 pt | frame with 22 pt corners, pose, gem 28 pt (no tier name), name 16 pt, one grade line ("PWR D+ · CON A+"). No crest, perk, back or animated finish. Breakout stays. | HR Challenge pick-a-hitter (UI v1 page 19), team select, lists |
| **S** 72 x 100 pt | a bust crop of the same render, flat 3 pt band in the tier colour (ornaments don't read this small), gem 22 to 24 pt | My Squad diamond, bullpen strip, the walk-up card's portrait slot, pitching change card |
| **Gem only** | the badge, never under 24 pt (rule in TIERS_AND_OVERALLS) | batting placard, scoreboard, THE DUEL line |
| **Share** 1080 x 1920 px | `frame_<tier>_share` + the L layout at 3.2x | after launch (rides on the share card plan, D125) |

- On page 19, the selected card's highlight sits **outside** the frame as a 4 pt glow, so it never reads as the tier colour.
- **The walk-up card** keeps its own layout (`PORT_SPEC_WALKUPS.md`). Only its portrait slot becomes the S card.

## Reveal

When a new hitter is unlocked, or a player's card moves up a tier (the card versions in `ROSTER_DRAFT.md`, for example RAZOR Bronze 73 to Gold 80 to Diamond 88):
- It plays the reveal he loves (ITEM UNLOCKED frame: build-up, burst, then the card).
- The burst colour is the tier's main colour, with one sound and one haptic per tier.
- It ends on the L card, with tap to skip.
- Moving up a tier shows the old frame breaking away to reveal the new one.

## Locked card

A player you haven't signed or unlocked uses the ROOKIE frame:
- His pose is a darkened silhouette.
- The gem shows "?".
- The grades show "?".
- The perk line says it is revealed on signing.
- The one-line grade text says how to get him ("LOCKED · LEVEL 12").

This gives the "dangle the carrot" tease (LANES 9 Dec) a place to live.

## Rules

- **Frame, gem and number all come from his base overall** at the start of the game, so they always agree. A boost or drop during the game (hit by pitch, brawl) shows only as the existing up or down arrow by the gem. The frame never swaps mid-game.
- Same layout on every tier. Only the things in the tier table change.
- The breakout (Diamond and Ruby only) may cross the top band and the crest. It must never cross the gem, the name or the grades.
- The tier name is printed under the gem on L, so tier is never told by colour alone.
- Cards are UI images: no cost per frame during at-bats. Finishes run only in menus, through one shader.
- Original look only. No real card maker's layout, set marks or logos, and no real team or league look.

## Art pipeline

1. **Pose renders (Unity editor tool, ART / Foreman).** This extends the portrait tool in `VISUALS_AND_FILES.md` and keeps its fixed three-point light rig.
   - Pose: hitters take the admire / follow-through frame from their homer clip; pitchers take the release point.
   - One transparent PNG per player, rendered once, about 1024 x 1024 with head room above for the breakout.
   - Two crops are stored per player: full (L, M) and bust (S).
   - It renders with a neutral rim light. The tier colour comes from the card shader, so a tier change never means a re-render.
   - No image generator on the players themselves (stays on model, no real-player look).
2. **Backdrops (dispatcher, Canva, per the owner's standing rule).** Five plain backdrops, one per tier, no text, 810 x 741 px (the art window at 3x). The mock's backdrops are code placeholders showing the direction.
3. **Frames (COSMETICS).** Fold Diamond and Ruby from `frames_plus.js` into `port/look/frames/gen.js`, render, and drop all frames into the Frames folder with the other card frames.
4. **Card prefab (SCREENS).** One PlayerCard prefab with an L / M / S size mode, the flip, the finish shader and the reveal hook. Then swap it into the walk-up, My Squad, pick screens, bullpen and pitching change.

## Decisions for the owner

1. **Diamond and Ruby get their own frames** (shown in the mock), and Moon stays the League champions' frame.
   - **Recommended, path of least resistance:** yes. It is two entries added to the existing frame script.
   - The other way, Diamond borrowing the Moon frame, saves almost nothing and muddies Moon.
2. **The frame follows the player's base rating.** In-game boosts show only as the arrow. Recommended: yes.
3. **Breakout pose on Diamond and Ruby only.** Recommended: yes. It makes the top two tiers feel special without new art.
4. **Card back at launch?** Recommended: at launch only if the lifetime counters are already in; otherwise after launch.

## Files

- `port/duet/PLAYER_CARDS_SPEC.md`: this page.
- `port/duet/player_cards/player_cards_tiers.jpg`, `player_cards_anatomy.jpg`: the mock.
- `port/duet/player_cards/frames_plus.js`: draws the Diamond and Ruby frames using `gen.js`'s own code. Run: `node frames_plus.js ../../look/frames/gen.js frames`.
- `port/duet/player_cards/frames/`: Diamond and Ruby frames (9-slice, crest, share; SVG + PNG).
- `port/duet/player_cards/render_cards.py`: renders the mock. Run: `python3 -I render_cards.py <repo root> <out dir>`; needs cairosvg, Pillow and the two theme fonts.

The mock was rendered in code, not Canva, so it sits on the exact code-drawn frames and its sizes can be measured. The backdrops are the part that should go to Canva.
