# Unity master plan: build the whole game from the prototype, in order, without waiting on the owner

Written 28 Nov at the owner's request. He has been playtesting the port one small piece at a time and finding the same kind of gap over and over. That is the wrong use of him. Everything needed to build the game is already in this repo. **From now on you work through this plan from top to bottom on your own, check your own work against the prototype, and bring the owner in only at the five checkpoints below.**

This file is the work order. It replaces "wait for the next review item". `UNITY_REVIEW.md` still exists for corrections; do open items there first, then return here.

## The three rules that change

1. **Do not stop to ask, and do not stop at the end of an item.** Finish a section, prove it (rule 2), commit, push, start the next. Stop only for: a checkpoint, something that cannot be undone, money, anything public, or a rule you would have to invent.
2. **You are your own first playtester.** Nothing reaches the owner until it has passed the parity check in the next section. Every gap he found in builds U1128.08xx to 11xx (fat trails, ball twice the size, the missing circle, the white-out flash, the old landing ring, text on top of text, the wrong swing clip) was visible in a side-by-side still or a simple on-screen measurement. Find those yourself.
3. **Proof goes in the repo, not to the owner.** Save your stills for each section in `Proof/<section>/` (small JPEGs, next to the prototype's reference picture for the same moment) and commit them. The web session reviews them by pulling your repo and answers in `UNITY_REVIEW.md`. The owner looks at a phone build only at a checkpoint.

**The prototype outranks the paperwork.** If a review item, a spec or this plan disagrees with what the prototype's picture or code shows, build what the prototype shows and report the disagreement. (This has already cost a round: the web session told you three times to remove the strike zone's dark backing and nine-box grid, which the prototype has.) The only things that outrank the prototype are the owner's own later words, quoted in `UNITY_REVIEW.md`.

## The parity check (do this for every screen, camera, effect and moment)

For each moment you build:

1. **Find the prototype's version.** Picture in `port/look/` (about 80 named stills, phone and PC). Rules in the matching `port/NN-*.md` and `PORT_SPEC_*.md`. Exact sizes, colors and positions in `port/ui/style.css` and `port/ui/markup.html`. Behavior in `port/code/` and `index.html`. If there is no picture of the moment, **make one**: the prototype is a web page (`index.html` in this repo); open it in a browser on the Mac at phone size (440 x 956) and capture it. Never build a look from a description alone when you can look at the real thing.
2. **Capture yours from the same camera at the same moment,** at phone size.
3. **Measure, do not eyeball.** For each element note: size as a percent of screen height or width, position, color, thickness, how long it lasts. Compare with the prototype's. Within 10% is a pass; anything else is a bug.
4. **Run the standing rules** (the list below) against the still.
5. **Watch it move.** Stills miss timing. Capture a strip of frames (every 1/30 s) for anything that animates and compare with the prototype's strip.
6. Commit both pictures and a one-line table of the measurements to `Proof/`.

## Standing rules (the owner's, checked on every still)

**First, run `port/WHAT_THE_OWNER_HATES.md` against the still and the scene, from every camera that can see it.** It is the full list of things he has already had to report (words over players, the "sheet of paper" look, floating or hollow things, wrong calls, waits, cheap feedback). The short list below is the part that needs numbers.


- Phone first, portrait. Then PC.
- **Any screen shape.** Lay out from the safe area and aspect ratio, never fixed phone pixels: tall phone, small phone, and iPad (3:4 upright, 4:3 on its side). The owner wants an iPad version; see "iPad" in `port/DEVICES_AND_PERFORMANCE.md`. Add an iPad-shaped still to each section's proof.
- Text and callouts never cover players, controls, the ball or other text. Long names shrink.
- Nothing sits under a thumb except a control. The hitter never covers the AIM stick or the swing buttons.
- The ball is the clearest thing on screen and the same apparent size in every view: a batted ball far from the camera is **0.37% of screen height**. No lens change during a ball in play.
- Trails are thin (about 2% of screen width at the ball), taper, and never hide the ball. Pick trail dots by the camera that will see them.
- Pace of play: everything skippable with one tap, no dead waits, the next pitch never held up.
- A player who wins an event never gets the wrong result or the wrong call.
- Variety: ball paths, cameras and callouts must not repeat back to back.
- The rules and numbers are the prototype's. Improve look, sound, motion and speed; never retune a number. If a number looks wrong on screen, say what you see.
- Linear color space: anything additive or overlaid (trails, sparks, rings, flashes, glows) looks different from the browser. Match by eye against the picture.
- No line renderers at distance, MSAA on, no reliance on stripped shaders or default materials on device.
- Haptics: firm contact is a transient plus a body that lasts (60 to 300 ms by quality), never a lone tick; a rumble stops the instant a scene is skipped.
- Security rules in your `CLAUDE.md` hold throughout. No secrets, nothing public, `owner/` never committed.

