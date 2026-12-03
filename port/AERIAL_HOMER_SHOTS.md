# The aerial shots after a homer (answer to Unity Q44, web BUILD 1066)

Written 3 Dec from a read of the code by a helper, then **checked in a running game** with `tools/checks/aer.js` (upright 440x956 and sideways 956x440). The logged cameras match the formulas below: K 0 at +1.5 s was (25.8, 260.5, -31.4) looking straight down; K 3 at +1.5 s was (0, 91.6, 84); K 2 at +1.5 s was (73.5, 128.5, 72); K 4 sat near (-5, 96, 2). The shot started at the wall (3.5 to 3.9 s into the flight) and ran 5.2 s. Stills at +1.5 s, upright: `port/look/phone_175` (K 0), `phone_176` (K 1), `phone_177` (K 2), `phone_178` (K 3), `phone_179` (K 4); `phone_180` is K 0 at +3.6 s with the jets in the picture; sideways: `phone_181` (K 1 at +3.6 s) and `phone_182` (K 2 at +1.5 s).

**Seen in the stills, flaws in the web build, not fixed (do not copy):** (1) sideways, OUTTA HERE! is drawn so big (y 63 to 174 of 440) that it runs across the scoreboard, the Juice bars and the PAUSE button, and the yellow landing number sits inside it (`phone_181`); (2) upright on K 3 the landing number (452 FT) lands on top of the pitch read-out line under the call (`phone_178`); (3) the achievement plate can take the call's place in the first second of the shot (`phone_175`); (4) from K 0 and K 4 the park is small and dark and the ball is already in the seats, so there is little to look at for the last 3 seconds. Owner ask: `OWNER_DECISIONS.md` D46.

Read from the code only. Line numbers are index.html lines. Web axes: plate near the origin, center field -z, +x right field, y up, meters.

## HOW TO FORCE EACH SHOT (for the person shooting stills)

Flags live on `__mm.DBG` (exposed at line 7352). Set all of these before the pitch:

```
const D=__mm.DBG;
D.auto=true;      // the game swings for you, on time (line 6796)
D.shot='hr';      // 28 to 31 degrees, 49 to 50.5 m/s, within 15 degrees of center (line 4961)
D.aerial=true;    // forces the aerial shot, skips the 45% roll, the 600 ft cap and the "not twice running" rule (line 5043)
D.trail=true;     // forces kind='' so the hitter is not admired (line 5040). Needed: an admired homer can never go aerial
D.aerK=0;         // 0 jets straight down, 1 blimp, 2 rocket, 3 crane, 4 above the ball, 5 the cut jet-chase shot (line 6854)
D.orbit=D.sat=D.lamp=D.rev=false;   // no Overdrive show (an orbit show blocks the aerial shot)
```

- This is exactly what the built-in test scenes "AERIAL VIEW 1" to "AERIAL VIEW 6" set (line 5534: `{auto:true,shot:'hr',aerial:true,trail:true,aerK:0..5}`). "HOMER: AERIAL VIEW" (line 5498) is the same with no `aerK`, so a random shot.
- `DBG.aerK` is not in the DBG defaults (line 7079). Leave it `undefined` (use `delete D.aerK`, as line 5559 does) to get the random pick again; do not set it to `false`: the code only tests for `undefined`, so `false` would be used as the shot number and give the K 0 picture with no jets.
- The shot only starts once the ball is over the wall (`flight.clr`), and it starts in the camera update (the draw tick), not the sim tick. In a headless rig, step with `__mm.step`, not `__mm.sim`, and wait for `__mm.flight.aerT`. `flight.aerK` holds the shot picked.
- Do not be in Overdrive (or set `S.odUsed={rev:1,lamp:1,sat:1,earth:1}` and `S.apoG=true`), and avoid a ball into the Cove: `flight.orbit` and `flight.coveCam` both block the aerial shot (line 5043). `DBG.shot='hr'` stays within 15 degrees of center, so the Cove is not in play.
- The repo already has a rig that does all this: `tools/checks/aer.js OUTDIR up|side` (stills at +1.5, +3.6 and +5.0 s for K 0 to 4, camera logged).
- The game state name during the shot is `bat:flight:aerial` (line 6972).

