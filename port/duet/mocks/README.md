# Look mocks for Jose's OK (items 101, 116, 119, 122)

Four look targets, made before any lane builds them. **All are placeholders.** They show layout, framing and mood; the art in them is drawn by hand, not taken from Unity. Each one says below which real in-game shot should replace it once the work is built.

The three park mocks are paint-overs on real web-build stills that were already in this repo (`port/look/`). No Unity proof images are copied here. Fonts and colors follow UI v1 (Russo One, Saira Condensed, the page 39 palette). Sponsors, teams and the league are the made-up ones from `port/BRANDING.md`.

| Item | File | What it shows | Base used | Real shot that replaces it |
|---|---|---|---|---|
| 119 Locker | `119_locker.jpg` | Two phones in UI v1 style: BATS tab with a legendary bat in the live preview, TRAILS tab with an epic trail. Clean header with Moon Rocks, tabs with owned counts, a big live preview on a pedestal, a clear yellow EQUIP, rarity-framed tiles with states (equipped, owned, price, locked with progress). | Drawn from scratch to UI v1 page 39 | Each tile and the preview rendered from the real Unity bat models and trails, then a phone screenshot of the built Locker |
| 101 Light towers | `101_light_towers.jpg` (+ `_full`) | Steel lattice towers with a 6 by 4 lamp bank, hood, catwalk and beacon; bloom kept to one halo and one streak per bank; a LIGHTS OUT state. | `port/look/pc_63_props_from_the_plate.jpg` | The same angle from the plate in the Unity build, plus the batting view and a LIGHTS OUT homer, on the phone |
| 122 Backstop wall | `122_backstop.jpg` (+ `_full`) | Navy padded panels with seams, stitching, sheen and wear; a dark net above on thin posts; a thin LED ribbon in a cap rail with made-up sponsors and the score; orange piping, MM crest behind the plate, LUNAR LEAGUE wordmarks; a flat elevation of one section. | `port/look/stadium/stadium_08_behind_home_stands_from_the_mound_side.jpg` | This view, the pitching camera, and a replay of a foul back into the net, in Unity |
| 116 Outside-the-park plan | `116_outside_layout_plan.jpg` | A top-down plan with zones: the pitch sightline (8° each side of center), Launch Row (rocket), Moon Base (domes and dishes), Zapp Cola Cove (lava), two air lanes for item 102, and three moves. Below it, the skyline from the plate today and after the moves, worked out from the prop positions in `port/PROPS_OUTSIDE_THE_PARK.md`. | `port/look/pc_64_props_from_straight_above.jpg` | A straight-above still and a from-the-plate still of the Unity park after the moves |
| 116 Center field A | `116_center_A_obsidian.jpg` (+ `_full`) | A dark obsidian cliff as the batter's eye: faceted, matte in the middle, glints and dim lava seams only at the outer edges. Shown from the plate and in the default batting view, with the pitch window marked. | `pc_63` and `port/look/pc_03_batting_ready_default_view.jpg` | Default batting view, HIGH and FAR cameras, and a homer off it, in Unity |
| 116 Center field B | `116_center_B_open.jpg` (+ `_full`) | No batter's eye: an opening in the stands onto the dark lunar night, decor kept low and at the sides (boulders, rover, pennants, the far lander with dimmed lights), the middle left empty. | same as A | same as A, plus a homer to dead center |

## The three moves in the plan

1. The Zapp Cola can, from 10° left of center (236 m) into Zapp Cola Cove at 48° right (250 m). At 41 m wide it pokes into the sightline today.
2. Dish 1, from 9° right (262 m) to the Moon Base at 50° left (300 m).
3. Dome C, from 12° right (300 m) to the Moon Base at 66° left (330 m).

Every prop keeps its hit box and its call. The lander stays where it is (4.6° left, only 15 m tall at 343 m).

## Things assumed, to check

- The sightline is the code's batter's eye rule (8° each side of center), and the pitch window is where the pitcher stands in the default batting view (`pc_03`). Other cameras were not checked.
- The scoreboard sits about 9° right of center and high. The plan leaves it but says it should not animate while a pitch is live.
- Version B has no panel to hit, so the "OFF THE BATTER'S EYE!" bounce and its trophy would go unless a low wall stays at the base. The mock draws a low base wall.
- Whether the five old code-built domes are still drawn next to the model domes (the props page could not confirm it).
- Prop positions and the plan's scale (1.43 pixels per meter on `pc_64`) come from the props page and that still, not from Unity.

## How these were made

Pillow scripts in `src/` (no paid generations). They expect the repo at `/home/claude/moonshot-mayhem` and the Google Fonts files Russo One and Saira Condensed in a local fonts folder; change the paths at the top of `src/kit.py` and each script to re-run. Canva was used only for four rough mood images, which are not part of these mocks.
