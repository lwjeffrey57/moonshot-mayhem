# Match the web build's hitter-callout family in Unity (owner, 6 Dec)

His words: "need to get the unity version to match the timing, placement, color, font, glow, style and movement of the "PERFECT!" "LIFT OFF" etc family of callouts. the web version does this perfectly"

Reference still (web BUILD 1066 on his iPhone): `port/look/phone_193.jpg`, LIFT OFF! in orange-gold over the timing read, under the moving NO DOUBTER ribbon.

Lane: SHOWS AND CAMERAS. Model: Opus. Launch build: yes (callouts are on every swing).

## Where it lives in `index.html` (search, never print whole lines; see `port/LOOK_IT_UP_YOURSELF.md`)
- The element: `<div id="shout">` (next to `#pop`, `#orbc`, `#podtag`, `#bdg`).
- The look: every `#shout{` rule in the style block (position and box first, then the outline, the colors and glow, the phone size); the keyframes `shoutIn` and `shoutLk`.
- Firing and fitting: the code that reads `$('shout')` (fit to the screen width, then the LOCKFX lock-in).
- Stacking: the loop over `['pop','shout','orbc','podtag','bdg']` that keeps these calls clear of each other.
- The word lists: the hitter's shout list (PIMPED IT!, ABSOLUTE TANK!, LIFT OFF!...) and the callout table with each word's color family ("hot", "cool"...). Check which element carries PERFECT! (it may be `#pop`) and match that one too.

## Match, one for one
Timing (in, hold, out, in seconds), placement (from the top, centered, relative to the timing read and the ribbon), color per family, font, outline, drop shadow and glow, the scale and tilt of the entrance, the lock-in, and how it gets out of the way of other calls. Measure the web build's numbers first and write them down in the Unity repo, then match them.

## Done when
Side-by-side stills, web and Unity, of the same three calls (PERFECT!, LIFT OFF!, one cool-family call) at the same moment on a phone-size screen, upright and sideways, plus a short clip of each entrance. Add a `UNITY_FIRST.md`-style note if Unity ends up ahead anywhere. The owner checks it on the phone.
