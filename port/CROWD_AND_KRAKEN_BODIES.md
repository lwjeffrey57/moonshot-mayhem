# The crowd at the change of sides, and the Kraken fielders' own bodies

> Read from the code by a helper (3 Dec, BUILD 1064); the Krakens roster line was checked against the code. Nothing here was listened to or measured in a running game. Summaries: `UNITY_REVIEW.md` items 270 and 271.

## Q35. The crowd at the change of sides

**Short answer: the web build has no roar made for the change of sides.** Nothing in the code checks for the third out and plays a crowd sound. `afterPA` (L5108), `pdAsk` (L1731), `pdEnd` (L2057) and the `INNING n` call (L5112) call no `roar()`. What you hear at the change is (a) the ordinary reaction to the last out, the same as any other out, (b) a small cheer when your team takes the mound or your leadoff man walks up, and (c) one real exception: when YOU get the last out on the mound, the ordinary strikeout or great-play roar is still running and it fades out over the INNING call.

### The pieces (so the numbers below make sense)

- The bed: one looping crowd recording through `crowdGain`. Resting level `crowdBase = 0.4` once the recording is in (L3437; 0.018 before it loads, L3421). Between pitches `crowdTick` (L3542) drifts it to `crowdBase*rand(.9,1.2)` every 2.2 to 5 s, and holds it at `crowdBase*.72` during the windup and pitch. No cheers on its own.
- `roar(level,ramp,top,now1)` (L3481): a separate looping roar (two loops of `cheer_big`) on its own gain `roarG`; gain goes to `min(1.2, .62*level)` over `ramp` seconds. It runs until something calls `roarOff`.
- `roarOff(fade=3.6)` (L3491): exponential tail, time constant `fade/3.2` (1.125 s by default), loops stopped at `fade*1.7` (6.1 s). If the roar was above 0.2 and fade is over 1.5 s, the bed is lifted to `crowdBase*(1.3+.6*level)` and settles back (starts at +0.6 s, time constant 1.7 s). If the roar was above 0.45, a last scatter of applause at +0.9 s: `sfxSlice('cheer',.22,...)`, 2.4 s long.
- `cheer(level,dur)` (L3656): a one-shot recorded cheer plus a bed swell, not a loop. Level under .2: bed swell only. .2 to .4: a slice of `cheer` at volume `.45+level`, 2.4 to 3.2 s. .4 to .5: a slice of `cheer_big` at .95, 3.4 s. .5 and up: `pop_max` at .6, 4.6 s. The bed goes to `crowdBase*clamp(sqrt(level/.05),.6,2.2)` in 0.25 s and comes back after `dur` (time constant .9 s). If a roar loop is running, the one-shot is skipped.
- `crowdDrop()` (L3518): bed to `crowdBase*.85`, back after 1.6 s, plus a low pitched-down `cheer` slice at .3 (the air going out), 1.6 s.
- `crowdOut(q)` (L3525): bed to `crowdBase*1.3` (routine) or `1.7` (hard hit, q>.4), back after 1.1 or 1.8 s, plus one of several short reactions (ripple, groan, "aww", sharp "OHH").
- `crowdHush(fade)` (L3504): everything still sounding is faded, bed to `crowdBase*.8`.
- `crowdE` / `crowdShow` (L3341, L3348) are the picture, not the sound: how lit up and lively the stands look. `crowdE` is pushed up by roar/cheer/crowdRise and decays at 0.42 per second; `crowdShow` eases toward it (rate 6 per second). Nothing sets them at the change of sides.

### Direction 1: you make the third out at the plate, then go to the mound

| When | What plays | Where |
|---|---|---|
| The third out itself | Same as any out. Strikeout swinging: `crowdDrop()`. Caught looking: `boo(.5)`. Ball in play caught or thrown out: `roarOff(1.5)` then `crowdOut(q)`; a robbery (air, q>.7) adds `boo(.4)` 0.7 s later. Umpire call and mitt pop as usual. | L5121, L5148 to L5150 |
| Wait before the switch | `afterPA(delay)`: 1.5 s (routine out), 2.1 (throw), 2.7 (double play), `DEFEAT+.75` = 4.25 s after a strikeout with the reaction clip (`DEFEAT=3.5`, L5119). State `result`. Bed just drifts. | L5108, L5125, L5158 |
| "Pitch this half?" screen | State `pask`. No sound call at all. Bed keeps drifting at about 0.4. | `pdAsk` L1731 |
| You say yes | `roarOff(1)` (safety, only matters if a homer roar was skipped into here), then `cheer(.2,2)`: a small `cheer` slice at volume .65 for 2.4 to 3.2 s, bed up to 0.8 for 2 s. | `pdStart` L1734, L1743 |
| First trip to the mound in a game only (or a new arm coming in) | 2.7 s cut to your pitcher. 0.25 s in: call "YOU'RE ON THE MOUND!" and `cheer(.4,2)`: a `cheer_big` slice at .95 for 3.4 s, bed to 0.88. This is the loudest thing in this direction. It is a one-shot cheer for your pitcher, not the roar loop. | L1842 (`PD.introT`, `S.pdJG`) |
| First Kraken walks up | `crowdHush(.7)`, then `boo(.3)` 0.7 s later (the home crowd boos the visiting hitter). | L1766 |
| You say no | The Krakens' half is rolled by `cpuInning`; no sound; straight to the INNING call below. | L1731, L5084 |

