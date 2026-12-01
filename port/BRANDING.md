# Branding: a strategy session is owed (owner, 29 Nov; not held yet)

His words: "I know we've kinda vibe coded a lot of the typography etc but at some point I do want to also have a branding strategy session. We may not have to change much or maybe we do a complete overhaul of fonts, etc. But if you think about the Slugfest games (and Midway games in general) they had a very unique, consistent theme."

Nothing changes until that session. This file is so it is not forgotten and so both builds are ready for whatever it decides.

## What exists today (grown, not designed)

- Lettering: Russo One (display) and Saira Condensed (HUD) in the Unity build; the web build uses a display face and a HUD face set in CSS variables (`--display`, `--hud`).
- Colors: volt yellow callouts with black outline, navy and orange for the Comets, white and teal for the Krakens, orange fire for Juice, blue fire for Overdrive, a gold tier.
- Shapes: the burst behind big calls, slanted placards, the tier shield, the stitched-ball buttons.
- No logo, no app icon, no written rules for any of it.

## What the session should decide

1. **The one-line identity.** What the game is in a sentence a stranger repeats (loud arcade baseball on the Moon, by a ballplayer), and the three words everything is checked against.
2. **Name and logo.** The wordmark, the icon, a small mark for tight spaces. After the trademark check (`LEGAL_DUE_DILIGENCE.md`).
3. **Lettering.** One display face, one reading face, when each is used, sizes, outline and shadow rules, how numbers look. Keep or replace the current two.
4. **Color.** A fixed palette with names and jobs: brand colors, team colors, state colors (Juice, Overdrive, good, bad), tier colors. Checked for color-blind players (`ACCESSIBILITY.md`).
5. **Shapes and motion.** The burst, the slant, corners, borders, how things enter and leave the screen, how a call hits.
6. **Voice.** How the game talks: the calls, the menu wording, the taunts (ballplayer's words; `VIBE.md`).
7. **Sound identity.** The horn, the organ, a short audio logo.
8. **Where it all shows:** HUD, menus, the park's signs and scoreboard, the player card, the store page, social clips.

9. **A guide character** (1 Dec): whether the game has one, and who: the robot umpire, a skipper, or both (`LORE_QUESTIONS.md`, "The guide").

Reference for the feeling, not for designs: the Midway arcade sports games of the 1990s and 2000s had one loud, consistent look across every screen. Nothing is to be copied from them.

A human designer for the logo, the icon and the store art is recommended (`COSMETICS.md`, the quality bar); the session's output is the brief they would work from.

## So a rebrand is cheap whenever it comes

- Every font, color, corner, outline and timing lives in ONE place per build (a theme: named tokens), never typed into individual screens.
- No lettering baked into textures that cannot be regenerated (signs and boards are drawn from text and the theme).
- Screens are built from a small set of shared parts (placard, call, button, card, bar), so changing the part changes every screen.
