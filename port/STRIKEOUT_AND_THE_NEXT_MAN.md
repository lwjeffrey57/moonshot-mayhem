# A strikeout and the next man (answer to Unity Q46, web BUILD 1066)

Written 3 Dec from a read of the code by a helper. Spot-checked against `index.html`: DEFEAT 3.5 and DEF_CUT 1.6 (line 5119), the result lasting DEFEAT + 0.75 (line 5125). Nothing here was viewed frame by frame in a running game; the skip flaw in section C is by code order only. Section D is a suggestion, not the owner's ruling (see `OWNER_DECISIONS.md` D45).

Read from the code only (`index.html`, line numbers as of BUILD 1066). **Nothing here was viewed in a running game.** Times are seconds from the moment strike three is called (`strike(kind)`, line 5120) unless marked otherwise.

## The numbers in one place

| Thing | Value | Line |
|---|---|---|
| `DEFEAT` (whole reaction scene) | 3.5 s | 5119 |
| `DEF_CUT` (camera leaves the hitter for the pitcher) | 1.6 s into the scene | 5119, 6885 |
| Scene start after strike three (`S.kOut.t`) | +0.45 s swinging, +0.15 s looking | 5125 |
| Result state length | `afterPA(DEFEAT + .75)` = 4.25 s | 5125 |
| Result length with no scene (walk-ups off, or no `d_` clips) | 1.5 s | 5125 |
| Result length with a runner stealing on strike three (outs under 3) | 1.2 s, no sulk, the steal plays | 5122 |
| Hitter's clips (`d_` pool) | `d_1`, `d_2`, `d_3` (3.4 s each), `d_mad` (3.8 s, swinging only), `d_disbelief` (3.6 s, looking only). Rate 1, from the clip's start, held on its last frame | 5124, 5850-5851, `ely_clips.min.json` |
| How picked | Pure random from the pool. Newest-first rule: the first swinging K of a game forces `d_mad`, the first looking K forces `d_disbelief` (when `PLAY_NEWEST_FIRST`) | 5124 |
| Hitter's blend | In over 0.3 s, out over the last 0.3 s. The body is shifted so the clip's LAST frame stands on his stance spot | 5850-5851, 5799-5800 |
| Pitcher's clip | One of his own `p_` routines (never sadwalk, dying, step, mound, facefall, kogut, groin, stagger, upper, loosen, letters, spell). Early strikeouts of a game take a wild one (`WILD_TAUNT`: twerk, chicken, backflip, bboy, macarena, runman). Random, can repeat | 5125, 3926 |
| Pitcher's blend | Starts at the scene start (off camera for the first 1.6 s), in over 0.35 s, out over the last 0.35 s; clips under 2.5 s loop | 6480-6481 |
| Call | `pop('STRUCK OUT', 'SWINGING' or 'CAUGHT LOOKING', 'cool')`, normal length 1.5 s, at the normal call spot (top 12.5 to 15%) | 5121, 482 |
| Sound | Swinging: the crowd drops (`crowdDrop`). Looking: a boo (.5). Umpire call at +0.06 s (swing) or +0.24 s (look) | 5120-5121 |
| Skip | Armed 0.15 s after the scene starts. Any tap or key | 5346 |
| Trophy plates | Held back from 0.3 s before the scene to its end | 5292 |

Lens: no lens change in either strikeout shot. Both use the base lens (vertical field of view `2*atan(tan 31° / aspect)`, held between 42 and 68 degrees, line 2133). All camera changes here are hard cuts (the position is set outright each frame, line 6933).

## A. The strikeout scene as the web plays it

### Swinging (scene starts at 0.45)

