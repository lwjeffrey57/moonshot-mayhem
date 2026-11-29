# Animations to capture

A running list of the motion-capture clips the game still needs. The owner captures these himself and drops them in the Drive; the web session converts them into the clip file. Both builds use the same clips. Latest additions on top.

## How to capture so they drop in cleanly

- Start and end each clip in the same fielder's ready stance, so clips chain without a jump.
- **Every throw: the shoulders are turned to the target before the ball is let go, and it is thrown at a real target** (hard rule, 29 Nov: a shown throw always has the shoulders lined up with where the throw goes on screen).
- Capture right-handed. Left-handers are mirrored.
- One action per clip where possible; say in the file name what it is and, for throws, where the target was (straight ahead, to the left, to the right).

## The owner's list (29 Nov)

1. **Outfielder charging a ground ball:** charge, field it, crow hop and throw.
2. **Infielder fielding a ground ball:** field it, shuffle and throw.
3. **Catcher on a steal:** transfer and throw to second; transfer and throw to third (two clips).
4. **Outfielder under a fly ball with a throw to make:** get under it, catch, crow hop and throw to a base or the plate.

## Also needed (from playtesting and the port, 28 to 29 Nov)

5. **Camped-under catch, no throw:** arrives early, sets his feet, looks up, glove up and waiting, takes it standing still (routine fly, pop-up). Queue item 17.
6. **Laid-out dive along the ball's line:** body flat in the air, glove arm at full reach, feet trailing; one to the glove side, one to the backhand side. Queue item 8.
7. **Leaping catch:** knees load, feet leave the ground, glove at the top as the ball arrives, lands and holds it up (the high ones a standing reach cannot get). Review item 113.
8. **Short-arm infield throw** and **a flip to the bag** (the pitcher covering first, the feed to second on a double play).
9. **Double-play pivot at second:** take the feed, touch the bag, throw to first.
10. **First baseman's scoop:** a throw in the dirt picked at the bag (the stretch exists: `f_stretch`).
11. **A tag at the bag**, and **a runner sliding in** (feet first; the prototype has `q_slide` only for the events).
12. **A runner's lead off the base** and **a real jog** round the bases (the port uses the fielder's crouch and a slowed run).
13. **A runner called safe** reaction, and an out reaction.
14. **Per-hitter stances and swings with a real two-handed grip**, for the bodies whose hands the bat passes through (queue item 32 will name which).

## Already captured and in `ely_clips.min.json`

Walk-ups (`w_*`), celebrations (`c_*`, `p_*`), the hitter's swing, miss and stances (`hit`, `strike`, `idle2`, `st_*`), the standing catch (`catch`), the first baseman's stretch (`f_stretch`), the jump catch (`f_jumpcatch`), the bare-hand charge (`f_barehand`), the turn and run back (`f_turn180`), dives (`x_dive`, `x_dive2`), the throw (`throw`, `throw_cap`), the brawl (`b_*`), slides and take-outs for events (`q_*`).
