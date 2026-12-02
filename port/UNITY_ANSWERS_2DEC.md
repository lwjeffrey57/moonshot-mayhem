# Answers for the Unity session (from index.html, read 2 Dec)

Line numbers are for the current `index.html` (7,357 lines). "QT" is the event state object (L4343).

## 3. TURN TWO: the double play

**There is no fielding "turn two" event. The one DP event is on the batting side, it is ONE input, and you are the runner.**

- Kind `dp` in `QTE_MOVES` (L4349): name **TAKE-OUT KICK**, code `D L D R U R D` (7 arrows), base 2 (second), runner comes in from the first-base side (`u:[.7071,.7071]`), heads-up call **BREAK UP THE PLAY!**. Made: `S.bases[0]=1`, calls **BROKE IT UP!** / **NO DOUBLE PLAY · SAFE AT FIRST · +1 JUICE**. Missed: `recordOut()`, calls **DOUBLE PLAY!** / **TWO FOR ONE**. `pa:true` (the at-bat is closed by `afterPA(.9)` afterwards).
- When (L5141, L6078, L4371): a ground out with `pl.dp`, a man on first, fewer than two out. `qdpRoll` rolls once per ball with `qteOK()`: at most 3 events a game (`S.qteN<3`), and 50% once one has been seen. The first out (the force at second) is recorded before the event (L5141); the event decides only the relay.
- Before it (L5151): `S.state='result'` for 1.25 s so the ball is seen fielded. A comebacker holds 1.55 s with the pitcher in `f_ready` and the call **COMEBACKER!** / **THE PITCHER HAS IT · GOING FOR TWO**. Then `qteStart('dp')`.
- The event (L4406-4488). The risk is fixed for this kind (`D=1`). Phases:
  - heads, 1.15 s: the camera is in front of the runner (L6894).
  - run, 1.5 s (`QT.runT`): side-on camera from the infield side of the line, closing from 6.6 to 5.0 m (L6896).
  - input: the runner freezes mid-stride (L4469). The ball hangs at 84% of its way in (L4456). Clock = (.38×7+1)/1 = 3.66 s (×0.93 to 1.1 random; +1.2 s the very first event). A wrong arrow costs 0.3 s (L4437).
  - Input type: this kind is not `arrows:true`, so after the first event it is the tap-mash bar 35% of the time (3.1 s) or the stop-the-needle bar ~42% (3.6 s). The same type never comes up twice running (L4414).
  - out: the ball arrives in .4 s (L4475, `e>=.42`) and the result plays. Made: he slides (`q_slide`, 60%) or flying-kicks (`q_flykick`), and the pivot man goes down (`p_dying`). Missed: the pivot man stretches (`f_stretch`) and the runner goes down. The event ends at 2.4 s (L4486).
- The fielder is "held" only in the sense that every picture freezes during the input. There is no second input and nothing is shown between inputs.
- With no event, the DP plays itself out (L5145, L6080): the fielder feeds second with `k_dp_ss` / `k_dp_3b` / `k_gb`, the pivot man turns it with `k_dp_2b` and relays to first. The call is **DOUBLE PLAY!** / **TWO FOR ONE** (L5146).
- **Pitching side:** no DP event, and MAKE THE PLAY is ruled out on a DP ball (`!pl.dp`, L2035). The `k_dp_*` clips are batting side only (`!PD.on`, L6080).

## 4. MAKE THE PLAY (`dmake`, pitching side) and the batting-side grounder

**Trigger (L2035).** All of these must hold:
- a ground out to an infielder (not a DP, dive, caught liner or rob)
- 30% roll per ball (`qRoll`), forced once in playtest builds (`PLAY_NEWEST_FIRST`)

Then:
- Risk `S.goD` is 1.2 (28%) or 0.6.
- The infielder's spot is saved in `S.dmAt` and the mitt pops.
- L2028: 0.1 s after the fielder has the ball, `pdBack()` runs. About 0.35 s later (L1869, the 1.25 s hold started at -0.9) `qteStart('dmake')` begins.

**Definition (L4361).** `arrows:true` (always arrows: never the mash bar or the needle), `soft:true` (no collision), base 1. Code `R U L D R U`; at D<.85 the last two are dropped (4 arrows).
- Clock (L4407): D 0.6 → about 3.8 s; D 1.2 → about 2.8 s (+1.2 s the very first event ever).
- Title (L4406, L4421): **THROW HIM OUT!**. For a comebacker (`S.dmPit`) it is **MAKE THE PLAY!**.

**Shot order:**
1. **heads, 1.15 s.** Camera in front of the runner coming up the line (5.4 m ahead, 1.3 m up, L6894). He moves from 17 m to 9.5 m from first. The call pops.
2. **run, 1.5 s.** Hard cut to behind the thrower, over his throwing shoulder (L6895).
   - Phone: 9 m back, 1.2 m to the side, 1.6 m up, looking 4 m past him at the ground.
   - PC: 6.4 m back, 3.0 m up, looking down.
   - He is staged where he fielded it (`QT.thr`, L4411), pulled to shortstop if that spot is odd. The real first baseman is shown at the bag in the background (L4420, L4463).
   - What the thrower does (L4451-4454): for 0.7 s he is in `f_ready` as the ball rolls into him (0.42 s). Then he takes two shuffles (2.3 m) toward first while `throw_cap` plays only to 0.3 s, arm cocked.
