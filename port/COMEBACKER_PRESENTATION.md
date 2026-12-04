# The comebacker / MAKE THE CATCH on defense: the whole presentation (answer to Unity Q53, web BUILD 1066)

Written 4 Dec from a read of the code by a helper. Spot-checked against `index.html`: the event's words and inputs (`dcatch`, line 4360), the two triggers (lines 2016 and 2017: a 50 percent roll for an infielder, always for the pitcher), the pitcher gloving only 35 percent of reachable comebackers and none in Overdrive (line 4874), the 1.5 s run-in (`QT.runT`, line 4343), the GUNNED DOWN badge given on a catch (line 4478). **Nothing here was viewed in a running game and no stills were taken.** The input clocks (3.35 s easy, 2.84 s hard) and the 27 m/s ball speed are the helper's arithmetic. Section C is a suggestion, not the owner's ruling (`OWNER_DECISIONS.md` D51).

Source: `index.html` BUILD 1066, read only. Nothing was run, no stills taken. Line numbers are for this build; search rather than trust them.
Web axes: plate at (0,0), mound at z = -18.4, first base at +x (19.4, -19.4), center field is -z.

---

## A. WHAT THE WEB BUILD DOES TODAY

### A0. The short answer on the pitcher

**The pitcher's case has almost no special handling.** The comebacker runs the very same event (`dcatch`) with the same words, sounds, shake, clips, ball path, camera and length. The only differences in code:

| Thing | Infielder (A) | Pitcher (B) | Line |
|---|---|---|---|
| How often it is an event | 50% of liners caught by an infielder (100% for the first one in a non-release build, or with `DBG.dcatch`) | 100% of air balls the pitcher is judged to catch ("always yours") | 2016, 2017 |
| How often the pitcher catches one at all | n/a | 35% of the comebackers he can reach (65% go off him as a hit, no event). Never while `S.over && S.overOn` | 4874 to 4878 |
| Shortest flight allowed | `endT > .25` s | `endT > .12` s | 2016, 2017 |
| Flag | `S.dcPit = false` | `S.dcPit = true` | 2016, 2017 |
| Body in the close-up | swapped to the body of the fielder who caught it (`pitcherModel(qb)`) | stays your pitcher's own body | 4415 |
| Lefty | always right-handed (not mirrored) | mirrored if your pitcher is left-handed | 6475 |
| Where it is staged | where the infielder stands, facing the plate | on the mound spot (0, -18.4), facing the plate | 2033, 4406 |
| Camera side | the infield side of the line | the dot product is zero on the mound, so always the first-base side (+x), looking toward third | 4409 |
| Heads-up word, result words, badge, Juice, crowd, shake, clips, ball | same | same (SCREAMER!, WHAT A GRAB! / LINE OUT, OFF HIS CHEST! / BASE HIT · HE WORE IT) | 4360 |

`judge` labels the pitcher's catch `SNAGGED BY THE PITCHER` (4890) but the event never shows that label.

### A1. When the event is chosen (2016, 2017)

- Only while the player pitches (`pdQ` path, line 2015 onward), and only if `qteParts()` is true (not practice or derby, all event clips loaded, line 4370) and `DBG.nodq` is off, and no camera-catch event (`cq`) took the ball.
- **Infielder:** the play is an out in the air, label `LINE OUT` (launch under 20 degrees, 4890), fielder is not an outfielder and not the pitcher, `endT > .25`. Then `DBG.dcatch` OR (non-release build and `S.dcG` not yet set: the first one every game) OR `Math.random() < .5`.
- **Pitcher:** the play is an out in the air and the fielder is the pitcher, `endT > .12`. No roll.
- Difficulty roll at the start (2033): `S.goD` = 1.2 (hard) 30% of the time, else .7 (easy).

**Test hooks**