| Time | Batter | Pitcher | Camera | On screen | Skip | Line |
|---|---|---|---|---|---|---|
| 0.00 | Swing-and-miss clip running (holds up to 1.05 s). The lineup has already moved on: `setBatter()` runs now, so the HUD names the next man, but the body in the box is still the beaten man | Normal | Batting view | STRUCK OUT / SWINGING (1.5 s). Crowd drops | No | 5121, 5116, 5809 |
| 0.45 | `d_` clip blends in over 0.3 s | His routine starts, not yet seen | HARD CUT to the hitter, from the pitcher's side: look at his hips (x, 1.2, z); camera 1.5 m to the side easing to 1.0, height 1.25, 3.2 m toward the mound easing to 2.5, over the 3.5 s. Side: the first-base side if his hips are left of center, else the other | Call still up until 1.5 | No | 6887-6889 |
| 0.60 | | | | | Armed | 5346 |
| 2.05 | Still playing, now off camera | In full flow | HARD CUT to the pitcher from the plate side: look (0, 1.45, -18.4); camera x 1.6 to 1.1, y 1.35, z -13.8 to -14.6. The look point is raised .42 (phone) or .24 (PC) so there is room over his head. Only if he has a routine loaded; if not, the hitter's shot runs the full 3.5 s | Timing bar, card and pitch read-outs hidden (`#hud.pcut`); any call would sit above his head | Yes | 6885-6886, 6935, 293 |
| 3.60 to 3.95 | Blends back to his stance, off camera | Blends out | Pitcher shot | | Yes | 5850, 6481 |
| 3.95 | Standing in his stance, solid. The swap is allowed from now (it is blocked for the whole scene). He fades out over 0.2 s | Normal | HARD CUT to the batting view | | No longer needed | 5813, 5821, 6921 |
| 4.15 | Box EMPTY, held empty because a walk-up is coming (`waitWalk`) | | Batting view | | | 5814-5819 |
| 4.25 | Result ends, the walk-up starts (see B) | | HARD CUT to the walk-up shot | Walk-up card, NOW BATTING | Walk-up skip arms at +0.35 | 6685, 4265, 4095 |

### Looking (scene starts at 0.15)

Same scene, earlier: hitter's shot from 0.15, skip armed at 0.30, cut to the pitcher at 1.75, scene over at 3.65, the beaten man fades out 3.65 to 3.85, the box is empty 3.85 to 4.25, walk-up at 4.25. Differences: no swing-and-miss clip first (he took it); the sub-line is CAUGHT LOOKING; a boo instead of the crowd drop; `d_mad` is never used, `d_disbelief` can be.

### When there is no scene

- **Walk-ups switched off** (the faster-pace setting) or the body has no `d_` clips: no sulk, no camera cut, no pitcher routine. The call shows, the game sits in the batting view for 1.5 s, and the next man comes by the plain fade (see B, the short hand-off).
- **Runner going on strike three** (outs under 3): no sulk; the steal plays for the camera instead, then the next hitter.

### What a tap does (line 5346)

Allowed in `result`, when you are batting, no GO/STAY offer up, no live ball, and the scene is 0.15 s old. It clears the scene (`S.kOut = null`, also any step-out or taunt), gives a 10 ms buzz, and ends the result 0.12 s later. What that shows, by the code: both clips drop to zero weight at once (no ease out), the camera hard cuts to the batting view for 0.12 s, then the walk-up starts. See C for the flaw in this.

### Third out

- `afterPA` (5110) bumps the inning, clears the bases and sets `S.forceWalk` (the lead-off man always gets a walk-up, even with walk-ups off, line 4264). **The sulk and the pitcher's routine still play in full** (same 4.25 s result), because the scene is set up before `afterPA` and the cameras only ask for `result`.
- Then `S.next` runs: if you can pitch the Krakens' half, the "pitch this half?" ask (`pask`), then your half on the mound; if not, the dice roll, the long INNING n call (KRAKENS SCORE k or KRAKENS HELD, 3.2 s) and `toReady(2.6)` into the lead-off man's forced walk-up.
- **Last out of the game** (inning past 3): the state goes to `end`, not `result` (5111), for 4.65 s. The sulk clip still plays on the body, but both close-up cameras need `result`, so by the code it plays in the plain batting view with no cut to him or to the pitcher.

