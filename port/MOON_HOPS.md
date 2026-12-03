# Moon hops: the whole rule, the call and how to force one

> **Checked in a running game (3 Dec, BUILD 1064, rig `tools/checks/hop.js`).** The rest of this page was read from the code by a helper. What the rig confirmed and what it did not is in `UNITY_REVIEW.md` item 260.

> **RULE CHANGE, BUILD 1066 (owner, 3 Dec):** a Moon hop now only happens on a ball that left the bat at **25 degrees or lower, or 50 degrees or higher** (sharp grounders, liners, really high flies). Never on a routine fly. One more test on the hop line: `(la0<=25||la0>=50)`, where `la0` is the launch angle worked out from the ball's starting velocity at the top of `simulate`. Everything else below is unchanged. Checked on the flight model (`tools/checks/hopla.js`): hops at -10, 5, 15, 25, 50 and 60 degrees; none at 26, 35, 45, 49. See `UNITY_REVIEW.md` item 278.

All line numbers are `index.html` lines as of this look-up. Units in the flight model are meters and seconds (gravity `G=9.8`, line 4744; bases at 19.4, so 90 feet is 27.4 m).

Short version: a Moon hop is one line of code inside the flight model (`simulate`, line 4808). On a bounce it turns the ball sideways and kicks it up higher. Nothing else in the game knows about it: the fielders are not told, there is no special misplay, no sound. The play is then judged on the bent path like any other ball.

## (a) How the ball bounces

Normal bounce on the field, `simulate` line 4807 (the branch for a ball inside the fence, `else if(p.y<=0)`, line 4805):
- It only counts as a bounce if the ball is coming down faster than 1.6 m/s (`v.y<-1.6`). Slower than that it stops bouncing and rolls (line 4809: roll friction 5.5 m/s per second, stops under 0.6 m/s).
- Up speed after the bounce: `v.y*=-.42` (keeps 42 percent, reversed).
- Forward speed after the bounce: `v.x*=.8; v.z*=.8` (keeps 80 percent).
- Exception, the chopper's first bounce (`big=opt.chop&&!nb`): keeps 45 percent up (`-.45`) and 84 percent forward (`.84`).
- `nb` counts the bounces (line 4751 declares it, line 4807 `nb++`).

Moon hop, line 4808. It is applied on top of the normal bounce, in the same step:
- Direction: the ball's ground direction is turned by an angle `a=(Math.random()<.5?-1:1)*rand(.25,.55)` radians. That is 0.25 to 0.55 rad, about 14 to 32 degrees, left or right 50/50. It is a pure turn (`cs`, `sn` rotation of `v.x`, `v.z`), so no forward speed is lost beyond the normal 80 percent.
- Height: `v.y*=1.6`. So the up speed kept is 0.42 x 1.6 = 0.672 of the speed it came down with, against 0.42 normally. Peak height goes with the square: a Moon hop rises 1.6 x 1.6 = 2.56 times as high as the normal bounce would have (peak = up speed squared / 19.6).
- Speed kept forward: 80 percent, same as a normal bounce.
- How many: one per ball. The hop sets `tag='MOON HOP!'` and the test needs `!tag`, so it cannot fire twice in one `simulate` run. Every bounce after it is a normal bounce (and the higher hop means the next bounces are bigger too, just from physics).
- The time of the hop is saved as `hopT=t` (line 4808) and returned with the flight (line 4820).

## (b) How often, and what makes it likelier

All on line 4808. The hop is rolled on each bounce that passes every one of these tests:
- `!big`: not the big first bounce of a chopper (`opt.chop`).
- `!tag`: nothing else unusual has already happened to this ball (no earlier hop, off the bag, pole and so on).
- `!foul`: the ball landed fair (fair or foul is set at the first landing, line 4806).
- `nb<=3`: only the first, second or third bounce.
- `Math.hypot(v.x,v.z)>8`: ground speed after the bounce is still over 8 m/s (so over 10 m/s coming in).
- and the bounce is a real one (came down faster than 1.6 m/s, line 4807).
- Then `DBG.hop||Math.random()<.011`: 1.1 percent per qualifying bounce.

So: 1.1 percent per bounce, up to three chances per ball, at most about 3.3 percent for a ball that takes three fast bounces (1 - 0.989 cubed = 3.26 percent). A chopper gets at most two chances (bounces 2 and 3).

What changes the odds: only the number of fast early bounces. There is NO term for surface (dirt or grass), infield or outfield, tier or difficulty, mode, Overdrive, or who is batting. It is not limited to grounders: a line drive or fly that lands in the park and bounces at over 8 m/s can hop too (first three bounces). It only happens inside the fence (the bounce code past the wall, lines 4796 to 4802, has no hop).