Organ: none here. `organTick` (L3598) only starts a riff when the state turns to `ready` (a Comet hitter settling in). No sting, no horn.

### Direction 2: you get the last Kraken out, then come to bat (this is also the end of the inning)

The Krakens' half ends after three outs or three hitters, whichever comes first (`PD.n>=3||PD.outs>=3`, L1988).

| When | What plays | Where |
|---|---|---|
| The last out, a strikeout | `cheer(.6,3)` AND `roar(.7,.3)`: the roar loop comes up to gain 0.43 in 0.3 s. Every strikeout you throw gets this, first out or third. The `cheer` runs first, so its `pop_max` one-shot (volume .6, 4.6 s) plays as well, with the bed up to 0.88 for 3 s. | L1995 (the line with `pdKCall`) |
| The last out, a ball in play | `cheer(.5,2.5)` (the `pop_max` one-shot). A dive, robbery, double play or great grab adds `roar(.8,.3)`: loop gain 0.50. A routine out has no roar loop. | L2037 to L2038 |
| Hold on the result | 1.25 s (1.9 s if a ring is up), then `pdEnd()`. `pdEnd` does not touch the crowd. | L1869, L2057 |
| 0.1 s later: the INNING call | `pop('INNING n', 'KRAKENS SCORE k' or 'KRAKENS HELD' ...)`, scoreboard message. `boo(.4)` only if the Krakens scored 2 or more (and `boo` does nothing while a roar loop is still on). No cheer for holding them. | L5111 to L5113 |
| Same moment | `toReady(2.6)` calls `roarOff()` with the default 3.6: if a strikeout or great-play roar is on, it tails off here (time constant 1.1 s, gone in about 6 s), the bed is lifted to about 0.62 and settles; after a `roar(.8)` there is also the scatter of applause at +0.9 s. | L4257 |
| Leadoff man's walk-up (always shown after a change of sides, `S.forceWalk`) | `cheer(.16,2)`: bed swell only, to 0.72 for 2 s. No recorded cheer. | `startWalkup` L4093 |
| He steps in (state `ready`, first pitch of a new inning) | Organ riff `post` at volume .5 (`orgInn!==S.inning`), once per inning. Skipped if the organ is off, another riff is still due, or a roar is above .5. | L3601 to L3604 |

