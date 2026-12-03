<!-- Written 3 Dec 2026 by the web-build session for Unity review items 247 and 248, from index.html at BUILD 1062. -->

# UI build sheets from the web build (BUILD 1062): the needle event (Q12) and the menus and UI (Q13)

All line numbers are `index.html` at BUILD 1062 (CSS is lines 4 to 1080, markup 1082 to 1338, code after 1351). Sizes are CSS pixels. "Phone" = 440 x 956 upright with touch (`#hud.mob`), "wide" = 1280 x 720. Rects are `[left, top, width, height]`, measured by rendering the real page in Chromium and reading `getBoundingClientRect`; the full measured tables are at the end (section 18).

Three things to know before reading:
- Q12 and Q13 are **not on the board** in the local `UNITY_QUESTIONS.md` (it stops at Q11), so the exact wording could not be read; this answers them as described in the task.
- My renders could not reach Google Fonts, so **Saira Condensed text was drawn in the fallback (Arial Narrow / Arial)**. Font sizes, colors and box sizes set in CSS are right; the measured *width* of small Saira labels may be a few pixels off. Russo One is embedded in the page and is exact.
- Stills were staged by calling the game's own functions; a few show leftovers of the staging (a walk-up card or an achievement plate behind a panel). They are noted in the stills list.

---

## PART 1 (Q12). **STOP THE NEEDLE: the third kind of event input**

**When it is chosen** (`qteStart`, line 4414)
- Three kinds: arrows code (`c`), mash bar (`m`), needle (`s`). Flags on the event: `QT.mash`, `QT.stop`.
- Never the needle when the move is fixed: `beat1` BEAT IT OUT is always mash (`mash:true`), `dmake` MAKE THE PLAY is always arrows (`arrows:true`) (table `QTE_MOVES`, lines 4347 to 4368).
- Never before the player has finished one event ever (`qteSeen`, saved as `mm_qte`, line 4369 / 4440): the first event is always the set arrows.
- The roll (line 4411 then 4414): mash 35%; if not mash, needle 42%. So before the no-repeat rule: mash 35%, needle 27.3%, arrows 37.7%.
- **Never the same kind twice running**: if the roll equals the last event's kind (`QT.lastK`), one of the other two is picked at random (50 / 50). Fixed-kind moves are exempt (they can repeat).
- Test switches: `DBG.stop` forces the needle, `DBG.mash` forces mash.

