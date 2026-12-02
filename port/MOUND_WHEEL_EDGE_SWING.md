# Mound spec: pitch wheel, crossed ball, Kraken swing (from index.html, read only)

Line numbers are for index.html as of 2 Dec. All CSS quoted is the phone / PC-wheel rule set (`#hud:is(.mob,.pdw)`; `pdw` is set on PC because `PW=true`, l.1653, l.1737), so phone and PC use the same wheel.

## 1. The pitch wheel

**The keys never move. The picked pitch is shown by highlighting its key, never by moving pitches between slots.**
- `pdList()` (l.1566) is the key order: the arm's own `STAFF[i].a` list (copied into `PPITCH` by `staffApply`, l.1949). FASTBALL is always first for every arm, so **key 0 is always FB**.
- `pdBtns()` (l.1567-1569) builds one key per pitch in that order and only rebuilds when the list changes (`B._sig`). Picking calls `pdPick(i)` (l.1645). That sets `PD.pk=i` and `PD.sel=true` and toggles class `on` on key i. Nothing is reordered.
- **Position** (l.1569). The wheel box `#pdbtns` is 224x224 px, `right:104px; bottom:164px` (l.605). Each key center is at `left = 112 + sin(a)*R`, `top = 112 - cos(a)*R`, with angles measured clockwise from 12 o'clock.
  - **Normal wheel (4 keys or fewer):** `a = 36 + k*42` degrees, R = 100. That puts key 0 (FB) at 36°, upper right and the topmost key, then 78°, 120° and 162°. Arms with 2 or 3 pitches just stop early. Keys are 54 px circles (l.606).
  - **Overdrive wheel (more than 4 keys, class `many`):** `a = k*21` degrees, R = 120, keys 44 px (l.609), and DRILL HIM is hidden (l.616).
- **Key face:** a white baseball (gradient `#ffffff → #ece9dd → #b9b5a6`, l.622) with seams rolling the way that pitch spins (`pdBallSvg`, l.1649-1651). The roll is 0.3 s per cycle for FASTBALL/METEOR/RISER/SINKER/CUTTER and 0.5 s for the rest. On the ball is the abbreviation from `PAB` (l.1550: FB, SL, CB, CH, SNK…) with the mph from `pdMph` under it (white, 11 px; 8 px on the many-key wheel).
  - The abbreviation color goes **by slot, not by pitch** (l.624): slot 1 `#ff5a3c`, slot 2 `#ffc93c`, slot 3 `#5cc4ff`, slot 4 `#d08cff`. Juice keys are `#ff9a3c`; Overdrive-only keys (`.odp`) are `#6fb0ff`.
- **Picked key** (`.on`, l.626, the rule that wins): `transform: scale(1.24)` (1.14 on the many-key wheel), an 8 px red ring `#ff2a2a` outside a 3 px dark ring, and a red glow that pulses (`pdselR`, 0.55 s alternate, ring 6 to 10 px, glow 10 to 30 px). z-index 3.
- **Unpicked keys** (l.627): `saturate(.55) brightness(.72)`, opacity .82, with a 0.12 s transition.
- **No pitch picked** (`.need`): all keys pulse in brightness (`pdneed`, 0.55 s).
- On a pick: class `tap` (press animation `pdpress`, 0.22 s) and `buzz(10)`.
- **Every new pitch starts on FB.** `pdFB()` (l.1798) and the ph 0 reset (l.1847) set `pk=0` and `sel=true`. In Overdrive, `sel=false`, so a pitch must be picked.
- **After PITCH is pressed** (`#pd.arm`, l.630, and `.thr`, l.550): the other keys, JUICE and DRILL are hidden and only the picked key stays. From phase 4 on (`.thr4`) the whole wheel is hidden.
- **The big dial** `#pdgo` (l.618-631, text set at l.1665):
  - 90 px circle at `right:161px; bottom:231px`, so its center sits 10 px left of the wheel's center and level with it.
  - It **never shows the pitch name or speed** (comment at l.1665: "the pitch's name and speed are on its key").
  - Text and look by state:
    - `PICK A<br>PITCH`: 14 px, green, pulsing.
    - `PITCH`: class `.rdy`, green gradient `#7dffa0 → #1fbf4f → #0a6a26`, breathing 0.95 s to scale 1.045, 23 px.
    - `TAP!`: phases 1 to 3, 25 px.
    - `DRILL!`: when the drill is armed.
  - Juice on: orange (`.jzg`). Overdrive on: blue (`.odg`).
