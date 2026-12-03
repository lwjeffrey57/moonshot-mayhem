# The NEXT STOP: EARTH show, and blue fire on every Overdrive homer

> **Checked in a running game (3 Dec, BUILD 1064, rig `tools/checks/shw.js`, 440x956).** The rest of this page was read from the code by a helper. What the rig measured (camera positions, the ball's size on screen, what the trail looks like) and what it did not is in `UNITY_263 and 264IEW.md` items 263 and 264. The rig's lens is about 12 degrees wider than the base lens the page quotes (see the note in `ORBIT_HOMER_SHOW.md`); build to the base lens.

Read from `index.html` at BUILD 1064 (line numbers from that file; search rather than trust them later). Nothing here was run: it is all read from the code, plus arithmetic from the code's formulas, which is marked "my arithmetic". Web axes: plate near the origin, mound at z = -18.4, center field is -z, y is up, units are meters. `tf` is seconds since contact (`now - flight.t0`, line 6734). `dc` is the camera-to-ball distance (line 6768).

---

## Q26. The NEXT STOP: EARTH show (code name `earth`, flags `flight.orbit` with no `rev`, `sat`, `ufo`, `lamp`)

### How it is picked (line 5000)

All must hold at contact: `flight.od` (Overdrive on: `S.over && S.overOn`, line 4997), `play.type === 'hr'`, not `flight.apollo`, and then either a debug flag or the roll `odAvail().length > 0 && Math.random() < 0.65 * showPw(b)`. `showPw` (line 3947) is 0.13 for a hitter with `pwr` under 0.92, otherwise `clamp(0.75 + (pwr - 0.92) * 2.2, 0.75, 1.25)`.

Which show: `kd = DBG.lamp ? 'lamp' : DBG.sat ? 'sat' : DBG.rev ? 'rev' : DBG.orbit ? 'earth' : odPick()`. So **`DBG.orbit` is the flag for this show**, and `DBG.lamp`, `DBG.sat`, `DBG.rev` all win over it. In normal play `odPick` (lines 5263 to 5265) deals it with weight 3 of 10 (rev 3, lamp 2, sat 2, earth 3), once a game, never the same show twice running.

For the Earth show line 5000 sets `flight.orbit = true`, `flight.rev = false`, and nothing else: no `flight.sat`, `flight.ufo` or `flight.lamp`. It is the plain branch.

### The ball's path and timing

The ball does not fly the simulated arc. It rides a cubic Bezier, `flight.orbP` (line 5002). `p0` is the contact point, (dx, dz) the flat direction of the hit:

- P0 = `p0`
- P1 = `p0` + 46 along the hit, 15 higher
- P2 = `p0` + 135 along the hit, at height y = 96
- P3 = `ORB_TO` = (94, 462, -858) (line 5303), the same end point for every hit

Progress along it (line 6743), `ease(t) = t*t*(3-2*t)` (line 1356):

- Before the show starts: `u = 0.22 * ease(min(1, tf / 1.1))`. The first 22% of the curve in 1.1 s.
- After: `u = 0.22 + 0.78 * pow(clamp((now - flight.orb) / 3.1, 0, 1), 1.5)`. The rest in 3.1 s, starting slow and speeding up all the way (it is at top speed when it ends).

| tf (s) | What happens | Line |
|---|---|---|
| 0 | Contact. Ball starts up the Bezier | 5002, 6743 |
| 0 to 1.1 | Ordinary ball-follow camera | 6926 to 6931 |
| 1.1 | `flight.orb = now`. Trophy `badge('earth')`. Callout `pop('LEFT ORBIT!','NEXT STOP: EARTH','cool',true)` (style `cool`, long = 3.2 s). `SND.boom()`, `SND.zap()`, `buzz([40,40,40,40,120])`. End time set: `play.endT = tf + 3.1`. Hard cut to the high camera | 6742, 6880 |
| 1.1 to 4.2 | One shot from high over the park, panning with the ball as it climbs away toward the Earth | 6880 |
| 4.2 | Ball reaches P3 exactly as the show ends. Spark burst, boom, ball hidden, `finishPlay()` | 6786 to 6788 |

Total 4.2 s from contact. If the homer is also a bat-flip one (`flight.admire`), the 1.1 s start waits for `flight.A` (line 6742: `tf >= 1.1 && !(flight.admire && tf < flight.A)`), with `flight.A` between 1.2 and 3.9 s (line 5047), then the same 3.1 s. Note the ball has already gone the first 22% by 1.1 s and then sits at u = 0.22 until `flight.A` (the formula clamps at `min(1, tf/1.1)`), out of sight while the camera is on the hitter.

Where the ball is, for a ball hit dead to center from about (0, 0.9, 0) (my arithmetic from the formulas above):

| tf | u | Ball (x, y, z) | Speed (units a second) | dc from the show camera |
|---|---|---|---|---|
| 1.1 | 0.22 | (1, 23, -43) | near 0 (it restarts slow) | 101 |
| 1.6 | 0.27 | (2, 32, -58) | 60 | 104 |
| 2.1 | 0.36 | (4, 54, -95) | 117 | 120 |
| 2.6 | 0.48 | (11, 93, -163) | 207 | 174 |
| 3.1 | 0.62 | (23, 159, -280) | 347 | 290 |
| 3.6 | 0.79 | (45, 263, -474) | 557 | 495 |
| 4.0 | 0.93 | (75, 385, -707) | 789 | 747 |
| 4.2 | 1.00 | (94, 462, -858) | ends | 909 |

The Earth itself is a flat sprite (billboard) fixed in the world at (150, 372, -928), 350 wide and tall, no fog, drawn behind everything (`renderOrder = -5`) (line 2202). It is not in the sky group that travels with the camera (`SKYG`, lines 2176 and 2188), so it stays put. The ball ends about 127 units short of the Earth sprite's center (my arithmetic), and the sprite's radius is 175, so from the park the ball finishes in front of the Earth's disc, a little off center. It never "hits" anything: there is no impact effect on the Earth.

### Cameras and cuts

**0 to 1.1 s: the ordinary follow camera** (lines 6926 to 6931, last `else if(flight)` branch of `updateCamera`). `h` = ball's flat distance from the origin, `back = 13 + h*0.14`, `r = min(72, max(0, h - back))`. Wanted spot: x = `bp.x/h*r - 0.1*(1 - min(1, h/30))`, y = `max(1.9, 3 + bp.y*0.45 + h*0.05)`, z = `bp.z/h*r + 3.7*(1 - min(1, h/30))`. Position eases there at `1 - exp(-2.6*rdt)`; the look-at eases to the ball at `1 - exp(-9*rdt)`. If the bat-flip hold is on, the hitter camera (lines 6918 to 6920) runs until `flight.A` instead.

**1.1 to 4.2 s: the show camera** (line 6880, the plain `else` of the `flight.orb` branch that starts on line 6877):

- Position: `(orbFrom.x*0.45 + 16, 104, orbFrom.z*0.45 + 34) + 0.04 * (ball - orbFrom)`. `flight.orbFrom` is the Bezier point at u = 0.22, saved at the cut (line 6742). So it sits 104 up, over the infield side of where the ball was at the cut, and drifts 4% of the way after the ball.
- Look-at: the ball, exactly, every frame (`camLook.copy(ball.position)`).
- For the center-field example: starts at about (16.5, 104, 14.7), ends about (20.2, 121.6, -17.9) (my arithmetic).
- Smoothing: none in effect. Line 6882 lerps `camera.position` by 1 for the first 0.08 s and 0.2 after, but line 6933 then copies `camPos` straight onto the camera every frame, so the lerp is overwritten. It is a hard cut in and a tripod that pans.
- Lens: nothing special. The game's base lens `camera.userData.baseFov = clamp(2*atan(tan(31 deg)/aspect), 42, 68)` (line 2133) plus the contact kick `fovKick = (4 + 10*q)*FX` (line 5012), which dies at `exp(-5*rdt)` (line 6941).
- No second cut. There is no space scene, no Moon, no ribbon: those belong to the round-the-Moon show (`rev`).

**After the end:** `finishPlay()` puts the game in `celebrate`. The celebration camera (line 6924) cuts straight to (0, 18, -12) looking at (8, 58, -150) if the camera is far off (`camPos.lengthSq() > 250000`, that is over 500 from the origin) or below y = 3; otherwise it glides there at `1 - exp(-3*rdt)`. The Earth show camera ends about 120 from the origin, so here it **glides**, it does not cut (my reading of the numbers).

### The ball's drawn size, glow and trail at each stage

The ball mesh is a sphere of radius 0.05 (line 3283). The glow is `ballGlow`, a sprite with the 64 px soft round dot `glowTex`, additive blending, no depth write (line 3286). Lines 6768 to 6775:

| Stage | Ball scale | Glow size (world units, sprite width) | Glow opacity | Glow color |
|---|---|---|---|---|
| Off the bat, tf 0 to 1.1 (before `flight.orb`) | `max(1, dc*0.05)` | `max(0.3, dc*0.04)` | 0.8 (`flight.tb` is always true in Overdrive: line 5354 makes every Overdrive swing `turbo`) | 0x3a9bff (`flight.od`, line 6774) |
| Leaving the stadium and nearing the Earth, tf 1.1 to 4.2 (`flight.orb` set, line 6775) | `max(1, dc*0.075)` | `max(5, dc*0.11)` | 1 | 0x3a9bff |

So from the cut on, the ball and glow grow in step with distance and stay the **same size on screen** the whole way out: the ball's radius is 0.375% of its distance and the glow sprite is 11% of its distance wide. With the center-field example (my arithmetic): at the cut dc = 101, ball scale 7.6 (radius 0.38), glow 11 wide; at 3.1 s dc = 290, ball scale 21.7, glow 32 wide; at the end dc = 909, ball scale 68 (radius 3.4), glow 100 wide. The scale-up is one step at the cut (0.05 to 0.075 and 0.04 to 0.11), not a ramp. The ball's ground shadow is off for the whole flight (`ballShadow.visible = !flight.orbit`, line 6770).

**The blue trail.** Only the game's ordinary hit trail, `trail(flight, flight.trailC, dc > 9, hot)` (line 6772, function at 6638 to 6657). There is no second trail in this show (the orbit ribbon is `rev` only). Details are in Q27 below; for this show:

- Color `flight.trailC` = [0.2, 0.55, 1] (line 4997), `hot` is true, and it uses the far pool `fxT` (sprite size 0.55 world units, shrinking with distance) once dc is over 9, which is always true on the show camera.
- Off the bat: full blue fire, tail 0.45 to 0.8 s long.
- Leaving the stadium: still laid, but the sprites are 0.55 world units seen from 100 to 300 away, so they are about a pixel or less on screen (my arithmetic; three.js sizes these as size * half the screen height / depth). The big glow sprite does the work.
- Nearing the Earth: `trail()` lays nothing when the ball moved more than 12 in one frame (line 6640). By my arithmetic the ball passes 12 units a frame at about tf 3.9 at 60 frames a second and about tf 3.1 at 30. Also, at most 40 steps a frame are laid (line 6641), so past 6.4 units a frame (about tf 3.2 at 60 fps) the particles spread out. So in the last stretch the web build shows the glowing ball with little or no trail. NOT CONFIRMED on screen: nothing was run.

### How it ends (lines 6786 to 6788, then `finishPlay`, line 5133)

At `tf >= play.endT` (4.2 s): `burst(fxL, ballPos, 30, 14, 0.9, [1, 0.9, 0.6], 4, 4)` (30 warm-white sparks from the big-particle pool, speed up to 14, life up to 0.9 s, gravity 4, 4 upward), `SND.boom()`, ball hidden, glow opacity 0, then `finishPlay()`: the ordinary homer payoff (GONE! and the result line, scoreboard, fireworks, celebrate state). The ball does not come back and is not shown arriving at the Earth. `badge('earth')` fires at the cut (line 6742) and again at the payoff (line 5163: `else if(f.orbit) badge('earth')`), so a skipped show still earns it.

Other things that touch this show:

- A tap after 0.45 s ends any homer show at once: `play.endT = min(endT, tf + 0.05)` (line 5343).
- HUD: `#hud` gets class `cel` while `flight.orb && !flight.done` (line 1471), which hides `#tbar`, `#tim`, `#sharp` (line 293). The rest of the HUD stays.
- OUTTA HERE! and the horn still fire off the simulated arc's clock (`tr.hrT - 0.9` and `tr.hrT`, lines 6779 to 6780), so they can land mid-show (the known open flaw, D7).
- Off for orbit flights: prop bounces (6739), the feet popup `hrFtShow` (7256), the chase camera, aerial and blimp cuts (5042 to 5043 all need `!flight.orbit`), the flyover and the rocket (6782 to 6783), the running distance counter (1488).
- `play.endT += 9` on line 5000 is only a placeholder until line 6742 sets the real end.

### Forcing exactly this show in a rig

`DBG` and `S` are on `window.__mm` (line 7352). Same recipe as `tools/checks/orb.js`, with `orbit` in place of `rev`:

```js
const m = __mm, S = m.S, D = m.DBG;
m.newGame(); let g = 0; while (g++ < 3000 && S.state !== 'ready') m.sim(1/60);
D.auto = true; D.shot = 'hr';            // the game swings for you and the ball is a homer (lines 6796, 4961)
D.orbit = true;                          // THIS show, and no odds roll (line 5000)
D.lamp = false; D.sat = false; D.rev = false;   // must be off: each one wins over orbit
D.trail = true;                          // no bat-flip hold, so times are exactly 1.1 and 4.2 s (line 5040)
S.over = true; S.overOn = true; S.juice = 1;    // Overdrive on, so flight.od is true
S.apoG = true;                           // stops the Apollo lander show taking the hit (lines 4972, 4986); leave D.apollo unset
g = 0; while (g++ < 20000 && !(m.flight && m.flight.orbit)) m.sim(1/60);
```

Check after contact: `m.flight.orbit === true`, and `rev`, `sat`, `ufo`, `lamp`, `apollo`, `admire` all falsy. `m.flight.orb` becomes set at 1.1 s. `D.ufo` does not matter (it is only read inside the `sat` branch, line 5004). `D.tape` should be unset. `D.trail` does not turn on the chase camera here, because line 5042 needs `!flight.orbit`. A forced show skips `odPick`, so it is not marked used and can be staged again and again in one game. `D.shot = 'hr'` keeps the hit within 15 degrees of center (line 4961).

### Flight tags on a show homer's result line

**Yes, the web build shows them, and show homers are not excluded.**

- The tag is set for every ball in play on line 4995: `play.tag = play.tag || tr.tag || (kind === 'TOPSPIN SINKER' ? '' : kind)`. For a homer, `play.tag` starts as `tr.tag` (line 4848), which the flight simulation sets: `'OFF THE FOUL POLE'` (4769, 4770), `'OFF THE TOP OF THE WALL'` (4774), `'OFF THE LIGHT TOWER'` (4787). If none, it is `kind`: `'BACKSPIN CARRY'` (4967), `'TAPE-MEASURE SHOT'` (4973), `'MOONSHOT'` (4976).
- The homer result is built in `finishPlay` on line 5172: `pop(feat || 'GONE!', ftT + ' · +' + r + ' RUN(S)' + (pl.tag ? ' · ' + pl.tag : ''), 'hot', true)`, with `feat = 'GRAND SLAM!'` on four runs (5167) and `ftT = (proj ? 'PROJECTED ' : '') + ft + ' FT'` (5171).
- Nothing on that line checks `f.orbit`, `f.rev`, `f.sat`, `f.lamp` or `f.apollo` for the tag. The only show check there is `proj = !f.orbit && (f.sbHit || f.tr.poleT)`: a show homer never says PROJECTED.
- So a show homer's result reads, for example, `GONE!` / `512 FT · +2 RUNS · BACKSPIN CARRY`. The tag and the feet come from the simulated arc the ball would have flown, not from the show path, so a show homer can carry a tag for something the player never saw (OFF THE TOP OF THE WALL on a ball shown leaving for Earth). That looks like an oversight rather than a rule; it is a question for the owner, not something the code settles.
- With the rig's `D.shot = 'hr'` the tag is always empty (`kind = ''` on line 4961, launch 28 to 31 degrees at 49 to 50.5), unless the simulation itself tags the ball.
- Same build for a homer hit off you while you pitch (line 2042): the tag is appended there too.

---

## Q27. Blue fire on every Overdrive homer: what keeps the ball and trail readable far away

Short version: three things grow with camera distance (the ball mesh, the glow sprite, and on shows a bigger version of both), and the trail switches to a bigger-sprite pool past 9 units. The trail sprites themselves do NOT hold their size on screen: they shrink with distance. On the far cameras it is the glow sprite, not the trail, that keeps the ball findable. One camera (the blimp cut) draws the fire ORANGE even in Overdrive.

### The glow sprite (`ballGlow`, line 3286; rules on lines 6773 to 6775)

Sprite, `glowTex` (64 px radial dot: white center, 55% at a quarter radius, clear at the edge, line 2205), `AdditiveBlending`, `depthWrite: false`, transparent.

| | Size (sprite width, world units) | Opacity | Color |
|---|---|---|---|
| Ordinary Overdrive homer (any camera) | `max(0.3, dc*0.04)` | 0.8 (`flight.tb ? 0.8 : flight.q > 0.75 ? 0.4 : 0`; Overdrive swings are always `tb`) | 0x3a9bff |
| A show, from `flight.orb` on (line 6775) | `max(5, dc*0.11)` | 1 | 0x3a9bff |
| Non-Overdrive, for reference | same sizes | 0.8 Juice, 0.4 well hit, else 0 | 0xff6a1a Juice, 0xffe53b otherwise |

Glow and trail are both switched off once the play is dead (`dead`, line 6771) and at the end of the flight (6788).

So on an ordinary homer the glow is always 4% of the camera distance wide past dc = 7.5: a constant size on screen. On a 1280x720 screen with the 42 degree base lens that is about 37 px across the whole soft sprite; on an upright 440x956 phone (68 degree lens) about 28 px (my arithmetic: width/dc * half screen height / tan(half lens)). On a show it is 11%: about 103 px and 78 px.

### The ball mesh's scale (line 6768, show override line 6775)

One rule for every camera; there is no per-camera table. Radius 0.05 (line 3283).

| Case | Scale | Meaning |
|---|---|---|
| Any camera, ordinary homer | `max(1, dc*0.05)` | true size inside 20 units; past that the radius is 0.25% of the distance, constant on screen |
| Blimp cut (`flight.sky`) when dc > 90 | `max(1, dc*0.062)` | 0.31% of distance |
| Shows, from `flight.orb` on | `max(1, dc*0.075)` | 0.375% of distance |

On screen, past the true-size range (my arithmetic, ball diameter): ordinary about 4.7 px at 1280x720 and 3.5 px on the upright phone; blimp cut about 5.8 px and 4.4 px; shows about 7 px and 5.3 px.

What `dc` is on each camera, so what the rule gives:

- **Follow camera** (default): trails the ball by `13 + h*0.14` flat and sits lower, so dc runs from about 4 at contact to several tens; ball true size early, then held at 0.25%.
- **Chase camera** (`flight.trailCam`): 7 behind along the flight direction plus 1.7 up (line 6873), dc about 7. Ball scale 1 (true size, about 0.8 degrees across), glow at its floor of 0.3. Where the camera is lifted over the stands (lines 6875 to 6876) or stops at the tower (6874), dc grows and the rules kick in.
- **Blimp cut** (`flight.sky`): camera 132 to 150 up; dc over 90 nearly all flight, so the 0.062 rule. The code comment on 6772 says the ball "stays its ordinary small size and the flame does the work".
- **Aerial shots** (`flight.aerial`): camera 70 to 270 from the ball; 0.05 rule.
- **Show cameras**: 0.075 rule and the big glow.

### `trail()` (lines 6638 to 6657), called every frame of a live flight on line 6772

Call: `trail(flight, color, far = dc > 9, hot)`.

| | Overdrive homer | Ordinary Juice or power fire trail | Plain hit |
|---|---|---|---|
| Color `flight.trailC` (line 4997) | [0.2, 0.55, 1] | Juice [1, 0.45, 0.1]; power swing with q > 0.75 [1, 0.85, 0.25] | [0.5, 0.5, 0.55] |
| `hot` (`flight.tb || (flight.pw && flight.q > 0.75)`) | always true | true | false |
| Tail particle, one per step | life 0.45 to 0.8 s, color (c0, c1*0.55, c2*0.4) = (0.2, 0.30, 0.40) | same rule: Juice (1, 0.25, 0.04) | life 0.12 to 0.22 s, color c*0.6 |
| Core particle, every second step | life 0.1 to 0.2 s, color (min(1,c0+0.5), min(1,c1+0.5), min(1,c2+0.45)) = (0.7, 1, 1) | Juice (1, 0.95, 0.55) | none |

So Overdrive's trail is **exactly the ordinary fire trail in a different color**: same pools, same spacing, same lives. Nothing in `trail()` is special to Overdrive.

Shared numbers:

- Pools (line 3415): near `fxS = makeFx(900, 0.13)`, far `fxT = makeFx(2600, 0.55)`. The far pool is picked when the camera is more than 9 from the ball. That switch (sprites 4.2 times bigger, 2,600 slots) is the trail's only help at distance.
- Spawn by distance moved, not time (line 6641): one step every 0.16 units (far) or 0.05 (near), at least 1 and at most 40 steps a frame; jitter up to 0.05 (far) or 0.012 (near) on each axis.
- Guard (line 6640): if the ball moved more than 12 in one frame, nothing is laid that frame.
- Drift: x and z within 0.15 a second, y from -0.05 to 0.3; no gravity.
- Fade: color times life left over life, additive, so it fades to nothing (line 3412).
- Material (`makeFx`, line 3405): `THREE.Points` with `PointsMaterial({size, map: glowTex, vertexColors: true, blending: AdditiveBlending, transparent: true, depthWrite: false, fog: false})`. `sizeAttenuation` is not set, so it is the three.js default, **on**: sprites are world-sized and shrink with distance. In three.js r128 the sprite's size on screen is `size * (screen height / 2) / depth`, with no lens term (that is three.js behavior, not something in `index.html`). So an `fxT` sprite is about 20 px at 10 away on a 720-high screen, 2 px at 100, 1 px at 200 (my arithmetic).
- Ring buffer: when a pool is full the oldest slot is reused (line 3409).

**The blimp cut is the exception, and it is not blue** (line 6772). When `flight.sky && dc > 90`: the color passed to `trail()` is forced to [1, 0.55, 0.15] (orange) and `hot` to true, whatever the swing; and a second, fat trail is laid from the big pool `fxL = makeFx(900, 2.2)` (sprites 2.2 world units): one particle every 0.55 units (1 to 30 steps a frame, nothing if the ball moved more than 15), life 1.1 to 1.6 s, color (1, 0.5, 0.12), plus on every second step one of life 0.35 to 0.55 s, color (1, 0.92, 0.55). So on the blimp cut an Overdrive homer has a blue glow sprite on the ball but an orange fire trail. If the owner's rule is blue fire from every camera, the web build breaks it here and Unity should not copy this.

**Reading it honestly:** by the numbers the blue trail is strong on the follow and chase cameras (near, big on screen), thin on the aerial shots (0.55 unit sprites from 70 to 270 away, about 1 to 3 px), and replaced by the fat orange one on the blimp cut. Far away it is the glow sprite (constant 4% of distance) and the scaled ball that keep it readable. NOT CONFIRMED on screen: nothing was run.

### The homer cameras and how one is picked (lines 5040 to 5043; cameras in `updateCamera`, line 6845 on)

Decided at contact, only when `play.type === 'hr' && MX.clip`. `ft = play.dist * 3.281`.

Step 1, the hitter hold (line 5040). `kind` = `''` if `DBG.trail`, or the ball is bound for the lava (`tr.cove`), or `ft >= 600` and not a show. Otherwise `DBG.admire` if set; otherwise: `'show'` if `earlyShow(S.hrs)` (line 3925: the first homer of a game, the first two in a player's first three games); else if big (`tb || ft >= 500`, so every Overdrive homer) `'show'` 34%, `'admire'` 16%, none 50%; else if `ft >= 440` `'admire'` 30%; else none. A hold sets `flight.admire` and none of the ball cameras below.

Step 2, only when there is no hold and no show:

| Camera | Flag | Picked when | Forced by |
|---|---|---|---|
| Chase (behind the ball) | `flight.trailCam` | `ft >= 385` and (`ft >= 600` or `DBG.trail` or 82%). Always for a lava ball (`flight.coveCam`) | `DBG.trail` (still needs `ft >= 385`, and still loses to the two below) |
| Aerial (five shots from the air) | `flight.aerial` | not lava, and (`DBG.aerial`, or `ft < 600` and the last homer camera was not aerial and 45%). Turns `trailCam` off | `DBG.aerial`; the shot by `DBG.aerK` |
| Blimp cut | `flight.sky` | not aerial, not lava, no tower, batter's eye, out-of-the-park or pole on the flight (`tr.twT`, `tr.eyeT`, `tr.outT`, `tr.poleT`), `400 <= ft < 570`, and (`DBG.sky`, or the last was not the blimp and 30%). Turns `trailCam` off | `DBG.sky` (not in the `DBG` list on line 7079, but read on 5043; just set it) |
| Follow (default) | none | whatever is left | all three flags off and `ft < 385`, or lose the rolls |

Odds for an Overdrive homer of 400 to 570 ft with nothing in its way and no repeat rule in play (my arithmetic from the rolls above): half get the hitter hold; of the rest aerial 45%, blimp 16.5%, chase 31.6%, plain follow 6.9%. `hrCamLast` (aerial or blimp never twice running) is a private variable a rig cannot reach.

Positions:

- **Follow** (6926 to 6931): as in Q26 above. Hard cut from the hitter when a hold ends (`flight.cut`, 6930).
- **Chase** (6870 to 6876): from tf 0.25 s. `_a` = direction from the ball's point now to its point 6 samples (0.05 s) ahead. Position = ball - 7*`_a` + (0, 1.7, 0). Look-at = ball + 14*`_a`. Lifted over the building: while over the seats the camera's y is held to at least `top * sm(-16,-5,cd) * (1 - sm(40,56,cd))`, `top` = 58 within 0.3 radians of center, else 38, `cd` = camera's distance past the fence, and the look-at rises 75% as much. Off the tower (`tr.twT`): camera stops at tower point - 20*direction + 3 up, looking at the ball. Lets go 0.25 s before the batter's eye. No smoothing (6933 copies `camPos`).
- **Blimp cut** (6869): from tf 0.22 s. `k = clamp((tf - 0.22)/4, 0, 1)`. Position (`bp.x*0.3`, `lerp(150, 132, k)`, `lerp(48, 36, k)`). Look-at (`bp.x*0.5`, 0, `min(-62, bp.z*0.5 - 40)`). It looks at the field, not at the ball.
- **Aerial** (6854 to 6868): starts only when the ball clears the wall (`flight.clr`, set at `tr.hrT`); before that it is the follow camera. Holds the play at least 5.2 s. Shot `K` drawn from the bag [0,0,0,1,2,3,4], never the same twice running; `e` = seconds since the cut:
  - K 0 (3 in 7), straight down: `a = 0.4 + e*0.2`; position (sin a * 40, 268 - e*5, -62 + cos a * 40), look (0, 0, -62). Also starts the flyover.
  - K 1, blimp circling: `a = aerA + e*0.2` (`aerA` random); position (sin a * 150, 128 - e*2, -62 + cos a * 150), look (0, 8, -62).
  - K 2, behind the rocket (needs `ROCKET.at`): position (78 - e*3, 124 + e*3, 72), look (A.x*0.72, 46 + e*9, A.z*0.72). Launches the rocket.
  - K 3, crane behind home: position (0, 72 + e*13, 78 + e*4), look (0, 0, -70).
  - K 4, high above the ball: position (ball.x*0.55, max(96, ball.y + 62), ball.z*0.55 + 62), look at the ball. The only aerial shot that looks at the ball.
  - K 5, riding with the interceptors (line 6862): not in the bag any more; only `DBG.aerK = 5` reaches it.
  - Smoothing: hard cut for the first 0.08 s, then `camera.position.lerp(camPos, 0.3)` (6868), which line 6933 overwrites, so in effect none.
  - It also fires lasers, 14 fireworks and a scoreboard zap (6856 to 6857), so stills will have those in them.
- **Hitter hold** (6918 to 6920): low, from the pitcher's side, until `flight.A`.
- The rig can read which one it got from the flags: `__mm.flight.trailCam`, `.aerial`, `.sky`, `.admire`, `.aerK`.

### Making an ordinary Overdrive homer with no show in a rig

The show roll on line 5000 has no "off" flag, but `odAvail().length > 0` comes before the random roll, and `odAvail` (line 5263) reads `S.odUsed`. Mark all four used and no show can start:

```js
const m = __mm, S = m.S, D = m.DBG;
m.newGame(); let g = 0; while (g++ < 3000 && S.state !== 'ready') m.sim(1/60);   // newGame clears S.odUsed and S.apoG (line 4639), so set them after
D.auto = true; D.shot = 'hr';
S.over = true; S.overOn = true; S.juice = 1;
S.odUsed = {rev:1, lamp:1, sat:1, earth:1};     // no Overdrive show can be dealt
S.apoG = true;                                   // no Apollo lander show
D.orbit = D.sat = D.lamp = D.rev = false;        // any one of these forces a show past the odUsed check
// leave D.apollo, D.tape, D.ufo unset
```

Then per camera, before the swing:

- **Chase:** `D.trail = true; D.aerial = false; D.sky = false; D.admire = ''`. `D.trail` kills the hitter hold and passes the 82% roll, but the game can still roll the aerial (45%) or the blimp (30%) over it. After contact check `m.flight.trailCam === true`; if not, start over. Needs `ft >= 385` (the `D.shot = 'hr'` ball, 49 to 50.5 off the bat at 28 to 31 degrees, should clear that easily; check `m.flight.play.dist * 3.281`).
- **Aerial:** `D.trail = true; D.aerial = true`, and `D.aerK = 0..4` for the shot (delete `D.aerK` afterward; `undefined` means random). Always wins. The camera only cuts up there once the ball is over the wall (`m.flight.clr`).
- **Blimp cut:** `D.trail = true; D.sky = true; D.aerial = false`. Needs `400 <= ft < 570` and a flight with no tower, eye, pole or out-of-the-park point, and the game must not roll the aerial first (45% chance it does). Check `m.flight.sky === true`, else start over. Remember this camera draws the fire orange.
- **Follow:** no flag forces it. With `D.trail = true` and the others off it comes up only when both the aerial and blimp rolls miss and the chase is not set, which cannot happen with `D.trail` on at 385 ft and up. Leave `D.trail` off and set `D.admire = ''`: then retry until `trailCam`, `aerial`, `sky` and `admire` are all falsy (about 7% of no-hold homers, and half get a hold, so it takes many tries). Or shoot the first 0.25 s of any flight, which is always the follow camera.
- **Hitter hold:** `D.trail = false; D.admire = 'admire'` or `'show'`.

`D.shot = 'hr'` sets `kind = ''`, so no TAPE-MEASURE or MOONSHOT launch and the distance stays in a normal range. Confirm with `m.flight.orbit` falsy and `m.flight.apollo` falsy after contact.

---

## Not confirmed from the code

- Nothing was run or looked at on screen. Every "on screen" pixel figure is my arithmetic from the code's formulas and three.js r128's point and sprite sizing; the lens figures assume the base lens with the contact kick gone.
- Whether the blue trail is actually visible late in the Earth show (the 12-unit guard and the 40-step cap say it thins and stops; the frame rate decides when).
- The example ball positions and camera spots assume a hit dead to center from (0, 0.9, 0); a real contact point and direction shift them.
- The distance of the `D.shot = 'hr'` ball in feet (needed for the 385, 400 to 570 and 600 ft gates) was not computed; check `flight.play.dist * 3.281` in the rig.
- Whether the celebration camera glides or cuts after the Earth show: read from the 500-unit test on line 6924 and my camera arithmetic.
- The mixed odds (aerial 45%, blimp 16.5%, chase 31.6%, follow 6.9%) ignore the "not the same aerial or blimp twice running" rule and the blimp's clean-flight conditions.
- Whether a flight tag on a show homer's result line is intended. The code shows it; no comment says it should or should not.
- `FX` (effects scale) and `rdt` were taken at face value. Sounds are named only.
