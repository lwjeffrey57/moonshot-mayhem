# Pitching and defense plan (master 3, Sat 12 Dec)

Owner's 30 notes (12 Dec, 15o) boil down to one line: **pitching feels like something to "get over with."** Hitting is the crown jewel; pitching doesn't have to beat it, but it has to feel like you're an ace dealing. Reference for flair: a showman ace who taunts and celebrates. Reference for camera: the broadcast view mobile baseball games use (behind and above the pitcher, batter big and clear). Our own look, not a copy.

## The 8 themes (his note numbers in brackets)

1. **No skill in the input [1, 4, 10, 13].** Tap pitch, tap PITCH, done. Every pitch feels the same; no painting corners; the left thumb barely matters.
2. **Batters and catcher don't react like people [2, 5, 21, 22].** Late loads, unbelievable swings, rushed strike reactions, a catcher who drifts his mitt; an S-power hitter feels the same as an F.
3. **Pitch looks [3, 11, 12, 15].** Pre-pitch arcs not 3D/nasty enough; Juice trails thin; some Juice breaks jagged mid-path; fatigue doesn't change the shape.
4. **No reward for a good pitch [17, 27, 29].** Nothing like squaring one up; no flair/taunts; never seen an Overdrive showdown as the pitcher.
5. **Juice / Overdrive on the mound are afterthoughts [14, 16].** Too many Juice pitches; hard to see they exist; Overdrive just "there."
6. **Information [8, 18, 19, 20].** You never know the count; GASSED too quiet; lefty batter placard covers the arc and the ump; pitcher placard hard to pick up.
7. **Camera [23, 24, 30].** Lefty pitcher cut off at the left edge; sideways view too far from the plate; broadcast view is probably the answer.
8. **Fielding [6, 7, 28] + park [25].** QTE pacing, skating/crow-hop fielders, jerky in-play camera, 1B floating on force outs; fans behind the backstop and the backstop wall need a redesign.

## Recommendation

**A. New pitching input (the big one): HOLD, AIM, RELEASE.**
- Left thumb: aim the target (a glove target the catcher sets). While you wind up, the target **wobbles**; the left thumb holds it steady (fatigue and pressure = more wobble). Both thumbs matter.
- Right thumb: pick the pitch, then **hold** PITCH: a ring closes on the target; **release** when it's tightest. Accuracy = how close to the target it goes. Aiming at a corner shrinks the sweet spot (riskier, better pitch). Hold longer = more velocity/break, but the ring gets twitchy past the sweet spot.
- Result: painting a corner is a real skill; a lazy tap grooves one down the middle. One-thumb-simple to learn, hard to master.
- Built behind a switch next to today's tap system so you can play both on the phone before we commit. (Alternative if you hate it: a swipe-the-shape system; slower and fussier on a phone.)

**B. Catcher and batters sell it.**
- Catcher sets up on your target before the pitch, frames close ones (a stick on the black), and the mitt **pops** with a sound you feel. Called strike on the black = PAINTED call.
- Batters: load and stride timed to the pitch's speed (early on heat, sitting back on offspeed), swing decisions from their stats (an S-power hitter waits for a mistake and punishes it; the crowd, music and a short "danger" look make you feel it), real strike reactions with a beat (no rushed hop).

**C. Pitches look nasty.** Arcs rebuilt as smooth 3D splines with depth (no jagged kinks), fuller unique Juice trails, and fatigue you can see: break shrinks and the arc loses its bite as stamina drops.

**D. Make good pitches pay.** K payoffs (a K counter, a strikeout show on big Ks, catcher pop + crowd), PAINTED / BLEW HIM AWAY calls, pitcher flair and taunts after big Ks, and the **Overdrive showdown on the mound** wired so it actually happens.

**E. Juice on the mound, simplified.** Each pitcher gets a **unique wheel: 3-4 regular pitches + 1 signature Juice pitch** (not the whole menu). The Juice button lives next to PITCH and lights clearly; Overdrive on the mound = one showdown pitch with its own call.