3. **input.** The same shot, held. The thrower is frozen cocked (`adv=0`, L4455) and the runner is frozen.
   - Prompts (CSS L252-271): title, arrow row and timer bar centered at 15% from the top (24% on phone).
   - The arrow pad sits bottom center (324 px, 0.62× on PC).
   - The phone shot is framed so thrower and bag sit between the two.
4. **throw** (L4440, L4447). The prompts hide after 0.12 s.
   - `throw_cap` runs from 0.3 at 1.25×, and the ball leaves at 0.56 s (taken from his hand bone).
   - The ball flies to the bag in 0.5 s with a trail: orange if made, white if missed. The camera creeps 1.5 m in.
   - At 1.02 s it cuts to the bag.
5. **out, at the bag** (L6896). Side-on, 5 m out, 1.25 m up.
   - The first baseman is squared to the thrower and stretches (`f_stretch`). The ball is seen only once it is in his glove (L4412, L4457).
   - Out: the ball is in 0.4 s and the runner is a step short.
   - Safe: 0.56 s.
   - The call comes at 0.42 s, with the umpire sound 0.2 s later.

**Calls (L4478).**
- Made: **OUT!** / **GROUND OUT · NICE PLAY · +1 JUICE**, badges `gunned`, `web`.
- Missed: **SAFE!** / **E · BOOTED IT** (`pdAdvance(1)`).
- Hold: 2.4 s, or 3.2 s when you lose (L4486). Then back to the mound.

**Batting side:** **BEAT IT OUT!** (`beat1`, L4359, L5137-5139). Bases-empty grounder, 30%, at most 4 a game.
- Always the mash bar (`mash:true`).
- 0.9 s showing the fielding, then the event. There is no thrower shot (`soft`, not `def`).
- A ball fielded within 10 m of first shows an underhand flip instead.
- Calls: **SAFE!** / **INFIELD SINGLE**.

## 5. THE FLYOVER

**Model (L2759-2772).** Three "League interceptors" in a vee: the lead at (0,0,0), wingmen at (±17, −2, +15), all at scale 1.7 (so about 29 m apart side to side and 25 m back).
- Each ship: a 13-unit cone body, a dark canopy, orange delta wings and a tail fin, two engines with cyan glow sprites, and two crossed 90-unit additive trail planes (white to blue).
- Flat-lit, cheap.

**Path (L2094, `flyY` L1507-1509).** 4.6 s from z −680 (beyond the center-field ridge) to z +330 (behind the plate, over the grandstand), about 220 m/s.
- Height: above both ridges coming in (up to ~320 m), 116 ± 8 m over the park, climbing past z 150.
- Weave: x = sin(u·3.1)·14. Roll: sin(u·6.3)·0.16 rad. Nose toward the plate.
- It flies AT the home camera, so it shows from the field.

**When (L6780-6782).** The instant the homer clears the wall (`flight.clr`). It starts 0.5 s later.
- Every grand slam, otherwise 25% (r in .30-.55).
- Not within 30 s of the last one, not on orbit shots, not on aerial shots.
- The rocket uses r < .30, so the two never share a non-slam homer. A slam gets both.

**Sound.** A synthesized jet roar: sawtooth 420→70 Hz over 2.6 s (vol .4, delay .6) plus square 210→50 Hz over 2.8 s (vol .2, delay .7). Haptic `[30,30,30,30,150]`.

**Camera.** No camera of its own in normal play: it is seen from whatever homer camera is up.
- Aerial shot 0 (straight down from 268 m, circling, picked 3 times in 7, L6854/6867) also launches it, 0.5 s after the shot starts. That launch has its own tone and no 30 s cooldown.
- Shot 5 (riding behind the ships, L6862) is dropped from the shot bag ("clipped through the ridges"); only the debug switch reaches it.

**Possible bug, not checked in play.** At L6781 the `else` covers only `sfx('horn')`. So the flyover and rocket block also runs on a homer the visitors hit while you pitch (`flight.pd`), which PORT_SPEC_SHOW says never gets the rocket. The grand-slam test there reads `S.bases`, not `PD.bases`. The Unity port should follow the spec (no flyover or rocket for the visitors), and the web session should confirm.

## 6. HOMER EFFECTS: where the spec lives

