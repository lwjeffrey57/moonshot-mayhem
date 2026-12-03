# Callouts for balls hit in Overdrive (answer to Unity Q47, web BUILD 1066)

Written 3 Dec from a read of the code by a helper, then **checked in a running game** with `tools/checks/odcall.js` and `od.js`. Measured on the upright phone (440 wide): the call is 37.84 px either way; plain homer call color rgb(255,138,46) with shadow `0 4px 0 #05060f, 0 0 38px rgba(255,110,40,.75)`; Overdrive call color rgb(234,250,255) with shadow `0 4px 0 #04102a, 0 -6px 12px #58d6ff, 0 -16px 26px #2a8cff, 0 -30px 44px rgba(40,110,255,.75)`; the read-out chip under it goes to text rgb(143,232,255) with border rgb(88,214,255). Still `port/look/phone_186`: left column the calls as the web shows them today (GONE!, SINGLE!, OUT!), right column the same calls in the Overdrive style. **Only the homer on the right is what the web build really does. The blue SINGLE! and OUT! are a trial made by switching the class on by hand: in the web build an Overdrive single or out gets the ordinary call.** Whether Unity should turn every Overdrive ball blue is the owner's call: `OWNER_DECISIONS.md` D48.

Read from the code only. Line numbers are index.html lines.

**The headline: `odhr` is for Overdrive HOME RUNS only.** An Overdrive single or an Overdrive out never gets the blue callout style. Their calls are drawn in the same orange `hot` style as a Juice ball; only the ball itself (trail, glow, contact burst) is blue.

## HOW TO FORCE EACH ONE (for the person shooting stills)

Handles: `__mm.S`, `__mm.DBG` (line 7352). Overdrive on: `S.over=true;S.overOn=true;S.juice=1;S.apoG=true` (`S.apoG` blocks the Apollo shot, line 4972). `DBG.auto=true` makes the game take a power swing on time (line 6796); in Overdrive that swing is a Juice swing (`tb`, line 6803).

**Every `DBG.shot` value that exists (line 4961):**

| Value | What it hits |
|---|---|
| `'hr'` | a homer: 28 to 31 degrees, 49 to 50.5 m/s, within 15 degrees of center |
| `'gb'` | a ground ball: -6 to -2 degrees, 36 to 40 m/s. Out or hit, whatever the fielders make of it |
| `'wall'` | a liner off the tall wall in right-center: a hit (the test scenes call it the double off the wall) |
| `'comeback'` | a liner back at the pitcher (with `DBG.snag=true`: chest high and he gloves it, an out) |
| `'cove'` | a homer into the Cove |
| `'out'` | NOT an out. It means out of the park: 29 to 32 degrees at 58 m/s, onto the Moon |
| `'eye'` | a homer off the batter's eye |
| `'foul'` | a foul into the seats |

There is no `DBG.shot` value for a clean single or for a fly out. Closest recipes:

- **Overdrive homer, plain (no show):** Overdrive flags + `S.odUsed={rev:1,lamp:1,sat:1,earth:1}` + `DBG.auto=true; DBG.shot='hr'`. Add `DBG.trail=true` to stop the hitter being admired and `DBG.aerial=false`. With every show used, `odAvail()` is empty (line 5263) so no orbit show (line 5000).
- **Overdrive show homer:** `DBG.shot='hr'` with one of `DBG.orbit` (earth), `DBG.rev`, `DBG.sat`, `DBG.lamp` (line 5000).
- **Overdrive hit:** `DBG.shot='wall'` (a sure hit, a double). For a single: `DBG.shot='gb'` with `DBG.beat=true` (the BEAT IT OUT test scene, bases empty) or plain `'gb'` and take the ones that get through. `DBG.fl='bloop'` forces a bloop (line 4950) but only on a natural swing, with no `DBG.shot`.
- **Overdrive out:** `DBG.shot='gb'` (take the ground outs); or `DBG.shot='comeback'` + `DBG.snag=true` (liner snagged by the pitcher); or `DBG.pop=true` with `DBG.auto=true` and NO `DBG.shot` (a pop-up, line 4946; `DBG.shot` would overwrite its angle); or `DBG.shot='hr'` + `DBG.rob=true` (robbed at the wall, line 4846, only when the ball hangs long enough and a fielder can get there, so it may take a few tries).
- **Badge warning:** the first Overdrive homer earns the badge `odhr` (PRIME TIME, line 5162). A fresh badge takes the place of the callout that fires with it (line 3730), so GONE! may come up as a gold badge plate (`#bdg`, not blue). To shoot the blue GONE!, do it on a second Overdrive homer, with the badges already earned.
- Overdrive lasts one at-bat; set the flags again for each shot.