## Sheet versus code

Sheet = port/SHOW_BUILD_SHEETS.md section 2.

| Item | Sheet says | Code says (line) | Same? |
|---|---|---|---|
| Trigger | `kind` empty, not orbit, not Cove, under 600 ft, last homer not aerial, 45% | `!kind&&!flight.orbit&&!flight.coveCam&&(DBG.aerial||(ft<600&&hrCamLast!=='aerial'&&Math.random()<.45))` (5043) | Same. Add: the whole block sits inside `play.type==='hr'&&MX.clip` (5040), so no hitter model loaded means no aerial shot |
| Debug | `DBG.aerial` forces it | Yes, and it also skips the 600 ft cap and the twice-running rule (5043) | Same, sheet is short |
| Overrides trail cam | yes | `flight.aerial=true;flight.trailCam=false` (5043) | Same |
| Remembered | `hrCamLast` | `hrCamLast=flight.aerial?'aerial':flight.sky?'sky':''` (5043) | Same |
| Start | the instant it clears, `flight.clr`, tf = `tr.hrT`, line 6780 | `tf>=tr.hrT` sets `flight.clr` (6780); branch `flight.aerial&&!flight.done&&flight.clr` (6854) | Same |
| Length | at least 5.2 s more | `flight.play.endT=Math.max(flight.play.endT,now-flight.t0+5.2)` (6854) | Same |
| Lasers | on unless already on or a tower is dark | `if(!LAS.on&&!LAMP.on)laserStart()` (6856) | Same |
| Fireworks | 14 | `for(i<14) fireworks.push({t:now+.3+i*.33, p:(rand(-70,70),rand(40,80),rand(-150,-20))})` (6856) | Same count. Timing: first at +0.3 s, one every 0.33 s, last at +4.59 s |
| Crowd | `crowdPump(1)` | `crowdPump(1)` (6856), sound only (3625) | Same |
| Surge | +3.1 s, `zapStart((22,39,-(fenceR(0)+13)),true,true)` | `flight.aerZap=now+3.1` (6856); `zapStart(_p.set(SBX,39,-(fenceR(0)+13)),true,true)` (6857), `SBX=22` (2989) | Same |
| Bag | `[0,0,0,1,2,3,4]`, never same as `aerLast` | `BAG=[0,0,0,1,2,3,4]`; re-drawn from the bag without `aerLast` (6854) | Same. So K 0 is 3 in 7 on a fresh draw |
| `aerA` | `rand(0,6.28)` | same (6854) | Same |
| Camera ease | set hard for .08 s, then lerp .3 per frame | `camera.position.lerp(camPos,e<.08?1:.3)` (6868), BUT line 6933 then runs `camera.position.copy(camPos)` on every frame for every camera | **Different.** The lerp does nothing. The camera sits exactly on the formula every frame and the shot starts with a hard cut. Do not build an ease-in |
| K 0 | a=.4+.2e; pos (sin a·40, 268-5e, -62+cos a·40); look (0,0,-62); flyover at +.5 s; tone sawtooth 420 to 70, 2.6 s, vol .4, delay .3 | same numbers (6867, 6854: `FLY.t=now+.5`, `tone('sawtooth',420,70,2.6,.4,.3)`) | Same |
| K 1 | a=aerA+.2e; pos (sin a·150, 128-2e, -62+cos a·150); look (0,8,-62) | same (6863) | Same |
| K 2 | pos (78-3e, 124+3e, 72); look (A.x·.72, 46+9e, A.z·.72); rocket at +.8 s if not gone in 19 s; no pad = K 0 picture | same (6864, 6854: `if(k===2&&now-ROCKET.t>19)ROCKET.t=now+.8`) | Same. Add: in the no-pad fallback the jets are NOT launched (they launch only when k is 0 or 5) |
| K 3 | pos (0, 72+13e, 78+4e); look (0,0,-70) | same (6865) | Same |
| K 4 | pos (ball.x·.55, max(96, ball.y+62), ball.z·.55+62); look at the ball | same (6866) | Same |
| K 5 | in the code, not in the bag | 6862; still reachable with `DBG.aerK=5` (test scene AERIAL VIEW 6) | Same |
| Ball size | 0.05 x camera distance, line 6768 | `ball.scale.setScalar(Math.max(1,dc*.05))` (6768) | Same |
| Trail colors | blue (.2,.55,1), orange (1,.45,.1), gold (1,.85,.25), gray (.5,.5,.55) | same (4997) | Same |
| Calls | OUTTA HERE! (hot) at hrT - .9, horn at hrT | `tf>=tr.hrT-.9` pop OUTTA HERE!, hot (6779); horn in the clear block (6780 to 6782) | Same |
| No flyover on top | skipped when `flight.aerial` | `FLY.g&&!flight.orbit&&!flight.aerial&&...` (6782) | Same. Note the random rocket launch (30%, every slam, line 6783) is NOT blocked on an aerial shot |
| Tap | after .45 s, `endT=tf+.05`, line 5343 | same (5343) | Same |