| Hook | What it does | Line |
|---|---|---|
| `DBG.dcatch = true` (also in the test menu, "EVENT: MAKE THE CATCH") | makes the 50% roll certain. Does NOT make a liner happen | 2016, 5551 |
| `DBG.snag = true` | the pitcher gloves every comebacker he can reach (kills the 65% miss roll in `judge`), so every one becomes the event | 4874 |
| `DBG.nodq = true` | no defensive events at all (gives the plain play) | 2016, 2017 |
| `DBG.mash`, `DBG.stop` | force the input kind (mash bar, needle). Neither set and first event ever: arrows | 4407, 4414 |
| `DBG.qcode` | keep the fixed arrow code (L U R D U R) | 4405 |
| `window.__qd(true)` / `window.__qd(false)` | calls `qteDone(ok)`: forces a MAKE or a MISS at once | 7021 |
| `window.__QT` | the live event object (`ph`, `t1`, `ok`, `f`, `lc`, `hit`) | 7021 |
| `window.__mm.S`, `.DBG`, `.fielders`, `.flight`, `.now()` | state for a rig: `S.qteAt`, `S.dcPit`, `DBG` flags | 7352 |
| `window.__pd` | `PD`, `start`, `q` (pitch result), `end` | 7080 |
| `QT.lc` | last catch clip; set it to `'k_p_snag'` to force the leap next, or `'f_jumpcatch'` to force the snag | 4442 |

- There is **no flag that forces a liner at an infielder or a comebacker while pitching** (`DBG.pdgb` forces grounders; `DBG.shot='comeback'` is the batting side only, 4961). A rig has to set `S.qteAt`, `S.dcPit` and start the event itself. `qteStart` is not on any `window.__` hook I found.

### A2. The hand-off from the live pitch (same for A and B)

| Time | What happens | Line |
|---|---|---|
| contact | bat crack `SND.crack(qq)`; state goes to `flight`; crowd `crowdRise(.3, endT)`: bed to 2.14x in .18 s | 2017, 2020, 2021 |
| contact +.02 s | camera leaves the mound view for the ordinary chase camera: it eases (rate 2.6 per s) toward a spot behind the plate while the look snaps to the ball (rate 9 per s). The lens also jumps from the long pitching lens (11 degrees upright, 14 wide) to the normal lens in one frame | 6847, 6926 to 6931, 6941 |
| contact + max(.1, endT - .42) s | `pdFinish`: the ball and its shadow are hidden, the result clock starts | 6784, 2029, 2030 |
| + .04 s more | `pdBack` then `qteStart('dcatch')`: **hard cut** to the side camera | 2028, 2026, 2033 |