## Decisions still open (use the default, do not wait)

| Decision | Default until he says otherwise |
|---|---|
| Wall paint | DECIDED: B, the prototype's green with a gold cap, with the ad boards and distance markers (item 89) |
| Lefties and the swing buttons | match the prototype |
| XENON's stance | the standard `idle` |
| Roster beyond Comets and Krakens, cups, card versions, trophies, seasons | not built; `port/ROSTER_DRAFT.md` is a draft. Build players as data so a big roster is a table |
| Unlocks, coin, XP | not built; no decision |

## The work, in order

Each section lists what to build and where the truth is. Sections 1 to 3 are mostly built: finish and prove them rather than start over.

### A. Close what is open (now)
`UNITY_REVIEW.md` items 62 to 69: thin trails in every color and camera, ball size proof, the contact ring seen, the landing marker, the subtle flash, the haptic ladder with a body, crosshair outline, text overlaps, wall-slant by-eye check, Triples Alley stills. Then the items you listed as not done: 47 and 49.

### B. The batting screen, finished (`port/12-hud-callouts.md`, `port/LOOK.md`, `port/ui/`, `PORT_SPEC_CONTACT_FEEL.md`, `PORT_SPEC_DIFFICULTY_AND_CONTACT_ZONES.md`)
The HUD exactly as `phone_03` / `pc_03`: scorebug rows, flame Juice meters, the fan diamond, glossy buttons, the yellow AIM ring, the placard and badge, the timing gauge, the pitch read-out, every callout in `port/data/STRINGS.md` with its size, color, place and hold. The hitter's framing against `phone_reference_batting_build999_on_owner_iphone.png`. Stances per hitter (`st_wide`, `st_sword`, `st_norm2`, the crouch), check swing, waggle, the miss replay, Locked In, Moonshot and the show shots' hit side.

### C. The ball in play, complete (`port/BALL_FLIGHT.md`, `port/02`, `port/05`, `port/07`, `PORT_SPEC_FIELDING.md`, `port/11-cameras.md`, `PORT_SPEC_SHOW.md`)
Every camera in `port/11-cameras.md` and when each is used. Fielders in their own bodies with gloves, the ball to the glove, throws seen, the stretch at first (see below), dives, wall plays, errors (ATE HIM UP only), the Moon hop. Runners on the bases with GO / STAY and TAG UP. Homers into the stands, porch, patio and Cove with hit boxes; nothing hollow; the batter's eye carom and surge; off the towers and poles; out of the stadium. The trail cam, the tape measure, the aerial shots, the bat flips and no-doubter animations, the laser show and horn, crowd reactions.

### D. Pitching, complete and wired into the game (`PORT_SPEC_PITCHING.md`, `port/03`, `port/04`, `port/09`)
The mound half inside the three-inning game. Delivery animation and the ball in the hand, the release payoff, Juice pitch previews along their real paths, the GASSED chip and bullpen list, no re-entry, the K zone after a change, the hitter's card with letter grades, Scouting Report, DRILL HIM, Heat and both Overdrives, the Showdown. `HitterBrain` checked line against line with `pdDecide`.

### E. Events (`PORT_SPEC_EVENTS.md`, `port/06`, `port/08`)
Every QTE on offense and defense with the fixes from prototype builds 990 to 1005 (the play is never settled during the throw; arrows redrawn; the throw watched; comebacker shown fielded first; inputs never carry over; the crowd held; leads zeroed after). The brawl and hit by pitch. **The force at first (BUILD 1005): the man at the bag is squared up to where the throw comes from and stretches that way; the ball is not in the picture until it is in his glove; it always ends in the glove.**

### F. Flow and show (`PORT_SPEC_FLOW.md`, `PORT_SPEC_WALKUPS.md`, `PORT_SPEC_SHOW.md`)
Walk-ups (ours and theirs, the card under the batter with portrait and stats), pitching changes, Overdrive entrances, celebrations and taunts and when each is used, strikeout calls, one-tap skips everywhere without glitches, the pause menu in its real look, the guide and first-game teaching, results screen.

### G. The park and the look (`port/STADIUM_BUILD.md`, `port/16`, `port/VISUALS_AND_FILES.md`, `port/LOOK.md`)
In the build order given there: playing surface, walls and distances, stands and fans, the batter's eye, the halo board and scoreboard, light towers and poles, the Cove, sky, Earth and backdrop, props outside. PS2-era target, steady frame rate on the phone first.

### H. Sound and feel (`port/14-audio.md`, `port/data/SOUNDS.md`, `port/HAPTICS.md`)
Every sound at its moment, the crowd system, organ and claps, Overdrive heartbeat and muffling, the limiter. All audio is placeholder and not cleared for release: keep the list. The full haptic table.