**F. Info, lean.** After each pitch the new **count** pops above the zone for a beat (like hitting); GASSED: the stamina chip turns red and pulses, and a **BULLPEN** button lights (no extra text); lefty placard moved off the arc/ump; pitcher placard redesigned with the backstop.

**G. Camera.** A **broadcast-style pitching camera** as the default (behind and above the pitcher, batter big and centered); fix the lefty cut-off and pull the sideways view in. Our current angle stays as an option.

**H. Fielding + park.** Fable fielding/camera smoothness pass; QTE gets a short slow-mo beat to read it fairly; fix 1B floating now; backstop wall + fans redesign (Canva mock first).

## Plan

- **This weekend (fixes, small):** 1B floating on force outs [7]; count after each pitch [8]; GASSED chip + BULLPEN light [18].
- **Wed push (after the reset):** G camera + A input prototype behind a switch (play both); B catcher pop/framing + batter load timing and strike reactions; E wheel simplified.
- **Thu-Fri:** C pitch looks; D rewards + flair; F placards; H fielding pass + QTE beat.
- **Canva:** backstop wall + fans, pitcher placard, the new pitching HUD (the target for lanes).

## Your calls
1. New input: **hold-aim-release** (rec) vs swipe-the-shape vs keep tapping?
2. **Broadcast camera** as the pitching default? (rec yes)
3. **Unique wheel per pitcher** (3-4 + 1 signature Juice)? (rec yes)
4. Is this a launch must? (rec **yes**: a mode he has to "get over with" will cost us players; it's the biggest gap left.)

## Added 12 Dec (owner): defense cameras + infield smoothness (TOP of the Wed fielding job, Fable)
- "We really, really, really need to improve the smoothness of how infielders field ground balls and throw." Grounders: read the hop, an athletic approach on an angle (no skating, no sliding in place), glove down in front, clean transfer, plant and throw on ONE line feet-shoulders-ball-target (standing rule), 1B stretch on the bag. Animation blending with no pops; ball in the glove every frame of the catch.
- More defense camera angles for balls in play (keep the batting-side cameras as they are): a low SIDE shot of the infield on routine grounders that are fielded automatically (third-base or first-base side, following the fielder through the throw), a first-base cam for bang-bang plays, varied by play so it's never the same twice. Smooth camera moves, no jerks.
- OUTFIELD THROWS (owner, 12 Dec): "not enough shots of the outfielders throwing the ball back in (a) in a smooth manner, (b) from different angles, (c) from different animations." Add: smooth outfield field-and-throw (charge, scoop or catch, crow hop that travels, throw on one line to the cutoff/base), several throw animations (on-the-run, crow-hop, sidearm from the line, a strong-arm one-hopper to the plate), and 2-3 outfield throw camera angles (behind the outfielder looking in, side tracking the throw, the cutoff/base receiving), varied so the same play doesn't repeat. Same Fable fielding job.
- THROW METER QTE (owner ref, 12 Dec: a mobile game's throw-accuracy meter on close outfield plays + a one-time coach explainer). Ours: on CLOSE plays only (runner trying to score/take an extra base), a short slow-mo beat, then a timing bar in OUR hitting timing-bar style (same visual language) with a green sweet spot; PERFECT = strong, on-line throw (tag chance best); GOOD = slightly off-line; MISS = short hop / airmailed / cutoff. Sweet-spot size from the fielder's arm rating (good arms feel good). First time it appears: our coach's one-card explainer (one line + "tap in the green"), never again. Routine plays stay automatic (pace). Fits the Fable fielding job, after grounders.
- OUTFIELD THROW TO A BASE, THE WHOLE PLAY (owner, 12 Dec: "our fielding is the absolute weakest on throws to bases from the outfield"; nothing in the game shows the complete play). Build it as ONE continuous play: (1) outfielder fields and throws on one line (charge, crow hop that travels); (2) the ball's real flight to the base (carry or one-hop, from the throw's actual line; same ball, no swap); (3) the receiver set up straddling the bag FACING the throw before it arrives; (4) a clean catch (ball in the glove every frame) and a SWEEP TAG down to the bag; (5) the runner's slide timed to the same clock; (6) the call (OUT! / SAFE!) on the tag frame. Camera: a receiving-base shot looking out at the incoming throw with the runner sliding in (the money shot), reached by a smooth move from the outfield shot; QTE throw meter (above) feeds the throw's line and strength. FIRST priority of the Fable fielding job together with infield grounders.
- RING CATCH + COMBO QTE (owner ref, 12 Dec: a shrinking ring closing on a target ring for tough plays like balls in the hole). Ours: on HARD plays only (in the hole, up the middle, diving/backhand), a two-step COMBO: (1) CATCH: a ring closes on the ball's landing/contact point; tap when it overlaps the target ring (in time = the dive/backhand snags it; miss = it squirts through for a hit); (2) THROW: the throw meter (above) for the long throw across. Both in our own look (match the hitting PCI/timing language), slow-mo beat before each, one-time coach explainer per QTE type. Each step's sweet spot from the fielder's ratings (range for the catch, arm for the throw). Routine plays stay automatic. A clean combo gets its own call (e.g. WHAT A PLAY!) and a replay angle.
- FULL THROWS SHOWN, EVERY KIND (owner, 12 Dec): (1) INFIELDERS on routine non-QTE plays: the whole throw to 1B shown smoothly (field, transfer, throw on one line, the ball's real flight across, the 1B stretch catch on the bag, the out call), with the side infield cam following it; (2) CATCHERS: throws to the bases shown all the way (steal attempts at 2B/3B, pickoffs, a throw down on a bunt/dribbler): pop up, quick transfer, throw on one line, the ball's flight to the bag, the fielder's catch and sweep tag on the sliding runner, the call; camera from behind the plate following the throw, then the base. Same principle as the outfield-to-base play: ONE continuous play, one ball, one clock. Part of the Fable fielding job.
- 12 Dec, 16e (owner, "don't spend usage now"): on a ground out the 1B is still AIRBORNE off the bag at the catch (both feet up, bag foot not on the base), even with first_plant v3. Fold into the Wed Fable fielding job (infield throw to 1B first): bag foot planted at the catch in every play, not just the kit cases.

## Owner notes, Sun 13 Dec (riffing; feeds the Wed briefs). P = pitching, F = fielding
RULINGS / LEANS
- P1 JUICE PITCHES: NOT one signature pitch ("idk if one signature juice pitch feels fun", unless it rotates). 3-4 Juice pitches chosen as quickly as regular pitches, and it must be OBVIOUS that you can choose them and how. (Supersedes plan E's "1 signature".) Rotating Juice pitch = idea, his call later.
- P2 LEFT THUMB: undecided. Today's left stick sits too low; the natural thumb rest on a phone is higher and further right; must not clip much of the pitcher. Open to other systems.
- P3 HOLD-AND-RELEASE: OK if the UI is engaging and good-looking and the haptics are synced to it.
- P4 SKILL CEILING: tied to difficulty AND each pitcher's control rating, but PERFECTS must take some skill to hit consistently; never a timing pattern you can repeat every pitch (boring, unrewarding). Master's idea: the ring's speed/curve changes per pitch type, count, fatigue and control, so there is no rhythm to memorize.
- P5 CATCHER: he recorded 9 Rokoko receiving clips (one per quadrant, set up down the middle). Fable: map them to pitch locations and make receiving SMOOTH: "it doesn't feel like you're playing catch"; the ball should go into the mitt cleanly like other mobile games. He'll film more sets (set up inside / outside, catching each location) if Fable says they're needed.
- P6 HIDDEN BULLPEN MODE (test rig): pitch with and without a hitter. The bar: pitching should be fun on its own, with no batter.
- P7 BALL LIFE: the ball should look ALIVE from the hand to the plate (not gliding A to B). Sinkers, sliders, cutters, 2-seamers, curves each look and feel like themselves out of the hand. Open to Fable's subtle effects (spin/seams, late break, trail). Goal from the broadcast angle: "wow, that's nasty".
- P8 ADD A 2-SEAMER.
- P9 HUMAN vs CPU PITCH FLIGHT: he asked whether they should differ (frames). Master: one flight model for both (ball looks the same in every view); only presentation can differ. Check frame cost on the phone.
- P10 CPU BATTERS: bat speed may not be believable; may be the load/timing (plan B) and fix itself. Check after B.
- F1 TRACKING CAM ON THROWS: follow the ball fielder to fielder smoothly while showing the real speed (our fielders throw seeds, keep that). Not the same shot every time.
- F2 QTE THROW TO 1B is too slow out of the hand even with the fire trail. STANDARD = the outfield throw-ins: absolute rockets, same fire trail. Fix the runner timing some other way. 1B stretch timed to and pointed at the ball.
- F3 GLOVES: sizes vary (too big/small), most not angled in the hand (should look like an extension of the hand); 1B hand clips through the glove palm, worst on the force out at 1B. He can give more guidance.
- F4 MAKE-THE-PLAY QTE CAM (behind the fielder): still jerky; still doesn't show the infielder fielding the ball cleanly.
- F5 BASERUNNING QTE AT A BAG: fielder squared up to where the throw comes from; show the ball in slow-mo heading to him when possible; NO stray balls in the shot (bug: plays at 3B in the slow-mo running QTE).
- F6 OUTFIELD THROWS: no sliding/skating in place; first frame near or at the wall never clips through or is blocked by the wall/stands.
- F7 AFTER THE THROW: an awkward frame or two (floating at an angle after the crow-hop throw, or frozen in ready position). Cut sooner or clean the animation (Fable's call).
- F8 CROW-HOP SCOOPS look like stumbling (janky, unathletic). Better: the fielder takes a proper route/angle (rounds the ball) when it's not hit right at him.
- F9 ALL of this clean for CPU AND human defenders.
- P2b NO WOBBLE (owner, 13 Dec: "don't know if I like the steady-the-pitch-as-it-wobbles idea; might be too distracting or not feel smooth"). OUT: the target never wobbles. The left thumb just places the target, smooth and steady (floating stick, see P2). ALL the skill lives in the right-thumb release (P3/P4): a miss sends the pitch off the target by how far off the release was; control, fatigue and pressure change the ring (speed, size, curve), never the aim. Aiming at a corner still shrinks the sweet spot.
- P5 CORRECTION (code read 13 Dec): the receiving capture is ONE clip, `k_c_catch9` (the catcher reaching to nine spots one after another), not nine clips. `PlateCrew.Receive` picks the single frame whose mitt is nearest where the ball crosses, blends in over the last .25 s, holds .4 s; mound half only (the batting-side catcher never calls it). That nearest-frame snap is likely why it doesn't feel like playing catch: Fable should blend between the nearest poses and time the mitt to meet the ball (pop on the catch frame).
- F2 NUMBERS (code read 13 Dec): `FieldThrow.Speed = 42` (likely m/s), flight time clamped .3 to 1.3 s, the SAME for infield QTE throws and outfield throw-ins; the ball eases out of the hand (ease power 1.7), which can read slow off the hand. Infield throws start .05 s after the play; throw-ins wait .35 to .8 s.
- P11 (owner, 13 Dec, after playing U1213.1225-ASTRA): he DISLIKES the hold-and-release as built: unintuitive; it would need its own good-looking meter/UI. Neither stick (fixed or floating) feels right; the default sits too low and too far left relative to where the right thumb rests. Two thumbs can work, but the placement feels off. Considering a RIGHT-THUMB sequence: pick the pitch, place it, then tap to pitch (or another delivery action); JUICE could live at the natural LEFT-thumb rest if it clears the pitcher. Keep: location shaping, the tunnel preview, a separate throw action. NEXT: the master mocks 2-3 layouts (HTML, phone size) for his pick BEFORE any build; Astra builds only the picked one, behind a test row, keeping today's and the hold-release prototype for A/B.
- P11b (owner, 13 Dec): the TWO-THUMB layout with a left joystick is "very much viable"; the problem is its PLACEMENT relative to the camera. Mock it as a primary option next to the right-thumb sequence, with thumb rests checked against the v4 camera for both pitcher hands.
- P11c (owner, 13 Dec): "left of knees or shins" was only a visual reference for that one screenshot. Start the control layout from where thumbs NATURALLY REST on the phone screen (both sides); check the full Overdrive wheel, both pitcher hands and delivery clearance with the v4 camera; never anchor controls to the player model.
- P11d (owner, 13 Dec, on the ACE vs HOPPER phone view): LEFT thumb rests in the open space to the left of the pitcher's back; RIGHT thumb a little HIGHER than today, so move the whole pitch wheel up as a unit. Screen-relative rests (today: stick ~89% down the screen, PITCH ~74%). Check the tail, right-side feedback, the Overdrive wheel and both hands. Also: the hitter card (HOPPER) covers the top of the umpire's head on the phone (v4).
- P11e (owner, 13 Dec ~2:30 pm): picked option C from Astra's editor stills: compact idle guide (50%, grows on touch) at 9% across / 61% down, right cluster at 'dial A' height. Ships behind CONTROLS: V2 (TEST).
- P11f (owner, 13 Dec, on U1213.1434): prefers floating C but dislikes the tiny idle guide; wants the right cluster farther UP and LEFT. Bug: after a pause, a stuck yellow guide sat over the batter and blocked aiming until the next half (hotfix first).
- P11g (owner, 13 Dec ~3 pm): his comfortable left-thumb starts on the portrait screen: (27%, 73%), (25%, 66%), (20%, 72%) [across, down]; wheel farther up-left; compare 65% vs 80% idle guide; the hitter card still hides the ump's head (2b follow-up).
- P12 (owner, 13 Dec): the release SHAKE hides the ball coming out of the hand. In 3a: same pitch steady vs shake; options later.
- P11h (owner, 13 Dec ~3:10 pm): supersedes the small guide: the RESTING guide is FULL size (the held diameter, ~29% of screen width), subdued when idle, centered within his thumb starts; wheel B (59%, 70%).
- P13 (owner, 13 Dec ~3:15 pm): HOLD a pitch-type key to arm its JUICE version (tap = the regular pitch; hold = its Juice twin; lifting never throws; PITCH still throws). Open questions for the brief: which Juice pitch pairs with each regular pitch (e.g. FB->METEOR/RISER, CB->SKY DROP?), cancel (slide off / tap again), not enough Juice (key shakes, no arm), Overdrive (hold shows the Overdrive-only pitches?). Brief after the current build.
- P13b (owner): on the hold threshold, ONE haptic tick; the WHOLE wheel switches to the Juice pitches and the one under the thumb is auto-selected.
- P13c (owner): not a tick: a POWER-UP VIBRATION when the hold activates Juice (a short rising rumble cresting as the wheel flips), respecting the haptics setting.
- P13d (owner): a firm TICK when selecting a NEW pitch from the wheel (only on a change, not when re-tapping the same pitch), clearly different from the Juice power-up vibration; respects the haptics setting. Use an existing haptic name if one fits ("pitch key" exists today).
- P13e (owner): haptics priority: PERFECT location (release) = much firmer; PERFECT power = clear, slightly subtler. Bundled as Astra job 1d with hold-to-Juice and the pick tick.
