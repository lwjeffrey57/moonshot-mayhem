# Mocap reference footage: the standard for how animations should look

Owner, 16 Dec: the raw iPhone footage of the owner (a real ballplayer) filming each mocap take is **the standard for how animations look in the game**. Every motion job (Fable 1, Fable 2, Astra) compares the game against the matching clip before calling it done.

## How to "watch" a clip (no lane can play video; pull frames)
1. Get the .mov onto the Mac (owner's Google Drive folder "Moonshot Mayhem"; ask the master or the owner if it isn't synced locally).
2. `ffmpeg -i in.mov -vf "fps=10,scale=360:-1,tile=8x3" -frames:v 1 strip.jpg` for an overview strip; `-ss <t> -t 1 -vf fps=30` around the key moment (catch, plant, release) for detail.
3. Mark the key frames (first contact, glove closed, plant, release, follow-through) with timestamps.
4. Post the **reference strip next to the game strip at the same moments and timing**; say how close it is and what's missing (CLAUDE.md "The target is the bar").

## The clips (Drive, folder "Moonshot Mayhem", filmed 1-2 Dec) and what they're the target for
| Clip | Target for |
|---|---|
| catching 9 quadrants.mov (source of the 8 receiving takes) | R152 catcher receiving: pocket, squeeze, give, corner stick, smooth catch-to-set |
| righty pitcher stretch come set and deliver normal.mov | R149 mocap pitching pilot (k_p_stretch) |
| righty of camped under fly ball and throw animation no crowhop.mov; righty cf camped under flyball crowhop and throw .mov | R117 camped catches + throw |
| cf picking up dead ball at cf wall turning and throwing it in.mov; of playing carom of the wall and throwing it in.mov | R116 wall pickup, carom, crow hop |
| righty cf charging grounder crowhop and throw.mov; outfielder casual shuffle and throw in.mov | outfield throw-ins, F8 one-line throws |
| ss fielding groundball and flip to 2b for DP.mov; 2b turning dp.mov; 3b field gb sidearm throw to 2b for dp.mov; ss charging grounder shuffle and throw.mov | R51 double play, infield throws |
| catch and tag at 2b throw from catcher on steal.mov; catcher throw to 2b.mov; catcher throw to 3b.mov; catcher transfer and throw to third on steal.mov | steals, tags (R114/R115) |
| pitcher covering first.mov; pitcher fielding gb and throwing to second.mov; surprised snag comebacker.mov | pitcher fielding, R142 comebacker |
| lefty massive swing and miss and stumble.mov; lefty take pitch and reset in box.mov | R81 big swing-and-miss, batter takes |
| umpire normal out call.mov; umpire excited out call.mov; umpire safe call.mov | R99 umpire calls |
| juice swing over drive swing no doubter swing fx.mov (22 Nov) | Juice/OD swing effects |
