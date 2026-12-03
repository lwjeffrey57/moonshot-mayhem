# The GASSED chip (answer to Unity Q45, web BUILD 1066)

Written 3 Dec from a read of the code by a helper, then **checked in a running game** with `tools/checks/gas.js`. Measured: upright 440x956 the chip is x 146 to 294, y 214 to 261, with the K zone at x 156 to 253, y 361 to 536, so it sits 100 px clear above the zone, over the catcher's head and left of the hitter's bat (`port/look/phone_184`). **Sideways 956x440 the chip is x 404 to 552, y 214 to 261 and the K zone is x 476 to 535, y 234 to 285: the chip covers the strike zone, the catcher and the hitter (`port/look/phone_185`). That is a flaw in the web build, not fixed; do not copy the fixed 214 px.** The stamina bar is switched off in this build (line 556), confirmed: it is not on screen in either still. Owner ask: `OWNER_DECISIONS.md` D47.

Read from the code only. Line numbers are index.html lines.

## HOW TO FORCE IT (for the person shooting stills)

The chip shows when ALL of these are true (line 1841):

`PD.on && S.state==='pduel' && PD.ph===0 && (S.pStam||0)<.3 && !PD.gt && !PD.wk && PGN<3 && !paused`

Handles: `__mm.S`, `__mm.DBG` (line 7352), `__pd.PD`, `__pd.start`, `__pd.pick`, `__pd.tap` (line 7080).

```
localStorage.removeItem('mm_pchg');       // BEFORE the page loads: the tap count is read once and cached (PGN, line 1840)
localStorage.setItem('mm_ptut3','1');     // no pitching tour (PD.gt must be 0)
const S=__mm.S, P=__pd.PD;
__mm.DBG.pd=true;                         // only needed when the rig sets window.__mmManual (pdCan, line 1544)
S.pdJG=true;                              // skips the 2.7 s "you're on the mound" intro (line 1733)
S.inning=2; __pd.start(k=>{});            // enter the pitching half (same call the jz.js rig uses)
S.pStam=.2;                               // anything under .3. Set it AFTER start (start only fills it when undefined, line 1737)
// then step until S.state==='pduel' && P.ph===0. While P.ph===-1 (the hitter's walk-up, PD.wk) set P.t=__mm.now()-9 to hurry it.
```

- `PD.ph===0` is the aim phase (pick a pitch, aim, before PITCH is pressed). The chip is gone the moment the delivery starts and back for the next pitch.
- The chip element does not exist until `pdGas()` first runs (it is built in script, line 1839), so wait one tick of `pdTick` before looking for it.
- No DBG flag forces it. `DBG.pd` only allows the pitching half in a manual rig; `DBG.nopd` blocks the half.
- The honest way in a real game: pitch one full half inning. Whoever finishes a half comes off it at .2 or less (`S.pStam=Math.min(S.pStam,.2)`, line 2057), so the chip is up from the first pitch of your next pitching half unless you change pitchers.

## Markup

Built in script, appended to `#pd` (line 1839):

`<button id="pdgas" type="button">GASSED<small>CHANGE PITCHER?</small></button>`

## CSS: every rule (all on line 545)

```
#pdgas{position:absolute;left:50%;top:214px;transform:translateX(-50%);opacity:0;pointer-events:none;font:inherit;font-size:15px;line-height:1.05;padding:8px 14px 6px;border-radius:12px;border:3px solid #000;color:#1a1200;background:linear-gradient(#ffe36a,#ffb41f);box-shadow:0 4px 0 #000;touch-action:manipulation;z-index:6;white-space:nowrap}
#pdgas small{display:block;font-size:11px;letter-spacing:.06em}
#pdgas.on{opacity:1;pointer-events:auto;animation:gobtn .5s ease-in-out infinite alternate}
```