## Every `odhr` rule in the CSS (all on line 522)

```
#hud.odhr #pop .t,#hud.odhr #shout{color:#eafaff!important;text-shadow:0 clamp(4px,.6vw,6px) 0 #04102a,0 -6px 12px #58d6ff,0 -16px 26px #2a8cff,0 -30px 44px rgba(40,110,255,.75)!important}
#hud.odhr #pop.go .t{animation:odCallTxt .2s steps(3) infinite}
#hud.odhr #shout.go{animation:shoutIn 1.5s cubic-bezier(.2,1.4,.4,1) forwards,odCallTxt .2s steps(3) infinite}
@keyframes odCallTxt{0%{filter:drop-shadow(0 -3px 5px #58d6ff)}50%{filter:drop-shadow(2px -7px 9px #2a8cff)}100%{filter:drop-shadow(-2px -5px 7px #58d6ff)}}
#hud.odhr #pop .s{color:#8fe8ff!important;border-color:#58d6ff!important}
```

- `odhr` appears 5 times in the CSS, all on line 522. Those are the only rules.
- **There is no `odhr` rule for `#tim`** (the timing line), for the tape measure number `#dft`, the landing number `#hrft`, the DISTANCE row, or the badge plate `#bdg`. They look the same as on any homer.
- Big word (`.t`) and plate shout (`#shout`): pale blue-white #eafaff. Four shadows: a hard drop edge 0 / 4 to 6 px / no blur, navy #04102a; then three flames going UP: -6 px blur 12 #58d6ff, -16 px blur 26 #2a8cff, -30 px blur 44 rgba(40,110,255,.75). The black outline is the ordinary one (`-webkit-text-stroke:clamp(5px,1vw,9px) #05060f`, line 450), not changed.
- Sub-line chip (`.s`): text #8fe8ff, border color #58d6ff. Everything else is the ordinary chip (line 454: dark plate rgba(6,7,20,.84), 2 px border, radius 8, hard shadow).
- The `!important` beats `hot`, `cool`, `plain` and `grn`, so every `#pop` call during the homer is blue whatever class it was sent with.
- The old shared keyframes `odCall` (line 523, same three steps) are still used by the OVERDRIVE button (line 796), not by the callout.

## `odCallTxt`, frame by frame

.2 s loop, `steps(3)` applied to each half, so 6 held frames of about 33 ms. Each is one extra drop-shadow (x, y, blur, color) on top of the text shadows:

| Time | x | y | blur | color |
|---|---|---|---|---|
| 0 to 33 ms | 0 | -3 | 5 | #58d6ff |
| 33 to 67 ms | .67 | -4.33 | 6.33 | about #49bdff |
| 67 to 100 ms | 1.33 | -5.67 | 7.67 | about #39a5ff |
| 100 to 133 ms | 2 | -7 | 9 | #2a8cff |
| 133 to 167 ms | .67 | -6.33 | 8.33 | about #39a5ff |
| 167 to 200 ms | -.67 | -5.67 | 7.67 | about #49bdff |

