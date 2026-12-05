# Unity catch-up: what the web build still does better (owner, 5 Dec)

The owner: "We're very close to being better than the web game as is. Just a few things the web game does better, namely presentation on special OD homers."

Who runs this: one Unity chat, started by the web-build chat once every chat in the editor queue has finished and the owner's weekly usage is under 80%. Join the editor queue like everyone else. Stop cleanly (finish the step, tests green, commit) the moment the web-build chat passes on the 80% word.

## Order of work

1. **The special Overdrive homer shows, first and most.** Put the web build and the Unity build side by side on every Overdrive show and close every gap in what the player sees and hears, beat by beat. Sources, in this order:
   - `PORT_SPEC_SHOW.md` (everything that happens on a home run, in order)
   - review 306 (the bat shot before each show: IN ORBIT, NEXT STOP: EARTH and the rest)
   - review 310 (the blue calls, two checks), review 287 and `port/OVERDRIVE_CALL_STYLE.md`, review 264 (the glow sprite on blue fire)
   - review 229 (the Overdrive Showdown beat by beat)
   - In `index.html` (read-only reference; search it the way `port/LOOK_IT_UP_YOURSELF.md` says): the admire camera, the hold, the orb waiting for the hold, the hard cut, the `odhr` call class.
   Known web flaws NOT to copy: OUTTA HERE! and the horn landing mid-show (D7); the halo board running its orbit program in the dark; the bat shot being inconsistent. Do these the way the specs say, not the way the web build slips.
2. **Then anything else not ported or not ported right.** Go through `UNITY_REVIEW_INDEX.md` from the top and `UNITY_FIRST.md` (where Unity is already ahead: skip those). List each gap in `Logs/` first, biggest player-facing gap first, then fix them one committed step at a time.

## Rules

- Launch build first: nothing here may break it, the hitting feel, or the tests.
- Every throw follows one line to the target (CLAUDE.md design rules).
- No phone installs while the owner is away: test on the Mac and label it "Mac, not the phone".
- Questions go on `UNITY_QUESTIONS.md` as usual. Report each finished step to the web-build chat with send_message.

## Added 5 Dec (owner)
- **The Overdrive blue flame** on the timing bar and the ball does not match the web build yet; it must look at least as good.
- **Moon hops** don't work properly in Unity (owner, 5 Dec). Match the web rule (review 339), then add the defensive side.
