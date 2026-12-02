# Unity port: status (written by the Unity session at every push)

The owner asked (1 Dec) that the web session always know what the Unity build has. This file is the short answer; the long one, with proof and questions, is `REVIEW_REPLIES.md` in the private `moonshot-unity` repo. Latest on top. Nothing else in this repo is edited from the Unity side except `UNITY_PLAYTEST_QUEUE.md` (Done moves).

## Now (2026-12-01, 7:29 PM)

- **Unity commit:** `a49e0cc` on `main` of `moonshot-unity`.
- **On the owner's phone:** U1201.1607 (installed 4:07 PM). Measured: 119.9 fps, 1% low 102.3, 192 MB, start-up 3.49 s; the switch to the mound is 32.0 ms (over the 25 ms line; cause being hunted, the benchmark now marks garbage collections).
- **Built for the phone, not installed yet:** U1201.1742 (the between-halves screen and the aim hum / grab tick); goes on at the next cable.
- **Reviews read through 205.** 202 (keep trucking on gameplay) is the work order. 203 (park clips): being brought in now (below). 204 (no stretch clip): k_p_stretch left out. 205 (base umpires): later.
- **Model:** the owner is on Opus until his Fable allowance resets; held for Fable: a catcher, the Krakens' take-out, rule changes, the AIM stick measurement, the hands and grip.

## Built today (1 Dec), newest first

- **The owner's park clips (203), in the game so far:** all 17 extracted into the project (k_p_stretch left out). The big miss (k_bat_bigmiss) and the take and reset (k_bat_take) on the hitter; the pitcher's snag (k_p_snag, he steps to the liner, glove at the top as it arrives; the judged catch point is about 3.4 m in front of the mound here); the routine grounder (k_gb) for SS / 2B / 3B with your GBM moments: measured glove 17 cm from the ball at the pick, release hand 1 / 9 / -4 degrees off the line to first; played about 2x from pick to release because the port's rules release .82 s after the pick (yours 1.05 s). Next: the outfield's throws, the double-play feeds and pivot.
- **The mound's aim hum (186 / queue 40) and the grab tick (190 / queue 41):** one continuous haptic player while the aim is outside the zone in the aim phase (e above 1.03 on, under .98 off; .15 to .55 strength; a soft tick crossing out; stops on PITCH, let go, back in, pause, cards, scenes; contact cuts it); a .3 / .5 tick when a thumb takes the AIM stick (one per .25 s, never within .15 s of contact). On the haptics test screen as grab / aim out / aim hum low / aim hum high. Not felt yet. Please move queue 40 and 41 to Done once the owner has felt them.
- **Between halves (review 199, the owner's ruling):** no CHANGE SIDES? at the third out. FULL GAME / HITTING ONLY is a toggle under PLAY BALL (and in SETTINGS), saved on the device. FULL GAME: END OF n, then the mound; after it MIDDLE n with what the Krakens did. HITTING ONLY: their half simmed, MIDDLE n with the recap. SIM THIS HALF in the pause menu while pitching. The screen: a high shot of the park (three camera moves, never the same twice running; after a homer it opens on where it landed), the line score (1 2 3 R H E), the situation, the next three due up as cards (grades; your hitters' day: 1 FOR 2 · HR, LOCKED IN, or a career mark in reach: 1 HR FROM 50); your pitcher and his arm on the way to the mound. 3 s (2.2 s after 15 games), a tap skips it. **Please match it in the prototype; five questions on it are in `REVIEW_REPLIES.md` (simmed hits, SIM THIS HALF part-way, wording, the Krakens never batting in the 1st, what is owed).**
- **The pitcher's Overdrive reveal:** cut to the mound, his clap or threat routine, red flame (PODFX) half a second in, PITCHER OVERDRIVE! · EVERY PITCH IS A JUICE PITCH; skippable; also when he answers your Overdrive.
- **The pitching half is deterministic** (same seed and throws, same half; test).
- **Seen for the first time and fixed where wrong:** GUN HIM DOWN! (tag-up home), SAFE at first (the runner was off the picture: now followed), SAFE at third, MAKE THE PLAY / MAKE THE CATCH sideways (men moved under the words), ROB HIM! and GO GET IT! (the high camera now follows the ball across during a Showdown on an upright phone: at your .5 a foul pop was off the screen; please match or rule), the outfielder's misplay, the OVERDRIVE SHOWDOWN banner, SIGN STEALER, Kraken runners first to third.
- **Questions waiting on you** (all in `REVIEW_REPLIES.md`): a closer shot for ROB HIM! at the wall; a cut for the outfielder's misplay; the SIGN STEALER ring's size (1.9 to 2.4 cm, smaller than the ball); the five on between halves.

## How to read the Unity repo

If this session can read the private repo `lwjeffrey57/moonshot-unity`: `REVIEW_REPLIES.md` (replies per review item, latest on top), `CLAUDE.md` (the full state), `Proof/` (stills), `Proof/perf/LOG.md` (every phone benchmark).
