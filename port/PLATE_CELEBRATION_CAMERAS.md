# Cameras for the home-plate celebration after a homer

> **Checked in a running game (3 Dec, BUILD 1064, rigs `tools/checks/orb.js` and `tools/checks/cel.js`).** The rest of this page was read from the code by a helper. What the rig confirmed and what it did not is in the review item named here: `UNITY_REVIEW.md` item 259. One correction that applies to the whole page: where it gives the lens as 42 degrees on a wide screen and 68 on an upright phone, that is the base lens from line 2133. The rig's stills read about 13 degrees wider (55 at 1280x720, 81 at 440x956). I believe that is the lens kick from contact not dying away while the rig fast-forwards, not what a player sees a few seconds after contact, but I have not proven it. Build to the code's base lens and use the stills for where things sit, not for how wide the lens is.

Read from `index.html` with the build tag reading BUILD 1064 (line 1243). Line numbers are for that file. Web axes: plate at (0, 0, 0), mound at z = -18.4, center field is -z, third base at (-19.4, -19.4), first at (19.4, -19.4) (`BASES`, line 4113). Units are meters and seconds.

## The short answer

**The camera does not differ per clip.** There are four camera rules in all, and the clip only matters in one case (the "loser" sign):

1. **Every clip except `p_loser`:** one fixed, low shot from in front of him, hard cut, no move at all.
2. **`p_loser` (the taunt at the pitcher):** its own fixed shot from the mound side, then a cut to the pitcher wearing it.
3. **Moonwalk finish:** a side-on tracking shot for the glide home, then rule 1 or 2 for the celebration.
4. **Locked In on a homer with no trot:** its own shot at the plate, in state `celebrate`.

No dolly, no orbit, no push-in, no FOV change on any of them. All four are hard cuts: the trot camera is copied straight to the camera every frame with no easing (`camPos.copy(TROT.cam)` line 6910, `camera.position.copy(camPos)` line 6933). Phone and PC use the same positions and look-ats. The only phone/PC differences are the lens (it follows the screen shape, see below) and where the words sit.

## When there is a plate celebration at all

