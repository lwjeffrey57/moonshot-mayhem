# Show the Overdrive rating boosts on the batter card like the web build (owner, 6 Dec)

His words: "need web version to better capture the rating buffs from od on for batter like web version does" (read as: the Unity version must show them the way the web version does).

His still of Unity (U1205.0758): `port/look/phone_194.jpg`. VREL's card with Overdrive on: the grades are a flat pale blue with a tiny ▲ beside each, so the boost barely reads.

Lane: SCREENS AND APP (the in-game HUD card), Opus. Launch build: yes (Overdrive is a core moment).

## What the web build does (search `index.html`, never print whole lines)
- The card grades: `#card .stat em` (display font, stroke, drop shadow). With the boost on, `em.up`: bright cyan `#8fe8ff` with a blue glow (`0 0 10px #3aa8ff`), pops in from 1.9x to 1x on an overshoot curve (`@keyframes statup`, .5 s, `cubic-bezier(.2,1.6,.4,1)`), and a ▲ in `#58d6ff` (`em.up::after`). An S+ grade gets `em.splus`: gold `#ffd23b` with an orange and gold glow.
- The moment it switches on: `#statfx.up`, a green glow around the screen edge (inset shadow and radial gradient) with green rising marks (`#statfx.up i`, `#39ff6a`); `.dn` is the red version for a drop.
- The walk-up card: `#wrat em.up b.gr` turns the grade green (`#39ff6a`), `.dn` red.
Measure every number (sizes, colors, glow, timings, order) from the web build first and write them down in the Unity repo, then match them. Where a grade changes letter (B+ to A-), the new letter is what pops.

## Done when
Side-by-side stills, web and Unity, of the card before Overdrive, the moment it switches on (with the screen-edge glow), and held; one with an S+ grade; upright and sideways; plus a short clip of the switch-on. The owner checks it on the phone.
