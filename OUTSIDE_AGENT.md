# Brief for an outside coding agent (not Claude) on Moonshot Mayhem

You are helping while the main team (Claude chats) is paused until Wed 16 Dec, 6 am Eastern. The owner is a former ballplayer, not a developer: plain words, short honest reports, say what you checked and what you did not.

## Your one job: the hidden BULLPEN prototype
A standalone test scene in the Unity project where the owner can pitch with no batter and feel the new input:
- LEFT THUMB places the target: a floating stick that appears wherever the left thumb lands on the left half of the screen. Smooth and steady. NO wobble.
- RIGHT THUMB picks the pitch from a clear row (regular pitches plus 3-4 Juice pitches, all as easy to pick), then HOLDS PITCH: a ring closes on the target; RELEASE when it is tightest. How far off the release was = how far the pitch misses the target. Aiming at a corner shrinks the sweet spot.
- The ring's speed, size and timing change with pitch type, count, fatigue and the pitcher's control rating, so no rhythm can be memorized. Difficulty sets how forgiving it is.
- Haptics synced to the hold and the release. The UI must look good and feel engaging.
- A 2-seamer among the pitches. One ball-flight model (the same one the CPU uses).
- Toggle: with or without a batter standing in.
Full background: `PITCHING_PLAN.md` (P1-P10). The goal: pitching is fun on its own, with no batter.

## Hard rules (break one and the work gets thrown out)
1. Work ONLY on a new branch named `outside/bullpen-proto` in the Unity repo. Never push to `main`. Never merge, rebase or force-push anything.
2. New files only, in `Assets/Game/Prototype/Bullpen/` (scene, scripts, UI). Do NOT edit existing game files. If you think you must, write the change you want in the notes file below and stop.
3. Do not touch the Unity editor or Library the Foreman uses, `ProjectSettings/`, packages, build settings, or other people's branches. No full project copies (disk is tight).
4. Never delete anything. Never put a key, token or password in a file.
5. No new paid packages or SDKs.
6. Original work only.

## Using the Unity editor (allowed, owner 13 Dec, only while no Claude lane uses it)
- NEVER open or switch the Foreman's project folder (the main checkout the Claude lanes build from). Do not `git checkout` another branch in it: that changes the Foreman's files.
- Make your OWN copy with `git worktree add <new folder outside the main checkout> outside/bullpen-proto` and open THAT folder in Unity. Its Library folder will take a few GB: check free disk first (stop and tell the owner if under 15 GB free).
- One editor per project folder. Don't run a full build or the full test suite; play the scene in the editor.
- Before Wed 16 Dec, 6 am Eastern: commit and push your branch, quit your Unity editor, and tell the owner the folder path so the team can clear it after review (don't delete it yourself).

## How to talk to the team
Write everything to `Assets/Game/Prototype/Bullpen/NOTES.md` on your branch:
- WHAT I BUILT (files, how to open the scene, what to tap)
- WHAT I CHECKED vs WHAT I DID NOT (compiled? played in the editor? on a phone?)
- QUESTIONS (numbered). The master Claude answers them on Wednesday.
- CHANGES I WANTED TO EXISTING FILES (described, not made)

On Wednesday a Claude lane reviews the branch and brings over what's good, through the normal proof step. Nothing reaches the owner's phone without it.
