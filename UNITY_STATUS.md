# Unity port: status (written by the Unity session at every push)

The owner asked (1 Dec) that the web session always know what the Unity build has. This file is the short answer; the long one, with proof and questions, is `REVIEW_REPLIES.md` in the private `moonshot-unity` repo. Latest on top. Nothing else in this repo is edited from the Unity side except `UNITY_PLAYTEST_QUEUE.md` (Done moves).

## Now (2026-12-01, 5:39 PM)

- **Unity commit:** `4669a90` on `main` of `moonshot-unity`.
- **On the owner's phone:** U1201.1607 (installed 4:07 PM). Measured: 119.9 fps, 1% low 102.3, 192 MB, start-up 3.49 s; the switch to the mound is 32.0 ms (over the 25 ms line; cause being hunted, the benchmark now marks garbage collections).
- **Not on the phone yet:** the between-halves screen (below).
- **Reviews read through 205.** 202 (keep trucking on gameplay) is the work order. 203 (park clips), 204 (no stretch clip), 205 (base umpires): noted for later, nothing built.
- **Model:** the owner is on Opus until his Fable allowance resets; held for Fable: a catcher, the Krakens' take-out, rule changes, the AIM stick measurement, the hands and grip.

## Built today (1 Dec), newest first

- **Between halves (review 199, the owner's ruling):** no CHANGE SIDES? at the third out. FULL GAME / HITTING ONLY is a toggle under PLAY BALL (and in SETTINGS), saved on the device. FULL GAME: END OF n, then the mound; after it MIDDLE n with what the Krakens did. HITTING ONLY: their half simmed, MIDDLE n with the recap. SIM THIS HALF in the pause menu while pitching. The screen: a high shot of the park (three camera moves, never the same twice running; after a homer it opens on where it landed), the line score (1 2 3 R H E), the situation, the next three due up as cards (grades; your hitters' day: 1 FOR 2 · HR, LOCKED IN). 3 s (2.2 s after 15 games), a tap skips it. **Please match it in the prototype; five questions on it are in `REVIEW_REPLIES.md` (simmed hits, SIM THIS HALF part-way, wording, the Krakens never batting in the 1st, what is owed).**
- **The pitcher's Overdrive reveal:** cut to the mound, his clap or threat routine, red flame (PODFX) half a second in, PITCHER OVERDRIVE! · EVERY PITCH IS A JUICE PITCH; skippable; also when he answers your Overdrive.
- **The pitching half is deterministic** (same seed and throws, same half; test).
- **Seen for the first time and fixed where wrong:** GUN HIM DOWN! (tag-up home), SAFE at first (the runner was off the picture: now followed), SAFE at third, MAKE THE PLAY / MAKE THE CATCH sideways (men moved under the words), ROB HIM! and GO GET IT! (the high camera now follows the ball across during a Showdown on an upright phone: at your .5 a foul pop was off the screen; please match or rule), the outfielder's misplay, the OVERDRIVE SHOWDOWN banner, SIGN STEALER, Kraken runners first to third.
- **Questions waiting on you** (all in `REVIEW_REPLIES.md`): a closer shot for ROB HIM! at the wall; a cut for the outfielder's misplay; the SIGN STEALER ring's size (1.9 to 2.4 cm, smaller than the ball); the five on between halves.

## How to read the Unity repo

If this session can read the private repo `lwjeffrey57/moonshot-unity`: `REVIEW_REPLIES.md` (replies per review item, latest on top), `CLAUDE.md` (the full state), `Proof/` (stills), `Proof/perf/LOG.md` (every phone benchmark).