- That is all of it. `pdgas` appears 3 times in the CSS, all on line 545. There is NO phone rule, NO sideways (landscape) rule, NO `#hud.mob` or `.pdw` variant. It is `top:214px`, centered, on every screen.
- Font: inherited from `#pd` (line 550: the display face, italic).
- Keyframes (line 236): `@keyframes gobtn{from{transform:translateX(-50%) scale(1)}to{transform:translateX(-50%) scale(1.09)}}`. So it breathes from 100% to 109% and back, .5 s each way, forever.
- Size worked out from the CSS: about 47 px tall (15.75 + 11.55 text, 14 padding, 6 border), plus a 4 px hard shadow. Width depends on the font; about 150 px is my estimate for CHANGE PITCHER? at 11 px.
- It fades by opacity only (0 or 1, no transition), and takes no taps when off.

## When it shows and hides (line 1841, checked every frame from `pdTick`, line 1842)

- Shows: you are pitching (`PD.on`, state `pduel`), in the aim phase (`PD.ph===0`), stamina under 30% (`S.pStam<.3`), not in the pitching tour (`PD.gt`), not during the hitter's walk-up (`PD.wk`), game not paused, and the chip has been tapped fewer than 3 times.
- **The "three times" rule is not about the bullpen.** `PGN` counts taps on this chip, kept in localStorage `mm_pchg` (lines 1839 to 1840). It is for the life of the device, not per game. After the third tap ever, the chip never shows again on that phone. No other code reads or resets `mm_pchg`.
- Hides: any of the above goes false. In practice: the moment PITCH is pressed, during the walk-up, during the tour, when paused, or after a pitching change brings in a fresh arm.
- Also, the whole `#pd` layer is hidden while paused (`body.paused #pd{visibility:hidden}`, line 557) and during the walk-up card (`#hud.wk #pd`, line 556).

## What a tap does (line 1839)

1. Adds one to the tap count (`mm_pchg`).
2. Pauses the game (`setPaused(true)`).
3. Opens the pitching staff list (`staffOpen()`, line 1953): every arm with his rating, hand, pitches; the man in the game marked IN THE GAME; anyone already pulled is grayed out and marked DONE FOR THE GAME.
4. Picking an arm (line 1954): the list closes, `staffApply(i,true)` brings him in, the game un-pauses. Each arm has his own tank: the new man brings his own stamina (full if he has not pitched), the man coming out keeps what he had and cannot come back (line 1949).
5. BACK closes the list only; the game stays paused.

It is the same staff list the change-pitcher button `#pchg` opens (line 1954).

## The stamina bar

- Element: `<span id="pdstam"><i></i></span>` inside the name plate `#pdtop` (markup line 1106). The fill is the `<i>`; width = stamina as a percent (line 1656).
- Rules: line 548: 150 x 7 px, dark track, white half-clear border; fill green `linear-gradient(90deg,#39ff6a,#b8ff5a)`. Line 600 (phone and PC wheel layout): 118 x 6 px, a STAMINA label after it (800 9px, white).
- Tired look: class `lo` when stamina is under 40% (`S.pStam<.4`, line 1656) turns the fill red to orange `linear-gradient(90deg,#ff4d2e,#ff9a3b)`. No pulse, no text change.
- **But the bar is switched off in this build.** Line 556: `#pdstam{display:none!important} /* (the stamina bar is hidden until it has a better home) */`. Nothing overrides it. So at BUILD 1066 the GASSED chip is the only stamina sign on the pitching screen (plus the lower mph on the pitch keys, below).

## What else changes when the arm is tired

`tired = max(0, .45 - stamina) / .45` (lines 1794, 1805): 0 at 45% stamina and up, .33 at 30% (where the chip comes on), 1 at empty.

- **Control:** scatter x (1 + .9·tired) (line 1807). Up to 90% wilder.
- **Break:** x (1 - .45·tired) (line 1809). Up to 45% less movement. The aiming preview arc shrinks the same way (line 1605).
- **Speed:** flight time x (1 + .16·tired) (line 1809), so up to 16% slower. The mph shown on the pitch keys drops with it (`pdMph`, line 1646).
- **Timing window:** the PERFECT release window x lerp(.6, 1, (stamina - .15)/.55) (line 1803): it starts to narrow from 70% stamina and is six-tenths size at 15% and below.
- **Hit harder:** when he is hit, the damage factor x (1 + .3·tired) (line 1917).
- **The wheel itself:** no change to its look, layout or the pitches on offer. Only the mph numbers.
- **Cost per pitch:** (.03 + .00018·velo + .03 if Juice) x (1.35 - stamina rating/200) (line 1806). Roughly 4% a pitch, so a fresh arm reaches the chip in about 16 to 17 pitches. A DRILL HIM pitch costs .03 (line 1800).
- **Between innings:** whoever finished the half is capped at 20% (line 2057). Stamina is full at the start of a game (line 4639).

