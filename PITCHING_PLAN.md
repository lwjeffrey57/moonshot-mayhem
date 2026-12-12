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