- The trot and plate celebration only run on a homer where the hitter "admires" it: `if(f.admire&&WALK.on&&!S.mode)startTrot();` (line 5177). So: walk-ups switched on (`WALK.on`, line 4028/4029), not practice, Derby or Gauntlet (`S.mode`), and `flight.admire` set.
- `flight.admire` is decided at contact (line 5040, variable `kind`): never if the ball is bound for the lava (`tr.cove`), 600 ft or more (not orbit), or `DBG.trail`. Otherwise: always `'show'` on an early homer (`earlyShow(S.hrs)`, line 3925: the first homer of a game, the first two in the player's first three games); on a Juice swing or 500 ft and up, 34% `'show'`, 16% `'admire'`; from 440 ft, 30% `'admire'`; else none.
- Every other homer has **no plate celebration**: state `celebrate` for `readyDur` 3.1 s (1.3 s in the modes) (line 5174), camera on the fireworks (below).
- `startTrot()` also fails quietly (no trot) if there is no free runner body or no jog clip (line 4145).

## How the trot leads in (state `trot`, `startTrot` line 4145, `updateTrot` line 4166)

Clock `e = now - S.t`, starting the moment the ball lands (line 5174 sets `celebrate`, line 5177 swaps it to `trot` in the same frame). The picture before it is whatever homer camera was up (the hold on the hitter, line 6918 to 6920, then the ball camera); the trot shot comes in as a hard cut.

| Phase | When | What he does | Camera position (`TROT.cam`) | Look-at | Line |
|---|---|---|---|---|---|
| Rounding the bases | `e` 0 to `TROT.celT` = 3.05 s | Runner body (`R.jogAct`, clip `jog` at 1.25x; `turn` clip within 0.17 of a bag) goes from 1.7 bases to 3.5 bases (`TROT.segs=[[0,celT,1.7,3.5]]`). Body scale `FSCALE.inf` 1.22 easing to 1.0 between 3.35 and 3.95 bases | Taken from the spot 0.3 of a base ahead of him on the path: that spot, pushed 3.5 m straight away from the point (0, -19.4) (about the mound), height 1.5. It moves with him every frame (a tracking shot from outside the basepath, ahead of him) | The runner, height 1.3 | 4159, 4170, 4173, 4183, 6910 |
| Variety: cut to the pitcher instead (`TROT.pcut`) | `e` 0 to `celT` = 2.5 s. Odds 35% (`Math.random()<.35`), never with `p_loser`, never with the moonwalk, needs a pitcher with defeat clips | Runner hidden (`root.visible=!(TROT.pcut&&seg)`); the pitcher wears it | (1.3, 1.25, -15.4) fixed | (0, 1.25, -18.4), raised 0.42 on a phone or 0.24 on PC (line 6935, because `pcutT` is set) | 4155, 4159, 4163, 4168, 6909 |
| Moonwalk (`TROT.mw`) | Added after the run: run is 1.7 to 3.7 bases in 3.05 s, then the glide 3.7 to 3.999 bases over `MW` = 3.3 s, so `celT` = 6.35 s. Odds 30%, never two trots running (`celLast2`), needs clip `c_moonwalk` | Turned around (`rotation.y+=PI`), clip `c_moonwalk` (1.03 s, looped) at 1.35x. 'MOONWALK!' shout and `crowdPump(.8)` on its first frame; shout top 30% of the screen on a phone, 24% on PC | Runner + (4.384, 1.25, -2.121): written as `_rv.x+.7071*4.6+.7071*1.6`, `1.25`, `_rv.z-.7071*4.6+.7071*1.6`. Side-on from the infield, tracks him every frame | The runner, height 1.3 | 4158, 4159, 4174, 4175, 4183 |
| **The cut to the plate** | At `e` = `celT` (3.05, or 2.5 with the pitcher cut, or 6.35 with the moonwalk) | Runner body set on the plate, facing `PI/4`; `flash(.4)`, `crowdPump()`; the hitter's own model takes over and the clip starts at time 0 on the cut | See the table below | | 4176 to 4180 |
| End | `e` = `TROT.dur` = `celT` + 2.8 s (+ 4.25 s for `p_loser`) | `endTrot()`, then next batter (`toReady(PACE.newBatter)`) or game over | | | 4160, 6699 |

A tap anywhere ends the whole trot at once: `S.t=now-TROT.dur` (line 5333).

## The table: camera per celebration kind at the plate

Lens for every row: `camera.userData.baseFov` (line 2133) = `clamp(2*atan(tan(31 deg)/aspect), 42, 68)` vertical degrees. That is 42 on any wide screen (16:9 PC and a phone held sideways), about 48.5 at 4:3, and 68 on an upright phone. Nothing in these shots changes it (`fovKick` from contact has died away by then; line 6941).

| Kind | Clips (seconds, from `ely_clips.min.json`) | Camera position | Look-at | Move | Starts / ends | Where he stands | Lines |
|---|---|---|---|---|---|---|---|
| **Every dance, flex, flip, kick, salute (all clips but `p_loser`)** | Dances: `p_dosido` 6.00, `p_shuffle` 3.80, `p_wavy` 4.00, `p_town` 3.83, `p_chick2` 3.80, `p_boogie` 3.60, `p_twerk` 3.60, `p_chicken` 3.60, `p_runman` 3.50, `w_macarena` 3.60, `w_salsa` 3.60, `w_salsa2` 2.43, `w_bdance` 3.20, `w_bboy` 2.27, `p_headspin` 0.83. Flips and kicks: `w_backflip` 3.40, `w_cartwheel` 3.53, `w_hurricane` 1.83, `w_flair` 1.00. Flex and strength: `w_lift` 3.40 (keeps the bat), `w_pushup` 1.53, `w_boxing` 1.73. Fired up: `p_joy` 1.87, `p_hype` 3.20, `p_fist` 1.40, `p_clap` 2.47, `p_threat` 3.40. Others: `w_salute` 2.83, `w_arrow` 3.60, `w_wave` 0.53 | **(1.5, 0.6, 2.7)** fixed: low, behind the plate on the first-base side, "ahead of him, looking back up the third-base line" | **(0, 1.15, 0)** (the runner root on the plate, height 1.15) | None. Static | Hard cut in at `celT`; held 2.8 s; ends with the trot | On the plate, `rotation.y = PI/4`, placed so the clip's reference spot is on the plate (`loc`) | 4179, 4180, 5867, 5868, 5896 to 5898, 6910 |
| **Taunt at the pitcher: `p_loser`** | `p_loser` 3.25 | Shot 1: **(1.1, 1.35, -3.6)** fixed (from the mound side of him). Shot 2: the pitcher, **(1.3, 1.25, -15.4)** | Shot 1: **(0, 1.3, 0)**. Shot 2: (0, 1.25, -18.4), plus 0.42 phone / 0.24 PC | None; one cut | Shot 1 from `celT` for 2.1 s; then `pitCut()>=0` cuts to the pitcher for the last 2.15 s (4.25 s in all) | On the plate, `rotation.y = PI` (turned to the mound) | 4160, 4164, 4179, 5897, 6909, 6910 |
| **Moonwalk finish** | Runner clip `c_moonwalk` 1.03 at 1.35x, then any plate clip above | Glide: runner + (4.384, 1.25, -2.121), tracking. Then the plate shot for whichever clip was picked | Glide: runner at 1.3. Then as above | Tracks the runner during the glide; hard cut to the plate shot | Glide 3.3 s, then the plate shot 2.8 s (4.25 s for `p_loser`) | Glides the last 30% of the line backwards | 4158, 4159, 4174 |
| **No clip found** (`TROT.clip` empty or missing on this body) | Runner body's own `c_fist` 1.40 (`R.fistAct`); if that is missing, the jog | Same (1.5, 0.6, 2.7) | (0, 1.15, 0) | None | Same 2.8 s | Runner body stays visible on the plate | 4180, 4181 |
| **Locked In, homer with a trot** | The trot's own clip; the blue fire goes up on him 0.2 s after the cut (`L.t=now+.2`) and follows his hips | **No camera change**: the plate shot of the row that applies | Same | None | Same | Same | 2080, 2086, 2077, 2078 |
| **Locked In, homer with no trot** (state `celebrate`, `LK.plate` true) | One of the first three that exist of `p_boogie`, `c_fist`, `w_flair`, `w_bboy`, `p_fist`, at random (`LOCKFX.clip`); loops if under 2.5 s, else holds its last frame | **(L.x + 2.6*sg, 1.9, L.z - 5.2)**, `sg` = -1 for a left-handed hitter, +1 otherwise; `L.x, L.z` are his hips, updated every frame (line 2078), so the shot follows him | **(L.x, 1.35, L.z)**, plus 0.42 phone / 0.24 PC (line 6935) | None beyond following his hips | Cuts in 0.65 s after the ball lands (`L.t=now+.7`, camera from `L.t-.05`); `readyDur` raised to at least 4.2 s, so about 3.55 s on him. Not skippable in its first 0.9 s (line 5344) | In the batter's box where he hit; other runners hidden (line 2091); no bat (line 6797) | 2086, 5864 to 5866, 6883 |
| **Homer with no trot, not Locked In** | No celebration clip | Eases toward (0, 18, -12) (`1-exp(-3*dt)` per frame); snaps there if coming from below y 3 or from far off | Eases toward (8, 58, -150): the fireworks over center field | Ease only | 3.1 s (`readyDur`), 1.3 s in the modes; a tap after 0.25 s ends it | Not shown | 5174, 5344, 6923, 6924 |

"Kind" is my grouping by clip name. The code has no kind field: only `p_loser` is treated differently.

### Clip length and time scale at the plate

- Every plate clip plays at **1.0x** from time 0 on the cut: `ci.a.time = ci.loop ? e % ci.dur : min(ci.dur-.01, max(0,e))` with `e = now - S.t - TROT.celT` (lines 5867, 5868).
- A clip shorter than 2.5 s loops (`const loop=c.duration<2.5`, line 5799): `p_headspin`, `p_joy`, `w_salsa2`, `w_bboy`, `w_flair`, `w_pushup`, `p_fist`, `p_clap`, `w_boxing`, `w_wave`, `w_hurricane`, `c_fist`.
- The window is fixed at 2.8 s whatever the clip, so anything longer is cut off there (for example `p_dosido` shows 2.8 of its 6.0 s). `p_loser` gets 4.25 s for its 3.25 s clip and holds its last frame.
- `p_hype` also fires `hypeUp()` (crowd pump and roar) 0.6 s after the cut (lines 4178, 3630).
- `w_hurricane` has its hips pinned in place on load (line 5798).
- The clip seconds above were read from `ely_clips.min.json` in the repo (they match `port/data/ASSETS.md`); the code itself only uses `c.duration`.

## How the clip is picked (`startTrot`, lines 4147 to 4153)

Pool: `celPool()` = `WILD_CEL` (31 clips, line 3926) that pass `celOK` (line 3922: level-gated by `CEL_LV` only in a release build) and that this body has. First match wins:

1. The player's signature `CEL_SIG` (`localStorage 'mm_sig'`, line 3923), once a game (`S.sigG`).
2. Playtest builds only (`PLAY_NEWEST_FIRST=!RELEASE`, line 2221): the first clip in `NEW_T` not yet shown this game (`S.newSeen`, reset each game at line 4639), in this order: `p_headspin`, `p_hype`, `p_dosido`, `p_town`, `p_shuffle`, `p_wavy`, `p_chick2`, `p_joy`.
3. On an early "show" homer (`wildTrot`, line 5040): a flat random pick from the pool, not `p_loser`, not the last one.
4. `w_flair` 24% (`<.24`), unless it was the last one.
5. `w_bboy` 30% (`<.3`), unless it was the last one.
6. `p_loser` 22% (`<.22`).
7. The hitter's own walk-up routine (`WALK.by`, line 4028) 35% (`<.35`), unless it was the last one. Walk-up-only routines (`WALK_ONLY`, line 3916) are swapped for a random pool clip by `celClip` (line 3924).
8. A random pick from the pool without `p_loser` and without the last one, with the 11 `CEL_FAV` clips (line 3924) counted three times each.
9. His own routine, else nothing (the fist pump row).

Rules on top: never the same clip twice running (`celLast`, shared with the celebrations on the bag, lines 4150 and 5211); `p_joy` is never the first celebration of a game (`S.celN`, line 4150); `DBG.cel` overrides everything (line 4153).

## Special cases

- **Grand slam:** no camera difference. The men on base are put ahead of him (each at least 0.75 of a base in front of the next, capped at 3.7 bases, line 4152). The plate shout is 'GRAND SALAMI!' (`flight.rbi>=4`, line 3833); the landing call is 'GRAND SLAM!' (line 5167).
- **Plate shout:** on the cut, one of `SHOUT_H` (line 3818), or 'OPPO TACO!' or a hot-streak call (lines 3832 to 3836), set over his head at world height 2.35; on a phone it is centered and never higher than 250 px from the top, on PC it follows him and never higher than 120 px.
- **Overdrive homer:** no camera difference at the plate; the HUD gets class `odhr` through the trot and `celebrate` (line 2070). Not confirmed: how often an orbit, satellite or light-tower homer also gets `admire` and a trot. Line 5040 does not rule orbit out, but I did not trace it end to end.
- **Locked In:** covered in the table. With a trot the camera does not change; without one it gets its own shot. If the celebration is skipped before the fire lights there is only the word (lines 2077, 2087).
- **Walk-off:** no camera difference found. The trot plays as usual; at its end `toReady` goes to state `end` for 1.6 s (line 4256), and the WALK-OFF! call comes from `addRuns` (line 5078). The test scene 'WALK-OFF HOMER' is at line 5520.
- **No bat** in his hands for any plate celebration except `w_lift` (line 6797).
- **One-frame quirk, not confirmed on screen:** after the pitcher cut, the first plate frames within 0.06 s still get the look-at raise of line 6935 (`pcutT` was just set). Too short to see, but a rig stepping frame by frame could catch it.

## Forcing a celebration in a test rig

`DBG` is at line 7079 and is exposed as `__mm.DBG` (line 7352), with `__mm.S`, `__mm.TROT`, `__mm.MX`, `__mm.now()`. The in-game test menu sets the same flags (lines 5492 to 5520, and the per-clip entry at line 5616: `{auto:true,shot:'hr',cel:n}`).

```js
const D = __mm.DBG;
D.auto = true;          // the game swings for you, on time (line 6796)
D.shot = 'hr';          // the swing is a homer (line 4961)
D.admire = 'admire';    // forces the hold on the hitter, which is what turns the trot on (lines 5040, 5177). 'show' also works
D.cel = 'w_backflip';   // the plate clip, any name this body has (line 4153). Not in the DBG literal; just set it
D.loser = true;         // instead of D.cel: the loser sign and the cut to the pitcher (line 4150)
D.mw = true;            // moonwalk finish (line 4158)
D.pcut = true;          // pitcher shown instead of the trot (line 4155); ignored with loser or mw
```

- Needs `WALK.on` true (`localStorage 'mm_walk2'` not `'0'`), a normal game (not a mode), and `D.trail` false.
- To stage the frame: wait for `__mm.S.state==='trot'`, then step until `now - S.t` is past `TROT.celT` (`__mm.TROT.cele` true). For a still of a given moment in the clip, stop at `celT + t`. The patterns in `tools/checks/README.md` apply (stub `__mm.renderer.render`, fast-forward with `__mm.sim(1/60)`, then `__mm.step(1,1/120)` before the screenshot).
- Phase checks: `TROT.cut` false = still on the bases; `TROT.mwS` true = the moonwalk has started; `TROT.pcut` true and `e < celT` = on the pitcher.
- Grand slam: `S.bases=[1,1,1]` then `__sync()` (`window.__sync`, line 7080) before the pitch (as the scene at line 5519 does). Walk-off: `S.inning=3; S.opp=S.runs; S.walkoff=false` (line 5520).
- Locked In at the plate with no trot: the batter needs a hit already (`curBatter().hs` at 1, exposed as `window.__cb`, line 7080) so the homer is his second in a row (line 5160), and the homer must not admire (leave `D.admire` empty and set `D.trail=true`, which also blocks `kind`). Not run by me; `window.__lockfx(x,z)` (line 7080) only lights the fire and sets `hr`, it does not set `plate` or `cel`, so by itself it will not bring up the line 6883 camera.

## Not confirmed from the code

- None of this was run; it is all read from the code. No stills were taken.
- The grouping into kinds (dance, flex, flip) is by clip name only.
- Whether every hitter body carries every `WILD_CEL` clip (the pool is filtered by `C.intros[k]` per body).
- The orbit / satellite / light-tower homers with a trot (see Overdrive above).
- `CLAUDE.md` says BUILD 1063; the file's tag reads 1064.