Then it snaps back to the first frame. The 100% keyframe (-2, -5, 7, #58d6ff) is never held. A blue flame licking up and side to side, 5 times a second. It runs only while the call has class `go` (it is on screen). No reduced-motion rule turns it off.

## When the class goes on and comes off (line 2070, checked every frame)

```
o = flight && flight.od && flight.play.type==='hr' && (!flight.done || S.state==='trot' || S.state==='celebrate')
```

- `flight.od` = Overdrive was on at contact: `od:!!(S.over&&S.overOn)` (line 4997).
- **On:** the frame after contact on any Overdrive ball the game has judged a home run. That covers plain Overdrive homers, the orbit shows (rev, earth, satellite, saucer, light tower), the Apollo shot and Cove homers.
- **Off:** when the flight is done AND the game has left the celebration and the trot (next hitter), or when a new ball is hit.
- **Not on for:** Overdrive singles, doubles, triples, outs, fouls. A homer robbed at the wall is judged an out, so not that either.
- **Batting only:** balls the visitors hit while you pitch are built with `od:false` (lines 2001, 2018).

## Which calls it changes

Anything written to `#pop` or `#shout` while the class is on:

- At contact: PERFECT! and the other promo calls (line 5048), the sharp calls ROPED! / SCORCHED! etc. (5049), CRUSHED! / SMOKED! etc. (5050), and the no-doubter word NO DOUBTER! / SEE YA! etc. when he is admired (5047). The class lands one frame after these are put up, so they read as blue.
- In flight: OUTTA HERE! (6779), OFF THE BATTER'S EYE! (6763), OFF THE LIGHT TOWER! (6754), OFF THE POLE! with its sub-line (6755), and the show calls LEFT ORBIT! / NEXT STOP: EARTH, WAY UP THERE!, DIRECT HIT!, ABDUCTED!, LIGHTS OUT! (6742, 6776, 6777).
- At the end: GONE! or GRAND SLAM! with the sub-line "NNN FT · +R RUN" in the blue-bordered chip (5172).
- Through the celebration and trot: the home-plate shout and MOONWALK! (`#shout`, lines 3827, 4175).
- Also blue on an Overdrive homer, by separate code: the timing-bar rocket (`#tmk` gets `pf od`, line 5053; CSS lines 740 to 741, blue glow and a blue flame under the rocket), the ball's trail (.2, .55, 1) (4997), the ball glow 0x3a9bff (6774) and the contact burst (.3, .7, 1) (5017).

## Size versus the normal `hot` call

- **Same size.** No `odhr` rule sets a font size, position or scale. Big word: `clamp(36px,8.6vw,96px)` (line 440), about 38 px on a 440 px phone; long calls are shrunk to 90% of the screen width in script (line 3731). Sub-line: `clamp(15px,3.3vw,30px)` (line 454).
- Same entrance: `slam` 1.5 s (line 482; 3.2 s for long calls, line 483), tilted -2 degrees.
- Same spot: a `hot` call still gets its `margin-top:2vh` (line 483).
- What differs is color, the three upward flame shadows, the flicker, and the chip's text and border color.

## What a Juice (not Overdrive) ball gets instead

- The call is sent with class `hot` whenever the swing was a Juice swing (`tb?'hot':''`, lines 5047 to 5050). OUTTA HERE! and GONE! are always `hot`.
- `#pop.hot .t` (line 452): orange #ff8a2e, hard drop edge `0 clamp(4px,.7vw,7px) 0 #05060f`, one orange glow `0 0 38px rgba(255,110,40,.75)`. No flicker, no upward flames. Sits 2vh lower (line 483).
- A plain (no Juice) call is the default yellow #ffe53b with a yellow glow (line 451).
- The sub-line chip stays white text with the gray-white border.
- The ball: orange trail (1, .45, .1), orange glow 0xff6a1a, orange contact burst (1, .5, .15) (lines 4997, 6774, 5017).
- **An Overdrive single or out gets this same orange `hot` call** (an Overdrive swing is a Juice swing), with a blue ball. So in Overdrive the call color and the ball color only match on a homer.

## Not confirmed

- Nothing here was viewed in a running game. Every value is read from index.html at BUILD 1066.
- The six flicker frames are worked out from how `steps(3)` behaves between keyframes; the in-between colors are my arithmetic.
- That the contact call never shows one orange frame before the class lands (the class is set in the per-frame update at line 2070, the call at contact).
- Whether the class really holds through the whole trot in every case (for example a skipped trot, or a show homer that ends in another state).
- The forcing recipes were put together from the code and the test-scene list; none were run. `'gb'` can come out a hit or an out, `DBG.rob` and `DBG.beat` may take a few tries.
- Whether a fresh badge always replaces GONE! on the first Overdrive homer of a save, or only when the badge is new on that device.
