# Getting the most out of Unity (6 Dec)

The owner asked how far we can push Unity on a phone now that the port has nearly passed the web build. The project is on Unity 6 with URP (the mobile renderer) and has Cinemachine installed. Nothing here is checked against the Unity code yet; each lane confirms before building.

## What's realistic on a recent iPhone
- **60 frames a second steady**, and 120 on iPhones with ProMotion screens for menus and maybe play, with a 30 floor on older phones. Quality tiers by device (high, medium, low) chosen automatically.
- **Console-style look, PS3 to early PS4 era**, in a small park with a few players on screen. Not open worlds, but a ballpark is exactly the kind of scene phones do well.

## The big levers, most value first
1. **Lighting done properly.** Baked lighting for the park, light probes so players pick up the park's light, reflection probes so armor, helmets and bats shine. This is very likely why Razor looks best: his armor catches reflections. Done well, every Tripo model gets close to Razor (pre-launch item 10).
2. **Materials.** Real metal, rubber, leather and cloth settings on every model; normal maps for detail without extra weight.
3. **Post-processing.** Bloom on the lights and the fire, color grading so the park has one mood, a light vignette; depth of field and motion blur only in replays and slow motion.
4. **Cameras with Cinemachine.** Smooth tracked shots, dolly moves, the right shake on contact, clean blends between shots. This is the backbone for the homer camera variety (items 4, 45).
5. **Animation tools.** Animation Rigging for hands locked on the bat and glove and feet planted on the ground (items 1, 32, 34); blend trees so moves flow into each other instead of snapping; root motion for fielders' routes (item 27).
6. **Effects.** Shader-based fire that actually burns for the Juice and Overdrive bats and the swing trail (items 2, 3); heat shimmer; sparks, debris and dust that react to the park.
7. **The crowd.** Thousands of animated fans drawn cheaply (GPU instancing), reacting to the moment: standing, waving, the wave on the halo board's cue.
8. **Replays and sharing.** Record the last play so it can be replayed in slow motion from new angles, shown on the scoreboard, and saved or shared as a clip in one tap. The biggest single lever for social.
9. **Audio.** Positional sound in the park, a crowd that swells and dies with the moment, layered contact sounds.
10. **Feel.** Core Haptics (item 46), and input read every frame with no lag.

## Ideas not on any list yet
- **One-tap clip sharing** after a moonshot, with the game's name on the clip (for social growth).
- **Photo mode** in replays: pause, move the camera, save the shot.
- **Weather and time of day**: day games, night games, a dusk game with the sky changing, rain delays as flavor only.
- **A living park between pitches**: vendors, a mascot on the dugout, fireworks testing in the distance.
- **Player faces and emotion** in close-ups: a grin, a stare-down, a wince.

## The guardrails
- Every addition goes through the performance check on every build (item 49) and the older-iPhone tiers (item 35).
- Launch first: items already on the list come before new ideas.
