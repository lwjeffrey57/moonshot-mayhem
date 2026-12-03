# The CPU pitcher: his defeated clips, and the Krakens pitching change end to end

> **Checked in a running game (3 Dec, rig `tools/checks/pcg.js`).** The rest of this page was read from the code by a helper at BUILD 1064. The pitching change was then run in the rig (stills `port/look/phone_115` to `phone_120`, `pc_68`); what was confirmed is in `UNITY_REVIEW.md` items 267 and 268. The wrong-name bug this page reports on the IS DONE line was real and is fixed in BUILD 1065.

Read from `index.html` at BUILD 1063. Line numbers are for that build; search the names if they have moved. Web axes: mound at (0, y, -18.4), plate at the origin, center field is -z. Nothing here was run in a browser: it is all read from the code. Items I could not confirm are marked NOT CONFIRMED.

Shared facts for both answers:

- Lens: there is no special lens for any of these shots. Every one uses the normal field of view, `camera.userData.baseFov = clamp(2*atan(tan(31 deg)/aspect), 42, 68)` vertical degrees (line 2133; about 42 on a 16:9 PC or a phone held sideways, 68 on an upright phone), plus the usual `fovKick` and `wkFov` (line 6941).
- All the pitcher close-ups share one camera branch, line 6909. While it runs, `pcutT=now`, which puts class `pcut` on `#hud` (line 2105). With `pcut` on: the top bar `#tbar`, `#tim`, the batter card `#card`, `#hitinfo`, `#pitchinfo` and `#sharp` are hidden (CSS line 293), and the callout `#pop` is placed in the gap between the top bar and the pitcher's head (head anchor `pcutH` = (0, 2.3, -18.4), lines 1465, 2106 to 2111). If the gap is tight the call is shrunk (down to 40 percent); only with no usable gap does it go to the foot of the screen. Callout type is smaller on these shots: `.t` `clamp(24px,6.2vw,64px)`, `.s` `clamp(13px,2.6vw,22px)` (lines 294, 455).
- A callout `pop(t, s, cls, long)` stays 1.7 s, or 3.3 s when `long` is true (line 3731 area, `popUntil`).
- Skips: on a phone a touch anywhere is routed to `doSwing('contact')` in these states (line 5432); on PC the swing buttons or keys do the same. `doSwing` then jumps the state clock (lines 5333 to 5340).

---

## Q31. The CPU pitcher "wearing it" (his defeated clips)

### The clips

- His defeat clips are every clip on his body whose name starts `d_`, except `d_mad`, `d_disbelief` and `d_slam` (those three are hitter only). Built in `setupPitcher` as `MX.pit.defs` (line 6041). In the clip library (`ely_clips.min.json`, see `port/data/ASSETS.md`) that leaves three: **`d_1`, `d_2`, `d_3`, each 3.40 s**. Only bone rotations and the hips' position are kept from each clip.
- NOT CONFIRMED: what each of the three looks like (head down, hands on knees, and so on). The code does not say; it needs a still or the clip itself.
- One more clip for the same mood: **`p_sadwalk`** (1.47 s, looped), the walk off the mound when he is pulled. That is Q32.
- There is no separate "knocked out" or "walk-off loss" clip. `p_loser` is the HITTER'S taunt (the L sign thrown at the pitcher), not a pitcher clip.

### How one is picked

`updatePitcher`, lines 6493 to 6496. `P.defA = P.defs[(Math.random()*P.defs.length)|0]`: an even one-in-three draw each time a new moment starts (`P.defF` holds the key of the moment). **There is no no-repeat rule**: the same clip can come up twice running. The clip plays once from 0 and holds on its last frame (`time = min(dur-.02, de)`); it is never looped.

### When he plays one (four moments)

