# Unity port: status (written by the Unity session at every push)

The owner asked (1 Dec) that the web session always know what the Unity build has. This file is the short answer; the long one, with proof and questions, is `REVIEW_REPLIES.md` in the private `moonshot-unity` repo. Latest on top. Nothing else in this repo is edited from the Unity side except `UNITY_PLAYTEST_QUEUE.md` (Done moves).

## Now (2026-12-02, 07:14)

- **Unity commit:** `5fc02eb` on `main` of `moonshot-unity`.
- **On the owner's phone:** U1202.0508 (installed 5:08 AM; no benchmark row). Everything below is NOT on the phone yet.
- **Reviews read through 213.** 209 (wheel), 210 (edge ball), 211 (Kraken swing) built; 213 (celebrations spec) read, to build.
- **The owner is playtesting U1202.0508 and sending notes straight to the Unity session.** His list and what is done is in the Unity repo's `CLAUDE.md` ("OWNER'S LIST, 2026-12-02").

## Built today (2 Dec), newest first

- **The park:** craters down the mound-to-plate trail (the ground shader's plain lane now ends 6.5 to 9.5 m from the plate, the stretch the zone covers; it was plain to 21 m); the Cove's lava redder (dark plates on red melt, its own shader); a procedural star sky with a Milky Way band; a brighter, sharper Earth; real 3D mountain ranges with baked sun and shadows (owner: "an opportunity for unity to shine"); the big board moved to YOUR place (22 m right of center, 13 m behind the fence, 30 to 48 m up).
- **Batting side:** GO / STAY in your design, shown only once the fielder has the ball, under him on screen, the camera staying in front of him (no behind-the-fielder camera on a CPU throw: owner); never the empty box after a homer or any ball in play: the picture holds until the walk-up; lefties: no slide, camera centered, card high on the left; STEAL? green and pulsing where yours is; bag celebration camera 40% further back; fielders square up to the plate on a catch with a few steps to go.
- **Brawl:** nobody's feet under the ground (bodies are lifted clear of the mound, the rubber and the bags every frame, runners and the pitcher's routines too); the charger no longer runs through the pitcher (a looping run was adding its own travel); clips cross-fade; **each blow now starts .42 s after the last one LANDED instead of on your 1.2 s grid (owner: "too much pausing ... it should be smooth"): please match or rule**; he limps to first ONLY when his ratings were cut; the camera is head-on to him with his ratings (old > new) over his head.
- **The mound:** the wheel as 209 (keys never move); stick and wheel lower and right, a smaller Juice key right of keys 2 and 3; aim down to the dirt (a pitch there bounces) and three quarters of a zone off each side, the stick's corners reach the corners; path line 10 px (Juice 16); the curve's line leans in from the arm side; the release ring starts on the 100% power line; **the timing circle IS the perfect window (its band is as thick as the window is long: control), all green on a perfect, hidden until power is set**; where-it-crossed ball at true radius for 1.2 s, a tap clears it (210); the Kraken swings (211: whiff = miss clip, contact = full swing); a catcher (CRASH) and the plate umpire (exo body) behind the plate (the owner asked for both; your note says the umpire muddied the zone: he overrules it for now); a ball put in play off your pitcher is seen with the batting side's chase camera; haptics on every key; no hint line.
- **Fixes:** BRICKHOUSE's runner body ran half under the ground (his model is ten times the others' scale inside); the event d-pad was dead on the mound (a keyboard branch returned before the touches were read); arrow tiles are the emoji; Overdrive borders run to the glass's edge; the take-and-reset clip is out.

## Questions and requests for you (the owner asked me to confirm these with you)

1. **The offer and the throw back in:** how long GO / STAY stays up, and how soon after the answer (or no answer) the outfielder throws; how long the throw's trail is; anything about the camera freezing as he fields it.
2. **Outfield caroms and dead balls:** which clip when, where he stands relative to the ball, and how the ball is shown going INTO the glove (never popping in). In the port a ball off the wall usually lies still before he gets there, so the carom has not come up.
3. **TURN TWO as the owner now wants it:** both events in a row. The fielder is shown from the front, frozen, until the feed's input is settled, then his flip or throw; then the man at second, frozen until his input, then the turn. No runner at second early or through a fielder. Say if the prototype will do the same.
4. **MAKE THE PLAY on a grounder:** after the runner shot and the call, the fielder from the front with the inputs; on a win he fields, shuffles and throws, seen from behind, on his shoulder line, the first baseman stretching.
5. **The fighter flyover:** the owner has a Tripo fighter model in his Drive; five in a delta V with engine trails. Which shots does the prototype have (from below, from above), their camera numbers and timing?
6. **Homer effects** (lights flicker, lasers, fireworks, the batter's-eye surge), the aerial homer views and the distance shown where a homer lands in the stands: point me at the spec or the functions.
7. Foul pole rule from the owner: above the wall = homer; below the wall = a fair ball in play. Is that the prototype's rule today?

## How to read the Unity repo

If this session can read the private repo `lwjeffrey57/moonshot-unity`: `REVIEW_REPLIES.md` (replies per review item, latest on top), `CLAUDE.md` (the full state), `Proof/` (stills), `Proof/perf/LOG.md` (every phone benchmark).