### I. Modes and the shell (`port/13-modes.md`, `port/ACHIEVEMENTS.md`, `port/TIERS_AND_OVERALLS.md`, `port/NOTIFICATIONS.md`)
Title screen, Play Ball, Gauntlet, Derby, Daily Challenge, the streak and the daily login reward (`port/DAILY_REWARDS.md`: design only until the owner approves it; leave a place for a "today" panel on the title screen), practice, My Squad with the cards and portraits (rendered once in the editor, never on the phone), achievements (the 149 in the table, no invented ones), settings, saves (device saves are for convenience only).

### J. Launch groundwork (`port/SECURITY_AND_LAUNCH.md`, `port/DEVICES_AND_PERFORMANCE.md`)
Strip rig switches and debug menus from release builds, the written list of network calls and stored data, the asset and license list, performance on older phones. Accounts, server, purchases and notifications are designed there but **not built without the owner's go-ahead**.

**The new player's first experience (owner, 3 Dec: "important for this to be extremely good"): `port/FIRST_TIME_EXPERIENCE.md`.** What a stranger sees and does from the store page through his first ten minutes and his second day: straight to the plate, a hands-on guide, a promised first homer, nothing asked of him before he has had fun, rewards on the first results screen, a menu that opens up over the first days, and how it is tested on people who have never seen the game. Design only until he rules on D20 to D24. Keep every piece of first-time handling the prototype already has (listed at the end of that file).

## Performance on the iPhone: measure it every build (owner, 28 Nov)

The phone is the lead device and the reason this port exists (the browser build could not hold a steady frame rate on iPhone). So frame rate is checked like a test, not noticed late.

- **A built-in benchmark, debug builds only.** One switch (hidden debug menu, and a launch argument so you can start it from the Mac) that plays a fixed 90-second script with no hands needed: about 30 s of at-bats on auto-swing with balls in play and at least one homer on the trail cam, 30 s on the mound, 30 s of whatever the newest section added (an event, a walk-up, the full stadium). Same script every time so builds can be compared.
- **What it records, per context** (waiting on a pitch, pitch in flight, contact, ball in play, trail cam, mound aim, mound flight, event, walk-up, menu): average frames per second, the 1% low, the share of frames over 8.3 ms / 16.7 ms / 25 ms, the ten worst hitches with what was happening, memory in use and its peak, the phone's thermal state at start and end, draw calls and triangles, load time to the first pitch, and the app's size.
- **Where it goes.** A small text or JSON file inside the app's own documents folder; pull it to the Mac over the cable (`xcrun devicectl device copy from ...`). **No network call, nothing sent anywhere** (the collect-nothing rule). Add a table row per build to `Proof/perf/LOG.md` and commit it.
- **When.** Every time a build is installed on the phone, before you report. If the phone is not reachable, run it in the editor or a Mac build and label it "Mac, not the phone": it does not count as a phone measurement.
- **Targets.** 120 frames a second on the owner's iPhone 17 Pro Max with no hitch over 25 ms during a pitch, a swing or an event input; a steady 60 on a four-year-old iPhone is the floor for release (`port/DEVICES_AND_PERFORMANCE.md`). Memory comfortably under what an older phone allows; no warm-up spikes when a body, a clip or a sound is first used (load and prime them at a quiet moment, as the prototype learned the hard way: `port/15-performance-loading.md`).
- **Regressions stop the line.** If any context drops more than 10% against the last logged build, or a new hitch appears in a pitch or a swing, fix or explain it before building the next section. Put the before and after in the log.
- **In every report:** one Performance line (average and 1% low on the phone, worst hitch and where, against the last build), next to the Security line when that applies.
- **What you cannot measure yourself, say so:** older phones you do not have, heat over a long session, battery. List them as unverified rather than guessing.
- The benchmark switch, its script and the recorder are debug tools: stripped from release builds with the other rig switches.

## Checkpoints: the only times the owner playtests

At each one: install on the phone when it is reachable, give him a list of at most ten things to try, mark the checkpoint ready, **and keep building the next section**. He plays it when he has time; his notes come back as review items. A checkpoint is where he looks, not a wall for you. Between checkpoints he is not needed.

| # | After | He judges |
|---|---|---|
| 1 | A and B | One full at-bat feels and looks like the prototype's: swing, contact, trail, ring, haptics, HUD |
| 2 | C | A whole half inning at the plate: fielding, running, homers, cameras |
| 3 | D and E | A full three-inning game, both halves, with events |
| 4 | F, G, H | It looks and sounds like a ballpark and flows without waits |
| 5 | I and J | The whole app from the title screen |

## How to report

One short report per section (not per item): what is in, what is not, what was checked and how, sizes pushed, and a Security line when it applies. Put the detail in `REVIEW_REPLIES.md` and the pictures in `Proof/`. If the phone is not reachable, keep building; builds wait for a checkpoint.
