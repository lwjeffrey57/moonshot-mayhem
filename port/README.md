# Everything decided in the prototype, by system

**Start with [`HOW_TO_USE.md`](HOW_TO_USE.md).** Then [`IMPROVE.md`](IMPROVE.md) (what we want better in Unity), [`UNITY_OPPORTUNITIES.md`](UNITY_OPPORTUNITIES.md) (what the engine lets us do that the browser could not), [`TRAILS_AND_EFFECTS.md`](TRAILS_AND_EFFECTS.md) (every trail, marker and impact effect), [`TIMING.md`](TIMING.md) (how long everything takes and what changes it) and [`BALL_FLIGHT.md`](BALL_FLIGHT.md).

Pulled automatically from every comment in `index.html` at the time of writing. Each line is something that was built, tuned or ruled on during playtesting, in the words written next to the code that does it. **Bold** lines are standing rules (written in capitals in the code). `L` is the line in `index.html`; the name after it is the function it sits in. Where a line here and the code disagree, the code wins.

Use: before porting a system, read its file end to end and treat every bold line as a requirement.

- [`01-hitting.md`](01-hitting.md): Hitting: swing, contact, timing, feedback (206 entries)
- [`02-ball-flight-and-park.md`](02-ball-flight-and-park.md): Ball flight and the ballpark (139 entries)
- [`03-cpu-pitching.md`](03-cpu-pitching.md): Pitching against you (the CPU pitcher) (59 entries)
- [`04-you-pitch.md`](04-you-pitch.md): You pitch (pitching duel) (274 entries)
- [`05-defense-fielders.md`](05-defense-fielders.md): Defense and fielders (102 entries)
- [`06-events-qte.md`](06-events-qte.md): Events (QTEs), baserunning offers, steals (98 entries)
- [`07-baserunning.md`](07-baserunning.md): Runners, trots, celebrations (72 entries)
- [`08-brawl-hbp.md`](08-brawl-hbp.md): Hit by pitch and brawls (40 entries)
- [`09-juice-overdrive.md`](09-juice-overdrive.md): Juice, Overdrive, Locked In (41 entries)
- [`10-perks-players.md`](10-perks-players.md): Players, ratings, perks, cards (38 entries)
- [`11-cameras.md`](11-cameras.md): Cameras (80 entries)
- [`12-hud-callouts.md`](12-hud-callouts.md): HUD, callouts, layout rules (102 entries)
- [`13-modes.md`](13-modes.md): Modes: Gauntlet, Derby, Daily, practice (18 entries)
- [`14-audio.md`](14-audio.md): Audio (63 entries)
- [`15-performance-loading.md`](15-performance-loading.md): Performance, loading, memory (85 entries)
- [`16-stadium-and-other.md`](16-stadium-and-other.md): Stadium, presentation and everything else (415 entries)
- [`HISTORY.md`](HISTORY.md): every change shipped, oldest first (917 entries)
- [`LOOK.md`](LOOK.md) and `look/`: what everything looks like. 55 photographs of the running prototype (phone, PC and the stadium) with the camera positions, colors, fonts and field dimensions behind them. **Read this before building any screen, camera or scenery.**
- [`data/TABLES.md`](data/TABLES.md): every data table, copied verbatim: rosters, ratings, pitches, perks, difficulty tiers, event definitions, callout lists, badges, cameras (94 tables).
- [`data/STRINGS.md`](data/STRINGS.md): every word the game says, grouped by where it is shown (about 1,400 lines of text).
- [`data/ASSETS.md`](data/ASSETS.md): every model, texture, sound and animation clip, with clip lengths. Models are base64 FBX and convert straight to files Unity imports.
- [`ui/style.css`](ui/style.css) and [`ui/markup.html`](ui/markup.html): the complete stylesheet and page markup, verbatim: exact sizes, positions, colors and animations of every HUD element and menu.
- In the repo root: `PORT_SPEC_HITTING.md` (requirements for hitting), `PORT_SPEC_PITCHING.md` (requirements for pitching), `PORT_SPEC_FIELDING.md` (requirements for fielding judgment), `port/TIERS_AND_OVERALLS.md` (overalls and the gem / medal tiers on every card), `port/STADIUM_BUILD.md` (building the rest of the park: PS2-era target, measurements, the halo board, the fans), `port/NOTIFICATIONS.md` (push notifications: candidates and rules, for launch), `port/DEVICES_AND_PERFORMANCE.md` (the owner's devices, small-iPhone UI rule, measured performance), `port/HAPTICS.md` (iPhone vibration: the design and the first set to tune), `PORT_SPEC_WALKUPS.md` (walk-ups: rules, the card, the camera, skipping), `PORT_SPEC_EVENTS.md` (the GO / STAY offer and every quick-time play), `PORT_SPEC_FLOW.md` (what plays after what, and what a tap skips), `port/ACHIEVEMENTS.md` (how achievements are awarded and shown), `PORT_SPEC_SHOW.md` (crowd, home-run show, horn, cameras, celebrations and taunts, glove fit), `port/SECURITY_AND_LAUNCH.md` (hard requirement: secrets, servers, store and legal), `port/VISUALS_AND_FILES.md` (what look is fixed, what is open to improve, where every visual file is), `PORT_SPEC_DIFFICULTY_AND_CONTACT_ZONES.md` (the seven tiers and exactly how the green ring, red core and middle-middle work), `PORT_SPEC_CONTACT_FEEL.md` (everything that makes hitting feel right: effects, read-outs, callouts, crowd, swing, bat, delivery, sound), `UNITY_REVIEW.md` (what to fix), `BACKLOG.md` (ideas and open items), `CREDITS.md` (where assets came from and their terms).

## Order to read in

1. The owner record (private, delivered separately): who he is and how he talks.
2. `LOOK.md` and the pictures.
3. The numbered file for the system you are about to build, end to end.
4. `data/TABLES.md` and `data/STRINGS.md` for that system's tables and wording.
5. `index.html` for anything still unclear. It is the final word.
- [`code/`](code/): the prototype's own functions, sorted by system and reformatted one statement per line (208 functions).
- [`data/SOUNDS.md`](data/SOUNDS.md): which sound fires at which moment.
- [`data/flight_cases.json`](data/flight_cases.json): 1,428 ball flights computed by the prototype, for testing the Unity flight.

- `ROSTER_DRAFT.md`: first draft of the launch roster, leagues and long-term play (owner is marking it up; not a build order).

- `WHAT_THE_OWNER_HATES.md`: everything the owner has already had to report, grouped. Check every still and scene against it.

- `SATELLITE_SHOW.md`, `EARTH_SHOW_AND_BLUE_FIRE.md`: the satellite show, the Earth show, and how the ball, glow and blue trail are drawn on every Overdrive homer camera, measured in a rig (3 Dec, review 263 to 265).
- `PROPS_OUTSIDE_THE_PARK.md`: every model prop beyond the stands with its place, turn, scale and hit box (3 Dec, review 266).
- `CPU_PITCHER_DEFEAT_AND_CHANGES.md`: the CPU pitcher's defeated clips and the Krakens pitching change scene, second by second (3 Dec, review 267, 268).
- `LASER_SHOW.md`: the laser show after a homer; it has no cameras of its own (3 Dec, review 269).
- `CROWD_AND_KRAKEN_BODIES.md`: what the crowd plays at the change of sides, and which body each Kraken fielder wears (3 Dec, review 270, 271).
- `LIGHTS_OUT_SHOW.md`: the LIGHTS OUT show: the smash, the power surge and the dark, second by second (3 Dec, review 272).
- `JUICE_BARS.md`: the two Juice bars at the top: size and place, tube, flame fill, states and type, with 3x crops (3 Dec, review 273).
- `STADIUM_CORNERS_AND_HALO_SHAPE.md`: the halo board as one closed loop (every point, where it bends) and the seat wedge that closes each foul-pole corner (3 Dec, reviews 274, 275).
- `HIT_BY_PITCH_CAMERAS.md`: the hit-by-pitch shot by shot (cameras, clips, text, the brawl branch), checked in a rig (3 Dec, review 277).
- `JETS_AND_THE_SHOW_TOGETHER.md`: the flyover as built, three from-below shots tried in a rig, and a plan for jets, lights, lasers and overhead shots on one homer (3 Dec, review 278).
- `FOUL_POLE_HOMERS.md`: the pole and screen bounces, the call, sound and trophy, where the web is thin, and a suggested finished version (3 Dec, review 279).
- `BEAT_IT_OUT_AT_FIRST.md`: the race to first as the web plays it, where it falls short, and the build sheet for the finished play (3 Dec, review 281).
- `STRIKEOUT_AND_THE_NEXT_MAN.md`: the strikeout scene end to end, the hand-off to the next hitter, and one rule for how a body enters and leaves any scene (Q46).
- `LEFT_HANDED_PITCHERS.md`: what the web does for a lefty, the per-pitch break table, and the finished rule for Unity (Q48).
- `COURTESY_JOG.md`: what the other fielders do on a ball in play today (almost nothing) and a proposed finished rule (Q49).
- `AERIAL_HOMER_SHOTS.md`: the five aerial homer cameras checked against the code and a running game, what is on screen, what to change (Q44).
- `GASSED_CHIP.md`: the GASSED chip's look, rule and placement, the hidden stamina bar, what a tired arm does (Q45).
- `OVERDRIVE_CALL_STYLE.md`: the blue Overdrive call, every CSS rule and the flicker frame by frame, when it goes on (Q47).
- `COMEBACKER_PRESENTATION.md`: MAKE THE CATCH on defense second by second, infielder and pitcher, made and missed, with a finished build sheet (Q53).
- `OFF_THE_LIGHTS.md`: the homer off the light tower (Overdrive LIGHTS OUT show and the plain clang), build sheet for Q54, stills 189 and 190.
- `BADGE_NOTICES.md`: follow-on to the badges sheet for Q55: proud order, where the plate sits per scene, sound timing, wording audit, menu lines, other notices.
- `CAMPAIGN_LEAGUES.md`: the campaign as four leagues played as roguelike runs (Q57), owner choices D56 and D57.
- `BADGES_BUILD_SHEET.md`: the achievement plate, its animation, queue and sound, and the trophy case tiles, checked in a rig (3 Dec, review 261).
- `MOON_HOPS.md`: the Moon hop rule, odds, the MOON HOP! call and how to force one (3 Dec, review 260).
- `ORBIT_HOMER_SHOW.md`, `SPIN_KICK.md`, `PLATE_CELEBRATION_CAMERAS.md`: cameras, ball path, trail and root rules for the orbit homer, the spin kick and every plate celebration, read from the code and spot-checked in a rig (3 Dec, review 257 to 259).
- `FIRST_TIME_EXPERIENCE.md`: the new player's first experience, from the store page through his first ten minutes and second day; launch plan, design only (owner, 3 Dec).
- `DAILY_REWARDS.md`: design for a daily login reward (a 7-day gift card that never resets, separate from the streak). Not built.