## Where the chip sits (worked out, not viewed)

CSS boxes from the rules; the K zone, hitter and pitcher from projecting the pitching camera (line 6853) with its long lens (11 degrees upright, 14 wide, line 6941). Numbers for a right-handed hitter; a lefty mirrors left to right. Hitter placed .8 m off the plate center, which is my assumption.

**Upright phone, 440 x 956** (camera (-.5, 2.55, -26) looking at (.16, .35, 0)):

- Chip: y 214 to 261, centered at x 220, about x 145 to 295.
- K zone: x 197 to 304, y 326 to 450. The chip is about 65 px above the top of the zone, overlapping it left to right.
- Hitter: beside the zone, head near y 190, feet near y 545. His head is at the chip's height but off to the side (about 100 px from the zone's edge). The chip's outer end may come close to his head or his bat; this needs a still.
- Pitcher: hard on the left edge (x about 20), shoulder high at y 320, over the camera's shoulder. Clear of the chip.
- Pitch wheel (`#pdbtns`, line 605: right 104, bottom 164, 224 x 224): x 112 to 336, y 568 to 792. PITCH dial (`#pdgo`, line 618: 90 px, right 161, bottom 231): x 189 to 279, y 635 to 725. Aim pad (line 601): x 14 to 178, y 592 to 756. Name plate `#pdtop` at top 146, left 10 (line 597). The chip is about 300 px above the wheel and may sit just right of or under the name plate's row (146 + its height), worth checking.

**Sideways phone, 956 x 440** (camera (1.35, 2.55, -30) looking at (-.05, 1.2, 0)):

- Chip: still `top:214px`, so y 214 to 261, about x 403 to 553.
- K zone: x 458 to 492, y 223 to 262. **The chip sits right on top of the K zone.**
- Hitter: about x 427 or 523, head y 181, feet y 291. **The chip covers his body from the chest down.**
- Pitcher: x about 602, head y 201. Just right of the chip.
- Pitch wheel: x 628 to 852, y 52 to 276. Aim pad: x 14 to 178, y 180 to 344 (`--tbb` is 20 px under 520 tall, line 753).
- This breaks the design rule "text and callouts never cover players or controls", if the projection is right.

**PC, 1280 x 720** (same camera as sideways): chip y 214 to 261, x about 565 to 715; K zone x 608 to 662, y 365 to 428; hitter's head near y 297. The chip floats about 36 px above his head.

## SUGGESTION

- Give the chip a sideways rule (for example tie its `top` to the top bar, or dock it beside the name plate `#pdtop`), since a fixed 214 px lands on the zone when the screen is only 440 tall.
- Decide whether the lifetime 3-tap limit is wanted. As written, a player who uses the chip three times never sees it again, in any game, and with the stamina bar hidden he then has no sign at all that his arm is gone.
- Since every second pitching half starts at 20%, the chip is up from pitch one of that half. If that is the intent (push the bullpen), fine; if not, raise the between-innings cap.

## Not confirmed

- Nothing here was viewed in a running game. Positions are arithmetic from the CSS and the camera numbers.
- The chip's real width and height (font metrics), and whether it touches the hitter's head or bat upright.
- Where the hitter actually stands in x (I assumed .8 m off center) and his real height on screen.
- That the canvas and `#hud` both fill the whole screen on a notched phone (safe-area insets would shift the pad and plate, not the chip).
- The staff list's look, and what is on screen if BACK is pressed (game left paused).
- Whether `staffApply` plays any pitching-change scene or callout when the change is made from this chip.
- The forcing recipe was put together from the code and the `jz.js` rig; it was not run.
