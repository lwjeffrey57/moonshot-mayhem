# The Juice bars at the top (batter and pitcher): build sheet

> **Read from `index.html` at BUILD 1065 and shot in a running game (3 Dec, rig `tools/checks/jbar.js`).** Sizes and places below marked "measured" are the browser's own boxes at 440x956 (upright phone), 956x440 (sideways phone) and 1280x720 (PC). Each state was set on the game's own elements the same way `hud()` sets them (fill width, class, text); the game was not played up to each state. Stills, 3x: `port/look/phone_132` (upright, six states stacked), `phone_133` (sideways), `pc_74` (PC, 2x); whole screen for place: `phone_134`, `phone_135`.

CSS is on lines 44 to 75 and 111 to 125, the phone rules on lines 147 and 1074 to 1075, the markup on lines 1096 to 1101, the state code in `hud()` on lines 3893 to 3896.

## 1. What is there

One row called `#meters`: the batter's bar (`#juice`), a small strike-zone square showing the last pitch (`#zmini`, wide screens only), the pitcher's bar (`#heat`). Each bar is a tube with a word inside it and a yellow label under it. Both bars show in both halves.

## 2. Size and place (measured)

| | Upright phone 440x956 | Sideways phone 956x440 | PC 1280x720 |
|---|---|---|---|
| Layout | stacked, centered, 4 px apart | side by side from x 132, top 6, 2 px gaps | side by side, centered, top 8, 10 px gaps |
| Bar width | 38% of screen width, 240 max: 167 | 168 fixed | 25% of width, 240 max: 240 |
| Batter tube (outside the white border) | 167 x 26 at x 136, y 8 | 168 x 26 at x 132, y 6 | 240 x 26 at x 373, y 8 |
| Batter label | 14 px, box y 39 to 56 | 17 px, box y 37 to 58 | 17 px, box y 39 to 60 |
| Pitcher tube | 167 x 22 at x 136, y 60 | 168 x 28 at x 338, y 6 | 240 x 28 at x 667, y 8 |
| Pitcher label | 14 px, box y 87 to 104 | 17 px, box y 39 to 60 | 17 px, box y 41 to 62 |
| Zone square between | hidden | shown | shown |

The stacked layout is used at any width of 900 or less. A sideways phone narrower than 900 (most iPhones are 844 or 852) gets both the stacked rule and the sideways rule; that case was not shot.

## 3. The tube

- Inside: 22 px tall for the batter, 24 for the pitcher (18 for the pitcher when stacked). Corner radius 12 (batter) or 13 (pitcher): a full pill.
- Back: top to bottom `#05060f` to `#1a1d3a`.
- Border: 2 px `#fdfdff`. Outside that, a 2 px ring of navy `#10122a`, and a hard black lip: the same shape dropped 3 px down, 2 px wider, no blur.
- Glass: there is a highlight strip in the CSS (6 px tall, white at 28%) but it is switched off on both bars. No glass.
- Segments: dark lines `rgba(5,6,15,.85)` drawn over the fill, each 0.7% of the bar wide (about 1 px on a phone, 2 on PC). Batter: lines at 25, 50, 75%: four bars. Pitcher: lines at 33.3 and 66.7%: three bars.

## 4. The fill and the flame

The fill grows from the left; its width is the meter (0 to 100%), easing over 0.25 s on every change.

| | Batter (blue) | Pitcher (orange) |
|---|---|---|
| Body, bottom to top | `#9fe8ff` 0, `#2e8cff` 34%, `#1647c4` 62%, `#0a1f6e` 100%, saturation x1.2 | `#ffb23a` 0, `#ff4d1e` 34%, `#c41808` 62%, `#5e0a04` 100% |
| Tongues, row 1: soft ovals 9 wide x 15 tall rising from the bottom edge, one every 14 px | `#eafcff` center, `#7fdcff` at 38%, clear at 72% | `#fff6c8`, `#ffc23a`, clear |
| Tongues, row 2: 8 x 20, one every 19 px, shifted 5 px | `#bff0ff`, `#3aa8ff` at 42%, clear at 74% | `#ffe08a`, `#ff7a1e`, clear |
| Hot tip at the leading edge: an oval 16 px wide, 8 px taller than the fill, hanging 3 px past its end | white center, `#9fe8ff` at 40%, clear at 72% | white, `#ffd98a`, clear |

Motion:
- **Flicker:** the tongue strip (it runs 30 px past each end of the fill and is clipped to it) jumps sideways through four held poses, 0, -5, +9, -12 px, one every 0.125 s (a 0.5 s loop, no easing between poses).
- **The tip:** breathes between 80% x 90% size at 75% opacity and 115% x 110% at full opacity, 0.28 s each way, eased, forever.
- With the phone's "reduce motion" setting on, both stop.
- At empty the fill is zero wide but the tip still shows as a faint glow at the left end (see the top crop).

## 5. States

Batter's bar:

| State | When | What changes |
|---|---|---|
| Empty to under one bar | meter under 0.25 | word JUICE in white |
| One bar or more | meter 0.25 or more | word JUICE turns yellow `#ffe53b` |
| Armed | the player has Juice switched on for this swing and has a bar | border turns yellow; the black lip is replaced by a 16 px yellow glow |
| Overdrive ready | Overdrive earned | fill snaps to 100% and goes ice: `#eafcff` 0, `#58d6ff` 36%, `#1e7bff` 70%, `#0a2a9a` 100%; tongues bigger and whiter (10 x 18 white to `#bff4ff`; 9 x 22 `#eafcff` to `#7fdcff`) and the flicker loop speeds up to 0.3 s; the tube gets a 14 px glow spread 3 px, `rgba(88,214,255,.9)`; the word reads OVERDRIVE READY in white with an 8 px ice glow `#3ad6ff` |
| Overdrive on | the player turned it on | same look; the word reads OVERDRIVE ON |

Pitcher's bar: word JUICE turns yellow at one bar (0.333). When the pitcher's own Overdrive is live the fill is simply 100%. No glow, no word change.

## 6. The type

- **Word in the tube** (JUICE, OVERDRIVE READY, OVERDRIVE ON): Russo One, italic, all caps, letter spacing 0.08 em, centered both ways, drawn over the fill and the segment lines. Batter 13 px; pitcher 14 px (12 when stacked). White, or yellow `#ffe53b` with a bar banked. No stroke. Shadow: black 1 px straight down, plus a 4 px black blur.
- **Label under the tube** (BATTER, PITCHER): Russo One, italic, yellow `#ffe53b`, 17 px (14 when stacked), no extra letter spacing, centered, 5 px under the tube. No stroke. Shadow: black 2 px straight down, plus a 6 px blur of black at 60%.
- The pitcher's label becomes `PITCHER · NAME` after a pitching change and goes back to PITCHER on a new game. In the pitching duel the batter-side label reads YOUR PITCHER and the pitcher's bar is hidden (read from the code, lines 909, 1736; not shot).
- There is no number, count or percent on either bar.

## 7. Not checked

- Safari on a real iPhone (the rig is Chromium).
- The armed and Overdrive states were set by hand, not earned in play.
- The pitching-duel versions and a sideways phone under 900 wide.
- How the meters fill (what earns Juice) is not on this sheet.