- So the ball is seen off the bat for only about .1 s on a comebacker (flight of roughly .2 to .5 s), longer on a liner to an infielder (flight minus .42 s). Then it vanishes for about 2 frames, then the cut.
- **No slow motion and no freeze anywhere** in this event. (Item 233 said the slow-down is "only before the inputs"; in the code there is none for `dcatch`. The only "freeze" is the runner model's frame, and there is no runner here.)

### A3. The event, second by second (t = 0 at the cut; same for A and B)

| Time | Phase | Camera | Body | Ball | Crowd and sound | Shake, haptic | Words |
|---|---|---|---|---|---|---|---|
| 0 | `heads` (.02 s) | cut to the side camera, 1.25 m up, 6.6 m out, looking at a point 1.5 m in front of him toward the plate, 1.05 m high | `f_ready` loop (fielder's crouch), placed .35 m plate-side of his spot, facing the plate. Nearby fielders, all infielders and all runners hidden; no hitter in shot (parked at y = -80) | hidden | `roarOff(1.6)`; `crowdRise(.8, 3, big)`: big-cheer slice at .8 volume for 3.6 s, bed aimed at 2.8x; first tick of `crowdHold(1.5)` resets the bed to 2x | `buzz([30,30,60])` | `pop('SCREAMER!')`, plain yellow style |
| .02 | `run` (1.5 s, fixed `QT.runT`) | eases in from 6.6 m to 5 m | same crouch loop | hidden | `crowdHold(1.5)` every .8 s: bed held at 2x | none | **SCREAMER! is taken down here** (`$('pop').className=''`), so it is up for about one frame |
| 1.52 | `input` starts | holds at 5 m | same crouch loop | hidden | sine beep 880 Hz, .1 s; bed held at 2x | `buzz(40)` | panel `#qte` (top 15%; another rule sets 24%): title **MAKE THE CATCH!**, the row, the clock bar (turns "low" under 35%). Arrow pad `#qpad` at the bottom |
| input | | | | | per right arrow: rising ding; wrong arrow: buzz saw 160 to 90 Hz and .3 s off the clock; mash: rising tick per tap; needle: 990/660/150 Hz on gold/green/red | arrow `buzz(15)`; wrong `[30,30,30]`; tap `buzz(10)`; needle ok `[20,30,60]`, fail `[40,30,40]` | |
| T (inputs in or clock out) | `out`, `t1` | | clip chosen (below) | | made: triangle 660 to 990 Hz .12 s. missed: saw 140 to 70 Hz .25 s | none | panel hidden after .35 s (made) or .12 s (missed) |

**The inputs** (4407, 4414, 4466 to 4472)

| Kind | When | Easy (D = .7, 70%) | Hard (D = 1.2, 30%) |
|---|---|---|---|
| Arrows | always the first event ever; later about 38% | 4 arrows, 3.35 s | 6 arrows, 2.84 s |
| Mash (TAP! TAP! TAP! / MASH SPACE!) | 35% once seen | about 12 taps, 3.1 s, bar leaks .07 to .15 per s | about 17 taps, 3.1 s |
| Needle (one press) | about 27% once seen | green 33% of the bar, gold 5 to 7%, 3.6 s | green 15% of the bar, 3.6 s |

- After the first event the clock varies x .93 to 1.1 and the arrows are random; the first event ever gets +1.2 s. Never the same kind twice running (4414).
- Needle label: `GOLD = OUT +2 JUICE · GREEN = OUT` (no Juice words when the meter is full).
- Clock runs out = missed.

### A4. MADE (A and B alike), from T

| T + | Camera | Body | Ball | Crowd and sound | Shake, haptic | Words |
|---|---|---|---|---|---|---|
| 0 | holds 5 m | **hard switch, no blend**, to `f_jumpcatch` (starts .9 s into the clip, 1.4x, holds its last frame) or `k_p_snag` (starts .06 s in, 1x, holds its last frame). Strict turn about: never the same one twice running (`QT.lc`), first one 50/50. The rule does not look at who is catching | appears at 25% of the way in: on the line from his glove back toward the plate, starts 15 m out at 2.7 m high, so first seen about 11 m out. Steady speed (about 27 m/s), up to .35 m of rise fading to nothing. Size 1.05. Grey smoke trail `[.5,.5,.55]` (BUILD 1061 on) | bed held | none | panel fading |
| .42 | | glove at the top | in the pocket (60% from the hand bone to the middle knuckle), then rides there every frame | `SND.mitt()` + sine thump 120 to 45 Hz, .2 s, .7; `crowdPump(1)`: roar loop to about .59 over .3 s (or +45% if a roar is already on) + big-cheer slice .5 for 2.6 s | shake .55, rumble 1.3 (decays 3.5 per s), flash .5 (fades .35 s), 22 gold sparks (1,.9,.5), speed 4, life .5, at 1.2 m high .4 m plate-side. **No haptic at the catch** | `pop('WHAT A GRAB!', 'LINE OUT · +1 JUICE', 'cool', long)` = ice blue, 3.2 s. Gold on the needle: `+2 JUICE`. Meter full (`S.over`): no Juice words |
| .42 | | | | | | badges `gunned` (GUNNED DOWN) and `web` (WEB GEM). A badge earned for the first time replaces the big call with its plate (3730). Juice +.25, or +.5 on gold. `PD.outs++` |
| .62 | | | | umpire voice `ump_out` (voice only, no umpire figure) | | |
| .4 to 1.2 | eases back 1.4 m, look drops .2 m and slides 1.6 m away from the plate | holds the last frame of the clip | in the glove | | | |
| 2.4 | event ends: hidden men put back, straight to `pduel` phase 4 with the clock already run, so the next hitter's walk-up (or the end of the half) starts on the next frame. No beat of the mound view first | | hidden | | | |

- No throw after the catch. Runners do not move, nobody is doubled off.

### A5. MISSED (A and B alike), from T

| T + | Camera | Body | Ball | Crowd and sound | Shake, haptic | Words |
|---|---|---|---|---|---|---|
| 0 | holds 5 m, never eases back | stays in the `f_ready` crouch loop | appears 11 m out, same line, aimed at a point 1.25 m high beside him. **No trail** on a miss | bed held | none | |
| .42 | | `p_dying` from 1.1 s into the clip, held on its last frame; slides back 1.8 m away from the plate over .55 s (ease out) | comes off him: starts at his spot 1.1 m high, goes up at 4.2 m/s, 1.4 m/s away from the plate and .9 m/s toward the camera; down at about 1.06 s, then keeps sliding along the ground at the same speed; **vanishes at 1.6 s** | **same mitt pop, thump, as a catch**, plus `SND.boom()` (sine 90 to 30 Hz, .6 s). `crowdDrop()`: bed to .85x for 1.6 s + the cheer slice pitched down to .6 to .68 at .3 for 1.6 s (the groan). **No boos** | shake .55, rumble set to 1, flash .5, **the same 22 gold sparks**. No haptic | `pop('OFF HIS CHEST!', 'BASE HIT · HE WORE IT', 'hot', long)`, 3.2 s |
| .62 | | | | umpire voice `ump_safe` | | |
| .42 | | | | | | `pdAdvance(1,false)`: hitter on first, runners move up one. No Juice, no badge |
| 3.2 | event ends (held .8 s longer than a make, so the call is read). Same return as a make. He is never seen getting up | | | | | |

### A6. Totals

- Cut to result: .02 + 1.5 + the inputs (up to about 3.4 s) + .42.
- Whole event: made about 4.3 to 7.3 s, missed about 5.1 to 8.1 s.

### A7. The same play WITHOUT the event, today (2036 to 2038)

- Stays in the flight camera. `SND.mitt()`, `pop('OUT!', 'LINE OUT · NAME IS RETIRED', 'cool')` (short, 1.7 s), `cheer(.5, 2.5)`, half a bar of Juice (`pdEarn(.125)`), no umpire, no shake, no flash. Holds 1.5 s, then back to the mound.
- The pitcher's `k_p_snag` on a plain comebacker (4996, 6507) only plays when the player is BATTING (`!PD.on`): the clip starts .48 s before the ball arrives and the ball is pulled into the glove bone over the last .04 s. While the player pitches a comebacker in the air is always the event, so there is no plain snag unless events are off.
- The 65% that go off the pitcher (6756, 6906): `p_dying`, mitt + boom + thump, `buzz([30,30,60])`, shake .5, flash .4, 24 gold sparks, cut to a low camera on the mound (1.5, 1.1, -14.2).

---

## B. WHERE IT FALLS SHORT (by reading the code order; none of this was seen on screen)

1. **A second and a half of nothing.** After the cut the fielder crouches for 1.5 s (`QT.runT`, built for a runner coming down the line) before the inputs appear. There is no runner in this event. That is a dead wait on a play that takes half a second in real life.
2. **The heads-up is never read.** SCREAMER! goes up at 0 and is cleared at .02 s.
3. **The cut hides the ball.** The ball is switched off about 2 frames before the cut, then is out of the picture for 2 s or more, then comes in from 11 m. The liner we saw leave the bat and the liner that lands in the glove do not join up. On a comebacker we see only about .1 s of it off the bat.
4. **Camera pop at contact.** The lens jumps from the long pitching lens to the normal one in a frame and the camera starts drifting toward the plate for .1 to .5 s before the cut. Two changes of picture in half a second.
5. **The ball comes down from 2.7 m.** A liner off the bat rises to the glove; this one drops from above head height. Worst for the snag in front of the face and for the pitcher, 15 m from a plate that is 18.4 m away. Speed is about 27 m/s (60 mph), slow for a screamer.
6. **A miss looks and sounds like a catch for a beat:** the mitt pop, gold sparks and white flash all fire on the miss too.
7. **No haptic at the catch or the hit**, the biggest beat of the event. (And `navigator.vibrate` does nothing on iPhone Safari at all.)
8. **The wrong badge:** a caught liner awards GUNNED DOWN ("throw out a runner"). On its first award the plate replaces WHAT A GRAB!.
9. **Clip is a hard switch from the crouch** (no blend), and the choice ignores who is catching: the pitcher can get the infielder's leap, an infielder the pitcher's surprised snag.
10. **Nothing after the catch:** he holds the last frame for 2 s. No look at the ball, no pump, no toss.
11. **The pitcher has no follow-through.** He cuts from his delivery straight to a fielder's crouch. On the mound he is also placed at ground height 0, while the mound view puts him at .25 (6485, 6486): he may sink into the mound by .25 m. Needs a still.
12. **The pitcher's words are the infielder's:** no COMEBACKER!, and LINE OUT where the play is a snag by the pitcher.
13. **On a miss:** the ball goes back THROUGH him (away from the plate) while the words say off his chest; it never stops and vanishes at 1.6 s with the result still up for 1.6 s more; he never gets up, then the next shot has him fine on the mound.
14. **The crowd:** the biggest cheer slice (the one for a crushed home ball) plays at the heads-up for a Kraken liner; the first `crowdHold` cancels the rise it was given; all of it is skipped if a roar is already running (`roarG`).
15. **No skip:** the 2.4 or 3.2 s result hold has no skip that I found.
16. **Runners freeze on a make:** no doubling off, no retreat (fine for launch; say so).
17. **Upright and sideways use one camera.** On an upright phone at 5 m the ball is in frame for only the last part of its .42 s.

---

## C. SUGGESTION (not a ruling): one build sheet

Aims: on him inside a third of a second; the ball we saw leave the bat is the ball that arrives; the pitcher's play feels like HIS play; a miss never looks like a catch for even a frame; nothing over 5 s.

Kept from the owner's rulings: no ball in the air while the inputs are made (2 Dec); the ball is seen going into the glove; calls above the head, never on the man or the pad; the result held longer on a miss.

**Shared numbers**

- Hand-off: the mound view HOLDS at contact (no lens change, no drift). Slow to 35% speed for .12 s of real time so the ball is seen coming off the bat toward him, then a hard cut. A cut, not an ease: the two cameras are too far apart to travel between.
- Run-in: .35 s, not 1.5 s. Inputs on screen at .35 s.
- Input kinds and clocks: as today.
- Pay-off ball: starts on the true line from the bat, at the height the liner would have (about 1.4 m at 11 m out for a snag at the face, about 2.0 m for a leap), rising to the glove. In at .30 s (about 37 m/s). Size 1.05, grey smoke trail, none once caught.
- Result hold: 2.0 s made, 2.8 s missed. A tap skips it once the call has been up .8 s.
- Unity haptics (iPhone): heads-up = light; inputs as today; catch = heavy then "success"; hit by the ball = heavy then "error"; ground = medium.

### Case A, infielder, MADE (t = 0 at contact)

| Time | Camera | Body | Ball | Crowd and sound | Shake, rumble, haptic | Words on screen |
|---|---|---|---|---|---|---|
| 0 | mound view holds, 35% speed | Kraken finishes his swing; infielder (far off) flinches | off the bat, on its line to him | crack; one sharp gasp (bed to 2x in .15 s) | shake .15; light tap | none |
| .12 | hard cut to the side camera: 1.25 m up, 5.8 m out, look 1.5 m plate-side of him (upright phone: 1.35 m up, 5.6 m out, look 1.0 m plate-side, so he sits between the panel and the pad). Full speed | snaps from his set into the ready crouch, eyes up, glove coming up (blend .1 s) | out of the picture | gasp turns into a held, rising "ohhh" (bed 2x) | none | **SCREAMER!** above his head, yellow, up .6 s |
| .12 to .47 | eases in to 5 m | small weight shift, alive | out | held note | none | |
| .47 | holds | crouch | out | beep 880 Hz | light tap | panel: MAKE THE CATCH! + arrows / TAP / needle + clock. SCREAMER! goes when the panel is up |
| inputs | holds | crouch | out | held note; dings as today | as today | |
| T | holds | blend .08 s into the LEAP (`f_jumpcatch`, timed so the glove tops out at T+.30) | in from 11 m, rising, smoke trail | note swells | none | panel fades in .2 s |
| T+.30 | 4% zoom punch, back in .25 s | glove at the top, ball in the pocket | in the glove, rides it | mitt pop + low thump; roar .95 over .3 s + big cheer 2.6 s | shake .55, rumble 1.3, flash .5, 22 gold sparks; heavy + success | **WHAT A GRAB!** / **LINE OUT · +1 JUICE** (ice blue), in the gap above his head. Gold: +2 JUICE |
| T+.50 | eases back 1.4 m to T+1.3 | comes down, lands on both feet (medium tap) | in the glove | umpire: OUT | medium tap at the landing | WEB GEM plate only if new (never GUNNED DOWN) |
| T+1.0 | holds | shows the ball: glove up toward the camera, a nod | seen white in the pocket | cheer tails | none | call still up |
| T+2.3 | cut | | | bed back to base | | next hitter's walk-up; if it was the third out, straight to the end of the half from this shot |

### Case A, infielder, MISSED

| Time | Camera | Body | Ball | Crowd and sound | Shake, rumble, haptic | Words on screen |
|---|---|---|---|---|---|---|
| 0 to T | as the made case | as the made case | | | | |
| T | holds 5 m | late: glove starts up from the crouch, too slow | in from 11 m, NO trail, aimed at his chest | note hangs | none | panel fades in .12 s |
| T+.30 | holds, no zoom punch | hit in the chest: `p_dying`, knocked back 1.8 m over .55 s | comes off his chest back TOWARD the plate side and to the camera side, pops up 1.5 m | dull thud + boom (no mitt pop); groan (pitched-down slice .3, 1.6 s); bed dips to .85x. No boos | shake .55, rumble 1.0, NO flash, small dust puff (no gold sparks); heavy + error | **OFF HIS CHEST!** / **BASE HIT · HE WORE IT** (hot), above him |
| T+.50 | holds | | bounces once, rolls 2 m, STOPS and stays in the picture | umpire: SAFE | | |
| T+.85 | holds | on the ground | at rest | | medium tap | |
| T+1.6 | holds | sits up, shakes it off (needs a clip) | at rest | a little sympathy clap, low | none | call still up |
| T+3.1 | cut | | | | | next hitter; the man who hit it is on first, runners up one |

### Case B, the comebacker at the pitcher, MADE

| Time | Camera | Body | Ball | Crowd and sound | Shake, rumble, haptic | Words on screen |
|---|---|---|---|---|---|---|
| 0 | mound view holds (he is already big in it), 35% speed | pitcher is in his follow-through, weight on the front foot, glove low | off the bat straight back at him | crack; a sharper gasp than case A (bed to 2.3x) | shake .2; light tap | none |
| .12 | hard cut to the side camera on the first-base side (third-base side for a lefty, so the glove is toward the camera), 1.25 m up, 5.8 m out, look 1.5 m plate-side. He stands ON the mound (.25 m up) | finishing the follow-through: back foot coming down, head snaps to the ball (a flinch out of the delivery, NOT a fielder's crouch) | out | held "ohhh" | none | **COMEBACKER!** above his head, yellow, .6 s |
| .12 to .47 | eases in to 5 m | squares his chest to the plate, glove to his chest | out | held | none | |
| .47 | holds | braced | out | beep | light tap | panel: MAKE THE CATCH! |
| T | holds | blend .06 s into the SNAG (`k_p_snag`: the glove whips up in front of the face). The pitcher always gets the snag, never the leap | in from 11 m at about 1.4 m, rising to face height, smoke trail | swell | none | panel fades |
| T+.30 | 5% zoom punch | glove in front of his face; the ball is seen INTO the pocket from the side (the camera is side-on, so the glove does not cover it) | in the glove | mitt pop, louder, + thump; roar 1.0 + big cheer 2.6 s (a touch bigger than case A: it is your pitcher) | shake .6, rumble 1.3, flash .5, 22 gold sparks; heavy + success | **SNAGGED IT!** / **COMEBACKER · +1 JUICE** (ice blue). Gold: +2 JUICE |
| T+.50 | eases back 1.2 m | a half step back off the impact, lowers the glove, looks into it | in the glove | umpire: OUT | | WEB GEM plate if new |
| T+1.0 | holds | short fist pump with the throwing hand (or a slow stare at the hitter) | in the glove | cheer tails; an organ sting if the organ is on | none | |
| T+2.3 | cut | | | | | walk-up; third out: end of the half |

- The Kraken hitter is not in this shot. Suggest he is seen for .5 s in the walk-up hand-off slamming the bat, after launch.

### Case B, the comebacker at the pitcher, MISSED

| Time | Camera | Body | Ball | Crowd and sound | Shake, rumble, haptic | Words on screen |
|---|---|---|---|---|---|---|
| 0 to T | as B made | as B made | | | | |
| T | holds | glove coming up late | in from 11 m, no trail, at his chest | note hangs | none | panel fades |
| T+.30 | holds, no punch | takes it off the chest: `p_dying`, back 1.2 m (less than 1.8, so he stays on the dirt of the mound) | pops off him up 1.5 m toward the third-base side (away from the camera side so it stays in shot) | thud + boom; a bigger groan, then a hush (bed to .6x for 1 s): the park goes worried for its pitcher. No boos | shake .6, rumble 1.0, no flash, dust puff; heavy + error | **OFF THE PITCHER!** / **BASE HIT · HE WORE IT** (hot) |
| T+.50 | holds | | bounces, rolls toward the third-base line, stops in shot | umpire: SAFE | | |
| T+.85 | holds | down on the mound | at rest | | medium tap | |
| T+1.6 | holds | sits up, waves off the trainer (needs a clip) | at rest | relieved clap | none | |
| T+3.1 | cut | | | | | next hitter; hitter on first, runners up one. Suggest the next hitter comes up RATTLED-free: no penalty to the pitcher |

### The same play WITHOUT the event (item 9)

| Play | Presentation |
|---|---|
| Plain liner at an infielder (the 50% roll says no) | No cut, no slow motion, no shake, no flash. Normal flight camera. He reaches and catches (plain catch clip), mitt pop, `OUT!` / `LINE OUT · NAME IS RETIRED` (ice blue, short), cheer .5 for 2.5 s, half a bar of Juice, 1.5 s hold. It must look routine so the event feels special |
| Plain snag by the pitcher (only when events are off) | Stay in the mound view. `k_p_snag` started .48 s before the ball arrives, ball into the glove bone, mitt pop, shake .2, `SNAGGED IT!` / `SNAGGED BY THE PITCHER · NAME IS RETIRED`, cheer .5. No Juice bar bonus beyond the half bar |
| Off the pitcher, no event (the 65%) | As the web does today (6756, 6906), but with the miss rules above: thud not mitt pop, no gold sparks |

### Choices that need the owner

1. The .12 s of slow motion at contact (new: today there is none). Yes or no.
2. Pitcher always the SNAG, infielder always the LEAP, or keep turn about.
3. The pitcher's words: COMEBACKER! heads-up; SNAGGED IT! / COMEBACKER; OFF THE PITCHER! on a miss. Or keep the infielder's words for both.
4. Cut the run-in from 1.5 s to .35 s.
5. Faster ball (.30 s in, not .42) on a true rising line.
6. After the catch: show the ball, fist pump. Launch build or after-launch list.
7. The get-up on a miss needs a new captured clip. Launch build or after-launch list.
8. Should the pitcher's catch rate stay at 35% of reachable comebackers, with every one an event?
9. Drop the GUNNED DOWN badge from this play (looks like a plain bug: recommend yes).
10. Tap to skip the result after .8 s.
11. Organ sting after the pitcher's snag.
12. Doubling a runner off after the catch: recommend after launch.

---

## D. NOT CONFIRMED

- Nothing was run and no stills were taken. Everything in B is by code order.
- Clip lengths of `f_jumpcatch`, `k_p_snag`, `p_dying`, `f_ready`, and so the exact frame the glove tops out, and what the held last frame looks like.
- Whether the pitcher really sinks .25 m into the mound in the event (placed at y = 0 at 6485; the mound view uses .25).
- Where the call sits on a phone during this event. The close-up code places it above the head (2106 to 2110), but `#hud.pd.mob #pop{top:27%!important}` (line 596) is still on while pitching and may win. Sizes then: big line 24 to 34 px, small line 12 px.
- The exact `#qte` panel and `#qpad` boxes on upright and sideways phones (15% or 24% from the top; pad 324 px, scaled .62 under one rule I did not trace).
- The real flight time (`endT`) of comebackers and infield liners, so "about .1 s seen off the bat" is from the formula, not measured.
- How the crowd actually sounds: every bed change is skipped when a roar is already on (`roarG`) or the crowd recording is not loaded (`crowdReal`). Whether anything turns the `crowdPump` roar off after the catch was not traced.
- The organ: I found no organ call inside the event; I did not trace the organ code.
- Whether `qteStart` can be reached from a headless rig as a global. Only `__qd` and `__QT` are exported on purpose.
- Whether the body is switched back to the pitcher's cleanly after an infielder's event (`pitcherModel` at 6004, 6005 not traced).
- Skip: I found no skip for the result hold in `qteKey` or the key handler; the touch handlers were not read in full.
- `PORT_SPEC_EVENTS.md`, `port/11-cameras.md` and `port/05-defense-fielders.md` were only grepped for this event, not read whole. `/home/user/moonshot-unity` was not opened.
- Section C numbers (.12 s slow motion, .35 s run-in, .30 s ball, zoom punch 4 to 5%, haptic types, camera distances for upright) are proposals, not measured framings. They need stills on phone upright and sideways before anyone builds to them.
- Clips named in C that may not exist: a pitcher's flinch out of the follow-through, the look into the glove, the get-up after a miss.