| # | Moment | Rule and odds | Camera | How long on him | On screen | Skip |
|---|---|---|---|---|---|---|
| A | No-doubter, in the background | Every homer where the hitter admires it (`flight.admire` set, line 5040: `show` or `admire`). Starts 1.3 s after contact, blends in over 0.4 s (line 6495: `de = now-flight.t0-1.3`, weight `ease(de/.4)`) | None of his own. The picture stays on the hitter, "low, from the pitcher's side" (line 6918), then on the ball. NOT CONFIRMED whether he is in frame at all in those shots | n/a | The no-doubter call (`NO DOUBTER!`, `SEE YA!` and the rest, line 5047) | Tap cuts the admire shot (`flight.A`, line 5342) |
| B | Homer: "the pitcher cut" instead of the trot | Only on homers that get a trot (admire homer, walk-ups on, not a fast mode, line 5177). Then `TROT.pcut` = 35 percent (`Math.random()<.35`, line 4155), never when the plate celebration is `p_loser`, never with the moonwalk (line 4158), and only if he has defeat clips | `camPos (1.3, 1.25, -15.4)`, `camLook (0, 1.25, -18.4)`, fixed, no move (line 6909, last branch) | `TROT.celT` = **2.5 s** (line 4159; a normal trot is 3.05). Then a hard cut to the hitter already at the plate celebrating for 2.8 s (flash .4, crowd pump, line 4179 area) | `GONE!` (or the feat call), sub line `NNN FT · +N RUN(S)`, class `hot`, long (line 5172), sitting above his head. Top bar and cards hidden. The runner is hidden while the camera is on the pitcher (line 4170) | Tap ends the whole trot scene at once (`S.t=now-TROT.dur`, line 5333): straight to the next hitter |
| C | After the hitter's "loser" sign | Plate celebration `p_loser` is picked 22 percent of the time at its place in the chain (line 4150; `DBG.loser` forces it). Hitter faces the mound and gives the L from 3.05 s; **2.1 s** into that, cut to the pitcher (`pitCut()`, line 4164) | Same camera as B: (1.3, 1.25, -15.4) looking at (0, 1.25, -18.4). Before the cut the plate camera is (1.1, 1.35, -3.6) (line 4178) | **2.15 s**: from 5.15 s to 7.30 s of the trot scene (`TROT.dur = celT + 4.25`, line 4160). His clip starts over from 0 on the cut, at full weight, so the camera catches the start | Whatever is left of `GONE!` (it has usually timed out by 5.15 s) | Same as B |
| D | After a run-scoring hit or a triple (`pdef`) | A hit (not a homer) that drives in a run, or any triple; nothing else queued (`!S.next`); walk-ups on; **40 percent**; never after two such hits running (`S.pdLast`, lines 5213 to 5214: it resets on the next hit that does not get the cut, and at game start) | Same camera as B | `PDEF` = **2.0 s** (line 5303), clip from 0 at full weight | The hit's own callout if it is still up; top bar and cards hidden | Tap ends it (`S.t=now-PDEF`, line 5339). Then `toReady(PACE.newBatter)`: the next hitter, first pitch about 2.9 s later (line 6695) |

Timeline, moment B (seconds since `S.state='trot'`): 0.0 cut to the pitcher, defeat clip starts; 2.5 flash and cut to the plate, celebration starts; 5.3 scene ends (`TROT.dur = 2.5 + 2.8`), next hitter or game over.

Timeline, moment C: 0.0 trot (runner rounding the bases, 3.05 s); 3.05 cut to the plate, `p_loser` (3.25 s clip) starts; 5.15 cut to the pitcher, defeat clip from 0; 7.30 scene ends.

### What does NOT trigger one

- A plain homer with no admire and no trot: nothing from him.
- A walk-off: no pitcher reaction of its own. A walk-off homer runs the same trot (so B or C can happen), then the game ends (line 6699); any other walk-off goes straight to the end screen (`toReady`, line 4256).
- Being pulled: no defeat clip; he does the `p_sadwalk` (Q32).
- Walks, singles with nobody scoring, doubles with nobody scoring: nothing.

### The opposite: his strikeout celebration (brief)

`strike()`, lines 5119 to 5125. On strike three (walk-ups on): callout `STRUCK OUT` with `SWINGING` or `CAUGHT LOOKING`, class `cool`. The camera holds the hitter's sulk (a `d_` clip on the HITTER) for `DEF_CUT` = 1.6 s, then cuts to the pitcher until `DEFEAT` = 3.5 s: camera slides from (1.6, 1.35, -13.8) to (1.1, 1.35, -14.6), looking at (0, 1.45, -18.4) (line 6886). His clip is a random `p_` taunt from his own routines (not sadwalk, dying, step, mound, facefall, kogut, groin, stagger, upper, loosen, letters, spell); on an early-show strikeout only `WILD_TAUNT` (p_twerk, p_chicken, p_backflip, p_bboy, p_macarena, p_runman). Blend .35 s in and out (line 6481). No no-repeat rule. A tap from .15 s in skips it (line 5346). Next hitter after `DEFEAT + .75` s.

---

## Q32. CPU pitching changes, end to end

### The rule (when the Krakens go to the pen)

Checked in `setBatter()` each time a new hitter is set (line 4016):

```
!S.mode && S.bi>=3 && S.pChanges<2 &&
 ( S.runs - S.pRuns0 >= 3   ||   (S.inning===3 && !S.pc3 && (S.pc3=true) && Math.random()<.5) )
```