- **Juice wheel** (class `jz`). `pdJz()` (l.1565) lists the arm's Juice pitches in the **master `jpl()` order**: METEOR, RISER, ZIG-ZAG, CORKSCREW, BOOMERANG, KNUCKLER. That is not the order written in the arm's `jz` list. Same 36°+42° layout, orange keys, flame on top (l.937-941).
  - Turning Juice on sets `pk=0` and `sel=false` (l.1588), so nothing is picked.
- **Overdrive wheel:** `pdJz()` followed by SUPERNOVA, GHOST BALL and BLACK HOLE, 5 to 7 keys. The **top key at 12 o'clock is the arm's first Juice pitch** in jpl order (ACE: METEOR).
- **JUICE key** (l.611): 74 px, `right:24px; bottom:346px`. Its center is about 155 px right of and 107 px above the wheel center, which is upper right. The CSS comment calls it "up and to the left of PITCH"; the numbers say upper right.
- **DRILL HIM:** 44 px, `right:83px; bottom:131px`.
- **Hint line** `#pdhint` (l.1662-1664):
  - Phase 0: `pdTell()` (l.1563), or else `'MOUSE AIMS · 1-4 PICKS · CLICK OR SPACE TO PITCH'` (PC) or `'AIM · HOLD PITCH · LET GO · TAP'` (phone).
  - The Juice nudge replaces it: `'JUICE READY · TAP FOR A NASTIER PITCH'`, `'▲ PUT HIM AWAY · TAP JUICE…'` or `'▲ OVERDRIVE READY · TAP IT: EVERY JUICE PITCH, FREE'`.
  - `pdTell` lines: `'JUICE ON · PICK A PITCH · COSTS 1 BAR'`, `'OVERDRIVE · PICK ANY JUICE PITCH · FREE'`, and, after the first 4 pitches, `'<NAME> · <PDESC>'`.
- **PC keys** (l.5399, l.1644):
  - `Digit1` to `Digit9` call `pdPick(k)` with no bounds check. A number beyond the list highlights nothing, but `pdQ` clamps it to the last pitch.
  - ArrowRight/ArrowDown step +1 and ArrowLeft/ArrowUp step -1, wrapping round.
  - The mouse wheel steps ±1, at most one step every 110 ms.
  - Shift or J presses JUICE, D drills, Space or Enter is `pdTap`.

## 2. The ball where it crossed, and edge pitches

- **Strike rule** `zoneHit` (l.3288-3289): `ZONE` runs x −.28 to .28 and y .5 to 1.15, and `BALL_R = .037`. A pitch is a strike if its center is inside the zone **grown by BALL_R on every side**. That is a plain grown rectangle, so the corners are square, not rounded. The comment: "any part of the ball touching the zone".
- **Where the ball crosses** is `PD.pt.tx/ty`: the aim plus scatter from the release grade (`pdThrow`, l.1807-1810). A grade-0 release turns into a meatball 72% of the time.
- **Edge number** `e` (`pdDecide`, l.1872) uses the ball's **center**: `max(|dx|/.28, |dy|/.325)`. 0 is dead center, 1 is the edge, and the zone with the ball's radius ends at about 1.13 across and 1.11 up and down.
- **The marker** `#pdland`, an HTML circle:
  - Look (l.557): off-white `#fbfaf2`, two red seam curves, a 2 px dark outline.
  - Ring by release: grade 2 (`q2`) adds a 4 px green ring `#39ff6a` and glow (blue `#4fb0ff` on a Juice pitch, l.567); grade 0 (`q0`) a 4 px red ring `#ff4d2e`; grade 1 has no ring.
  - Size: in `pdSvg` (l.1636) the radius is `max(5, r*.42)`, where r is the projected 0.0875 m. That makes it 0.0368 m, **the ball's true size**. A fallback in `pdTick` (l.1844) uses `.32` (0.028 m) whenever `pdSvg` does not run.
  - Label (`::after`, to the right): `PD.relQ` (PERFECT / GOOD / EARLY / LATE), plus `' · PAINTED'` when grade 2, in the zone and `e > .75` (l.1843). 13 px display font, colored like its ring.
  - `#pdmph` beside the zone shows `<mph><small>MPH · FB</small>`, plus `SWUNG EARLY/LATE` on a whiff (l.1845).
  - The yellow 3D aim ring `PD.mark` (l.1740) has opacity 0 with `PCI_BALL`.
  - The timing ring is re-centered on the crossing point (`lnd`, l.1629).