So the only roar a player can hear around the change in the web build is the tail of his own strikeout or web gem on the last out: about 1.3 s at full (0.43 or 0.50, well under a homer's) and then a 3.6 fade under the INNING call. If Unity starts a fresh roar at the transition, that is not from the web build.

### Differences by score or side

- None by score for the crowd. The only score-linked things: `boo(.4)` when the Krakens put up 2 or more, and the words on the INNING call ("NEED n TO WIN" in the 3rd).
- By side: going to the mound gets a small cheer (bigger on the first trip); coming to bat gets a bed swell and the organ.
- After your third out in the 3rd inning there is no change of sides: `S.inning>3` goes straight to state `end` (L5110); the organ is stopped (`organStop(.4)`, L3600).

Not confirmed from code: how loud any of this is by ear (I read the numbers, I did not listen). Also I did not trace the practice/mode callers of `pdStart` (L5621).

## Q36. The Kraken defenders' own bodies

**Short answer: no, they are not one shared model in different colors. In the web build every Kraken fielder wears his own loaded character body (rigged FBX with its own textures), swapped in after the game starts. They all START in one shared "house" body so the game is never held up.**

### Who wears what (while you hit)

`KRAKENS` (L3251) is in the same order as `FIELD` (L3248). Fields: name, initial, number, **body** (index into the `pit` list of `MODELS.ely`, L5640, 1-based), range multiplier, jump multiplier. `fielders` (L3252) copies it to `f.body`.

| Pos | Name | No. | body | Body file | range | jump |
|---|---|---|---|---|---|---|
| 1B | ARKON | 47 | 9 | exo.txt | 1.00 | 1.00 |
| 2B | TODD | 7 | 3 | racer.txt | 1.06 | .95 |
| SS | LIV | 13 | 2 | olivia.txt | 1.10 | .90 |
| 3B | ZLORP | 50 | 4 | zlorp.txt | .94 | 1.05 |
| LF | EDDIE | 25 | 8 | parker.txt | 1.04 | 1.00 |
| CF | XANDU | 4 | 7 | jones.txt | 1.12 | .92 |
| RF | M'NAR | 30 | 6 | maynar.txt | .97 | 1.08 |

Pitchers, `BULLPEN` (L4269): name, number, hand, **4th field = body**, 5th unused. MAC 99 body 0 (the house body), CARLOS 66 body 10 (romero.txt), LEE 48 L body 11 (astra.txt), BRAXX 40 body 12 (brady.txt), MALGOR 6 L body 13 (demon.txt). Body 14 (david.txt) is the Comets' own pitcher when you pitch. `pitcherModel` (L6004) picks `BULLPEN[bi][3]` and also starts fetching the next arm's body.

The house body is `def` = parker.txt (L5638): used by the catcher, the starter MAC, every fielder until his own arrives, and as the stand-in if a body fails. Note EDDIE in left wears parker too (pit 8), so three Krakens look alike with MAC pitching: catcher, MAC, EDDIE. The other six fielders are six different bodies. Full `pit` list in order 1 to 14: crypto, olivia, racer, zlorp, drake, maynar, jones, parker, exo, romero, astra, brady, demon, david (1 crypto and 5 drake are not worn by any fielder).

### How a fielder is built

- Underneath each is a procedural stick figure from `mkFielder` -> `makeFigure` (L3244): skin one of four random tones, pants 0xf0f0ec, stripe, trim and cap 0x0e7c86 (teal), sleeve 0xf4f4f0, AWAY jersey (base #f4f4f0, trim #0e7c86, ink #0e3c46, L3217). It drives the motion and is the last-ditch fallback (`fallback(f.fig)`, L6402) if no model loads.
- On top goes a loaded body: `setupFielder(f,obj,skin)` (L6125) through `prepModel` (L5976). First the house body for all seven, staggered `400+i*220` ms (L6401). Then each man's own (L6365 to L6370).
- No tint and no painted uniform on the loaded bodies: materials are the body's own texture with `color:0xffffff`, emissive 0x1c1c22, specular 0x333340, shininess 26 (L6359). Team colors, names and numbers are NOT drawn on them. (olivia's `col:0xa4a4a8` is only applied when that body is a hitter, L6378, not as a fielder.) Each gets a glove on the left hand (`mkGlove('fielder')`).

### Sizes

- `FSCALE = {inf:1.22, of:1.55, p:1.1}` (L3247): infielders 1.22, outfielders 1.55, pitcher 1.1, applied to the figure's root. Comment: larger than life so they read at distance.
- Model scale inside that: `s = .87/88.9` (L5977) for every body; a body is only rescaled to the house height if its head-top differs by more than 12% and the skin carries a `topY` (L5985). The loaded pit bodies do not set `topY`, so they keep their own build. Spine scaled by `MX.spineK`, head by `1.03/K`.

### Loading: start or lazy

Lazy, in the background, but pushed to finish on the loading/title screen:

1. House body (parker) loads with the main set; all seven fielders are dressed in it.
2. `MX.titlePrep` (L6394) on the title screen fetches in order: your hitters, the fielders' bodies, the Kraken hitters (10 to 15), then the bullpen and your pitcher.
3. The re-dress queue (L6366) waits for the owner's park clips (8 s at most) plus 1.5 s, then swaps one fielder at a time, only on the title, game over, the first 0.4 s of `ready`, a walk-up or a pitching change, and never while he is running. 60 ms apart on the title, 700 ms apart in a game. The loading screen waits for this (`MX.fldPending`) inside its ten-second limit.
4. Bullpen bodies otherwise load only when due: the man on the mound and the next arm (L6006).
5. Heavy unpacking goes through `safeMoment` (L6217) so it never lands mid-pitch. A body that fails just leaves him in the house body.

### How much is in memory

- Bodies on the field while you hit: 7 fielders (7 body files, one of them parker) + pitcher + catcher = **7 distinct bodies with MAC pitching, 8 with a reliever**. Over a whole game the Kraken side can load up to 11 distinct defense bodies (7 fielders, with parker shared with the house body, plus 4 bullpen), plus david for your pitcher.
- Each body file is parsed once and every wearer is a `SkeletonUtils.clone` of it; big multi-material meshes are shared between a hitter copy and a fielder copy of the same file (`geoShare`, L1418).
- Animations: ONE clip library for everybody (`ely_clips.min.json` plus `park_clips.json`), fitted to each skeleton with `fitClips`. A fielder gets up to 22 clips (the `FN` list, L6365: k_gb, k_dp_ss, k_dp_3b, k_dp_2b, k_of_charge, k_of_casual, k_of_carom, k_of_dead, catch, run, strafe, throw, throw_cap, x_dive, x_dive2, x_wall, f_ready, f_turn180, p_dying, d_1, d_2, d_3), each fielder with his own mixer. So: many bodies, one shared set of motions.
- Phones (`pointer:coarse`): the same bodies, all of them, but textures cut to 512 px and no normal (bump) map, "so nine extra bodies fit in memory" (L6357). No tier that drops bodies was found.

Not confirmed from code: file sizes and polygon counts of the bodies; how many clips are in the shared library in total; whether the house parker and pit-8 parker share one parsed copy or two (they are parsed under different keys, 'def' and 'pit8', so probably two, with shared geometry where `geoShare` applies). The code comment at L6394 says "eight Kraken fielders"; the array has seven plus the pitcher.
