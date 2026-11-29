# Accessibility settings (design; nothing here is built yet)

The owner asked for accessibility settings in the app (29 Nov). This is the list to build from, in order of how many players each helps. Rule for all of it: a setting changes how the game is shown or controlled, never who wins; anything that changes the rules (timing help) is marked so it can be kept off leaderboards later.

## Already in the prototype

Sound level and mute, organ on/off, vibration on/off, aim sensitivity, difficulty tiers, the choice of ring marker and whether the bat rings show, walk-ups on/off ("show me less"), and reduced motion when the device asks for it (`REDUCE`).

## To add

1. **Color.** CONTACT is green and POWER is red; the zone's rings are green and red; the timing bar and the release ring use the same pair. Red-green is the most common color blindness. A color-blind mode swaps to a safe pair (blue and orange) everywhere at once, and nothing may rely on color alone: every state also has a shape, a word or a position (the release ring's grade is also written; the bar's bands also differ in width).
2. **Flashes and shake.** One "reduce flashing and shake" switch: the contact flash, the white-blue Overdrive switch-on, fireworks, the screen shake, the camera kick, the heartbeat pulse and the speed lines are all toned down or off. Covers comfort and photosensitivity. The device's own reduce-motion setting turns it on by default.
3. **Controls.** A left-handed layout (stick and buttons mirrored); button size (normal, large); stick size and dead zone; hold-free options wherever the game asks for a hold or a mash (the events' mash becomes a single timed press).
4. **Timing help.** Separate from difficulty: slower pitches or a wider timing window for players with slower reactions, off by default, shown with a small mark on the score bug, and excluded from any future leaderboard or ranked mode.
5. **Reading.** Text size (normal, large) for cards, tips and menus; high-contrast outlines on calls; no information only in small type.
6. **Hearing.** Captions for the umpire's calls and for sound-only cues (the crack that says it is gone, the heartbeat), and a vibration for each of those cues; a mono switch.
7. **Vibration strength.** Full, light, off (the port already has these), per the owner's haptics tuning.
8. **Screen readers.** VoiceOver labels on every menu button and card; gameplay itself is not expected to be playable by screen reader.
9. **Pace.** A setting that lengthens the time the calls and read-outs stay up, for players who need longer to read them (the default stays quick: pace of play is a design rule).

## Notes for the store

Apple's product page lets an app declare which accessibility features it supports. Decide early which of the above ship at launch so the page is accurate. Kids will play: none of these settings collects anything.
