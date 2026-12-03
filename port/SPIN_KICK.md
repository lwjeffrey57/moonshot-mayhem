# The spin / hurricane kick (`w_hurricane`): how the web build plays it

> **Checked in a running game (3 Dec, BUILD 1064, rigs `tools/checks/orb.js` and `tools/checks/cel.js`).** The rest of this page was read from the code by a helper. What the rig confirmed and what it did not is in the review item named here: `UNITY_REVIEW.md` item 258. One correction that applies to the whole page: where it gives the lens as 42 degrees on a wide screen and 68 on an upright phone, that is the base lens from line 2133. The rig's stills read about 13 degrees wider (55 at 1280x720, 81 at 440x956). I believe that is the lens kick from contact not dying away while the rig fast-forwards, not what a player sees a few seconds after contact, but I have not proven it. Build to the code's base lens and use the stills for where things sit, not for how wide the lens is.

All line numbers are `index.html` at BUILD 1063. Web axes: the plate is (0,0,0), the mound is z = -18.4, so +z is the catcher's side. Meters, seconds.

## Short answer

The web build plays it ON THE SPOT. At load time the hips' position track is kept but its x and z are overwritten with the first frame's x and z on every key; only the height (y) is left as authored. And the authored height never changes in this clip, so the hips do not move at all: he spins around one fixed point. Nothing is re-centered per frame, no lift is added, nothing makes him "float" in the sense of rising. So the owner's rule ("not where the model moves forward or back") is what the web build already does.

## (a) Where the clip is used

The clip: `w_hurricane`, 1.8333 s long, 53 tracks, 56 keys on the hips (file `ely_clips.min.json`, loaded by `MODELS.ely.clips`, line 5634; `port/data/ASSETS.md` line 73 says 1.83 s). Because it is shorter than 2.5 s the loader marks it as a LOOP (`loop=c.duration<2.5`, line 5799). It always plays at rate 1 (clip time = seconds elapsed, wrapped at 1.8333); no time scale anywhere.

1. **Walk-up, surprise list.** `startWalkup()`, line 4098, list `rare` (14 slots: w_sword, w_drunk twice, w_cartwheel, w_trip, w_golf, w_wave, w_pushup, w_fight, w_threat, w_bboy, w_backflip, w_lift, w_hurricane; last slot).
   - Normal odds: `r=Math.random()/.031|0`, and `r<rare.length?rare[r]` (line 4100). Each slot is 3.1%, so the hurricane kick is 3.1% of walk-ups (if all 14 clips are loaded).
   - First three games (`gamesPlayed<=3`) and the second hitter (`S.bi===1`): always one of the surprises, even pick, so 1 in 14 (line 4100).
   - The first hitter of a game never gets it (plain walk, `first`, line 4099).
   - Back door: the "never the same walk-up twice in a row" rule (line 4101) swaps a repeat for a random pick from EVERY loaded `w_` clip except the last one and `w_walkin`, so it can also come up that way (small chance; I did not count the loaded `w_` clips).
   - Length: the walk-up lasts `WALK.dur` = 3.4 s (line 4028). Clip time is `e%intro.dur` with `e=now-S.t` (line 5871), so the kick plays 1.85 times through, then the hitter stands in. Skippable after 0.35 s (line 5341).