- Regular game only (`!S.mode`: not practice, Derby or Gauntlet).
- Not before the fourth hitter of the game (`S.bi>=3`).
- **Three runs charged to the man on the mound** (`S.runs - S.pRuns0`; `pRuns0` is set to the score when he came in). Runs only: hits, pitches and innings are not counted.
- Or, **a coin flip the first time a hitter is set in the third inning** (rolled once, `S.pc3`).
- **At most two changes a game.**
- It is skipped for a hitter if the pitcher's Overdrive was just being cleared (`if(S.pOver){...} else if(...)`, line 4013 to 4016).
- What happens at that moment (line 4017): `S.pChanges++`, `S.pRuns0=S.runs`, `S.pName = BULLPEN[(S.pStart+S.pChanges) % 5]`, `S.pcPending=true`. The new arm's meter: `S.heat=.667` (two of three bars), or, if `podFree()` and a 40 percent roll, `S.heat=1` and already in Overdrive (`S.pOver`).
- Order of arms (line 4269): `BULLPEN = MAC #99, CARLOS #66, LEE #48 (left), BRAXX #40, MALGOR #6 (left)`. The starter is `gamesPlayed % 5`; relievers follow in list order.

The scene itself starts in `toReady()` (line 4260) when `S.pcPending` is set: `S.state='pchange'`, `S.t=now`.

### Timeline (seconds since `S.state='pchange'`; `PCW`=2.8, `PCH`=2.7, line 4270)

| Time | What happens | Code |
|---|---|---|
| 0.0 | **Walk-off starts** (only if walk-ups are on and he has `p_sadwalk`; otherwise the scene jumps straight to the 2.8 row and lasts 2.7 s total). `flash(.3)`, `cheer(.3,2.4)`, trophy check `badge1('chase')` (CHASED HIM). Callout, class `cool`, long (3.3 s): one of six, never the same twice running (`S.pcCall`): `KNOCKED OUT OF THE GAME!`, `HE'S TOAST!`, `YOU CHASED HIM!`, `YOU ROCKED HIM!`, `YOU SHELLED HIM!`, `HIT THE SHOWERS, SCRUB!`. Sub line: `<NAME> IS DONE` | 4261 to 4262 |
| 0.0 to 2.8 | **Old pitcher walks off**: `p_sadwalk` looped at full weight, moving at 0.75 units a second along direction (-0.94, 0, +0.34), that is toward the third-base dugout and a little toward the plate, facing where he walks (`rotation.y = atan2(-.94,.34)`). He covers 2.1 units; he does not reach a dugout, the cut comes first. Still the OLD body. Camera fixed: `camPos (1.3, 1.25, -15.4)`, `camLook (0, 1.25, -18.4)`; it does not follow him. Top bar and cards hidden; call sits above the mound head point | 6490 to 6491, 6909 |
| 2.8 | **Cut to the new arm** (`pcIntro()`): body swapped (`pitcherModel()`), back on the rubber. `flash(.45)`, `boo(.55)`, organ sting `neenaa` at .55, `buzz([40,60,40])`. Callout **`PITCHING CHANGE`**, no sub line, class `hot`, long (3.3 s). Top-bar caption `#pcap` becomes `PITCHER · <NAME>`. His card goes up (below). Camera now `camPos (1.3, 1.3, -14.2)`, `camLook (0, 2.2, -18.4)`: a step back and looking up, so from top to bottom the screen reads banner, card, his head | 4527 to 4530, 6696, 6909 |
| 2.8 to about 4.0 | Card may wait out of sight up to 1.2 s for his head shot (taken off his own model), then appears whole | 4524 to 4525 |
| 3.05 | **Warm-up pitch starts** (`wu = el - pcW - .25`): his normal delivery clip from the wind-up, never the stretch | 6498, 6504 to 6505 |
| 4.05 | Release (`wu=1`): `SND.pitch()`; a real ball leaves his hand and flies to (0, 0.8, -0.4) in 0.5 s with a small arc | 6499, 6501 |
| 4.55 | Mitt pop `SND.mitt(.7)`; ball hidden | 6499 |
| 5.5 | **Scene ends** (`PCH + pcW`). `S.podPending = !!S.pOver`; `toReady(PACE.newBatter)` | 6698 |
| after | Card and `pcp` class cleared within 0.12 s (line 4526). Normal batting camera. The next hitter gets his walk-up if one is due, then the first pitch after `PACE.newBatter` = 2.9 s. If the new arm came in hot, his Overdrive reveal (`pod`) runs once the hitter is set, and the explainer card the first time | 3714, 4266, 4017 |

### His card

`pitCard(P)`, line 4523. It is the hitter's walk-up card `#walk` reused with classes `pc pcp`:

- `#wnum`: his number. `#wname`: his name (`pdn(P)`: initial and surname; today all five have no initial).
- `#wrat`: two tags, `THROWS LEFT` or `THROWS RIGHT`, and `KRAKENS PITCHER` (800 11px, letter-spacing .1em, color #dfe5ff, line 211).
- `#wspot`: **`NOW PITCHING`**. `#wskip`: empty. `#wface`: head shot, 64 px.
- Place: its bottom edge rides 18 px above the top of his head on screen (head bone + 0.52), never higher than 150 px from the top on a phone or 96 px on PC (`pcardTick`, lines 7251 to 7252). The `PITCHING CHANGE` call sits at least 26 px above the card's top (line 2108). No ratings, no pitch list, no tier color on this card.

### Things that are NOT in the CPU's change

- **No walk in** for the new pitcher: he is simply on the rubber at the cut.
- **No `p_loosen` or `p_spell`**, and no `NOW PITCHING` callout. Those (line 1842) belong to the PLAYER'S own pitcher when you take the mound or change your own arm. For the CPU, `NOW PITCHING` is only the small line on the card.
- No stats line (innings, runs) for the man leaving.
- The ribbon board shows `PITCHING CHANGE` / `HIT THE SHOWERS` during the scene (line 2637, key `change` from line 2099).

### Skip

`doSwing`, line 5340: **first tap skips the walk-off** (jumps to 2.8, the new arm), **second tap skips the new arm** (jumps to the end). With walk-ups off there is no walk-off and one tap ends it.

### Looks like a bug (flagging, not fixed)

The sub line `<NAME> IS DONE` uses `BULLPEN[(S.pChanges + 4) % 5]` (line 4262), which leaves out `S.pStart`. It names the right man only when MAC started (first game after a reload, and every fifth game). In other games it names the wrong pitcher. The right index would be `(S.pStart + S.pChanges - 1) % 5`. Unity should use the real outgoing pitcher.

---

## Forcing each scene in a rig

`window.__mm` exposes `S`, `DBG`, `TROT`, `toReady`, `now()`, `sim`, `step`, `MX` (line 7352); `window.__bp(k)` returns `BULLPEN[k]`. The test menu's scene table is at lines 5495 to 5546. None of the recipes below was run by me.

| Scene | Force it | Stills (seconds) |
|---|---|---|
| Pitching change | Test menu: `PITCHING CHANGE` = `DBG.pc=true` (line 5546); it fires when the next hitter comes up (it overrides the fourth-hitter, three-run and two-a-game limits). Set `DBG.pc=false` once `S.state==='pchange'` or every new hitter triggers another. Direct route (not tested): `S.pChanges++; S.pName=__bp((S.pStart+S.pChanges)%5); S.pcPending=true; __mm.toReady()` | From `S.t` of `pchange`: walk-off at 0.4, 1.4, 2.5; new arm with banner and card at 4.0 (card is surely up, top of the wind-up); ball in flight at 4.3; after the mitt at 4.8 |
| Pitcher wearing it after a hit (D) | Test menu `PITCHER WEARING IT AFTER A RUN SCORES` = `DBG.pdef=true` (line 5515), then a run-scoring hit or a triple; `S.pdLast` must be false | From `S.t` of `pdef`: 0.4, 1.0, 1.8 (ends at 2.0) |
| Homer, pitcher cut (B) | Test menu `HOMER: CUT TO THE PITCHER WEARING IT` = `{auto:true, shot:'hr', pcut:true}` (line 5501). Add `DBG.admire='admire'` so the homer is sure to get a trot (first homer of a game gets one anyway). The moonwalk (30 percent) or `p_loser` (22 percent) can still cancel it: check `__mm.TROT.pcut===true` after `S.state==='trot'`, or set `DBG.cel` to a plate clip such as `'w_flair'` to rule out `p_loser` | From `S.t` of `trot`: 0.4, 1.3, 2.3 (cut to the plate at 2.5) |
| Loser sign, then the pitcher (C) | Test menu `HOMER: THE LOSER SIGN AT THE PITCHER` = `{auto:true, shot:'hr', loser:true}` (line 5502), plus `DBG.admire='admire'`. If `TROT.mw` is true the times below move 3.3 s later (use `TROT.celT + 2.1`) | From `S.t` of `trot`: hitter's L sign at 3.6 and 4.8; pitcher at 5.4, 6.2, 7.1 (ends 7.3) |
| His strikeout celebration | Test menu `STRIKEOUT REACTION AND THE PITCHER RUBBING IT IN` = `{mad:true, staunt:true}`, sets two strikes (line 5544); then swing through one or take one | From `S.kOut.t`: hitter's sulk at 0.8; pitcher at 2.0, 2.8, 3.3 (ends 3.5) |

To see all three defeat clips, re-run D or B several times: the pick is random with no way to force one from `DBG` (NOT CONFIRMED that there is no other hook; I found none). A rig could set `__mm.MX.pit.defA` and `defF` by hand, but the next new moment redraws it.