- **How long it stays.** It is shown in phase 4 only and fades out over the last 0.4 s of `landT = now + 2.6`.
  - Bug found by reading, not by running: line 1847 overwrites `PD._lp` with the phase number every frame. So line 1843 resets `landT` every frame and the fade never happens. **In practice the marker lasts exactly as long as phase 4** and disappears when phase 0 starts.
  - Phase 4 ends at `el >= 1.9 s` while the ring is up, otherwise 1.25 s (l.1869). On a strikeout `PD.t = now + 1.5`, about 3.4 s; on a plunk about 4.5 s.
  - No marker on a foul (`landT = 0`, l.2029) or a plunk.
  - **Nothing shortens it for borderline pitches, and no tap skips phase 4: not found.**
- **Edge treatment.** No zoom and no special highlight. Only words:
  - `'CALLED STRIKE n · PAINTED'` when `e > .8`; `'BALL n · JUST MISSED'` when `e < 1.25` (`timing`, colors `#58d6ff` and `#9aa3c7`, l.1996-1997).
  - The `paint` badge on a strikeout looking with `e > .75`.
- **KCALL** (l.1954), chosen in `pdKCall` (l.1955). Never the same call twice in a row.
  - Second strikeout or later of the half: `shove`.
  - Looking: `paint` ('PAINTED!', 'FROZE HIM!', 'ON THE BLACK!') if `e > .8`, otherwise `look`.
  - Swinging: `ugly` (buckled) if `R.ugly`; `gas` if Juice, or a perfect-release FB/METEOR/RISER; otherwise `swing`.
  - Shown with `pop(call, '<NAME> GOES DOWN SWINGING/CAUGHT LOOKING', 'cool')`. Cool style is `#7fe6ff` with a cyan glow (l.453).
- **Batting side** `pmk` (l.3911, l.6706, l.6804-6805): `echoBall`, a canvas ball with radius 0.052 m, scaled by `PT_S` (`rr/.052`, rr .022 to .05: the timing-circle ball's size, **not BALL_R**). Next to it: `<mph> MPH` and the pitch name. It lasts `PMK_T = 1.7 s`, or until the next windup.

## 3. The Kraken's swing while you pitch

- **Decided** when the ball leaves the hand (`pdDecide`, l.1871-1923, called at l.1863). `R.swing` comes from the chance `pS`. Then `R.kind` is `whiff`, `foul` (0.3, +0.16 if `e > .75`) or `play`.
  - `R.tim` is EARLY or LATE: 82% early on slow breaking stuff, 16% otherwise, with 'WAY ' added on a change of speeds.
  - `R.ugly` is set on a sharp-break whiff.
  - A plunk gives `PD.res = {hbp}` with no swing.
- **Timing** (l.1865). In phase 3, when `u = (now - t0)/dur >= .72`, a `swing` object is made: `{type: play && q > .6 ? 'power' : 'contact', done: true, miss: true, practice: true}`, with `SND.whoosh()`.
  - `updateClip` (l.5811-5814) whips the clip to the contact frame `tC` over `SW_T = .07 s`. The bat reaches the zone at `u = .72 + .07/dur`, slightly before the ball arrives.
  - `type` is not used by the clip code. **Power and contact swings look the same.**
- **Clips:** `idle` (or `idle2`), `hit` (load, contact, follow-through) and `strike` (the miss), set up at l.5768-5780.
  - Because `miss` is always true, every swing on the mound hands over to the **miss clip** after 0.07 s, **even on a foul or a ball in play** (`C.sw.miss && C.strike`, l.5815). The miss plays to `WHIFF_HOLD = 1.05 s` (l.5788).
  - On a ball in play the picture cuts to the flight (`pdResolve`, l.2001-2020).
- **Load during the windup** (l.5810): `incoming` is true in phase 3, or in phase 2 more than 0.5 s after `PD.wuT`. Phase 2 is the 1.0 s delivery. While `incoming`, he moves to the load frame `tL = tC - .22` at 1.25× rate.
- **Take / check swing** (l.5824-5826):
  - When `incoming` ends with no swing, a pitch within 0.24 m of the zone but **not** a strike gets a check swing: the hands go halfway to contact on a sine, over 0.66 s.
  - Anything else is held at the load for 0.5 s, then he eases back.
- **Frozen reaction** (l.1996, l.5841): on a called strike (not strike 3) with `PD.ex >= .6`, half the time, never twice within 14 s and never the same clip twice running, a random `d_*` clip plays (not `d_mad` or `d_disbelief`), 0.3 s later, for 1.7 s.
- **Plunk:** `c_hbpfall`, then `c_kipup` (45%) or `c_hbpup` (l.5843).
- **Timing bar after a swing** (l.1991): the CPU bar shows `BATTER · EARLY/LATE`, `… ON IT` on a foul, or `ON TIME` / `A LITTLE EARLY/LATE`.
- The batting-side `S.hRe` and `S.kOut` reactions do not run on the mound.