### The other side, for reference (you pitch, a Kraken strikes out)

Different code: your pitcher's call comes from `KCALL` (lines 1954-1955), the camera cuts to him on the mound 0.55 s (swing) or 0.4 s (look) after the K (camera x 2 to 1.4, y 1.4, z -13.5 to -14, looking at (0, 1.7, -18.4), line 6851), and the picture holds on him until the next Kraken's walk-up is actually called. The retired Kraken is hidden (`PD.hideBat`), "the box is EMPTY until the next man walks up" (6797), and the new man is "there on the first frame of his walk-up: no empty beat and no pop-in" (1755).

## B. The hand-off to the next hitter

The web build has ONE batter body object in the box. It is re-dressed as the next man (`batSwap`, line 5806), so two hitters can never stand in the box at once. The hand-off is a fade, not a walk-off: the beaten man does not walk to the dugout.

| Step | When (swinging / looking) | What happens | Under which cover | Line |
|---|---|---|---|---|
| 1. Lineup moves on | 0.00 | `S.bi` is the next man; the body on screen still belongs to the old one (`C.bi`) | none needed, nothing visible changes | 5116, 5809-5811 |
| 2. Swap blocked | whole scene | `C.swap` cannot start while `now < S.kOut.t + DEFEAT`. Comment at 5157: "the next hitter is not brought in until the reaction is completely over" | | 5813 |
| 3. Old man eases back to his stance | last 0.3 s of the scene | Off camera (the pitcher's shot is up) | the pitcher's shot | 5850 |
| 4. Old man fades out | 3.95 to 4.15 / 3.65 to 3.85 | Opacity 1 to 0 over 0.2 s, standing in his stance | In the open, in the batting view. A fade, not a cut | 5819-5821 |
| 5. Box empty | 4.15 to 4.25 / 3.85 to 4.25 | Held empty because the next man has a walk-up coming: "the box stays empty after the last man fades out; he first appears in his intro" | batting view, pitcher and field only | 5814-5815 |
| 6. Walk-up starts | 4.25 | State `walkup`, hard cut to the walk-up shot, card up. Same frame: the body becomes the new man (`C.bi = S.bi`), re-dressed next frame while still at zero opacity | the hard cut to the walk-up shot | 4095, 5820, 5806 |
| 7. New man fades in | 4.25 to 4.50 | Opacity 0 to 1 over 0.25 s, already playing his walk-up clip from its first frame, on his own side of the plate | walk-up close-up; a fade, not a pop | 5821, 5846 |
| 8. Walk-up ends | +3.4 s, or a tap after 0.35 s | Card off, batting view, he blends to his stance; first pitch 1.5 s later | hard cut home | 4110, 5341 |

Where he appears: at the box. The walk-up clips are lined up so their LAST frame stands on his stance spot (5799-5800), so a walk-in clip starts a few steps away and brings him to the box; a routine clip plays in the box. Walk-up shot: from the pitcher's side across the plate, looking at his hips, camera about 2.3 m to the side easing to 1.7, 3.6 m toward the mound easing to 2.6, height 1.0 rising to 1.2, with a wider lens (to 39 degrees half-angle scale) so the stands fall back (6911-6917).

**The short hand-off (no walk-up due: same hitter trip rules, walk-ups off, or a mode):** once the old man is idle and settled, he fades out over 0.2 s and the new man fades in over 0.25 s in his stance, in the batting view. No empty-box hold. Total 0.45 s. This is the case that can read as "the next batter popped in".

**Body still downloading:** "NO STAND-IN AT THE PLATE" (5816) and "NO WALK-UP OVER AN EMPTY BOX" (4265): the box stays empty and the walk-up (card, music, walk) waits for his own body; a tap drops the wait.

## C. Where the web build falls short

1. **A skip can put the beaten man in the next man's walk-up shot.** The tap ends the result in 0.12 s, but the old man needs 0.2 s to fade, and if he is not yet settled (a skip in the first second after a swing and a miss) his fade does not even start until the walk-up state begins. By the code, the walk-up close-up then opens on the OLD man, in his stance, fading out for 0.08 to 0.2 s, before the new man fades in with his clip already running. Short, but it is exactly the "another man shows up awkwardly" case.
2. **The skip snaps, it does not cut clean.** On the tap both clips go to zero weight in one frame while the camera cuts home: for 0.12 s the batting view shows the beaten man snapped back to his stance (and partly faded), and the pitcher snapped out of his routine.
3. **The beaten man never leaves.** He fades out standing in the box, in plain view, in the batting view. It is a dissolve, not an exit. Nobody walks back to the dugout.
4. **With walk-ups off there is no reaction at all** and the next man dissolves in over the old one's spot 0.45 s later. Good for pace, but it is the bare version of what the owner complained about.
5. **Last out of the game:** the sulk plays with no close-up (state `end`, not `result`).
6. **Sulks and taunts can repeat** back to back (pure random; already an open row in `OWNER_DECISIONS.md`, review item 252).
7. **New man fades in during the first quarter second of his walk-up** rather than being there on the first frame.

## D. SUGGESTION: one rule for every scene change

**SUGGESTION (not in the web code as one rule; drawn from how its best cases work and from items 106 and 137):**

1. **A body appears or disappears only under a hard camera cut or out of frame.** Never a pop in a live shot. A fade is the fallback only when no cut is available, and then never in a close-up.
2. **Never two bodies of the same player on screen**, and never one player's body wearing the next player's look mid-shot.
3. **The man going out either walks out of frame or the camera leaves him first.** Put him away only after the cut away.
4. **The man coming in is placed, dressed and posed on the first frame of his clip one frame before the cut that shows him.** If his body is not ready, hold the last shot; never show a stand-in, an empty close-up or a T-pose.
5. **A skip jumps to the next cut point, never to the middle of a clip.** The skip does the same put-away and the same placing as letting the scene run, in the same frame as its cut.
6. **Nobody shares the box.** One hitter at the plate. Between hitters the box is empty, and an empty box is only ever seen from the wide batting view, never in a close-up.
7. **Every scene owns its cast.** The shot names who may be seen; everyone else near the subject is hidden for that shot and put back on the cut out.

How it applies:

| Scene change | Who may be on screen | How the body leaves | How the next body enters | Web today |
|---|---|---|---|---|
| **Strikeout** | Beaten hitter alone (catcher and umpire behind him are fine), then the pitcher alone | The cut to the pitcher at 1.6 s is the cover: put the beaten man away under that cut, or at the latest under the cut out of the pitcher's shot. With no pitcher routine, hold the hitter's shot to 3.5 s and put him away on the cut to the walk-up | Next man placed and posed on frame one of his walk-up before the cut to the walk-up shot; go straight from the pitcher's shot to the walk-up shot, no stop in the batting view | Fades out in the batting view after the scene, then empty box, then fades in. Skip is flawed (C1) |
| **Strikeout, skipped** | | Same frame as the tap: old man put away, new man placed, hard cut to the walk-up (or to the batting view with the new man in his stance if no walk-up is due) | | Shortfall C1, C2 |
| **Strikeout, walk-ups off** | | Recommend still playing at least the hitter's 1.6 s beat, or cut to the pitcher's side for one beat, so the swap has a cut to hide under | New man in his stance when the batting view returns | Plain dissolve |
| **Walk-up** | The new hitter, catcher, umpire, crowd | The last man is already gone before the cut in | On frame one of his clip under the cut in. At the end, he blends to his stance (0.2 s) and the camera cuts home; a skip calls the same ending | Good, except the 0.25 s fade in |
| **Home run trot** | The trotting runner; the body in the box is hidden for the whole trot | The hitter in the box is hidden when the trot state starts (web: `MX.obj.visible` false in `trot`, 6797), under the cut from the ball to the runner. The runner starts 0.4 s after contact so he shows on the line as the box man finishes his steps (item 106) | The celebration at the plate uses the box body with no bat ("with one he looked like the next man up", 6797); other runners who scored are hidden for his plate shot (2091). Runner put away at the end of the trot (4165), next man by the walk-up rule | Follows the rule |
| **Bag celebration** (double, triple) | The man on the bag alone | The base runner figure is parked on the bag and the box body is moved to the bag to perform (web `celly2`, 5211, 5823). Cut in: both placed first | Cut out: the performer goes back to being the box body only after the cut; the swap to the next hitter is cancelled during it and done by the walk-up | Follows the rule by code |
| **Event close-up** (play at a bag) | Only the two men in the play | On the cut in, real runners are hidden and fielders within 9 m of the bag are hidden (4418) | On the cut out, they are put back before the next shot shows them | Follows the rule |
| **Change of sides** | The last shot's subject, then the inning call over the wide view | The last out's scene plays to its cut point; fielders and runners are reset (4258) only under the inning call's cut or while off camera | The lead-off man always gets a walk-up (forced, 4264), so he enters by the walk-up rule. When you pitch: the box is empty until the Kraken hitter is in his own body, then he is there on frame one (1755) | Follows the rule except the final out (C5) |

## Existing written rules (for cross-reference)

- **Review item 106** (`UNITY_REVIEW.md` line 612): the web never hides the hitter, it relies on the camera and a fade; the swap starts only when he is idle and settled, or `ready` for 0.6 s, or a walk-up starts; 0.2 s out, 0.25 s in; "make sure no camera that can see the box is up between contact and the swap".
- **Review item 137** (line 1847): a tap skips what follows the pitch (step-out, sulk, taunt), "the animation goes with it".
- **Review item 213** (line 1580): skip armed 0.15 s in, never during a live ball or a GO/STAY offer; never the same celebration twice running.
- **Review item 252** (line 1058): the sulk and the CPU pitcher's taunt are pure random and can repeat.
- **Review item 243** (line 1154): your pitcher's strikeout call against his celebration (the pitching side).
- **`PORT_SPEC_FLOW.md`** line 19: strikeout = `d_` clip, camera on him until `DEF_CUT` 1.6 s, cut to the pitcher's taunt, 3.5 s in all, then the next hitter. Line 41 (pitching side): "straight to the next man's walk-up, never a flash of the mound with an empty box in between."
- **`PORT_SPEC_WALKUPS.md`** lines 40-50: at the end he blends to his stance over about 0.2 s, "no pop, no frame of T-pose"; a skip is exactly the same as letting it finish; never an empty box or a stand-in changing into him; listed as a past bug that must not come back: "the retired hitter popping back into the box for a moment before the new man appeared".
- **`port/CELEBRATIONS_SPEC.md`** lines 28 and 61: the strikeout row with the same numbers.

## E. Not confirmed

- **Nothing was viewed in a running game.** Every time and every "what you see" above is from reading the code.
- The skip flaw (C1, C2) is worked out from the order of the code, not seen. It needs a still or a frame-by-frame look.
- Whether the batter is always "idle and settled" the instant the scene ends (so his fade starts at exactly 3.95 / 3.65) was not measured; if he is not, the fade waits until the walk-up starts and shows in the walk-up shot.
- `d_slam` (1.47 s) is in the clip file and would match the `d_` pool filter, but is not named anywhere in `index.html`; whether it is actually loaded on the batter and can be picked was not checked.
- The exact field of view on a given phone (the base lens depends on the screen shape) was not computed.
- What the box body does behind the "pitch this half?" ask after a third-out strikeout (it may dissolve to the next Comet before your half starts) was not traced.
- The last-out case (C5, no close-up in state `end`) is from the camera conditions only.
- Catcher and umpire in the hitter's close-up: not checked whether they are in frame.
- The Unity build was not looked at; what the owner saw there (no defeated animation, the next man popping in) is not diagnosed here.
