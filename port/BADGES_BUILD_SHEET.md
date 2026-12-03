# Achievement badges build sheet: the in-play plate and the trophy case

> **Checked in a running game (3 Dec, BUILD 1064, rig `tools/checks/bdgs.js`).** The rest of this page was read from the code by a helper; the sizes, colors and positions of the plate and the tiles were then read back from the running game and agree. Settled by the rig: the plate does paint over the FINAL screen; on a phone held sideways it sits dead center over the hitter (a flaw, see `UNITY_REVIEW.md` item 261). Stills: `port/look/phone_82` to `phone_89`, `pc_60` to `pc_62`.

Read from `index.html` only (nothing was run for this sheet; three existing stills were looked at to cross-check: `port/look/phone_48_badge_plate_lead.jpg`, `port/look/ui/ui_trophies_phone.jpg`, `port/look/ui/ui_final_phone.jpg`). Every value has its line number. "Phone" means the HUD has class `mob`; "PC" means it does not.

**How the build picks phone or PC (line 3734, `setMob`):** `mob` is on when the pointer is coarse (a touch screen) OR the window is 560 px wide or less. There are **no media queries on the plate at all** (checked: lines 458 to 473 and 680 to 707 are all outside any `@media` block). So an upright phone and a sideways phone both get the `mob` values; PC gets the base values.

Fonts (lines 12 to 13): `--display` = "Russo One", "Arial Black", Impact, sans-serif. `--hud` = "Saira Condensed", "Arial Narrow", Arial, sans-serif. Colors (lines 10 to 11): `--chrome` #f2f5ff, `--dim` #9aa3c7, `--volt` #ffe53b, `--ink` #0b0a1a.

Three headline findings before the tables:

1. **`#pop.bdgp` is dead CSS.** Lines 470 to 473 style a gold pill callout, but no code anywhere sets the class `bdgp` (searched the whole file: only those three CSS lines). The real "big badge call" is the same `#bdg` plate with class `lead`. Do not build `bdgp`.
2. **The FINAL screen draws no badges.** `endGame` (lines 5304 to 5312) builds a result line, a grade, stars, a title, an XP line and six stat slabs. No badge tiles, no "earned this game" list. Badges earned at the final out show only as the normal in-play plate (see part b2).
3. **There is one plate, one size, one shape.** Line 684 comment (owner's rule): "EVERY BADGE PLATE IS THE SAME SIZE AND SHAPE, whatever it says, so the eye learns it". A long name wraps to two lines inside it.

---

## (a) The in-play badge plate `#bdg`

### a1. Markup (line 1170, inside `#hud`)

`<div id="bdg" aria-live="polite"><i></i><div><em>ACHIEVEMENT UNLOCKED</em><b></b><span></span></div></div>`

| Part | Holds | Filled by (line 5293, `bdgShow`) |
|---|---|---|
| `<i>` | the emoji | `B[3]` |
| `<em>` | top line | `ACHIEVEMENT UNLOCKED` the first time ever; `ACHIEVEMENT` when it is a repeat showing in a new game (`B.isNew===false`) |
| `<b>` | badge name | `B[1]` |
| `<span>` | what it takes | `B[2]` |

### a2. The box (the rule that wins)

| Property | PC | Phone (440 wide upright, and sideways) | Line, selector |
|---|---|---|---|
| Width x height (before scale) | 330 x 108 px | min(292px, 78vw) x 100 px = **292 x 100** at 440 wide | 685 `#bdg,#hud.mob #bdg`; 686 `#hud.mob #bdg` |
| Box sizing | border-box | border-box | 685 |
| Oval (border-radius) | 54 px (half the height: a full pill) | 50 px | 685; 686 (these beat the 34 px on line 680) |
| Padding (top right bottom left) | 8 20 8 14 px | 6 16 6 11 px | 685; 686 (beat 680 and 681) |
| Gap, emoji to words | 12 px | 9 px | 685; 686 |
| Layout | flex row, items centered up and down, content packed left | same | 680 (`display:flex;align-items:center`), 685 (`justify-content:flex-start`) |
| Fill | `linear-gradient(#2a2208,#0e0b02)` top to bottom | same | 680 |
| Gold rim | `border:2px solid #ffd23b` | same | 680 |
| Shadow and glow | `box-shadow:0 4px 0 #000, 0 0 22px 4px rgba(255,210,59,.55)` | same | 680 |
| Scale `--bs`, normal plate | .86 | .82 | 683 `#bdg{--bs:.86}`, `#hud.mob #bdg{--bs:.82}` |
| Scale `--bs`, lead plate (`.lead`) | 1 | .92 | 683 `#bdg.lead`, `#hud.mob #bdg.lead` |
| Scale pivot | top center (`transform-origin:50% 0`) | same | 683 |
| Size on the glass, normal | 284 x 93 px | 239 x 82 px | worked out: box x scale |
| Size on the glass, lead | 330 x 108 px | 269 x 92 px | worked out |
| Layer | `z-index:60` | same | 680 |
| Taps | none (`pointer-events:none`) | same | 680 |
| Text wrap | `white-space:normal` | same | 683 (beats `nowrap` on 680) |
| Always visible | `visibility:visible!important` (so it survives rules that hide the rest of the HUD) | same | 680 |
| Resting state | `opacity:0; transform:translate(-50%,-140px)` | same | 680 |

Because the scale pivots on the top center, the plate's top edge stays at its `top` value; it shrinks up toward it.

### a3. What is inside

| Part | PC | Phone | Other values (both) | Line, selector |
|---|---|---|---|---|
| Emoji `<i>` | 44 px font in a 54 px wide box | 38 px font in a 46 px wide box | centered in its box, `flex:0 0 auto`, `font-style:normal`, `line-height:1`, `filter:drop-shadow(0 2px 0 #000)`. Sits at the left end of the plate, centered up and down | 687 (the `!important` sizes beat the clamp on 691); 691 |
| Words column `#bdg>div` | fills the rest | same | flex column, centered up and down, `text-align:left`, `min-width:0` | 688 |
| Top line `<em>` | 10 px | 10 px | Saira Condensed (`--hud`), weight 800, not italic, `letter-spacing:.16em` (1.6 px), color #ffd23b, block, `white-space:nowrap` | 691; 690 |
| Name `<b>` | 23 px | 20 px | Russo One (`--display`), italic, weight 400, `line-height:1.04`, color #fff, `text-shadow:0 2px 0 #000`, wraps | 689 (the `!important` sizes beat the clamp on 692); 692 |
| Description `<span>` | 12.5 px | 11.5 px | Saira Condensed, color #fff, `line-height:1.15`, `letter-spacing:.03em`, `margin-top:2px`, wraps | 690 (beats 692's clamp and its `--chrome` color); 692 |

Emoji rendering: the icon is plain text in the page, drawn by the device's own emoji font (Apple's on iPhone, the system's on PC). There is no badge art file. Unity needs its own emoji sprites; pick one set and keep it for the plate and the trophy case.

### a4. Entrance, hold, exit

Rule: `#bdg.go{animation:bdgIn 3.1s cubic-bezier(.2,1.3,.3,1) both}` (line 681). Keyframes `bdgIn` (line 682); `bs` is the scale from a2.

| Keyframe | Time at 3.1 s | Transform | Opacity |
|---|---|---|---|
| 0% | 0 s | `translate(-50%,-140px) scale(.7)` (140 px above its spot, flat .7, not multiplied by `bs`) | 0 |
| 9% | 0.28 s | `translate(-50%,0) scale(bs x 1.08)` (lands, 8% oversize) | 1 |
| 14% | 0.43 s | `translate(-50%,0) scale(bs)` (settles) | 1 |
| 86% | 2.67 s | same (the hold: 2.23 s) | 1 |
| 100% | 3.1 s | `translate(-50%,-30px) scale(bs x .96)` (lifts 30 px, shrinks 4%) | 0 |

- The easing `cubic-bezier(.2,1.3,.3,1)` applies to each leg between keyframes, so the drop and the settle each overshoot a little (the 1.3 control point).
- `both` fill: it stays invisible before and after.
- During a brawl (`#hud.brw #bdg.go`, line 681) the whole thing runs in **1.6 s** (same keyframes, so in at .14 s, out starts at 1.38 s).
- Code timers that go with it (lines 5293 to 5294): the plate counts as "up" for 3.0 s (`bdgCurEnd`); nothing else (next plate) may start for 3.3 s (`bdgBusy`).
- Restart trick (line 5294): remove `go` and `lead`, force a reflow, add `go` (and `lead` if it leads).

### a5. Where it sits

Always centered left to right: `left:50%` plus the `translate(-50%, ...)` (line 680). `top` is measured from the top of `#hud`, which fills the screen (line 20). Percent values are of the screen height.

| Scene (HUD class) | PC | Phone (upright and sideways) | Line | Why (from the code comments) |
|---|---|---|---|---|
| Normal play | `top:136px` | `top:172px` | 680; 681 | under the score bug and meters, over the hitter |
| Hit batter taking his base (`hbr`) | 9% | 14% | 458 | his call sits mid-screen over his head; the plate goes up top |
| Hit by pitch scene (`hbps`) | 70% | 70% | 459 | under his feet, never across him |
| Brawl (`brw`) | 76% | 76% | 461 | below the fighters' feet |
| Charging the mound (`brc` with `brw`) | 13% | 21% | 460 | BRAWLER goes over his head, in clear air |
| Admiring a homer (`adm`) | `calc(100% - 96px)` | 76% | 461 | under his feet (he stands lower on a wide screen) |
| Orbit shot (`rv`) | 85% (under the Moon) | 20% (between the orbit line and the Moon) | 707 | everything else on the HUD is hidden (line 705: `#hud.rv>*:not(#bdg):not(#orbc){visibility:hidden!important}`) |

Sideways phone: there is no rule of its own. It is `mob` (coarse pointer), so it gets 292 x 100, scale .82 / .92, and `top:172px`. On a 440 px tall sideways screen 172 px is 39% of the way down. **Not confirmed how that looks; no still of a sideways plate was found. Flag for the web session: possible clash with the hitter.**

### a6. What it replaces and what it yields to

| Rule | Detail | Line |
|---|---|---|
| The plate IS the call | When `pop(...)` (any callout except style `logo`) is called and a badge was queued in the last 80 ms, the callout is **not shown at all**: `#pop` is cleared, the freshest proudest badge goes up as the **lead** plate, and `pop` returns. (The comment on 3725 says the callout "drops to the line underneath"; the code does not do that.) | 3730 to 3731 |
| Callout always wins | If a plate is up when any callout arrives, the plate is taken down (`go` removed). It is put back at the front of the queue **once**, and only if it had been up under 1.1 s (`pn<bdgCurEnd-1900`). Plates then wait until the callout is done: 1.7 s for a normal callout, 3.3 s for a long one. | 3729 |
| Showdown (`cqStart`) | A plate that is up is taken down and comes back once afterward; no new plate for 4.5 s. | 1968 |
| Quick time event (`qteStart`) | A plate that is up is taken down and comes back once afterward. No plate starts while `S.state==='qte'`. | 4406; 5292 |
| Strikeout reaction close-up | No plate starts from .3 s before `S.kOut.t` until 3.5 s after (`DEFEAT=3.5`, line 5119). | 5292 |
| Title screen | No queued plate starts while `S.state==='title'`. (A lead plate through `pop` is not blocked by this.) | 5292 |
| Orbit shot | The wait is cut to at most .5 s so IN ORBIT drops in as the ball is seen in orbit. | 5254 |
| Timing read-out `#tim` | It checks `#bdg` along with the callouts and gets out of the way (drops below the lowest one, or is cleared). | 1518 to 1523 |
| While the player pitches | Only the 16 pitching badges plate: `maxpow, side, plunk, pk, paint, kside, dialed, tunnel, gas, machine, immac, buckle, corn, cannon, gunned, web`. | 5283 to 5284 |

### a7. Sound and haptic (line 5294, `bdgShow`, every plate, lead or not)

| What | Value |
|---|---|
| Sound | Four notes, `tone('triangle', f, f*1.02, .12, .4, i*.07)` for f = 660, 880, 1100, 1320 Hz: triangle wave, each note glides up 2%, lasts .12 s, volume .4 fading to .001 (exponential), notes .07 s apart (starts at 0, .07, .14, .21 s). `tone` is at line 3476. No `sfx(` / `SND.` call. |
| Haptic | `buzz([20,40,20,40,90])`: 20 ms on, 40 off, 20 on, 40 off, 90 on. `buzz` (line 3735) is `navigator.vibrate`, off when haptics are switched off. |
| Extra, orbit badge only | Line 5254 adds `SND.zap()`, `tone('sine',70,180,1.6,.5)`, `crowdPump(1)`, `buzz([30,40,30,40,200])` for the orbit moment itself (not part of the plate). |

### a8. When a plate is made, and the queue

| Rule | Detail | Line |
|---|---|---|
| `badge(id)` | Once per game per id (`S.bdgGame`, reset each new game at 4639). If never earned: saved to `localStorage` key `mm_badges3`, plate reads ACHIEVEMENT UNLOCKED. If earned before: plate still shows the first time the feat happens in each new game, reading ACHIEVEMENT. Exceptions that never repeat: `hit`, `charge`, `ft1` to `ft7`. | 5284 to 5285 |
| `badge1(id)` | Career milestones: calls `badge` only if never earned, so a plate the first time only. | 5286 |
| `badgeQuiet(id)` | Earned on a menu screen: saved, **no plate**; returns the name so that screen can say so. | 5287 |
| One at a time | A timer every 250 ms shows the next queued plate when nothing is busy (see a6). First in, first out. | 5292 |
| Two at once, no callout | They show one after the other in the order earned, 3.3 s apart (so the second starts 3.3 to 3.55 s after the first). Both normal size. | 5292, 5294 |
| Two at once, with a callout | Of the badges queued in the last 80 ms, the proudest one leads (big plate, replaces the callout). The others stay queued and follow as normal plates. Proud order (`R`, line 3730): slam, b2b, five, hr500, rev, earth, sat, lamp, pole, board, eye, aura, duel, showboat, charge, juicehr, ambush, odhr, hr450, hr, walkoff, jump, brawl, send, heater, ten, win, wore, hit. | 3730 to 3731 |
| Ids not in that list | `R.indexOf` gives -1, so they sort **ahead of** slam and lead first. `port/SHOW_BUILD_SHEETS.md` 12.1 says "anything else after these"; the code does the opposite. **Likely a bug; needs the web session's ruling before Unity copies it.** | 3731 |
| Expiry | A plate that could not be shown within 9 s of the feat is dropped (it is still in the trophy case). This also applies to a plate that was taken down and put back. | 5292 |
| Count label | `bdgLabel()` rewrites the settings button to `Achievements: n / 149`. | 5291 |

There are **149** badges in `BADGES` (lines 5267 to 5275; counted by evaluating the table). Each is `[id, NAME, description, emoji]`.

---

## (b) The trophy case and the FINAL screen

### b1. Trophy case `#bdgs` (built by `bdgOpen`, lines 5295 to 5298; CSS lines 693 to 700)

Made on first open and appended to `<body>` (not inside the HUD). Order top to bottom: `<h2>ACHIEVEMENTS</h2>`, `<p>n OF 149 EARNED</p>`, `#bdgtree` (career distance ladder), `#bdgl` (the 149 tiles), a `BACK` button at the very end of the scroll.

| Part | Values | Line, selector |
|---|---|---|
| Screen | `position:absolute; inset:0; z-index:80`; flex column, centered, `gap:10px`; `padding:18px 12px`; `background:rgba(4,5,16,.95)`; scrolls up and down (`overflow-y:auto`) | 693 `#bdgs` |
| Heading | Russo One italic 400, `clamp(24px,6vw,40px)` = 26.4 px at 440 wide, 40 px on PC; #ffd23b; `text-shadow:0 3px 0 #000`; no margin | 694 `#bdgs h2` |
| Count line | text `n OF 149 EARNED`; Saira Condensed 12 px, `letter-spacing:.14em`, color #9aa3c7 | 694 `#bdgs p`; text 5296 |
| Grid | `display:grid; grid-template-columns:repeat(auto-fill,minmax(210px,1fr)); gap:8px; width:min(920px,100%)`. At 440 wide: 416 px of room, **1 column**. On PC (1280): 920 px, **4 columns** of 224 px. All 149 badges in table order, earned or not | 697 `#bdgl`; 5298 |
| Tile | flex row, items centered, `gap:9px`; `padding:8px 10px`; `border-radius:10px`; text left. Height is set by the content: about 49 to 51 px on the phone still (not an exact CSS value) | 698 `#bdgl div` |
| Tile, **not earned** | `border:2px solid rgba(242,245,255,.16)`; `background:rgba(20,22,48,.7)`; whole tile `opacity:.5`; emoji gray (`filter:grayscale(1)`) | 698; 699 `#bdgl i` |
| Tile, **earned** (`.got`) | `opacity:1`; `border-color:#ffd23b`; `background:linear-gradient(#2a2208,#151104)`; `box-shadow:0 0 10px 1px rgba(255,210,59,.3)`; emoji in full color (`filter:none`) | 699 `#bdgl div.got`, `#bdgl .got i` |
| Tile emoji `<i>` | 26 px, not italic, device emoji font | 699 |
| Tile name `<b>` | Russo One italic 400, 16 px, #fff | 700 |
| Tile description `<span>` | Saira Condensed 11 px, #f2f5ff | 700 |
| Tile letter spacing | The name and description sit in a `<p>` that picks up `#bdgs p` (line 694), so both inherit `letter-spacing:.14em` (2.2 px on the name, 1.5 px on the description). This shows in `ui_trophies_phone.jpg` | 694 + 5298 |
| Hidden badges | None. Not earned tiles show the real name and how to earn it | 5298 |
| Progress text per tile | **None.** No "3 / 10" on any tile | 5298 |
| Tap on a tile | **Nothing.** The only click handler closes the screen when the tap is on the dark backdrop itself or on a button | 5295 |
| BACK | `button.cta.alt`: Russo One, `clamp(15px,2.2vw,22px)`, text #0b0a1a on #f2f5ff, `border:3px solid #000`, `padding:8px 26px`, `transform:skewX(-10deg)`, `box-shadow:0 6px 0 #000` | 960 to 962 |

Career distance ladder `#bdgtree` (the only progress read-out in the case; lines 695 to 696, built at 5297 to 5298):

| Part | Values |
|---|---|
| Box | `width:min(920px,100%)`; `padding:10px 14px 12px`; `border:2px solid #ffd23b`; `border-radius:12px`; `background:linear-gradient(#2a2208,#151104)`; text left |
| Label `<b>` | `CAREER HOME RUN DISTANCE`; Saira Condensed 11 px, `.16em`, #ffd23b |
| Number `<em>` | e.g. `12,345 FT` (US commas); Russo One italic `clamp(26px,7vw,44px)` (30.8 px at 440, 44 on PC), `line-height:1.05`, #fff, `text-shadow:0 3px 0 #000` |
| Bar `<i>` | 12 px tall, `margin:8px 0 7px`, radius 6, track `rgba(255,255,255,.12)`; fill `<u>` `linear-gradient(90deg,#ffd23b,#ff8a2e)` |
| Rungs `<s>` | seven ticks, evenly spaced at 1/7, 2/7 ... 7/7 of the bar: 4 x 18 px, radius 2, 3 px above the bar, `rgba(255,255,255,.35)`, white once reached |
| Rung distances `FT_TREE` (line 5299) | 1,000; 5,280; 26,400; 138,336; 250,000; 528,000; 1,000,000 ft (badges `ft1` to `ft7`); total saved as `mm_hrft` |
| Fill width | `(rungs passed + share of the way to the next rung) / 7 x 100%`; 100% when all are climbed |
| Bottom line `<span>` | `NEXT: NAME AT 5,280 FT (4,280 TO GO)` or `EVERY RUNG CLIMBED`; 11 px, `.06em`, #f2f5ff |

Ways in (all call `bdgOpen`): settings row `#bdgbtn` "Achievements: n / 149" (5455); profile button `#pfbdg` "ACHIEVEMENTS: n / 149" (7342, 7344); menu `#mtro` TROPHIES (7345), and the home trophy icon `#htro` and tab `#ttro`, which both press `#mtro` (7140).

### b2. FINAL screen `#over` (markup 1297 to 1303; filled by `endGame`, 5304 to 5312)

| Question | Answer | Line |
|---|---|---|
| Badge tiles on FINAL? | **No.** The screen is: FINAL logo, `#rating` (result line, score, grade letter, five stars, title, points to next title, XP line), `#final` (six slabs: RUNS, HITS, HOMERS, LONGEST, BEST STREAK, BEST GAME), RUN IT BACK, MAIN MENU | 1297 to 1303; 5307 to 5311 |
| Badges earned at the end | `endGame` calls `badge` / `badge1` for win, ten, shutout, blowout, nailbiter, comeback, smallball, the difficulty wins, and the career counts (games, wins, homers, hits, runs) **before** the screen opens. They go into the normal queue | 5304 to 5305 |
| How they show | As the ordinary `#bdg` plate, one every 3.3 s. State is `over`, which the queue timer does not block. Anything still waiting after 9 s is dropped, so with the 250 ms tick at most about three plates show (at about 0, 3.3 and 6.6 s); the rest go to the trophy case silently | 5292 |
| Where the plate sits on FINAL | Normal spot: `top:172px` phone, `136px` PC, normal size (not lead: no `pop` is called in `endGame`) | 680, 681 |
| Does it draw over the FINAL overlay? | **Not confirmed.** By reading: `#over` is an `.overlay` with no z-index (831) placed after `#hud` in the page, and `#bdg` has `z-index:60` with `#hud` having none (20), so the plate should paint on top of the overlay, landing near the FINAL logo and result line on a phone. `ui_final_phone.jpg` has no plate in it. Needs one rig still to settle | 20, 680, 831 |
| Daily Challenge | `endGame` returns early (own result screen), no end-of-game badges from this function | 5304 |
| Tap behavior | Only the two buttons: `#again` starts a new game (5460), `#overmenu` goes to the menu (5625) | |

---

## (c) Staging each view in a rig

The main script exposes hooks on `window`; `DBG` is reached as `__mm.DBG` (line 7352; the checks in `tools/checks/` load the page with `window.__mmManual=true` set first, then use `__mm.newGame()`, `__mm.sim(1/60)`, `__mm.step(1,1/120)`; see `tools/checks/README.md` line 36). There is **no DBG flag for badges**; the hooks below are the way.

| View | How | Line |
|---|---|---|
| **Lead plate** (big, in place of a callout) | `__bdg('sat')` (any id from `__ach.list`). It forgets the badge, earns it again, then calls `pop('GONE!','512 FT · +1 RUN','hot',true)`; because the badge is under 80 ms old the callout is swallowed and the badge goes up as the lead plate reading ACHIEVEMENT UNLOCKED. Works in any state. Screenshot .5 to 2.6 s later | 7352 |
| **Normal plate** (small) | Start a game first (`__mm.newGame()`; the queue is blocked on the title). Then `__bdg('a'); __bdg('b')` in the same call: `b` leads right away and `a` (taken down, put back) follows as a normal plate about 3.3 to 3.6 s later. Screenshot at about 4 to 6 s. Not run here: confirm the timing in the rig | 3729 to 3731, 5292 |
| **Either plate, pure looks** (the README's "paste the look" pattern; no game state needed) | Fill the element by hand: `const e=document.getElementById('bdg'); e.querySelector('i').textContent='🛰️'; e.querySelector('em').textContent='ACHIEVEMENT UNLOCKED'; e.querySelector('b').textContent='SPACE JUNK'; e.querySelector('span').textContent='Take out the satellite'; e.classList.remove('go','lead'); void e.offsetWidth; e.classList.add('go');` and add `e.classList.add('lead')` for the big one. This is exactly what `bdgShow` does minus the sound, buzz and timers | 5293 to 5294 |
| **The ACHIEVEMENT (repeat) wording** | By hand: set the `<em>` text to `ACHIEVEMENT`. Or for real: earn a badge, start a second game with `__mm.newGame()`, and trigger the same feat again | 5293, 5284 |
| **Long name (two lines)** | Use a long one, e.g. `__bdg('lv10')` (REGULAR IN THE LINEUP) or `__bdg('dstk30')` (A MONTH OF MOONSHOTS). Existing still: `port/look/phone_49_badge_plate_long_name.jpg` | 5275 |
| **Scene positions** | Add the scene class to the HUD before showing the plate: `document.getElementById('hud').classList.add('adm')` (or `hbr`, `hbps`, `brw`, `brc`+`brw`, `rv`). Remove it after | 458 to 461, 707 |
| **Phone vs PC** | Phone: a viewport 560 px wide or less, or touch emulation (coarse pointer). Sideways phone: touch emulation at e.g. 956 x 440. PC: wider than 560 with a mouse pointer | 3734 |
| **Mark badges earned / read the list** | `__ach.list` is the `BADGES` table; `__ach.got()` returns the live earned map (set `__ach.got().sat=1` to light a tile for a still without saving). Saved copy: `localStorage` `mm_badges3` | 7080, 5276 |
| **Trophy case** | `document.getElementById('bdgbtn').click()` (works from any screen, even while the button is hidden; `bdgOpen` itself is not on `window`). Close: click the BACK button inside `#bdgs`, or set `document.getElementById('bdgs').hidden=true`. To show earned tiles, set a few ids in `__ach.got()` before opening (the case is rebuilt on every open). To show the ladder part filled, set `localStorage.mm_hrft` and reload (not confirmed: `hrFeet` is read once at load, line 5299) | 5455, 5295 to 5298 |
| **FINAL screen** | `__mm.newGame()`, set the score on `__mm.S` (e.g. `S.runs=7; S.opp=3; S.hits=11; S.hrs=3; S.longest=468`), then `__mm.endGame()`. A win queues IN THE WIN COLUMN and friends, so a plate will come up over the screen within a quarter second; to shoot the screen clean, wait about 10 s or set them earned first... note an earned badge still plates once per game, so the clean way is to screenshot after the queue has run out (9 s) | 5304 to 5312, 7352 |
| **Plate over FINAL** (the unconfirmed case in b2) | Same as above with a win, screenshot .5 to 2.5 s after `__mm.endGame()` | |

---

## Not confirmed (read from code only, nothing run)

1. Whether the plate paints over the FINAL overlay, and where it lands against the FINAL logo (b2).
2. How the plate looks on a sideways phone at `top:172px` (a5).
3. The exact pixel height of a trophy case tile (content sized; about 49 to 51 px from the phone still), and the earned-tile look in a still (the existing still has 0 earned).
4. The timing of the "two `__bdg` calls" recipe for a normal plate (c).
5. Whether setting `mm_hrft` then reloading is the only way to stage the distance ladder (c).
6. The proud-order quirk (ids not on the list lead first, a8) is what the code does; whether it is intended is the web session's call.
7. The exact emoji art: it is the device's emoji font, so iPhone, Windows and the rig's stills (which use the rig machine's font) all differ.