## Each camera as the code has it

e = seconds since the shot started (`now-flight.aerT`, line 6861). Position and look-at are set fresh every frame, no smoothing (see the lerp row above).

- **K 0, jets (6867):** pos (40·sin(.4+.2e), 268-5e, -62+40·cos(.4+.2e)); look (0, 0, -62). A slow circle of radius 40 m, 0.2 rad/s, sinking 5 m/s from 268 m. Over 5.2 s: 268 down to 242 m, angle .4 to 1.44 rad. Jets launch at +.5 s and take 4.6 s to cross (line 2094), so they are in the picture from +.5 to +5.1 s.
- **K 1, blimp (6863):** pos (150·sin(aerA+.2e), 128-2e, -62+150·cos(aerA+.2e)); look (0, 8, -62). Circle radius 150 m round a point 62 m out toward center, 0.2 rad/s, random start angle, sinking 2 m/s (128 to 117.6 m).
- **K 2, rocket (6864):** pos (78-3e, 124+3e, 72); look (pad.x·.72, 46+9e, pad.z·.72). High over the first-base side behind home, drifting 3 m/s toward the middle and 3 m/s up; the aim point climbs 9 m/s with the rocket (launch at +.8 s).
- **K 3, crane (6865):** pos (0, 72+13e, 78+4e); look (0, 0, -70). Dead behind home, rising 13 m/s and backing off 4 m/s (72 to 139.6 m high, 78 to 98.8 m back).
- **K 4, above the ball (6866):** pos (.55·ball.x, max(96, ball.y+62), .55·ball.z+62); look = the ball. Follows the ball; once the ball is in the seats it stops moving, so the camera stops too.
- **Lens, all five:** no lens change. The field of view is the game's ordinary one: `baseFov = clamp(2·atan(tan(31 deg)/aspect), 42, 68)` (line 2133), plus any contact kick still fading (`fovKick`, line 6941). That works out to 68 degrees vertical on an upright phone and 42 on a wide screen.
- **Shake:** the ordinary screen shake is still added on top (line 6934).

## What else is on screen during the shot