2. **Home plate after a homer.** `startTrot()`, lines 4147 to 4153. It is in `WILD_CEL` (line 3926, 31 names, last one), which `celPool()` (line 3922) filters by level. `TROT.clip` is picked by this chain, first hit wins (line 4150):
   - the player's SIGNATURE on the first homer of a game (`CEL_SIG`, can be the hurricane kick if he picked it);
   - playtest builds only (`PLAY_NEWEST_FIRST`): the next unseen clip in `NEW_T` (hurricane is not in it);
   - an "early show" homer (`wildTrot`, set at line 5040: the first homer of a game, first two in a player's first three games): even pick from the pool minus `p_loser` and minus the last one shown, so about 1 in 30;
   - otherwise: `w_flair` 24%, then `w_bboy` 30%, then `p_loser` 22%, then his own routine 35%, then `pick(all)`. In `all` the 11 crowd-pleasers in `CEL_FAV` (line 3924) count three times; the hurricane kick is not one, so it is 1 ticket in about 52. Reaching `pick(all)` is about .76 x .70 x .78 x .65 = 27%, so about half a percent of these homers (my arithmetic from the code, not a measured rate).
   - One more door: for hitters whose own routine is walk-up only (`WALK_ONLY`, line 3916: RAZOR, VREL, CRASH), "his own routine" becomes a random pool pick (`celClip`, line 3924), 1 in 31.
   - Never twice running (`celLast`).
   - Length at the plate: `TROT.dur=TROT.celT+2.8` (line 4160) and clip time is `e%ci.dur`, `e=now-S.t-TROT.celT` (lines 5867 to 5868). So 2.8 s of it, 1.53 times through, cut off mid-loop when the show ends (line 6699). Any swing or tap skips it (line 5333).
   - Only homers that get the trot show have this at all: `flight.admire` set at line 5040, `startTrot()` called at line 5177 (not in fast mode `S.mode`).
3. **On the bag after a double or triple** (state `celly2`), line 5210: the list is `celPool()` plus `BASE_CEL`, minus `p_loser` and `w_lift`, so the hurricane kick is in it, same triple weight for `CEL_FAV` (line 5211). Lasts `D2.dur` = 2.9 s (line 5303), clip time `e%ci.dur` (line 5857).
4. **In the box on a no-doubter with no trot** (`flight.cel`, line 5869): only "his own routine" through `celClip`, so only by the walk-up-only door above. Blended in from 1.25 s after contact (lines 5872 to 5873). Rare.
5. **Unlock ladder and signature picker.** `CEL_LADDER`, line 3920: 'HURRICANE KICK' is entry 17, so `CEL_LV` = level 18 (line 3921). In a release build (`RELEASE`) it is out of the celebration pool until level 18 (`celOK`, line 3922); in playtest builds everything is open. The walk-up surprise list is NOT gated by level. The picker is at lines 7310 to 7312.
6. **Clip viewer in the test menu**, line 5617: a button with `data-clip` sets `DBG.trip=n` and calls `startWalkup()`.

Only the hitter's model has this clip. Not used by the pitcher, fielders or runners (only four hits for the name in the file).

## (b) Root motion

**General rule for every clip:** `keep()`, line 5767: `c.tracks=c.tracks.filter(t=>/quaternion$/.test(t.name)||/Hips\.position$/.test(t.name))`. Every clip keeps all bone rotations plus ONE position track, the hips. Every other position track and all scale tracks are dropped. The hips track is left as authored for most clips, so most routines do travel.

**How routines that travel are kept in place (general):** line 5799 to 5800. For each routine the loader measures where the hips sit (`hipsAt`, line 5796: for a loop the average over 8 samples, for a one-shot the last frame) and stores two fixed offsets: `off` (hips back over where he stands in his stance, used in the walk-up, line 5872) and `loc` (hips over the model's origin, used to stand him on the plate or a bag, lines 5893 to 5898). These are constant offsets of the whole model, set once. Nothing is re-centered frame by frame.

**Special case for this clip:** line 5798. For `q_flykick`, `q_slide`, `q_takeout`, `run`, `b_sprint` and `w_hurricane`, the hips track is edited once at load: for every key after the first, `v[k]=v[0]; v[k+2]=v[2]`. That is x and z pinned to the first key's values, y (height) untouched. (`q_takeout` is zeroed instead; not our clip.) The comment there: "these ... play on the spot: the game moves him".

**What that does to this clip** (I read the numbers out of `ely_clips.min.json`, hips track, clip units, about centimeters):
- As authored: z runs from -9.55 to 312.61 (he travels about 3.2 m forward), x wobbles between -9.54 and +9.56, y is 97.7858 on all 56 keys.
- After the pin: hips at x = -0.252, y = 97.7858, z = -9.5518 for the whole clip. No travel, no side wobble, and no rise or dip either, because the source has none.
- For comparison, the standing stance (`idle`) has the hips at about 87 to 88, so he rides about 10 units (about 10 cm) taller than his stance through the whole kick. That is the clip's own pose (legs straighter), not an added lift.

**The model's root during the clip:**
- Walk-up: the model's position gets `intro.off.x/z` added (line 5872), which puts the pinned hips over his stance spot in the box. Height is not touched (`o.position.y` is forced to 0, line 5863).
- Plate: `o.position.set(-(L.x*cs+L.z*sn),0,-(-L.x*sn+L.z*cs))` with `th=PI/4` (lines 5896 to 5898): hips straight over the middle of the plate, y = 0, turned 45 degrees (facing up the third-base line). Fixed for the whole show.
- No y offset, no bob, no hover code for this clip anywhere. "Floating" in the web build means only "stays put"; if the owner wants him to hang in the air higher, that would be new.

Not confirmed: whether the other hitter bodies use this same clip data or a retargeted copy (I only read the `ely` file). The pin at line 5798 works by clip name, so it applies whichever body is loaded.

## (c) The camera

Cameras are hard cuts: `camera.position.copy(camPos)` every frame, no smoothing (line 6933).

**At the plate (state `trot`, after the cut):**
- Position `TROT.cam.set(1.5,.6,2.7)` (line 4179): 1.5 m to the +x side, 0.6 m off the ground, 2.7 m behind the plate on the catcher's side. About 3.1 m from him. Comment: "camera ahead of him, looking back up the third-base line".
- Look-at: (0, 1.15, 0) (line 6910: the hidden runner's root is at the plate; height 1.15 once `TROT.cut`).
- It does not move, zoom or cut again during the celebration.
- Field of view: the base lens, `camera.userData.baseFov=clamp(2*atan(tan(31 deg)/aspect),42,68)` (line 2133), so 42 degrees on a wide PC screen and 68 on a phone held upright, plus `fovKick` if one is still dying away (line 6941).
- Timing: the cut and the clip start on the same frame, at `TROT.celT` seconds into the trot: 3.05 s normally, 2.5 s when the trot is replaced by the pitcher shot (`TROT.pcut`, 35%), plus 3.3 s if he moonwalks home (30%) (lines 4155 to 4159). On the cut: `flash(.4)` and `crowdPump()` (line 4178). Then 2.8 s of celebration and on to the next hitter (line 6699).
- Before the cut the camera runs ahead of the runner on the bases (line 4173); the runner model is swapped for the hitter's own model at the cut (line 4180).

**In the walk-up (state `walkup`), lines 6911 to 6917:**
- Look-at: the hips' world x and z; height eases (8% a frame) toward `clamp(hipsY*.75+.1,.2,1.1)`.
- Position: `x = hx+(sd*lerp(2.3,1.7,ease(e))-hx)*kq`, `y = 1.0+.2*e`, `z = hz-lerp(3.6,2.6,ease(e))*kq`, with `e` = fraction of the 3.4 s, `sd` = +1 if he is on the -x side, else -1. So: from the pitcher's side, front three-quarter, a slow push in from about 3.6 m to 2.6 m and a rise from 1.0 to 1.2 m.
- Lens: wider for the walk-up. `kq=max(.66,tan(baseFov/2)/tan(39 deg))`, target fov = `2*atan(tan(baseFov/2)/kq)`. That is about 60 degrees on a wide PC screen and 78 on an upright phone (my arithmetic), and the camera stands closer by the same factor `kq` so he is the same size.
- Because the hips are pinned, the look-at point holds still through the kick. With the authored travel the camera would chase him.

**On the bag (`celly2`), line 6902:** second base: camera (1.7, .8, -35.4); third base: bag + (3.6, .8, 1.2); look-at the bag at 1.2 m high. Fixed.

## (d) Forcing it in a test rig

The page exposes `window.__mm` with `DBG`, `S`, `TROT`, `MX` and more (line 7352). `DBG` is declared at line 7079.

- **Plate celebration:** `__mm.DBG.cel='w_hurricane'` (line 4153: `if(DBG.cel)TROT.clip=DBG.cel`; it also switches off the signature and newest-first picks, line 4150). `cel` is not in the declared list but the code reads it. The homer still has to get the trot show: set `__mm.DBG.admire='show'` (line 5040) and hit a homer. To keep the full trot in front of the plate cut the same every time, leave `DBG.pcut` and `DBG.mw` false (they force the pitcher shot and the moonwalk; without them those still roll 35% and 30%, so check `__mm.TROT.pcut`, `__mm.TROT.mw`, `__mm.TROT.celT`). The celebration is live when `__mm.S.state==='trot'` and `__mm.TROT.cele` is true; the clip starts at `S.t+TROT.celT`.
- **Walk-up:** `__mm.DBG.trip='w_hurricane'` (line 4098: `forced=DBG.trip===true?'w_trip':DBG.trip`; a clip name forces that walk-up for every hitter, including the first, and beats the no-repeat rule). Check `__mm.S.walkClip`. The test menu's clip buttons do the same thing (line 5617), only while `S.state==='ready'`.
- **On the bag:** `__mm.DBG.bagcel='w_hurricane'` (line 5211), with `DBG.dbl=true` to make every double celebrate (line 5209).
- Rig pattern from `tools/checks/README.md` (line 36): stub `__mm.renderer.render` while fast-forwarding with `__mm.sim(1/60)`, put it back, call `__mm.step(1,1/120)`, then take the screenshot.

Not confirmed: I did not run a rig or take a still, so the pictures themselves (how the kick looks pinned, whether a foot dips under the ground) are not checked. I also did not trace how a rig forces the homer itself (no existing rig in `tools/checks` uses `DBG.cel` or `DBG.admire`), or whether the bat is in his hands during this walk-up.