**Docs:**
- `PORT_SPEC_SHOW.md` §2: the order of events on a homer (call, horn, flyover, rocket, lasers, fireworks, board, special landings, trot).
- `PORT_SPEC_SHOW.md` §3: every camera. §6: the trail cam and tape measure. §7: the no-doubter.
- `port/11-cameras.md`: camera list and rules. Exact positions in `port/code/11-cameras.js`.
- `port/TRAILS_AND_EFFECTS.md`: "The blimp home-run shot" and the trails.
- `port/16-stadium-and-other.md`: flyover, rocket, special landings.
- `port/CELEBRATIONS_SPEC.md`: grand slam gets both rocket and flyover.

**Code index:**
- **Camera choice** (`tryContact`, L5039-5043). Run in this order:
  - Admire or show for no-doubters.
  - Trail cam: 385 ft and up, 82%; always at 600 ft and up or into the cove.
  - **Aerial**: under 600 ft, 45%, never twice running.
  - **Blimp** (`flight.sky`): 400-570 ft, 30%, not off the pole, eye, tower or out of the park.
- **Trail cam + tape measure**: `dftDom` (L1487-1488) and the `trailCam` branch of `updateCamera`.
- **Distance beside the landing spot** when there is no trail cam: `hrFtShow` / `hrFtTick` (L7256-7257, 1.9 s).
- **Aerial, five shots** (L6854-6868): bag `[0,0,0,1,2,3,4]`:
  - 0: straight down
  - 1: blimp circling at 150 m
  - 2: behind the rocket as it lifts off
  - 3: crane behind the plate
  - 4: high over the ball
  - The aerial shot also brings: lasers on, 14 fireworks 0.33 s apart, and the scoreboard power surge (`zapStart`) at 3.1 s. It is held 5.2 s.
- **Call, horn, flyover, rocket** (L6779-6783): **OUTTA HERE!** + boom 0.9 s before it clears. The horn is `sfx('horn',1.5)` at the wall. Rocket: 30% or every slam, 30 s cooldown.
- **Result** (L5170-5178):
  - The pop is GONE! (or the feat name) with ft · runs.
  - **Scoreboard `scoreboard('HOME RUN', ft+' FT')`**, prefixed "PROJ." when the ball hit the board or the pole. `scoreboard()` / `sbDraw()` are at L3000-3005.
  - Lasers: 12%, or 40% in Overdrive (`laserStart` L3578, `LAS` L3573).
  - 9 fireworks 0.3 s apart.
  - Celebrate hold 3.1 s (1.3 s in the practice modes).
- **Walk-off**: 16 fireworks (L5080).
- **Objects**: `ROCKET` / `FLY` at L2145, drawn at L2094.

## 7. THE FOUL POLE RULE (`simulate`, L4751)

At the fence (`r>=fr`), with `WH=wallH(phi)` and `off` = how far outside the chalk (`LINE_TOL=.3`, L4747):

```js
if(!land&&off>LINE_TOL&&off<LINE_TOL+.7&&p.y>WH&&p.y<26){hr=true;hrT=t;hrY=p.y;poleT=t;tag='OFF THE FOUL POLE';v.x*=-.35;v.z*=.25;v.y*=.4;}
else if(!land&&off<=LINE_TOL&&off>-3.2&&p.y>WH&&p.y<26){hr=true;hrT=t;hrY=p.y;poleT=t;tag='OFF THE FOUL POLE';v.x*=.12;v.z*=-.12;v.y=v.y*.3-1;}} /* the screen that runs up the fair side of the pole: it catches the ball and drops it, and it is a home run */ // the pole is fair: it clangs off and drops
```

- **Above the wall top and under 26 m** (the pole's height): a HOME RUN.
  - The pole itself is the band 0.3 to 1.0 m outside the line. The ball clangs back.
  - The screen up the fair side is up to 3.2 m inside the line. It catches the ball and drops it.
  - Effect (L6755): **OFF THE POLE!** / **FAIR BALL · HOME RUN**, the `pole` badge, a ding. The distance is shown as "PROJECTED" (L5171).
- **Below the wall top there is no pole.** The ball meets the wall:
  - Inside the line (fair): it bounces off the wall and stays in play (L4776).
  - Outside the line: it is foul (L4771). If it had already landed fair, it is a ball off the wall.
- **Above 26 m**: the pole is not in play. Fair → home run (L4773). Outside the line → a foul that carries on into the seats (`foulOver`, L4771).

## Brawl timing (quick check)

**Yes, a fixed grid** (L4276, L4293, L4301-4303):
- `BRW={ch:1.7, rd:1.2, n:3, hold:2.3}`: a 1.7 s charge, then **3 blows, one every 1.2 s**.
- The first round starts 0.34 s before he arrives if the pitcher swings first (0.12 s if the hitter does).
- Each blow's clip starts on its round. The hit lands at the clip's own impact time, `BR_ATT` (jab 0.36 s up to round kick 0.95 s; spin kick 1.78 s, started 0.8 s in).
- Blocks are 45% for the eventual loser's first two blows, 15% for the winner's.
- The third blow is the knockdown. The winner celebrates 0.38 s later.
- Total about 7.2-7.5 s, then `hbpEnd` / `pdBrawlEnd`.