- **Before the wall:** the ordinary behind-the-ball flight camera (lines 6926 to 6931), because `trailCam` is off.
- **Hidden or shown from the air:** nothing is switched on or off for the aerial shot. No code keys on `flight.aerial` except the camera, the flyover block (6782) and the state name (6972). Players, crowd, HUD and props are whatever the flight state already shows.
- **Tape measure number (`#dft`, the big live number over the ball):** never shown. It needs `flight.trailCam` (line 1488) and the aerial shot turns that off.
- **Distance line:** the DISTANCE row in the hit read-out (`#hdr` / `#hds`, markup line 1122) is un-hidden at contact (5024) and counts up live (`ft+' FT'`, line 6745).
- **Landing number (`#hrft`):** when the ball lands in the seats and hops (`tr.seatB`), `hrFtShow` (7256) puts a yellow "NNN FT" at the landing spot + 2.2 m, pinned to that spot on screen for 1.9 s (7257). It is skipped on trail-cam homers, so aerial homers do get it. CSS line 925: yellow #ffe53b, clamp(20px,5.6vw,30px).
- **GONE! call:** not during the shot. `pop('GONE!', 'NNN FT · +R RUN')` fires in `finishPlay` when the flight ends (5172), so right after the shot.
- **Lasers:** stay on 5.5 s from their start, and on through the trot and celebration (sheet section 3).

## Ball lands before the shot ends

- This is the normal case: the shot runs 5.2 s from the wall, the ball comes down well inside that.
- In the seats (`tr.seatT`): the ball is hidden (`ball.visible=false`) with a small white burst (6762). The camera keeps running to +5.2 s with no ball in the picture. K 4 keeps looking at the spot where it vanished.
- Out of the park (`tr.outT`, a forced aerial on a 600 ft ball): line 5043 sets `tr.seatT=tr.outT` and cuts `endT` to `outT`, then the aerial start pushes `endT` back out to wall + 5.2 s. Same result: ball gone, shot holds.
- The scoreboard surge at +3.1 s is checked inside the aerial camera branch (6857), so it only fires if the shot is still running then. It lasts 3.4 s, so it runs about 1.3 s past the end of the shot, into the celebration.

## Tap to skip, and what follows

- Tap after .45 s of flight: `endT=min(endT, tf+.05)` (5343). Tapped before the wall, the aerial shot never starts. Tapped during it, the shot ends in .05 s; fireworks already queued still go off, the surge does not if it had not fired yet.
- End of flight (6786 to 6788): a burst at the ball, boom, then `finishPlay`: badges, GONE! with the distance, scoreboard HOME RUN (5172), a lasers roll (5173), state `celebrate` for 3.1 s (5174), then the trot. The celebration camera cuts straight to (0,18,-12) looking at (8,58,-150) when it comes back from a far-off shot (6924).

## SUGGESTION (for a finished version)

- Cut the ease-in from the spec: the web build has none. Either keep the hard cut or design a real one in Unity on purpose.
- Shorten or re-time the hold. For most of the 5.2 s the ball is already in the seats and there is nothing to follow. Either end the shot about 1 s after the ball lands, or keep the ball's fire trail hanging so the eye has a line to read.
- K 4 "above the ball" loses its subject the moment the ball lands. Make it the short one, or have it tilt up to the fireworks after the landing.
- Put the surge at a fixed point before the end (say +2.5 s) so it finishes inside the shot instead of spilling 1.3 s into the celebration.
- K 2 with no rocket pad falls back to the K 0 picture without the jets (an empty straight-down shot). In Unity, re-draw another shot instead.
- Block the random rocket launch on aerial shots other than K 2, the way the flyover is blocked, so each shot has one star.
- Drop K 5 from the port: it is out of the bag and only reachable by debug flag.
- Camera speeds here are per second already (they come from `e`), so nothing needs converting for frame rate in this section.

## Not confirmed

- Nothing here was viewed in a running game. Every number is read from index.html at BUILD 1066.
- That line 6933 cancels the lerp is read from the code order (6868 runs first, 6933 runs last in the same `updateCamera`); not checked by logging the camera.
- How long the ball takes from the wall to the seats on a typical `DBG.shot='hr'` ball (so how much of the 5.2 s has no ball) was not measured.
- Whether the visitors' homers (the pitching half, `flight.pd`) can go aerial: their flights are built elsewhere (lines 2001 to 2019) and never set `flight.aerial`, so it looks like no, but that path was not traced end to end.
- Where the DISTANCE row and the landing number actually sit on screen in each shot, and whether the landing number is on screen at all from each camera (it hides when its spot is off screen).
- The fallback picture for K 2 with no rocket pad was not seen.