You hitting vs you pitching: the same `simulate` is used for both (your contact at line 4980; the CPU's ball in play when you pitch at line 2014), so the ball hops at the same 1.1 percent either way. What differs is the words and the trophy, see (c).

Side notes:
- Called Shot mode: a ball that hits the ramp is re-flown with a fresh `simulate` (line 7227), so it gets a fresh three bounces; `hopT` is carried over (line 7228). The tag on that stitched flight is taken from the first flight (`out.tag=tr.tag`, line 7229), so a hop after the ramp shows the on-ball call but not the result-line tag.
- Helper searches that call `simulate` (`wallV` line 4749, the `DBG.shot==='eye'` search at 4961) only read wall and batter's-eye data, so a hop in them does not matter.

## (c) What the fielder does, the result, runners

The fielder: nothing special. There is no Moon hop misplay, reach or "eaten up" clip tied to the hop. `judge0` (line 4841) walks the points of the bent path (loop at lines 4875 to 4885) and gives the ball to the first fielder who can reach a point in time (`d<=c.reach+c.speed*hang*Math.max(0,q.t-c.react)`, line 4879, ball under 2.2 m x his scale, line 4878). Because the path already has the turn and the high hop in it, the hop beats a fielder only by geometry: it goes over him (above 2.2 m) or away from him. He does not react late or get fooled; he just runs to where the bent path can be reached.

The result: whatever `judge` says for that path. A ground out stays possible (line 4895), so does an infield hit or a ball through to the outfield (lines 4896 to 4900).

The tag on the result line, when you are hitting (line 4995):
- `play.tag=play.tag||tr.tag||kind`: the flight's tag `'MOON HOP!'` becomes the play's tag unless the judge already set one.
- `if(play.tag==='MOON HOP!'&&play.type!=='hit')play.tag='';` The code comment: "a bad hop is only called when it beat the fielder: if he still made the play, nobody mentions it". So the tag only survives on a hit.
- It is then overwritten by `'ERROR · OFF THE PITCHER'` (if `tr.offP`, a hit, not infield) or `'ERROR · ATE HIM UP'` (if `tr.offF` and a hit), same line.
- Where it shows: the hit call's sub-line at line 5186, e.g. `SINGLE!` over `+1 RUN · MOON HOP!` (the tag takes the slot that would otherwise say BEAT THE THROW / OFF THE WALL / GROUND-RULE DOUBLE). On a homer line it would be appended at 5172, but a hop only happens inside the fence so that is not a real case.
- It is scored as a hit, not an error. The word ERROR never comes from a Moon hop.

Trophy: `if(pl.tag==='MOON HOP!')badge1('hop')` (line 5160). The trophy is `['hop','MOON HOP','Get a hit on a wicked hop','🐇']` (line 5275).

Runners and scoring: no special effect. Bases come from the normal judge race (lines 4891 to 4900), runs score as on any hit, Juice is the normal hit amount (`S.juice+.25`, line 5160).

When you are pitching (the CPU hits): the play comes from `judge(tr,{spd:1})` (line 2015) and `tr.tag` is never copied onto it (the only places `tr.tag` is read are lines 4844, 4848, 4995, 7229). So on defense the result line (line 2042, `BASE HIT` / `DOUBLE` / `TRIPLE` with `pl.tag` appended) does NOT say MOON HOP!, and there is no trophy. The ball still hops and the on-ball call (d) still shows.

Do not confuse with the "one in twelve" routine-grounder error (line 4894, `Math.random()<.085`): its comment says "the ball takes a bad hop, catches him flush and he goes down", but that is the ATE HIM UP error (`tr.offF`), it does not bend the ball's path, does not set `hopT`, and does not show `#hopc`. Same for OFF THE BAG (lines 4811 to 4812): a different kick (turn 0.3 to 0.8 rad, up speed set to 3.5 to 5.5 m/s) with its own tag.

## (d) The MOON HOP! call, `#hopc`

Markup (line 1157): `<div id="hopc" aria-hidden="true">MOON HOP!</div>`, inside the HUD. The words are fixed.

Style (line 438):
- `position:absolute; left:50%; top:40%; z-index:6; pointer-events:none; white-space:nowrap; opacity:0` (the left and top are replaced by pixel values while it rides the ball).
- Font: `font-family:var(--display)`, which is `"Russo One","Arial Black",Impact,sans-serif` (line 12); `font-style:italic`.
- Size: `font-size:clamp(20px,5.2vw,34px)`; `line-height:1`; `letter-spacing:.02em`. So 20 px on a 390 px wide phone in portrait (5.2vw = 20.3), 34 px on any screen 654 px wide or more.
- Color: `#ffe53b` (yellow).
- Outline: `-webkit-text-stroke:clamp(4px,.8vw,6px) #05060f` with `paint-order:stroke fill` (4 px on a phone, 6 px from 750 px wide up).
- Shadow: `text-shadow:0 3px 0 #05060f,0 0 14px rgba(255,229,59,.5)` (a hard 3 px drop plus a yellow glow).
- `transform:translate(-50%,-100%) rotate(-5deg)`: the point set by left/top is the bottom center of the words, and they tilt 5 degrees.

Animation (line 438): class `go` runs `hopIn 1.25s cubic-bezier(.2,1.4,.4,1) forwards`:
- 0%: opacity 0, scale .3
- 14% (0.175 s): opacity 1, scale 1.25
- 28% (0.35 s): scale 1
- 80% (1.0 s): opacity 1
- 100% (1.25 s): opacity 0, scale 1.06, and it stays there (forwards).

When it fires (line 6766, in the flight loop that starts at line 6733, `S.state==='flight'`): `tr.hopT&&!flight.orbit&&tf>=tr.hopT&&tf<tr.hopT+1.3&&!(flight.play.endT<tr.hopT)`. In words: the flight has a hop time, it is not an orbit shot, flight time `tf` is within 1.3 s after the hop, and the play did not already end before the hop. The first frame that is true sets `flight.hopd=true`, restarts the animation (remove `go`, force reflow, add `go`) and buzzes.

Note: this test reads `hopT`, not the tag. So the on-ball MOON HOP! shows even when the fielder goes on to make the play and the result line says nothing about it, as long as he had not already fielded the ball before the hop.

Following the ball (line 6767), every frame of that 1.3 s window: the ball's position is projected to the screen (`_sh.copy(ball.position).project(camera)`; skipped if behind the camera, `_sh.z<1`), then
- `left = clamp(ballX, ew, w-ew)` where `ew=el.offsetWidth*.6+8` (60 percent of the words' width plus 8 px) and `w` is the canvas width. Keeps it on screen at both sides.
- `top = clamp(ballY-22, MOB?210:110, h-120)`: 22 px above the ball's center (and the words sit above that point, because of the -100% translate); never higher than 210 px from the top on phone or 110 px on PC; never lower than 120 px above the bottom.
- Phone vs PC: `MOB` is `matchMedia('(pointer:coarse)').matches||innerWidth<=560` (line 3734). The only differences are that top limit (210 vs 110) and the vw-driven size and stroke. There are no other `#hopc` rules.

Lifetime: 1.25 s of animation; position updates for up to 1.3 s or until the flight ends (after that it finishes fading where it was). No timer hides it; it just ends at opacity 0.

Hidden on the title screen: `#hud:has(~ #title:not([hidden])) :is(#hopc,#shout,#dgoal){display:none!important}` (line 358).

## (e) Sound and haptic

- Haptic: `buzz(12)` once, when the call fires (line 6766). `buzz` is `navigator.vibrate(p)` unless haptics are switched off (`hapOff`, line 3735), so 12 ms.
- Sound: none. There is no `sfx`, `tone`, `SND.` or crowd call tied to the hop. I searched for a bounce sound as well and found none tied to a ball bouncing on the field. (The crowd's normal "it drops in" `roar(.75,.3)` at first landing, line 6764, is for any hit and is not the hop.)
- No shake, no flash, no particle burst for the hop either.

## (f) Forcing one for a still

- The flag is `DBG.hop` (read on line 4808: `DBG.hop||Math.random()<.011`). It is not in the default `DBG` list on line 7079, but setting it works. With it on, the first bounce that passes the other tests always hops.
- The test menu has a ready scene: `['GROUND BALL WITH A MOON HOP',{auto:true,shot:'gb',hop:true},'The game swings for you.']` (line 5513). Arming it does `Object.assign(DBG,{auto:true,shot:'gb',hop:true})` (line 5563). `shot:'gb'` makes the contact a grounder: launch angle `rand(-6,-2)` degrees, exit speed `rand(36,40)` m/s (line 4961). `auto` makes the game swing for you (line 6796).
- In a rig: `__mm.DBG.auto=true; __mm.DBG.shot='gb'; __mm.DBG.hop=true;` (the checks README says to force things with `__mm.DBG`), let a pitch come in, then step to just after `flight.tr.hopT`. The call is at full size and full opacity from about 0.35 s to 1.0 s after the hop, so a still at `hopT + 0.5 s` is safe.
- For the result-line tag `MOON HOP!` the ball also has to be a hit; with a forced hop the fielder sometimes still makes the play (then the on-ball call shows but the tag is blanked, line 4995). Run it again until it gets through. On defense (you pitching) the tag never shows.

## Could not confirm from the code

- I did not run the game. Everything above is read from the code; I did not measure real hop heights or how often a forced hop turns into a hit.
- That the `#hopc` call shows on defense: the pitching flight sets `S.state='flight'` (line 2018) and uses the same `flight.tr`, and I saw nothing on the path to line 6766 that skips it for `flight.pd`, but I did not watch it happen.
- `__mm.DBG` as the rig handle comes from `tools/checks/README.md` line 36, not checked in `index.html` (there is no `window.DBG`).
- Whether the owner means for defense to get the MOON HOP! tag too is a ruling, not a code fact. Today it does not.