**Difficulty `D`** (line 4406): `D = clamp(S.goD || 1, 0.55, 1.6)`; the take-out (`dp`) is always 1. `S.goD` is set by whoever started the event (the GO offer's risk `qteRisk`, line 4384; a steal, line 4393: `clamp((1.1 or 1.3) / speed^1.5, 0.6, 1.6)`; a steal against you, line 2056; beat-it-out, line 5138; MAKE THE CATCH 0.7 or 1.2, line 2033).

**Layout** (built in `qteShow`, line 4424; CSS lines 252 to 268)
- Container `#qte`: centered, `top:15%` (wide: y 108), `top:24%` on a phone (y 229), z 46, Russo One italic, no pointer events.
- Title `#qtt`: the event's name (GOING FOR TWO etc.), `clamp(20px, 5.6vw, 34px)` (24.6 px phone, 34 px wide), color `#ffe53b`, 3 px black stroke under the fill, shadow `0 3px 0 #000`, letter-spacing .04em.
- The bar `#qmw.st`: `min(340px, 84vw)` wide inside (340 on both; 346 with its border), `clamp(40px, 11vw, 54px)` tall inside (48.4 phone, 54 wide). Background **dark red `#6a1622`** (that is the "miss" area), border 3 px `#f2f5ff`, radius 10, shadow `0 3px 0 #000`. Phone rect [47, 267, 346, 54]; wide [463, 156, 346, 60].
- **There are no hash marks or tick marks on the bar.** It is a flat red bar with two colored bands and the needle.
- Green band `#qsg`: full height of the bar, radius 4, `linear-gradient(#7dffa0, #2fd35f)` top to bottom.
- Gold band `#qso`: full height, radius 4, `linear-gradient(#fff3a0, #ffc61e)`, glow `0 0 12px 3px rgba(255,210,59,.9)`, and a hard two-step flicker: `odzGlow .2s steps(2) infinite` = brightness 1 to 1.28 (line 719).
- Needle `#qsn`: 7 px wide (11 with border), sticks out 7 px above and below the bar (62 px tall phone, 68 wide), white, 2 px black border, radius 4, glow `0 0 8px 2px rgba(255,255,255,.8)`. Moved with `translateX(x * barInnerWidth)`.
- Line under the bar `#qsl`: **"GOLD = SAFE +2 JUICE · GREEN = SAFE"**, 7 px below, Russo One italic `clamp(13px, 3.6vw, 17px)` (15.8 phone, 17 wide), white with a 3 px black stroke, letter-spacing .05em. (Same words on offense and defense.)
- Clock `#qtm` under that: `min(360px, 84vw)` x 10 (364 x 14 with border), black, 2 px `#f2f5ff` border, radius 6; fill `#qtb` green `#39ff6a`, shrinks toward the left (`scaleX`, origin left), turns red `#ff4d2e` under 35% left.
- Big round button `#qmash` "TAP!" is shown for the needle too (`#hud.qon.qm`, line 274): 176 px circle at `top:62%` centered (phone [132, 593, 176, 176]; wide scaled .7 = 123 px at [578, 473]); Russo One italic 44 px white, shadow `0 3px 0 #000`; `radial-gradient(circle at 50% 35%, #ff8a5c, #ff3b3b 60%, #a0140c)`; 5 px black border; shadows `0 7px 0 #000, 0 0 0 5px rgba(255,255,255,.6), 0 0 34px 10px rgba(255,80,50,.7)`. The d-pad `#qpad` is hidden.

**The bands, as a function of `D`** (line 4467; fractions of the bar's inner width, 340 px)
- Green width `gw = clamp( clamp(0.2 / D, 0.11, 0.33) * clamp(0.74 - (D-1)*0.42, 0.4, 0.92) / 0.74 * r, 0.06, 0.33 )`, `r` = random 0.90 to 1.12 (exactly 1 on the first event ever).
  - D 0.55 (easy): about 0.33 (112 px, capped). D 1.0: 0.20 (68 px; measured 68). D 1.3: about 0.128 (43 px). D 1.6: about 0.085 (29 px).
- Green start `g0` = random 0.06 to `0.94 - gw`.
- Gold width `ow` = random 0.048 to 0.068 (16 to 23 px); 0.055 (18.7 px) on the first event ever. **Gold does not change with `D`.**
- Gold start: random in 0.03 to `0.97 - ow`, retried (up to 30 times) until it is **at least 0.10 of the bar clear of the green on either side**. So gold is a separate thin strip with red on both sides, never inside the green.

**The needle's motion** (set at line 4468, moved at line 4470)
- Starts at the left end or the right end, 50 / 50, heading inward.
- Speed `sv = random(0.86, 1.32) * sqrt(D)` bar-widths per second (D 1: 292 to 449 px/s on the 340 px bar; a crossing takes 0.76 to 1.16 s).
- **Bounces** end to end (no wrap). At every turn the speed is multiplied by `sa` = random 1.04 to 1.22 (1.13 on the first event): it gets quicker each time it turns round.
- Six times in ten the pace between turns is even (linear, no easing). **Four times in ten it surges and eases**: speed x `(1 + sp * sin((t - t_start) * sf))`, `sp` = 0.22 to 0.42, `sf` = 3.6 to 6 rad/s.
- Frame step is capped at 0.05 s. Passes are not counted: it runs until the tap or the clock (typically 3 to 5 crossings in the time allowed).

**The clock**: 3.6 s for the needle (mash is 3.1 s), plus 1.2 s if the player has never finished an event (line 4468). Clock at zero = lost (`qteDone(false)`, line 4472). A buzz of 40 ms and an 880 Hz sine blip (0.1 s) mark the moment the inputs open (line 4469).

**What a tap does** (`qteKey`, lines 4431 to 4434; listeners 7069 to 7073; keys 5409)
- **The whole screen is the button**: any touch or mouse press anywhere (except PAUSE and SOUND) counts the instant it lands; Space (and the arrow / WASD keys) on a keyboard. One press only.
- **Judged where the player saw it**: the game keeps the last 40 needle positions with their times; the press is scored at the needle's position at (the press's own timestamp minus 17 ms, one frame of display), interpolated, and the needle is drawn back at that spot so the picture agrees with the call.
- A hair of grace: 0.012 of the bar (4 px) on each edge of each band.
- Inside gold = won, and `QT.gold`. Inside green = won. Anywhere else (red) = lost. No dice after the stop.
- Feedback at the tap: needle turns gold `#ffd23b` / green `#39ff6a` / red `#ff4d2e` and stays where it was judged. Buzz `[20,30,60]` ms for a win, `[40,30,40]` for a miss. Tone 0.12 s at volume .3: gold triangle 990 to 1480 Hz, green triangle 660 to 880 Hz, miss sawtooth 150 to 80 Hz.
- After the tap (`qteDone`, lines 4440 to 4441): the TAP! button goes at once; the panel `#qte` is hidden after 350 ms on a win, 120 ms on a miss (120 ms when a throw is shown next). The play then pays off as any event does.
- Reward (lines 4480 to 4481): a win is +1 bar of Juice (`+0.25`); **gold is +2 bars (`+0.5`)**, the trophy `jump`, and the sub-line reads `PERFECT JUMP · +2 JUICE` when you are the runner. On defense gold also pays 0.5 but the line still reads `+1 JUICE`.

Stills: `ui_needle_phone.jpg`, `ui_needle_wide.jpg`.

---

## PART 2 (Q13). BUILD SHEETS FOR THE MENUS AND UI

## 0. **Shared design tokens: build one theme from these**

**Colors (`:root`, lines 8 to 14 and 26)**
- `--ink #0b0a1a` (page, dark text on bright buttons), `--panel rgba(11,10,26,.78)`, `--chrome #f2f5ff` (near-white), `--dim #9aa3c7` (quiet labels).
- `--volt #ffe53b` (the yellow), `--heat #ff4d2e` (red-orange), `--ice #3ad6ff`, `--turf #3ddc6a`.
- `--navy #10122a`, `--pillhi #fdfdff`, `--pilllo #8e97b0`.
- Used everywhere but not named: outline black `#05060f` (and plain `#000`), light blue `#7fe6ff` / `#58d6ff`, gold `#ffd23b`, orange `#ff9a1e`, soft text `#c9cfe8` / `#aeb6d6` / `#dfe5ff`, deep blues `#141a52` to `#070922`, `#18205e` to `#0c1038`, `#1b1f4a` to `#0b0c22`, `#2b3a9a`, purple `#b98cff`, cream `#f4f1e6`.
- Tier colors (line 207): ruby `#ff4d6d / #8a0f2a`, diamond `#8fe8ff / #2b7fd6`, gold `#ffd23b / #b9770a`, silver `#d9dfee / #7c869e`, bronze `#dd9a5e / #7a4418` (`--tc / --tc2`). Tier by overall (line 3985): 90 ruby, 85 diamond, 80 gold, 75 silver, else bronze. Badge art per tier: lines 396 to 403 (see review 231).

**Fonts** (line 3, 12, 13): `--display` Russo One 400 (embedded, line 6), almost always *italic*; `--hud` Saira Condensed 500 / 700 / 800 (from Google Fonts; fallback Arial Narrow). Body text is Saira; anything shouted is Russo One italic.

**Standard lettering**
- Outline = `-webkit-text-stroke: N px #05060f` with `paint-order: stroke fill` (the stroke is under the fill, so the visible edge is N/2). Usual N: 2 to 3 on labels, 4 to 5 on button words and big numbers.
- Drop = a hard offset shadow, never blurred: `0 2px 0 #000` small, `0 3px 0 #000` headings, `0 4px 0` to `0 6px 0` big.
- Small caps labels: Saira 800, 8.5 to 12 px, letter-spacing .08em to .14em.

**Standard buttons and panels**
- `.cta` (lines 960 to 961, 1048, 812): Russo One (upright, not italic) `clamp(20px, 3vw, 30px)` (20 phone, 30 wide), text `#0b0a1a` on `#ffe53b`, 3 px black border, square corners, padding 10 x 34, **`skewX(-10deg)`**, shadow `0 6px 0 #000`. Hover: white. Press: `skewX(-10deg) translateY(4px)`, shadow `0 2px 0 #000` (touch also `scale(.94)` and brightness 1.3). Keyboard focus: 3 px `#3ad6ff` outline, 3 px off.
- `.cta.alt` (line 962): same but `#f2f5ff` background, `clamp(15px, 2.2vw, 22px)` (15 phone, 22 wide), padding 8 x 26.
- `.tag` (line 837): Saira 700 `clamp(14px, 2vw, 18px)`, letter-spacing .2em, `#9aa3c7`, upper case. `.wkopt` (settings chip, lines 221, 678): a `.tag` with a 1 px `#9aa3c7` border, no fill, padding 6 x 10, `clamp(10px, 2.6vw, 13px)`.
- `.slab` (stat tile, lines 23 to 24): `rgba(11,10,26,.78)`, 2 px border `rgba(242,245,255,.16)`, `skewX(-8deg)` with its contents skewed back, padding 6 x 12. Inside: `.lbl` Saira 700 11 px .14em `#9aa3c7` upper case; `.big` Russo One 26 px `#ffe53b` (20 px at phone width).
- `.ohead` (screen heading, line 356): Russo One italic `clamp(15px, 4vw, 22px)` `#7fe6ff`, .08em, shadow `0 2px 0 #000`. `.ohead.big`: `clamp(28px, 8vw, 48px)` (35 phone, 48 wide) `#ffd23b`, .02em, shadow `0 3px 0 #000`.
- `.overlay` (every full screen, lines 831 to 833): fills the screen, column, centered, gap 14, padding 20 top/bottom and 16 (or the safe area) at the sides, background `radial-gradient(ellipse at 50% 40%, rgba(11,10,26,.55), rgba(11,10,26,.92))` over the live ballpark.
- `.logo .b` (the word FINAL / PAUSED / BULLPEN, line 836): `clamp(30px, 7.4vw, 82px)` (32.6 phone), `#ff4d2e`, shadow `0 5px 0 #000`. Note it has no font-family of its own, so it is drawn in **Saira Condensed 400**, not Russo One.
- `.mcard` / `.mtile` (lines 346 to 353): dark card `rgba(13,16,48,.92)`, no border except a 5 px colored left edge (`#58d6ff` card, `#b98cff` tile), radius 6, shadow `0 3px 0 #000`; title Russo One italic white; sub-line Saira 13 px `#c9cfe8`; state line Saira 700 9.5 to 10.5 px .1em in the edge color. Press: down 2 px, shadow `0 1px 0`. **These belong to the old menu, which is hidden (`.mold{display:none!important}`, line 310); see section 1.**
- Pop-up card (explainers, tutorials, the pitch ask): radius 16, 3 px white border, shadow `0 6px 0 #000` plus a colored glow, vertical two-stop gradient, a full-width green button `linear-gradient(#7dff9c, #1fd153)` with a 4 px black border, radius 14, shadow `0 5px 0 #000`, Russo One italic white with a 4 px `#05060f` stroke.
- Bottom tab bar `.htabs` (lines 338 to 339): see section 1.

**Sound and haptics on menu taps**: none found as a general rule. No click sound is played by menu buttons. The only menu haptics: mode arrows `buzz(8)` (line 7135), moving a hitter in the order `buzz(20)` (7322), picking a signature celebration `buzz(15)` (7312), switching vibration on `buzz(30)` (5457). `buzz` is `navigator.vibrate`, off when `mm_hap` is '0' (line 3735).

---

## 1. **Title / home screen (`#title.home`, markup 1178 to 1262, CSS 306 to 355, code 7121 to 7157)**

- Two states of `#title`: loading (logo, bar, tips: see review 227) and `.home` (the menu), set by `homeUI()` (line 7150) as soon as loading ends. A third class `.set` shows the settings chips (section 3).
- **The old menu is hidden.** `.mold` (the `#mplayer` strip, the PLAY BALL and DAILY CHALLENGE `.mcard`s, the `.mgrid` tiles, `.mfoot`) is `display:none!important` (line 310). Its buttons still exist and do the work: every new control "presses" the old one it stands for (line 7123, 7138 to 7142). Unity should build the carousel below, not the cards.
- Background: `linear-gradient(rgba(8,9,30,.78), rgba(8,9,30,.38) 42%, rgba(8,9,30,.5) 74%, rgba(8,9,30,.9))` over the live park; the HUD is hidden (line 358).
- **One centered column** `#menu`: `min(430px, 92vw)` wide (404.8 on the phone, 430 on wide, x 425 to 855), full height, padding 10 (or the top safe area) / 12 / 0. **The wide layout is the same column, centered; nothing rearranges.**

Top to bottom (phone rects; wide in section 18):
- **Icon row `.htop`** [30, 10, 381, 42]: four round buttons 42 x 42 (gap 8), `#0b0a1a`, 2 px black border, shadow `0 3px 0 #000`, 19 px emoji: `#hset` gear (opens settings), `#htro` trophy (opens the trophy case), `#hinv` gift (BRING A FRIEND screen), `#hday` calendar (starts today's Daily; red dot "1" until it is done). Red count dot: 18 px, `#ff3b6b`, Saira 800 11 px, 1.5 px black border, at right -5 / top -6. Then a spacer, then the **level pill `#hlv`** [288, 10, 123, 42]: radius 21, 2 px `#ffd23b` border, "LV n" Russo One italic 20 px `#ffe53b` + title (ROOKIE...) Saira 800 9.5 px .12em `#c9cfe8`; opens PROFILE.
- **Progress card `.hcard`** [30, 87, 381, 167], 26 px below the icons: `linear-gradient(#18205e, #0c1038)`, 2 px `#58d6ff` border, radius 14, shadow `0 4px 0 #000`, padding 26 / 12 / 9. Tapping it starts the Daily.
  - Crest `.hcrest`: 52 px circle (58 with border) centered on the card's top edge, `radial-gradient(circle at 35% 30%, #ffb14a, #ff6a1a 60%, #b9360a)`, 3 px `#ffe53b` border, letter "C" Russo One italic 27 px white.
  - Left `.hobj`: "DAILY CHALLENGE" Russo One italic 17 px; today's task Saira 11.5 px `#c9cfe8` (two lines max); an 8 px bar (`rgba(0,0,0,.55)`, 1 px `rgba(255,255,255,.25)` border, radius 5, fill `linear-gradient(90deg, #ff9a1e, #ffe53b)`: 0 until done, then `max(34%, stars/3)`); state line Saira 800 9.5 px .1em `#7fe6ff` ("NEW EVERY DAY · ABOUT 90 SECONDS" / "🔥 n DAY STREAK · PLAY TODAY" / "DONE TODAY ★★☆").
  - Right `.hnext` (92 px, a 1 px divider on its left): "NEXT UNLOCK" Saira 800 8.5 px `#9aa3c7`; the next celebration's name Russo One italic 14 px `#ffe53b`; "CELEBRATION · LV n" Saira 800 9 px `#c9cfe8` (or "ALL UNLOCKED" and "n / 149 TROPHIES").
  - XP row `.hxp`: "XP" Russo One italic 13 px `#7fe6ff`; bar 10 px, fill `linear-gradient(90deg, #2b8cff, #7fe6ff)`; a 26 px diamond (a square turned 45 degrees, `#0b0a1a`, 2 px `#7fe6ff` border) holding the next level's number. Under it `.hxpt` "0 / 250 XP TO LEVEL 2" Saira 700 10 px .08em `#9aa3c7`.
  - Levels: `level = floor((sqrt(1 + 8*XP/250) - 1) / 2) + 1`; titles at 1 ROOKIE, 5 PROSPECT, 10 REGULAR, 15 SLUGGER, 20 ALL-STAR, 30 MVP, 40 LEGEND, 50 MOONSHOT (lines 7303 to 7306). XP is `mm_xp`.
- **Mode carousel `.hhero`** [18, 269, 405, 476] (takes all the spare height): a horizontal strip, one mode per full-width slide, snap scrolling, swipe or arrows; it goes round forever (a copy of the last slide before the first and of the first after the last, lines 7129 to 7132).
  - Seven slides (`HSL`, line 7124), each = shield + name: PLAY BALL (the game's logo inside the shield; `#ffe53b` to `#ff9a1e`), DAILY CHALLENGE 📅 (`#58d6ff` to `#2b6cff`), WEEKLY CHALLENGE 🗓️ (`#b98cff` to `#6a3ad8`), HOME RUN DERBY 💥 (`#ff7a5a` to `#d2261a`), THE GAUNTLET 🎯 (`#3ddc6a` to `#17933c`), BATTING PRACTICE 🥎 (`#7fe6ff` to `#3aa0c8`), LUNAR LEAGUE CUP 🏆 (`#9aa3c7` to `#5a607e`, locked).
  - Shield `.hemb` (lines 326 to 327, 413): a six-point shield, `clip-path: polygon(50% 0, 100% 14%, 100% 66%, 50% 100%, 0 66%, 0 14%)`, aspect 1 : 1.05, at most `min(58vw, 250px, 30vh)` (238 x 250 on the phone at [101, 415]; 184 x 193 on wide), filled `linear-gradient(160deg, c1, c2)`, with an inner panel 7 px in, `linear-gradient(#141a52, #070922)`; `drop-shadow(0 5px 0 #000)`. Emoji `min(22vw, 96px, 9vh)` (86 px phone) with `drop-shadow(0 4px 0 rgba(0,0,0,.6))`; the logo is 86% of the shield's width.
  - Name `h3` (lines 328, 414): Russo One italic `clamp(26px, 9.2vw, 42px)` (40.5 phone, 42 wide), line-height .95, white, 2 px black stroke under the fill, shadow `0 4px 0 #000`; two lines allowed (DAILY / CHALLENGE). On the phone the slide is bottom-aligned with `clamp(14px, 3.6vh, 34px)` under the name; from 700 px wide it is centered.
  - Arrows `.hchev` (lines 333 to 335): "❮" "❯" 46 px Russo One, `#ffe53b`, 5 px `#05060f` stroke, `drop-shadow(0 3px 0 #000) drop-shadow(0 0 8px rgba(255,229,59,.55))`, hit box 46 x 70 at the column's left and right edges, kept level with the shield's middle by code (line 7143). They pulse: 0.9 s ease-in-out loop, sliding 8 px outward and back, opacity .7 to 1. Tap = one mode along, `buzz(8)`.
- **PLAY button `.hplay`** [118, 760, 203, 58] (line 329): Russo One italic `clamp(26px, 8vw, 34px)` (34), `#0b0a1a` on `linear-gradient(#ffe53b, #ff9a1e)`, 3 px black border, shadow `0 5px 0 #000`, padding 10 / 54 / 8; shape = a stretched hexagon (`clip-path: polygon(7% 0, 93% 0, 100% 50%, 93% 100%, 7% 100%, 0 50%)`, radius 12). Press: down 2 px.
  - On PLAY BALL only (`.fire`): a plain rounded rectangle (radius 16, no clip) that burns: `hpfire .42s ease-in-out infinite alternate`, the shadow going from `0 -4px 12px 3px rgba(255,170,40,.9), 0 -12px 24px 8px rgba(255,70,10,.55)` to `0 -8px 18px 7px rgba(255,220,80,1), 0 -22px 38px 14px rgba(255,80,10,.8)` (always plus `0 5px 0 #000`).
  - Locked mode: reads SOON, `#5a607e` with `#c9cfe8` text, does nothing.
  - What PLAY does (line 7139): presses the old button for the mode shown: PLAY BALL = `startGame()` then `newGame()`; DAILY = `dailyStart()`; WEEKLY = `modeStart('weekly')`; DERBY = the hitter picker (section 10); GAUNTLET = `shotStart()`; BATTING PRACTICE = `modeStart('bp')`.
- **Caption pill `.hcap`** [105, 835, 231, 24]: `#f2f5ff`, radius 14, padding 5 x 14, Saira 800 11.5 px .04em `#0b0a1a`. Text per mode (line 7144): "Three innings against the Krakens"; the Daily's state; the Weekly's "HITTER vs PITCHER · THREE OUTS" (or "· BEST n"); the Derby's "YOUR BEST: n" or "TEN OUTS · SWING BIG"; the Gauntlet's "YOUR BEST: n" or "HIT THE TARGET FIELD"; "No outs, no score: find your swing"; "Coming soon".
- **Dots `.hdots`**: seven 9 px dots, gap 7, `rgba(242,245,255,.35)`; the current one `#58d6ff` with glow `0 0 8px #58d6ff`. Tap a dot to jump there.
- **Tab bar `.htabs`** [18, 902, 405, 54.5], full width of the column, pinned to the bottom (plus the bottom safe area): `linear-gradient(#141a52, #070922)`, 2 px `#2b3a9a` top border. Five equal tabs (81 x 48.5): a 20 px emoji over a Saira 800 9.5 px .1em label, `#aeb6d6`: 🧢 MY SQUAD, 🏆 TROPHIES, ⚾ HOME, 👤 PROFILE, ⚙ SETTINGS. Current tab: `#7fe6ff`, `linear-gradient(#22308f, #101653)`, a 3 px `#58d6ff` line inset along its top. HOME is always the lit one here.
- `#tip` (lines 858, 860; TIPS line 3736; rotation line 3753) and `#bld` and `#best` are **hidden on the home screen** (line 342); they show only while loading. Tip box: `min(340px, 86vw)`, min-height 92, `rgba(8,9,26,.72)`, 1 px `rgba(242,245,255,.25)` border, radius 10; heading "TIPS: AIM" Russo One italic 17 px `#ffe53b`; body Saira 15 px; a new tip every 4.5 s. `#bld`: 10 px, .14em, `rgba(242,245,255,.45)`.
- On screens under 640 px tall (line 340): the card's top padding drops to 22, the task line is hidden, the shield is `min(46vw, 24vh)`, the name `clamp(24px, 8vw, 34px)`.
- Stills: `ui_home_phone.jpg`, `ui_home_wide.jpg`, `ui_home2_phone.jpg` (the Daily slide; PLAY in its hexagon shape).

## 2. **Pause menu (`#pause`, markup 1311 to 1337, code 5464 to 5482, 5619 to 5625)**

- An `.overlay` (section 0). Opened by the PAUSE button, Esc or P; only while a game is on (`inPlay`, line 5463). It suspends the audio (`AC.suspend()`), hides the event controls (line 234) and the pitching layer, and puts focus on RESUME.
- Column, centered, gap 14. Phone: word PAUSED at y 280 (`.logo .b`, 32.6 px, `#ff4d2e`, Saira), then the buttons from y 325.
- Buttons, in order (`.cta` yellow for RESUME, `.cta.alt` white for the rest; phone heights 51 and 40):
  - RESUME: closes the menu.
  - CHANGE PITCHER (`#pchg`): shown only while you are pitching (`S.state==='pduel'`); opens the BULLPEN screen (`#pstaff`, CSS 922 to 924).
  - SKIP TO PITCHING (`#pdtest`) and TEST SCENES (`#tscbtn`): playtest only; hidden in a mode, a Daily, or a release build (line 5464).
  - SETTINGS (`#psetbtn`): swaps the list for the settings rows (section 3).
  - RESTART GAME (reads START OVER in a mode or a Daily): restarts what you were playing (line 5624).
  - QUIT TO MAIN MENU: `toMenu()` (line 5470).
- Foot line `.tag` "Esc or P to resume" (Saira 700 14 px, .2em, `#9aa3c7`).
- No sound or buzz on any of these.
- Stills: `ui_pause_phone.jpg`, `ui_pause_wide.jpg` (staged right after PLAY BALL, so a walk-up card shows behind it).

## 3. **Settings: two places, the same switches**

**From the home screen** (`#opts`, markup 1244 to 1258, CSS 221, 677 to 678, 343; opened by `#mset` = the gear or the SETTINGS tab, line 7346): the menu column is replaced by a wrapped row of small outlined chips (`.wkopt`, Saira 700 11.4 px on the phone, .2em, `#9aa3c7`, 1 px border, 26 px tall, gaps 8 x 10, max width `min(820px, 96vw)`), pinned to the **top** of the screen, then a yellow BACK (`#setback`). Lower-case wording. Still: `ui_settings_phone.jpg` / `_wide.jpg`.

**From the pause menu** (`#pset`, markup 1320 to 1335, line 5480): a column of white `.cta.alt` buttons in capitals, yellow BACK at the foot. Still: `ui_pause_settings_phone.jpg` / `_wide.jpg`.

Every row is a tap-to-cycle button whose label shows the current value. Saved in `localStorage`:

| Row (home wording / pause wording) | Values | Saved key | Code |
|---|---|---|---|
| Walk-ups: on / off (faster pace) — tap to change (home only) | on, off | `mm_walk2` '1' / '0' | 5458, 4085 |
| Aim sensitivity: n / 6 / AIM SENSITIVITY | 1, 1.3, 1.6, 2, 2.5, 3.1 (default the third) | `mm_sens` on touch, `mm_msens` with a mouse (index 0 to 5) | 5373 to 5375 |
| Ring marker / RING MARKER | none, dot, crosshair, ring (default crosshair on touch, none otherwise) | `mm_mark2` 0 to 3 | 3313 to 3314, 5454 |
| Show speed: on / off — tap to change / SHOW SPEED | the frame-rate read-out | `mm_fps` | 7023 |
| Bat rings: shown / hidden / BAT RINGS | hiding them turns the marker to "dot" if it was "none" | `mm_rings` '1' shown / '0' hidden | 5453 |
| Difficulty / DIFFICULTY | ROOKIE, PRO, ALL-STAR, LEGEND, MOONSHOT, GALACTIC, INTERGALACTIC | `mm_diff` 0 to 6 | 4690, 5452 |
| Sound: low / medium / full / off (home), SOUND (pause) | cycles low, medium, full, off | `mm_vol` 0 to 2 and `mm_mute` | 3455 to 3460 |
| Organ / ORGAN | on, off | `mm_organ` '1' / '0' | 5457 |
| Vibration / VIBRATION | on, off (a 30 ms buzz when switched on) | `mm_hap` '1' / '0' | 5457 |
| Achievements: n / 149 (home only) | opens the trophy case | | 5455 |
| Reset all progress (home only; red chip: border `#ff5a4a`, text `#ffb1a8`) | first tap: "Tap again to erase everything" for 4 s; second tap within 4 s removes every `mm_` key and reloads | all `mm_*` | 7345 |
| CAMERA: name (pause only) | CLASSIC, STRIKE ZONE (default), OFF-CENTER, HIGH, FAR | `mm_cam2` 0 to 4 | 6830 to 6844, 5623 |
| HOW TO PLAY (pause only) | closes the menu and runs the batting guide from step 1 | | 5622 |
| HOW TO PITCH (pause only) | runs the pitching guide (skips to the mound first if you are batting) | | 5482 |
| FIELD SHADOWS (pause only) | on, off | `mm_shadows` | 7052, 7075 |
| PITCHING: METER / TWO-TAP (`#pstyle2`) | **hidden** (`display:none`), still wired | `mm_pstyle` | 5481 |

Also on the settings view at home: the credit line "Moonshot Mayhem · work in progress · progress is saved on this device only" (10 px, `#9aa3c7`). `#godiag` is an empty diagnostics line.

## 4. **MY SQUAD (`#squad`, markup 1270 to 1276, CSS 364 to 393, code 7313 to 7336)**

- Full screen, its own background `linear-gradient(#0a1030, #070922)` (not the dimmed park), column from the top, gap 6, top padding 8. Opened by the MY SQUAD tab (`squadOpen`, line 7326).
- **Header `.sqhead`** [86, 8, 268, 36]: the team pill `#sqteam` (a small "OVR" Saira 800 10 px `#9aa3c7` + the team's average overall, Russo One italic 22 px white; `#0b0a1a`, 2 px border in the tier color, radius 18, padding 5 x 12) then "MY SQUAD" Russo One italic `clamp(24px, 7.4vw, 34px)` (32.6), shadow `0 3px 0 #000`.
- **Tabs `.sqtabs`** [16, 50, 409, 36]: one capsule `min(440px, 92vw)`, `#05060f`, 2 px `#1b2460` border, radius 22; two halves BATTERS (`#sqtb`) / PITCHERS (`#sqtp`), Russo One italic 16 px `#aeb6d6`; the current one `linear-gradient(#2a3470, #141a44)`, `#7fe6ff`, radius 20, an inset 2 px `#3a4690` ring.
- **The field `#sqlist`** [0, 92, 440, 803] (takes the spare height; `min(520px, 100vw)` wide): an SVG drawing stretched to fit (`viewBox 0 0 100 130`, line 7330): night sky `#0a0f2c`, an outfield-wall arc (orange `#ff7a1a` line 1.6, blue `#2b3a9a` band 5 at .7), ground gradient `#1a2260` / `#3b4057` / `#2a2e42`, white foul lines, gray infield `#666b84` and diamond `#4a4f66`, mound and plate ovals.
- **BATTERS**: each hitter's card stands at his position, centered on these points (% of the field box, line 7329): CF 50,14 · LF 15,20 · RF 85,20 · SS 35,38 · 2B 62,38 · 3B 14,46.5 · 1B 86,46.5 · DH 14,71 · C 50,69.5. (The pitcher is not on the field; he is in the bullpen row.)
  - Card button `.sqc` (lines 381 to 389, 401 to 403): `20.5%` of the field's width, max 104 (90 x 140 on the phone). From the top: position tag `.ps` (cream `#f4f1e6` capsule, 1.5 px `#05060f` border, Russo One italic 10 to 13 px dark); then the card `.cd`: aspect 5 : 6.6 (90 x 118), 2.5 px cream border, radius 5, `linear-gradient(160deg, tier dark, #0b0c22 72%)`, shadow `0 3px 0 rgba(0,0,0,.75)`, the portrait filling it (or his number, Russo One italic, if there is no portrait), a name bar across the bottom (`linear-gradient(90deg, tier dark, #0b0c22)`, 1.5 px tier-color top line, Russo One italic `clamp(8.5px, 2.6vw, 12px)` white, one line, ellipsis).
  - Batting-order chip `u` at the card's top-left corner (-6, -7): 19 px circle, `radial-gradient(circle at 40% 30%, #ffd23b, #ff6a1a)`, 1.5 px dark border, Russo One italic 11 px white.
  - Overall `.ov` at the top-right corner (-9, -11): 34 x 34, the tier badge picture with the number on it, Russo One italic 14 px white with a 3.5 px `#05060f` stroke (review 231).
  - **Bullpen row `.sqbench`** along the bottom of the field: a fade `linear-gradient(rgba(7,9,34,0), rgba(7,9,34,.92) 30%)`, a cream "Bullpen" capsule (Russo One italic 12 px), then all 15 pitchers as tiny cards (17% wide, max 74; on the phone only about 20 px each, so mostly just the overall badges show).
- **PITCHERS** (`.sqpit`, line 392): a scrolling grid, three columns, gaps 22 x 14, padding 12 x 10, the same card (max 120 wide: 120 x 157) with R or L in the corner chip and "P" tags; your starter has a yellow border and ring (`.cur`: `#ffe53b` border, `0 0 0 2px #ffe53b`).
- **Tap a card = his full baseball card** (`#bcard`, CSS 418 to 427, code 7319 to 7323): a layer over everything (z 62, `rgba(5,6,20,.94)`).
  - Card `#bcin`: `min(300px, 78vw)` wide, aspect 5 : 7 (300 x 420), radius 14, a 9 px foil frame `linear-gradient(150deg, #fff, tier 22%, tier dark 78%, #fff)`, shadows `0 8px 0 #000, 0 0 34px tier`.
  - Inside (radius 8, `#0b0c22`, 2 px dark border), top to bottom: team strip (orange `#ff7a1a`, Saira 800 10 px .12em dark: "TRANQUILITY COMETS" left, "BATS 1ST" right); the picture (fills the spare height; `radial-gradient(circle at 50% 30%, #2b3a9a, #070922 75%)`; position disc top-left 40 px, `#0b0a1a`, 2 px tier border, Russo One italic 16; overall badge top-right 64 x 64, 26 px number, 5 px stroke); name bar (Russo One italic 25 px + "#27 · BATS RIGHT" Saira 800 9 px .12em `#dfe5ff`; `linear-gradient(90deg, tier dark, #0b0c22)`, 2 px tier top line); three ratings (letter grade Russo One italic 21 px over POWER / CONTACT / SPEED Saira 800 8.5 px `#9aa3c7`); the perks (Saira 700 9.5 px `#c9cfe8`, names in `#ffd23b` with a star).
  - A pitcher's card: "#n" on the strip, "P" disc, "PITCHER · THROWS RIGHT", one number per pitch with its short name, his perk and description.
  - Buttons under it (`.cta` at 15 px, padding 9 x 14): ◀ BAT EARLIER / BAT LATER ▶ (swap him with his neighbor in the order; saved as `mm_order`, a list of names; `buzz(20)`; trophy `skipper`), or for a pitcher YOUR STARTER / MAKE HIM YOUR STARTER; then a yellow CLOSE.
- **Foot tabs** `.htabs.sqt` (`min(520px, 100vw)`): two tabs, 🃏 SQUAD (lit) and ⚾ HOME (back to the menu).
- Stills: `ui_squad_phone.jpg`, `ui_squad_pitchers_phone.jpg`, `ui_squad_card_phone.jpg` and the three `_wide`. Older stills in the repo: `port/look/phone_screen_11_squad_batters.jpg`, `phone_screen_12_squad_pitchers.jpg`.

## 5. **PROFILE (`#prof`, markup 1288 to 1296, CSS 434 to 436, code 7337 to 7343)**

- An `.overlay`, centered column, gap 14. Opened by the PROFILE tab or the level pill (`profOpen`).
- Heading "PROFILE" (`.ohead.big`).
- Name row `#pfname`: label "NAME" (Saira 700 12 px .12em `#9aa3c7`) + a text box `#pfin` `min(240px, 60vw)` wide (268 x 46 with padding): Russo One italic 22 px `#ffe53b`, centered, upper case, `#0d1030`, 2 px `#58d6ff` border, radius 10; 12 characters at most; letters, digits, space, `_ . -` only; default ROOKIE; saved as `mm_name` when the screen closes (a real name earns the trophy `named`).
- Level block `#pfteam` (`min(300px, 80vw)`): "LEVEL 1 · ROOKIE" Saira 700 12 px .14em `#7fe6ff`; a 6 px bar (`rgba(242,245,255,.18)`, fill `#7fe6ff`, radius 3); "250 XP TO LEVEL 2" 10 px `#9aa3c7`.
- The week `#pfweek`: seven cells (min 34 wide, 40 x 34 measured, gap 6), oldest left, today right: the day's letter (Saira 700 10 px `#dfe5ff`) over that day's Daily result (stars, a tick, or a dot); cell `rgba(8,9,26,.7)`, 1 px `rgba(242,245,255,.2)` border, radius 8; a played day is gold (`#ffd23b` text and border); today has a `0 0 0 2px rgba(127,230,255,.5)` ring.
- Stats `#pfstats`: twelve `.slab` tiles, wrapped, three across on the phone (128 x 59 each, gap 10), max width `min(560px, 94vw)`: GAMES, RUNS, HITS, HOMERS, LONGEST (ft), BEST GAME (runs), WINS, DAILY STREAK, BEST STREAK, DAILIES PLAYED, DERBY BEST, GAUNTLET BEST. Lifetime numbers are `mm_stats` (JSON: g, runs, hits, hrs, longest, w), `mm_best`, the streak (`mm_streak1`), `mm_derbyp`, `mm_shot`.
- Buttons: ACHIEVEMENTS: n / 149 (white; opens the trophy case), CELEBRATIONS (white; a three-column grid of buttons `#cellist`, CSS line 430: tap one to make it your signature for the first homer of every game, saved `mm_sig`, `buzz(15)`; locked ones at half opacity), BACK (yellow).
- Stills: `ui_profile_phone.jpg`, `ui_profile_wide.jpg`, `ui_celebrations_phone.jpg`.

## 6. **TROPHIES (`#bdgs`)**

Already written up: `port/SHOW_BUILD_SHEETS.md` section 12 (the plate, the callout and the trophy case) and review 231 (the badge look). The screen is built on first use by `bdgOpen` (line 5295); CSS lines 693 to 694 and on. Still: `ui_trophies_phone.jpg`.

## 7. **FINAL / game over (`#over`, markup 1297 to 1303, CSS 973 to 978, 1051 to 1052, 1066 to 1068, code `endGame` 5304 to 5312, `gameRating` 4633 to 4635)**

- An `.overlay`, centered column, gap 14. Top to bottom on the phone:
  - "FINAL" (`.logo .b`: 32.6 px, `#ff4d2e`, shadow `0 5px 0 #000`, Saira) at y 214.
  - Result `#rating .res`: "COMETS WIN!" yellow `#ffe53b` / "KRAKENS WIN" red `#ff4d2e` / "TIE GAME" `#f2f5ff`; Russo One italic `clamp(26px, 7vw, 48px)` (30.8 phone, 48 wide), 1.5 px black stroke, shadow `0 4px 0 #000`. Under it "COMETS 7 · KRAKENS 3" Saira 800 13 px .14em `#f2f5ff`, shadow `0 2px 0 #000`.
  - The grade `.gr`: one letter, Russo One italic `clamp(64px, 16vw, 120px)` (70.4 phone, 120 wide), `#ffe53b`, 2 px black stroke, shadow `0 6px 0 #000, 0 0 40px rgba(255,229,59,.6)`, **tilted -4 degrees**.
  - Stars `.st`: five, `clamp(22px, 6vw, 34px)` (26.4), .12em, earned ones `#ffe53b`, the rest `rgba(242,245,255,.25)`, shadow `0 2px 0 #000`.
  - Title `.ti`: Russo One italic `clamp(18px, 4.6vw, 28px)` (20.2) `#f2f5ff`.
  - Goal line `.gl`: "n pts to NEXT TITLE" or "Top rating": Saira 800 14 px .1em upper case `#9aa3c7`.
  - XP line `.gl.xp`: `#7fe6ff`: "+220 XP" and, on a level-up, " · LEVEL UP! NOW LEVEL n TITLE · NEW CELEBRATION: NAME" (`xpLine`, line 7307). XP for a game = 50 + 10 per run + 100 for a win.
  - Six `.slab` tiles `#final` (three across, 128 x 59): RUNS, HITS, HOMERS, LONGEST (ft or a dash), BEST STREAK, BEST GAME.
  - RUN IT BACK (`#again`, yellow `.cta`): a new game at once. MAIN MENU (`#overmenu`, white): `toMenu()`.
- The rating (line 4633): points = runs x 10 + hits x 4 + homers x 8 + (longest 450 ft or more: 10; 400 or more: 5) + best streak x 2 + 15 if the game's goal was met. D BENCH WARMER from 0 (1 star), C ROOKIE from 20, B EVERYDAY STARTER from 45, A ALL-STAR from 75, S MOONSHOT LEGEND from 110 (5 stars).
- No motion: the screen simply appears. PAUSE and SOUND are hidden; the scoreboard in the park reads FINAL and the score. No sound or buzz of its own.
- A Daily does not use this screen (line 5304); the modes use section 8.
- Stills: `ui_final_phone.jpg`, `ui_final_wide.jpg`.

## 8. **Daily result and the mode end screens (`#dres`, markup 1263 to 1268, CSS 360 to 363, 977)**

One screen serves the Daily, the Weekly, the Derby and the Gauntlet. An `.overlay`, centered column:
- `#drtitle` (`.ohead`, 17.6 px `#7fe6ff`): DAILY CHALLENGE / WEEKLY CHALLENGE / HOME RUN DERBY / THE GAUNTLET.
- `#drhead`: Russo One italic `clamp(30px, 9vw, 60px)` (39.6 phone, 60 wide), `#ffe53b`, **5 px `#05060f` stroke**, shadow `0 4px 0 #05060f`; gray `#c9cfe8` when it went badly (`.l`).
- `#drstars`: three stars `clamp(34px, 10vw, 56px)` (44), .08em, `#ffd23b`, unearned `rgba(242,245,255,.22)`, shadow `0 3px 0 #000` (Daily only; empty for the modes).
- `#drtext`: Saira 14 px, line 1.35, `#dfe5ff`, max `min(420px, 88vw)`.
- `#drstreak`: Russo One italic `clamp(17px, 4.6vw, 24px)` (20.2) `#ff9a1e`; its second line `small` Saira 700 12 px .06em `#7fe6ff`.
- `#drach` (only when trophies were earned): a gold-edged capsule, `linear-gradient(#2a2208, #0e0b02)`, 2 px `#ffd23b` border, radius 14, padding 8 x 14; "ACHIEVEMENT(S) UNLOCKED" Saira 10 px .16em `#ffd23b`, then the names joined by " · " in white 12 px.
- `#drxp`: Saira 800 13 px .1em `#7fe6ff` (the same `xpLine` wording as FINAL).
- `#dragain` (yellow) and `#drmenu` MAIN MENU (white).

What each fills in:
- **Daily** (`dailyEnd`, lines 7163 to 7169): head NAILED IT! or NOT TODAY; stars: 1 for meeting the goal, +1 and +1 by the day's kind (batting: done by the first hitter; a homer or two runs. Pitching: a strikeout; a perfect release); text = the day's task; "🔥 n-DAY STREAK" with a line from: YOUR OLD STREAK ENDED · A NEW ONE STARTS TODAY / A FREEZE SAVED YOUR STREAK / 7 DAYS: YOU EARNED A STREAK FREEZE / SHOWING UP COUNTS · COME BACK TOMORROW / THE STREAK COUNTS FOR SHOWING UP · TRY AGAIN FOR STARS (+ " · FREEZES HELD: n"); XP 100 + 50 per star the first time that day, 20 on a replay (`mm_dxp`); button PLAY AGAIN at three stars, else TRY AGAIN. On a win: a cheer and `buzz([30,40,60])`. Shown 1.1 s after the result is known, once the play in progress has finished (line 7162).
- **Derby** (`modeEnd`, lines 7203 to 7208): head = the score (feet + bonuses); text "6 homers · 2,630 ft of distance · 400 in bonuses from 1 target · longest 471 ft" (or "Ten up, ten down. The fences are not going anywhere."); "NEW BEST!" + "YOUR OLD MARK IS GONE · MOST HOMERS: n" or "BEST: n" + "BEAT n TO SET A NEW MARK · MOST HOMERS: n"; XP 20 per homer; button SWING AGAIN (same hitter); cheer and buzz if he homered at all. Saved: `mm_derbyp`, `mm_derby`, `mm_derbybi`.
- **Gauntlet** (lines 7202 to 7203): head = the total; "Reached round n · n targets hit"; "NEW BEST!" / "BEST: n" + "YOUR OLD MARK IS GONE" / "FILL THE METER IN TEN PITCHES TO MOVE ON"; XP total / 40; GO AGAIN. Saved `mm_shot`.
- **Weekly** (lines 7201 to 7202): head = the score; "n hits · n homers · reached TIER"; "NEW BEST THIS WEEK!" / "BEST THIS WEEK: n" + "A NEW HITTER AND PITCHER EVERY FRIDAY"; XP score / 25 up to 600; GO AGAIN. Saved `mm_week`.
- The modes' end screen comes 1.2 s after the last out, once the play has finished (line 7200).
- Stills: `ui_daily_end_phone.jpg`, `ui_derby_end_phone.jpg` and `_wide`.

## 9. **(Running line in a mode: `#dgoal`, CSS 437, 359)**

Pointer only: a capsule at `top: clamp(178px, 25vh, 214px)`, centered: Russo One italic `clamp(12px, 3.4vw, 15px)` `#ffe53b` on `rgba(8,9,26,.8)`, 2 px `#58d6ff` border, radius 14, padding 4 x 12. Text from `modeHud` (line 7199): "DERBY: n PTS · n HR · OUTS n/10 · LV n", "PRACTICE: n HITS IN n · n HR · LONG n FT", "WEEKLY: n · x1.5 · OUTS n/3 · TIER", "DAILY: GOAL".

## 10. **Derby hitter picker (`#dpick`, markup 1283 to 1287, CSS 432, code 7174, 7278)**

- An `.overlay`, centered: heading "PICK YOUR HITTER" (`.ohead.big`), a grid `#dplist` (three columns, gap 8, `min(560px, 94vw)`: 414 wide on the phone, each button 133 x 70), then a white BACK (to the menu).
- Button: `rgba(13,16,48,.92)`, radius 6, shadow `0 3px 0 #000`, a **4 px bottom edge** `#b98cff` (gold `#ffd23b` for the hitter picked last time); name Russo One italic `clamp(14px, 4vw, 19px)` (17.6) white; under it Saira 700 9.5 px .06em in the edge color: "PWR C+ · CON B+" (+ " · BATS L").
- Tap = start the derby with him (`modeStart('derby', i)`).
- Stills: `ui_derby_pick_phone.jpg`, `_wide`.

## 11. **The ask between halves (`#pdask`, markup 1105, CSS 539 to 542, code `pdAsk` 1731 to 1732, called at 5115)**

- Shown when your half ends and the pitching half can run (`pdCan()`); the game state is `pask` and waits. **It has no timer: it stays until answered.**
- A card dead center of the HUD (not an overlay; the field shows behind): `min(520px, 92vw)` (405 inside on the phone; [-3, 379, 447, 199] with its padding), padding 18 / 18 / 16, radius 16, `linear-gradient(#1b2a8c, #0b1040)`, 3 px white border, shadow `0 6px 0 #000`, Russo One italic.
- Heading "CHANGE SIDES?" `clamp(18px, 4.8vw, 26px)` (21), shadow `0 2px 0 #000`, 14 px under it.
- Two buttons **stacked** (gap 12), full width, 53 px tall on the phone: `clamp(16px, 4.4vw, 24px)` (19.4) white with a 4 px `#05060f` stroke, padding 14 / 8 / 11, radius 14, 4 px black border, shadow `0 5px 0 #000`:
  - LET ME PITCH (`#pdyes`): `linear-gradient(#ff7a5a, #d2261a)` (red). Starts your pitching half (`pdStart`).
  - KEEP HITTING (`#pdno`): `linear-gradient(#3ddc6a, #17933c)` (green). The Krakens' half is rolled (`cpuInning`) and you bat again after 0.05 s.
- They answer on press (pointer down), not release. Keys: Enter / Space / P = pitch; S / Esc = keep hitting (line 5406).
- No sound or buzz.
- Stills: `ui_pdask_phone.jpg`, `_wide` (an achievement plate from the staging shows above it; not part of the ask).

## 12. **HOW TO PLAY: the batting guide (`#tut`, markup 1137 to 1155, CSS 862 to 907 and 947 to 956, code 3755 to 3815 and `tutClose` / the tap handler after it)**

- A layer over the live HUD (z 30), Russo One italic white with `0 2px 0 #000`. Everything is dimmed by the spotlight itself: `.spot` has a 4 px `#ffe53b` border and the shadow `0 0 0 200vmax rgba(6,7,20,.8), 0 0 24px 4px #ffe53b`, so it is a lit hole in a dark sheet. It breathes (`jring 1s ease-in-out infinite`: scale 1 to 1.1 and back) except on steps 2 to 4.
- Seven steps (`TUT_N`), one tap anywhere = next; the last tap closes it. Classes `s1` to `s7` on `#tut` choose the spotlight and caption; `j` and `o` are two one-step pointers (below).
- Always on screen (phone):
  - NEXT pill `#tutgo` at top 186, centered: "NEXT ▶  1/7" (the last step: "GOT IT — PLAY ▶"), 20 px, `#0b0a1a` on `#ffe53b`, 3 px black border, radius 28, padding 12 x 28, shadow `0 4px 0 #000`.
  - "Skip ▶▶" `#tutskip` at left 12, top 96: Saira 800 16 px .1em upper case, `#04140a` on green `#3ddc6a`, 2 px black border, radius 22, padding 11 x 20, shadow `0 3px 0 #000`. Closes the guide.
  - "Don't show tutorials again" `#tutoff` at left 12, top 146: Saira 800 12 px, `#f2f5ff`, 1 px `rgba(242,245,255,.45)` border, `rgba(8,9,26,.6)`, radius 22, padding 7 x 14. Saves `mm_tutoff` and closes.
- Captions (`.tz`): 18 px, line 1.15; the heading line `b` 23 px `#ffe53b`; the small print `small` Saira 600 14 px `#f2f5ff`.
- The steps:
  1. **LEFT THUMB: AIM** "Push the stick and the bat ring moves with it". The title HOW TO PLAY slams in at top 256 (`clamp(30px, 10.5vw, 56px)`, `#ffe53b`, 2 px stroke, shadow `0 6px 0 #000, 0 0 40px rgba(255,229,59,.55)`, tilted -3 degrees; `htpin .5s cubic-bezier(.2,1.5,.3,1)`: from scale 2.2 and clear to scale 1). Two highlights: the strike zone (rounded 18, 44 px of margin) and a ring round the AIM stick (`.spot2`). The stick moves by itself and the bat ring follows (`tutAnim`, line 3791).
  2. **RED = POWER · GREEN = CONTACT** "Each swing has its own contact zone" + small print. Spotlight on the zone. Labels "CONTACT ZONE ▼" (green `#3ddc6a`) and "POWER ZONE ▼" (red `#ff6a4a`) sit 46 px above the two buttons, arrows bobbing 5 px each second; the buttons light in turn on a 4.4 s loop (POWER 12 to 44%, CONTACT 54 to 92%: scale 1.1 and a colored glow; dim to .4 otherwise).
  3. **YELLOW RING = TIMING** "It shrinks onto a white circle the size of the ball" + small print. In the spotlight a ring shrinks from 6x to 1x over 0.48 s of a 1 s loop and turns green `#39ff6a` with a glow at 50%. Under the zone a small timing bar (270 wide, EARLY / LATE, a marker running to the middle and turning green) and "PERFECT!" popping in (20 px `#39ff6a`).
  4. **RIGHT THUMB: SWING** "Tap a button the moment the ring turns green" + "CONTACT is easier and hits line drives. POWER is harder and hits moonshots." Spotlight: one rounded box (radius 80) round both swing buttons.
  5. **JUICE: MONSTER SWING** "Tap JUICE and POWER catches fire. Costs one quarter" + small print. Ring round the JUICE button.
  6. **SAVE YOUR JUICE = OVERDRIVE** (caption at top 250). Spotlight on the Juice meter, which fills a quarter at a time and catches fire on a 3.4 s loop (line 3796).
  7. **OVERDRIVE: TAP TO UNLEASH** "A full bar turns JUICE into this button" + small print. Ring round the button; the button is "pressed", both swing buttons and the screen edge catch blue fire, on the same 3.4 s loop.
- One-step pointers: `j` **YOUR JUICE IS FULL** "Tap JUICE, then swing for a monster hit" (the first time the meter fills; `mm_jtut`), `o` **OVERDRIVE READY!** "Tap the blue OVERDRIVE button when you want it" (the first time Overdrive is live; `mm_otut`).
- When it shows: before the first pitch for a player who has not seen it (`mm_tut`), on touch devices only; in playtest builds on every launch (`TUT_EVERY_LAUNCH`, line 3755). HOW TO PLAY in the pause settings replays it. The game holds while it is up (`tutHold`); after it closes taps are ignored for 0.4 s.
- No sound; no buzz.
- Stills: `ui_tut1_phone.jpg` to `ui_tut7_phone.jpg` and `_wide`.

## 13. **HOW TO PITCH: the pitching guide (`#ptut`, `#ptspot`; markup 1104; CSS 528 to 537, 635; code 1667 to 1730)**

Two forms exist in the code.

**The hands-on guide (what runs today on every device, `PW = true`, line 1651; steps `GTF`, line 1683; `gtShow` 1689)**
- The screen is blacked out (`rgba(6,7,20,.82)`) except one rounded window, outlined 4 px `#ffe53b` with a `0 0 24px 4px` yellow glow. The window is the strike zone (radius 16); on step 1 it is one panel round the zone and the pitch wheel together (radius 30; phone [6, 605, 354, 223]).
- No card: bare lettering at top 150, 12 px from each side, centered: heading Russo One italic 25 px `#ffe53b` (shadow `0 3px 0 #000`), line 18 px white (shadow `0 2px 0 #000`), small print Saira 600 14 px.
- Bottom right: "1/3 · TAP FOR NEXT ▶" (13 px, .12em, white at .8). Bottom left: "Skip ▶▶" (16 px, white at .8, no box).
- Every touch anywhere is NEXT (ignored for the first 0.45 s of a step); the lit control is undimmed, the rest are at 60% brightness.
- Three steps: (1) **PICK YOUR PITCH** "Right thumb: tap one on the wheel" / "Each one moves differently. The red line shows how." (2) **AIM WITH THE LEFT STICK** "Hold it and the ball goes where you hold it". (3) **PITCH, THEN TAP ON THE RING** "PITCH starts the ring" / "Tap again as it meets the white circle." (With a mouse: "PICK YOUR PITCH (1-4)", "AIM WITH THE MOUSE", "Click or Space starts the ring".)
- Saved as `mm_ptut3` when finished or skipped.

**The older card form** (still in the code, CSS 528, 536 to 537; text `PTUT`, lines 1667 to 1670): a teal card `min(500px, 92vw)`, `linear-gradient(#0f5a66, #06242c)`, 3 px white border, radius 16, shadow `0 6px 0 #000, 0 0 26px 4px rgba(58,214,255,.55)`; "HOW TO PITCH · 1 OF 4" (Saira 800 11 px `#7fe6ff`), a heading (Russo One italic `clamp(20px, 5.6vw, 28px)` `#ffe53b`), body Saira 700 15 px with key words in yellow, and two buttons: Skip (gray `linear-gradient(#5a6078, #2a2e40)`) and NEXT / PLAY BALL (green). A yellow spotlight box (3 px `#ffe53b`, radius 14, everything else dimmed `rgba(3,4,14,.66)`) frames the control being explained; the card sits in whichever half the spotlight is not in. Four steps: LEFT THUMB: HOLD TO AIM · THE STRIKE ZONE · PICK · AIM · TAP · TAP · JUICE, OVERDRIVE, DRILL. Not reached while `PW` is true.

- Still: `ui_ptut_phone.jpg`, `_wide` (the hands-on form, step 1).

## 14. **Explainer cards (`#podx`, markup 1103, CSS 525 to 526, code `infoOnce` 4513 to 4520, `podxClose` 4521)**

- One card, reused. `min(540px, 92vw)` wide (405 inside on the phone), dead center, z 70, padding 18 / 20 / 16, radius 16, 3 px white border, Saira 700 15 px, line 1.35, white.
- Colors by kind: default (red) `linear-gradient(#5a0d08, #1c0403)`, glow `0 0 30px 6px rgba(255,60,30,.6)`, heading `#ff8a5a`; `.blue` `linear-gradient(#0b3a8a, #04102a)`, glow `rgba(58,170,255,.7)`, heading `#8fe8ff`; `.purple` `linear-gradient(#4a0d6a, #12021c)`, glow `rgba(190,90,255,.6)`, heading `#e0a8ff`. All with `0 6px 0 #000`.
- Heading: Russo One italic `clamp(22px, 6vw, 32px)` (26.4), shadow `0 3px 0 #000`. Body: a sentence, then a bullet list; key words in `#ffe53b`.
- GOT IT: full width, 61 px tall, green (section 0), Russo One italic 24 px.
- `.thru` cards point at a button: they sit at `top: max(92px, 11%)`, have no GOT IT, and let the touch through to the button they point at.
- Behavior: each is shown once per device (its key is set to '1'); it waits for its moment (polled every 150 ms, up to 400 tries) instead of being lost; the game holds (`infoHold`); **a touch anywhere closes it** (after its first 0.35 s), also Enter / Space / Esc; it never stays more than 12 s. Playtest builds replay three of them once a game (`mm_podx`, `mm_lkx`, `mm_pjz`).
- The five cards: PITCHER OVERDRIVE (`mm_podx`, red, line 4515), LOCKED IN (`mm_lkx`, blue, line 3948), OVERDRIVE SHOWDOWN (`mm_sdx`, purple, line 3877), YOUR OVERDRIVE on the mound (`mm_odp`, blue, points at the button, line 1823), JUICE PITCHES (`mm_pjz`, points, line 1825).
- No sound or buzz.
- Stills: `ui_podx_phone.jpg`, `_wide` (PITCHER OVERDRIVE).

## 15. **Other screens found on the way (not asked, for completeness)**

- BRING A FRIEND (`#inv`, markup 1304 to 1308, CSS 915 to 921, code 7279 to 7300): invite code, share, a four-step reward ladder, a box to redeem a friend's code. Opened by the gift icon.
- BULLPEN (`#pstaff`, markup 1309, CSS 922 to 924): the pitching change list, from CHANGE PITCHER.
- CELEBRATIONS (`#cels`, markup 1277 to 1282, CSS 430): see section 5.
- TEST SCENES (`#ptest`, markup 1310): development only.

## 16. **In-game HUD: pointers only**

Measured phone rects are in section 18 ("hud"). Several are already documented (reviews 221 to 229); not redone here.
- Score bug `#bug`: top-left [16, 10, 102, 104] on the phone; markup 1086 to 1094; CSS 30 to 37, 104 to 108, 147.
- Meters `#meters` / `#juice` / `#heat`: top center [136, 8, 167, 96], your Juice over the pitcher's; markup 1096 to 1102; CSS 57 to 75, 111 to 119, 147 (flames `jflame`, `jtip` lines 71 to 72).
- Diamond `#diamond`: top-right [332, 8, 92, 76]; markup 1111 to 1118; CSS 83 to 85, 132.
- Batter card `#card`: [255, 311, 175, 95] on the phone; markup 1119 to 1120; CSS 150 to 176 and on (see review 221 for the ratings card).
- Walk-up card `#walk` and NOW BATTING `#nowbat`: markup 1110; CSS 167 to 219, 506 to 520 (review 223).
- Touch buttons `.tb`: JUICE `#tj` [349, 613, 78, 78], CONTACT `#tc` [200, 778, 90, 90], POWER `#tp` [298, 704, 128, 128]; markup 1132 to 1136; CSS 755 to 811 (review 222 for POWER on fire). AIM stick `#apad` [4, 686, 154, 154]; CSS 749, 817 to 823.
- PAUSE `#pausebtn` [309, 96, 115, 44] (a yellow pill reading "❚❚ PAUSE" on touch; CSS 963 to 966) and SOUND `#mutebtn` [320, 148, 104, 36] (CSS 967 to 968; red when off).
- Timing bar `#tbar` [90, 424, 260, 14]: review 225. STEAL button: review 224. Event inputs `#qte` / `#qpad` / `#qmash`: Part 1 above and CSS 252 to 278.
- Key hints `#keys` (computer only; `.pill`, CSS 87 to 91, 134 to 137).
- Still: `ui_hud_phone.jpg`, `_wide`.

## 17. **Not resolved**

- Q12 and Q13's exact wording: not on the board locally (the file stops at Q11).
- Saira Condensed was not available to the renderer: widths of small Saira labels in the tables are from the fallback font. Sizes, colors and Russo One items are exact.
- Whether the needle's "+1 JUICE" line on defense after a gold stop (it pays two bars but says one) is intended: the code is as written at line 4480.
- "CHANGE SIDES?" is what the web build still shows between halves (line 1105). If the owner has since ruled it out in Unity, this build has not caught up; I did not check `OWNER_DECISIONS.md`.
- The old card form of the pitching guide looks unreachable (`PW` is a constant true) but was not proven dead by running every path.
- Loading screen: not redone (review 227).
- Menu sounds: none were found; if any are wanted in Unity they would be new.
- The trophy case and the BRING A FRIEND, BULLPEN and CELEBRATIONS screens were not measured in detail.

## 18. **Measured positions (phone 440 x 956 and wide 1280 x 720)**

`[left, top, width, height]` of the first element that matches (xN = how many match). "-" = not shown at that size. Staged with the game's own functions; file `ui/measure_phone.json` / `measure_wide.json` in the scratchpad hold every value including fonts and colors.

**home**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#title` |  | [0, 0, 440, 956] | [0, 0, 1280, 720] |
| `#menu` |  | [18, 0, 405, 956] | [425, 0, 430, 720] |
| `.htop` |  | [30, 10, 381, 42] | [437, 10, 406, 42] |
| `.htop button` | ⚙ | [30, 10, 42, 42] x5 | [437, 10, 42, 42] x5 |
| `#hlv` |  | [288, 10, 123, 42] | [720, 10, 123, 42] |
| `#hlv b` | LV 1 | [304, 21, 39, 20] | [736, 21, 39, 20] |
| `#hlv small` | ROOKIE | [350, 26, 44, 10] | [783, 26, 44, 10] |
| `.hcard` |  | [30, 87, 381, 167] | [437, 87, 406, 167] |
| `.hcrest` | C | [191, 63, 58, 58] | [611, 63, 58, 58] |
| `.hobj` |  | [44, 115, 240, 76] | [451, 115, 265, 76] |
| `.hobj b` | DAILY CHALLENGE | [44, 115, 240, 17] | [451, 115, 265, 17] |
| `.hobj span` | Runner on second, 1 out, down 3 ·  | [44, 135, 240, 29] | [451, 135, 265, 29] |
| `.hobj u` |  | [44, 167, 240, 10] | [451, 167, 265, 10] |
| `.hobj em` | NEW EVERY DAY · ABOUT 90 SECONDS | [44, 180, 240, 11] | [451, 180, 265, 11] |
| `.hnext` |  | [293, 115, 103, 76] | [726, 115, 103, 76] |
| `.hnext small` | NEXT UNLOCK | [304, 128, 92, 10] | [737, 128, 92, 10] |
| `.hnext b` | JOY JUMP | [304, 140, 92, 15] | [737, 140, 92, 15] |
| `.hnext em` | CELEBRATION · LV 2 | [304, 158, 92, 20] | [737, 158, 92, 20] |
| `.hxp` |  | [44, 200, 353, 30] | [451, 200, 378, 30] |
| `.hxp span` | XP | [44, 208, 18, 13] | [451, 208, 18, 13] |
| `.hxp u` |  | [69, 209, 289, 12] | [477, 209, 314, 12] |
| `.hxp b` |  | [360, 194, 42, 42] | [793, 194, 42, 42] |
| `.hxpt` | 0 / 250 XP TO LEVEL 2 | [44, 232, 353, 11] | [451, 232, 378, 11] |
| `.hhero` |  | [18, 269, 405, 476] | [425, 269, 430, 240] |
| `.hslide:nth-child(2)` |  | [17, 269, 405, 476] | [425, 269, 430, 240] |
| `.hslide:nth-child(2) .hemb` |  | [101, 415, 238, 250] | [548, 269, 184, 193] |
| `.hslide:nth-child(2) h3` | PLAY BALL | [105, 669, 229, 42] | [521, 466, 238, 43] |
| `.hchev.l` | ❮ | [12, 505, 46, 70] | [423, 330, 46, 70] |
| `.hchev.r` | ❯ | [382, 505, 46, 70] | [811, 330, 46, 70] |
| `.hplay` | PLAY | [118, 760, 203, 58] | [538, 524, 203, 58] |
| `.hcap` | Three innings against the Krakens | [104, 835, 231, 24] | [524, 599, 231, 24] |
| `.hdots` |  | [30, 876, 381, 9] | [437, 640, 406, 9] |
| `.hdots i` |  | [168, 876, 9, 9] x7 | [588, 640, 9, 9] x7 |
| `.htabs` |  | [18, 902, 405, 54] | [425, 666, 430, 54] |
| `.htabs button` | MY SQUAD | [18, 904, 81, 48] x5 | [425, 668, 86, 48] x5 |
| `.htabs button i` | 🧢 | [45, 912, 26, 20] x5 | [455, 676, 26, 20] x5 |

**settings**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#opts` |  | [9, 0, 422, 260] | [230, 0, 820, 159] |
| `#opts .wkopt` | Walk-ups: on — tap to change | [74, 0, 282, 26] x11 | [254, 0, 318, 29] x11 |
| `#credits` | Moonshot Mayhem · work in progress | [9, 238, 422, 22] | [230, 148, 820, 11] |
| `#setback` | BACK | [152, 270, 137, 51] | [557, 169, 166, 62] |

**squad**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#squad` |  | [0, 0, 440, 956] | [0, 0, 1280, 720] |
| `.sqhead` |  | [86, 8, 268, 36] | [502, 8, 276, 36] |
| `#sqteam` | 81 | [86, 8, 81, 36] | [502, 8, 81, 36] |
| `.sqhead b` | MY SQUAD | [177, 10, 177, 33] | [593, 9, 185, 34] |
| `.sqtabs` |  | [16, 50, 409, 36] | [418, 50, 444, 36] |
| `.sqtabs button` | BATTERS | [18, 52, 202, 32] x2 | [420, 52, 220, 32] x2 |
| `#sqlist` |  | [0, 92, 440, 804] | [380, 92, 520, 568] |
| `#sqlist svg.fld` |  | [0, 94, 440, 802] | [380, 94, 520, 566] |
| `#sqlist>.sqc` |  | [175, 136, 90, 140] x9 | [588, 94, 104, 158] x9 |
| `#sqlist>.sqc .ps` | CF | [202, 136, 36, 18] x9 | [622, 94, 36, 18] x9 |
| `#sqlist>.sqc .cd` |  | [175, 158, 90, 118] x9 | [588, 116, 104, 136] x9 |
| `#sqlist>.sqc .cd u` | 1 | [171, 153, 21, 21] x9 | [584, 111, 21, 21] x9 |
| `#sqlist>.sqc .ov` | 80 | [238, 149, 34, 34] x9 | [665, 107, 34, 34] x9 |
| `#sqlist>.sqc .cd b` | RAZOR | [177, 257, 86, 17] x9 | [590, 232, 100, 18] x9 |
| `.sqbench` |  | [0, 846, 440, 49] | [380, 603, 520, 56] |
| `.sqbench>em` | Bullpen | [184, 846, 73, 17] | [604, 603, 73, 17] |
| `.sqbench .sqc` |  | [6, 866, 20, 25] x15 | [386, 623, 26, 32] x15 |
| `.htabs.sqt` |  | [0, 902, 440, 54] | [380, 666, 520, 54] |
| `.htabs.sqt button` | SQUAD | [0, 904, 220, 48] x2 | [380, 668, 260, 48] x2 |

**squad_pitchers**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `.sqpit` |  | [0, 94, 440, 802] | [380, 94, 520, 566] |
| `.sqpit .sqc` |  | [15, 106, 120, 179] x15 | [409, 106, 120, 179] x15 |
| `.sqpit .sqc .cd` |  | [15, 128, 120, 157] x15 | [409, 128, 120, 157] x15 |
| `.sqpit .sqc .ov` | 80 | [108, 119, 34, 34] x15 | [502, 119, 34, 34] x15 |

**squad_card**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#bcard` |  | [0, 0, 440, 956] | [0, 0, 1280, 720] |
| `#bcin` |  | [70, 216, 300, 420] | [490, 98, 300, 420] |
| `#bcin .in` |  | [79, 224, 282, 402] | [499, 106, 282, 402] |
| `#bcin .tm` |  | [81, 226, 278, 20] | [501, 108, 278, 20] |
| `#bcin .pic` |  | [81, 246, 278, 182] | [501, 128, 278, 182] |
| `#bcin .pic .pos` | CF | [89, 254, 44, 44] | [509, 136, 44, 44] |
| `#bcin .pic .gem` | 80 | [289, 252, 64, 64] | [709, 134, 64, 64] |
| `#bcin .nm` |  | [81, 429, 278, 54] | [501, 311, 278, 54] |
| `#bcin .nm b` | RAZOR | [90, 436, 260, 25] | [510, 318, 260, 25] |
| `#bcin .nm small` | #27 · BATS RIGHT | [90, 467, 95, 10] | [510, 349, 95, 10] |
| `#bcin .st` |  | [81, 483, 278, 44] | [501, 365, 278, 44] |
| `#bcin .st span` | POWER | [110, 490, 37, 30] x3 | [530, 372, 37, 30] x3 |
| `#bcin .st b` | C+ | [116, 490, 26, 21] x3 | [536, 372, 26, 21] x3 |
| `#bcin .pk` | With two strikes his contact ring  | [81, 526, 278, 98] | [501, 408, 278, 98] |
| `.bcbtn .cta` | ◀ BAT EARLIER | [68, 646, 161, 43] x2 | [488, 528, 161, 43] x2 |
| `#bcx` | CLOSE | [175, 698, 90, 42] | [595, 580, 90, 42] |

**profile**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#prof` |  | [0, 0, 440, 956] | [0, 0, 1280, 720] |
| `#prof .ohead` | PROFILE | [139, 113, 162, 43] | [530, 35, 221, 57] |
| `#pfname` |  | [60, 170, 319, 46] | [480, 106, 319, 46] |
| `#pfname span` | NAME | [60, 187, 41, 12] | [480, 123, 41, 12] |
| `#pfin` |  | [112, 170, 268, 46] | [532, 106, 268, 46] |
| `#pfteam` | LEVEL 1 · ROOKIE | [70, 230, 300, 43] | [490, 166, 300, 43] |
| `#pfteam i` |  | [70, 250, 300, 6] | [490, 185, 300, 6] |
| `#pfteam small` | 250 XP TO LEVEL 2 | [160, 260, 121, 11] | [580, 196, 121, 11] |
| `#pfweek` |  | [62, 287, 316, 34] | [482, 222, 316, 34] |
| `#pfweek span` | · | [62, 287, 40, 34] x7 | [482, 222, 40, 34] x7 |
| `#pfstats` |  | [16, 335, 408, 335] | [360, 270, 560, 215] |
| `#pfstats .slab` |  | [26, 335, 128, 59] x12 | [380, 270, 129, 65] x12 |
| `#pfstats .lbl` | GAMES | [67, 347, 50, 12] x12 | [422, 282, 50, 12] x12 |
| `#pfstats .big` | 0 | [43, 361, 92, 25] x12 | [398, 296, 92, 31] x12 |
| `#pfbdg` | ACHIEVEMENTS: 0 / 149 | [98, 684, 244, 40] | [475, 499, 330, 48] |
| `#pfcel` | CELEBRATIONS | [129, 738, 181, 40] | [522, 561, 237, 48] |
| `#pfback` | BACK | [152, 792, 137, 51] | [557, 623, 166, 62] |

**celebrations**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#cels .ohead` | CELEBRATIONS | [80, 20, 281, 43] | [448, 20, 383, 57] |
| `#celnote` | PLAYTEST: EVERYTHING IS IN THE MIX | [18, 77, 405, 46] | [380, 91, 520, 31] |
| `#cellist` |  | [13, 137, 414, 543] | [360, 136, 560, 506] |
| `#cellist button` |  | [13, 137, 133, 50] x27 | [360, 136, 182, 50] x27 |
| `#cellist button b` | FLAIR | [19, 146, 121, 16] x27 | [366, 144, 170, 17] x27 |
| `#cellist button i` | STARTER | [19, 164, 121, 10] x27 | [366, 164, 170, 10] x27 |
| `#celback` | BACK | [152, 694, 137, 51] | [557, 656, 166, 62] |

**trophies**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#bdgs` |  | [0, 0, 440, 956] | [0, 0, 1280, 720] |
| `#bdgs h2` | ACHIEVEMENTS | [114, 18, 211, 31] | [480, 18, 320, 48] |
| `#bdgs p` | 0 OF 149 EARNED | [156, 59, 129, 14] x150 | [576, 76, 129, 14] x150 |

**derby_pick**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#dpick` |  | [0, 0, 440, 956] | [0, 0, 1280, 720] |
| `#dpick .ohead` | PICK YOUR HITTER | [45, 310, 350, 43] | [401, 194, 477, 57] |
| `#dplist` |  | [13, 366, 414, 226] | [360, 265, 560, 199] |
| `#dplist button` |  | [13, 366, 133, 70] x9 | [360, 265, 181, 61] x9 |
| `#dplist button b` | RAZOR | [21, 376, 117, 26] x9 | [368, 275, 165, 23] x9 |
| `#dplist button i` | PWR C+ · CON B+ | [21, 406, 117, 16] x9 | [368, 301, 165, 11] x9 |
| `#dpback` | BACK | [167, 606, 106, 40] | [577, 478, 126, 48] |

**derby_end**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#dres` |  | [0, 0, 440, 956] | [0, 0, 1280, 720] |
| `#drtitle` | HOME RUN DERBY | [129, 272, 182, 21] | [526, 130, 228, 26] |
| `#drhead` | 3,030 | [165, 307, 111, 40] | [556, 170, 168, 60] |
| `#drtext` | 6 homers · 2,630 ft of distance ·  | [26, 374, 387, 38] | [430, 258, 420, 38] |
| `#drstreak` | NEW BEST! | [71, 426, 299, 44] | [491, 309, 299, 48] |
| `#drstreak small` | YOUR OLD MARK IS GONE · MOST HOMER | [71, 454, 299, 16] | [491, 341, 299, 16] |
| `#drach` | TARGET PRACTICE · DERBY: FIVE | [94, 484, 252, 51] | [514, 371, 252, 51] |
| `#drach b` | ACHIEVEMENTS UNLOCKED | [110, 494, 220, 14] | [530, 381, 220, 14] |
| `#drxp` | +120 XP | [190, 548, 59, 17] | [610, 436, 59, 17] |
| `#dragain` | SWING AGAIN | [108, 579, 223, 51] | [492, 466, 296, 62] |
| `#drmenu` | MAIN MENU | [142, 644, 156, 40] | [540, 542, 200, 48] |

**daily_end**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#dres` |  | [0, 0, 440, 956] | [0, 0, 1280, 720] |
| `#drtitle` | DAILY CHALLENGE | [128, 236, 184, 21] | [525, 105, 230, 26] |
| `#drhead` | NAILED IT! | [112, 271, 216, 40] | [476, 145, 327, 60] |
| `#drstars` | ★★★ | [146, 325, 148, 54] | [546, 219, 189, 68] |
| `#drtext` | Runner on second, 1 out, down 3 ·  | [26, 393, 387, 38] | [437, 301, 406, 19] |
| `#drstreak` | 🔥 1-DAY STREAK | [59, 445, 322, 44] | [479, 334, 322, 48] |
| `#drstreak small` | SHOWING UP COUNTS · COME BACK TOMO | [59, 473, 322, 16] | [479, 366, 322, 16] |
| `#drach` | SHOWED UP · NAILED IT · THREE STAR | [73, 502, 295, 51] | [493, 395, 295, 51] |
| `#drxp` | +250 XP · LEVEL UP! NOW LEVEL 2 RO | [16, 567, 408, 34] | [353, 460, 573, 17] |
| `#dragain` | PLAY AGAIN | [117, 615, 206, 51] | [505, 491, 270, 62] |
| `#drmenu` | MAIN MENU | [142, 680, 156, 40] | [540, 567, 200, 48] |

**final**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#over` |  | [0, 0, 440, 956] | [0, 0, 1280, 720] |
| `#over .logo` |  | [16, 214, 414, 37] | [446, 47, 389, 94] |
| `#over .logo .b` | FINAL | [16, 214, 414, 37] | [446, 47, 389, 94] |
| `#rating` |  | [114, 259, 212, 222] | [475, 149, 330, 308] |
| `#rating .res` | COMETS WIN! | [114, 259, 212, 50] | [475, 149, 330, 67] |
| `#rating .res i` | COMETS 7 · KRAKENS 3 | [114, 296, 212, 13] | [475, 203, 330, 13] |
| `#rating .gr` | S | [159, 313, 122, 82] | [536, 217, 208, 140] |
| `#rating .st` | ★★★★★ | [114, 391, 212, 28] | [475, 350, 330, 36] |
| `#rating .ti` | MOONSHOT LEGEND | [114, 418, 212, 21] | [475, 386, 330, 29] |
| `#rating .gl` | Top rating | [114, 446, 212, 15] x2 | [475, 421, 330, 15] x2 |
| `#rating .gl.xp` | +220 XP | [114, 466, 212, 15] | [475, 442, 330, 15] |
| `#final` |  | [16, 495, 408, 128] | [254, 470, 773, 65] |
| `#final .slab` |  | [26, 495, 128, 59] x6 | [249, 470, 129, 65] x6 |
| `#final .lbl` | RUNS | [72, 507, 39, 12] x6 | [296, 482, 39, 12] x6 |
| `#final .big` | 7 | [43, 521, 92, 25] x6 | [266, 496, 92, 31] x6 |
| `#again` | RUN IT BACK | [113, 637, 214, 51] | [500, 549, 281, 62] |
| `#overmenu` | MAIN MENU | [142, 702, 156, 40] | [540, 625, 200, 48] |

**pause**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#pause` |  | [0, 0, 440, 956] | [0, 0, 1280, 720] |
| `#pause .logo .b` | PAUSED | [16, 280, 414, 37] | [446, 106, 389, 94] |
| `#pause>.cta` | RESUME | [135, 325, 169, 51] x6 | [533, 208, 214, 62] x6 |
| `#pause>.tag` | Esc or P to resume | [118, 660, 204, 16] | [509, 594, 262, 21] |

**pause_settings**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#pset` |  | [16, 151, 408, 699] | [16, 39, 1248, 744] |
| `#pset .cta` | CAMERA: STRIKE ZONE | [101, 151, 238, 40] x13 | [480, 39, 320, 48] x12 |

**hud**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#bug` |  | [16, 10, 102, 104] | [16, 10, 162, 104] |
| `#bug .rows` |  | [18, 12, 98, 100] | [64, 12, 112, 100] |
| `#bug .inn` |  | [18, 12, 98, 23] | [64, 12, 112, 23] |
| `#bug .tm` |  | [18, 35, 98, 26] x2 | [64, 35, 112, 26] x2 |
| `#bug .cnt` |  | [18, 87, 98, 25] | [64, 87, 112, 25] |
| `#meters` |  | [136, 8, 167, 96] | [373, 8, 534, 54] |
| `#juice` |  | [136, 8, 167, 48] | [373, 8, 240, 52] |
| `#jbar` |  | [136, 8, 167, 26] | [373, 8, 240, 26] |
| `#jtxt` | JUICE | [138, 10, 163, 22] | [375, 10, 236, 22] |
| `#juice .mcap` | BATTER | [136, 39, 167, 17] | [373, 39, 240, 21] |
| `#heat` |  | [136, 60, 167, 44] | [667, 8, 240, 54] |
| `#heat .mbar` |  | [136, 60, 167, 22] | [667, 8, 240, 28] |
| `#diamond` |  | [332, 8, 92, 76] | [1126, 8, 138, 114] |
| `#card` |  | [255, 311, 175, 95] | [888, 187, 338, 140] |
| `#cnum` | 27 | - | [918, 228, 67, 58] |
| `#cname` | RAZOR | [278, 318, 115, 48] | [998, 199, 200, 51] |
| `#card .stat` | PWR | [278, 368, 26, 30] x3 | [998, 254, 55, 62] x3 |
| `#pausebtn` | ❚❚ | [309, 96, 115, 44] | [1217, 100, 49, 38] |
| `#mutebtn` | SOUND ON | [320, 148, 104, 36] | - |
| `#apad` |  | [4, 686, 154, 154] | - |
| `#touch` |  | [200, 704, 226, 128] | - |
| `.tb` | JUICE | [349, 613, 78, 78] x3 | - |
| `#tj` | JUICE | [349, 613, 78, 78] | - |
| `#tc` | CONTACT | [200, 778, 90, 90] | - |
| `#tp` | POWER | [298, 704, 128, 128] | - |
| `#tbar` |  | [90, 424, 260, 14] | [490, 468, 300, 14] |
| `#pitchinfo` |  | - | [16, 126, 88, 55] |
| `#keys` |  | - | [0, 398, 175, 198] |
| `#keys .pill` | POWER | - | [0, 398, 175, 34] x5 |

**pdask**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#pdask` |  | [-3, 379, 447, 199] | [359, 253, 562, 213] |
| `#pdask b` | CHANGE SIDES? | [18, 400, 405, 26] | [380, 274, 520, 31] |
| `#pdask div` |  | [18, 440, 405, 119] | [380, 319, 520, 128] |
| `#pdyes` | LET ME PITCH | [18, 440, 405, 53] | [380, 319, 520, 58] |
| `#pdno` | KEEP HITTING | [18, 505, 405, 53] | [380, 390, 520, 58] |

**podx**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#podx` |  | [-5, 321, 451, 314] | [347, 209, 586, 302] |
| `#podxt` | PITCHER OVERDRIVE | [18, 342, 405, 36] | [370, 230, 540, 43] |
| `#podxb` |  | [18, 383, 405, 158] | [370, 279, 540, 138] |
| `#podxb li` | Every pitch he throws is a nasty   | [38, 432, 385, 40] x3 | [390, 328, 520, 20] x3 |
| `#podxb i` | Overdrive | [240, 405, 70, 17] x3 | [462, 301, 70, 17] x3 |
| `#podxok` | GOT IT | [18, 555, 405, 61] | [370, 431, 540, 61] |

**tut1**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#tut .spot` |  | [-426, 573, 136, 154] | [-188, 498, 150, 173] |
| `#tut .spot2` |  | [-10, 671, 183, 183] | [-9, -9, 17, 17] |
| `#tut .htp` | HOW TO PLAY | [-1, 244, 442, 64] | [0, 222, 1281, 117] |
| `#tutgo` | NEXT ▶  1/7 | [133, 186, 174, 53] | [553, 186, 174, 53] |
| `#tutskip` | Skip ▶▶ | [12, 96, 126, 44] | [12, 96, 126, 44] |
| `#tutoff` | Don't show tutorials again | [12, 146, 252, 30] | [12, 146, 252, 30] |
| `#tut .aimz` | Push the stick and the bat ring mo | [12, 516, 416, 47] | [12, 440, 1256, 47] |
| `#tut .aimz b` | LEFT THUMB: AIM | [12, 516, 416, 26] | [12, 440, 1256, 26] |

**tut2**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#tut .spot` |  | [6, 567, 8, 154] | [6, 492, 8, 173] |
| `#tutgo` | NEXT ▶  2/7 | [131, 186, 178, 53] | [551, 186, 178, 53] |
| `#tut .pcz` | Each swing has its own contact zon | [12, 450, 416, 100] | [12, 407, 1256, 68] |
| `#tut .pcz b` | · | [12, 450, 416, 26] | [12, 407, 1256, 26] |
| `#tut .pcz small` | Move your ring onto the ball. Ball | [12, 502, 416, 48] | [12, 460, 1256, 16] |
| `#tlc` | CONTACT ZONE | [176, 732, 139, 35] | [-69, -46, 139, 35] |
| `#tlp` | POWER ZONE | [301, 658, 123, 35] | [-61, -46, 123, 35] |

**tut3**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#tut .spot` |  | [-398, 567, 110, 132] | [-160, 492, 124, 151] |
| `#tut .tmz` | It shrinks onto a white circle the | [12, 446, 416, 105] | [12, 407, 1256, 68] |
| `#tutg` |  | [85, 704, 270, 16] | [505, 648, 270, 16] |
| `#tutg .trk` |  | [140, 704, 171, 16] | [560, 648, 171, 16] |
| `#tutg .gc` |  | [168, 706, 114, 12] | [588, 650, 114, 12] |
| `#tutg .gp` |  | [185, 706, 80, 12] | [605, 650, 80, 12] |
| `#tutg em` | PERFECT! | [85, 724, 270, 23] | [505, 668, 270, 23] |

**tut4**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#tut .spot` |  | [183, 687, 252, 190] | [1023, 481, 252, 190] |
| `#tut .swz` | Tap a button the moment the ring t | [12, 479, 416, 105] | [12, 310, 1256, 68] |

**tut5**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#tut .spot` |  | [330, 594, 116, 116] | [-15, -15, 30, 30] |
| `#tut .jcz` | Tap JUICE and POWER catches fire.  | [12, 479, 416, 105] | [12, 310, 1256, 68] |

**tut6**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#tut .spot` |  | [117, -3, 205, 77] | [350, -4, 285, 81] |
| `#tut .ovz` | Don't spend it and the bar keeps b | [12, 250, 416, 84] | [12, 250, 1256, 68] |

**tut7**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#tut .spot` |  | [310, 574, 131, 131] | [-14, -14, 29, 29] |
| `#tut .ovz3` | A full bar turns JUICE into this b | [12, 463, 416, 84] | [12, 274, 1256, 68] |

**ptut**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#ptut` |  | [12, 150, 416, 76] | [12, 150, 1256, 76] |
| `#ptn` | 1/3 · TAP FOR NEXT ▶ | [253, 915, 173, 15] | [1093, 679, 173, 15] |
| `#ptt` | PICK YOUR PITCH | [12, 150, 416, 29] | [12, 150, 1256, 29] |
| `#ptx` | Right thumb: tap one on the wheel | [12, 181, 416, 45] | [12, 181, 1256, 45] |
| `#ptskip` | Skip ▶▶ | [14, 902, 82, 36] | [14, 666, 82, 36] |
| `#ptspot` |  | [6, 605, 354, 223] | [6, 528, 1194, 64] |

**needle**

| Piece | Text | Phone | Wide |
|---|---|---|---|
| `#qte` |  | [38, 229, 364, 140] | [458, 108, 364, 158] |
| `#qtt` | GOING FOR TWO | [38, 229, 364, 30] | [458, 108, 364, 40] |
| `#qtr` |  | [38, 267, 364, 80] | [458, 156, 364, 88] |
| `#qsw` |  | [47, 267, 346, 80] | [463, 156, 355, 88] |
| `#qmw` |  | [47, 267, 346, 54] | [463, 156, 346, 60] |
| `#qsg` |  | [258, 270, 68, 48] | [571, 159, 68, 54] |
| `#qso` |  | [202, 270, 19, 48] | [703, 159, 19, 54] |
| `#qsn` |  | [88, 263, 11, 62] | [758, 152, 11, 68] |
| `#qsl` | GOLD = SAFE +2 JUICE · GREEN = SAF | [47, 329, 346, 19] | [463, 223, 355, 21] |
| `#qtm` |  | [38, 356, 364, 14] | [458, 252, 364, 14] |
| `#qtb` |  | [40, 358, 352, 10] | [460, 254, 352, 10] |
| `#qmash` | TAP! | [132, 593, 176, 176] | [578, 473, 123, 123] |

## 19. **Stills** (JPEG, in `port/look/ui/`)

Phone = 440 x 956, wide = 1280 x 720. Staging leftovers: `ui_pause_*` has a walk-up card behind it; `ui_pdask_*`, `ui_podx_*`, `ui_hud_*`, `ui_needle_*` show an achievement plate (IN THE WIN COLUMN) from the staged final; `ui_tut*` were shown over a paused at-bat. The 3D picture is one frozen frame.

- `ui_celebrations_phone.jpg`
- `ui_celebrations_wide.jpg`
- `ui_daily_end_phone.jpg`
- `ui_daily_end_wide.jpg`
- `ui_derby_end_phone.jpg`
- `ui_derby_end_wide.jpg`
- `ui_derby_pick_phone.jpg`
- `ui_derby_pick_wide.jpg`
- `ui_final_phone.jpg`
- `ui_final_wide.jpg`
- `ui_home2_phone.jpg`
- `ui_home2_wide.jpg`
- `ui_home_phone.jpg`
- `ui_home_wide.jpg`
- `ui_hud_phone.jpg`
- `ui_hud_wide.jpg`
- `ui_needle_phone.jpg`
- `ui_needle_wide.jpg`
- `ui_pause_phone.jpg`
- `ui_pause_settings_phone.jpg`
- `ui_pause_settings_wide.jpg`
- `ui_pause_wide.jpg`
- `ui_pdask_phone.jpg`
- `ui_pdask_wide.jpg`
- `ui_podx_phone.jpg`
- `ui_podx_wide.jpg`
- `ui_profile_phone.jpg`
- `ui_profile_wide.jpg`
- `ui_ptut_phone.jpg`
- `ui_ptut_wide.jpg`
- `ui_settings_phone.jpg`
- `ui_settings_wide.jpg`
- `ui_squad_card_phone.jpg`
- `ui_squad_card_wide.jpg`
- `ui_squad_phone.jpg`
- `ui_squad_pitchers_phone.jpg`
- `ui_squad_pitchers_wide.jpg`
- `ui_squad_wide.jpg`
- `ui_trophies_phone.jpg`
- `ui_trophies_wide.jpg`
- `ui_tut1_phone.jpg`
- `ui_tut1_wide.jpg`
- `ui_tut2_phone.jpg`
- `ui_tut2_wide.jpg`
- `ui_tut3_phone.jpg`
- `ui_tut3_wide.jpg`
- `ui_tut4_phone.jpg`
- `ui_tut4_wide.jpg`
- `ui_tut5_phone.jpg`
- `ui_tut5_wide.jpg`
- `ui_tut6_phone.jpg`
- `ui_tut6_wide.jpg`
- `ui_tut7_phone.jpg`
- `ui_tut7_wide.jpg`
