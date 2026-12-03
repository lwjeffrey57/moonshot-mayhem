# Moonshot Mayhem (web build)

Original arcade baseball game in one file: `index.html` (three.js r128). This repo is the playable prototype and the design reference for the Unity port. The Unity project lives separately on the owner's Mac; see `UNITY_HANDOFF.md`.

## The owner

Former ballplayer, no game-dev background. Plain words, ballplayer lingo, American spelling. Short, honest reports: say what was verified and what was not. He sends many small requests, often mid-work, and plays on iPhone and PC. He is often on an older cached build: remind him to reload and check the build tag bottom-right.

## Every change

1. Edit `index.html` only with exact, count-checked replacements. Do not break anything; do not disturb the hitting feel.
2. Bump `BUILD n` in the `#bld` tag.
3. Syntax-check the main script (`node --check`) and run the regression checks before shipping.
4. Commit and push to `main`.
5. Publish to the same artifact: https://claude.ai/artifact/W9JdkjsPVHRpAd5bLwbHHJ
6. **Always pass it on to the Unity chat without being asked** (owner's standing instruction, 28 Nov): every fix or rule change made here gets a numbered item at the top of `UNITY_REVIEW.md` (what changed, why, where in the code), pushed with the build. He should never have to say "make sure the other Claude knows".
6b. **Shared files with the Unity chats (owner, 3 Dec):** answer their questions as review items, fill in the Answer column on `UNITY_QUESTIONS.md`, rebuild `UNITY_REVIEW_INDEX.md` (`python3 tools/review_index.py`) after every new item, and keep `OWNER_DECISIONS.md` current: every new question for him goes under OPEN, every ruling moves to DECIDED with the date. Check `UNITY_FIRST.md` before answering what the web build does: the owner sometimes builds in Unity first, and where Unity is ahead this build is not the source of truth.
7. Report briefly. For each request, also say whether it belongs here (rules, numbers, feedback) or should wait for Unity (animation polish, screens, saves, networking).

## Design rules

- Mobile first (iPhone), PC too.
- Pace of play: everything skippable quickly, no dead waits.
- Text and callouts never cover players or controls.
- A player who wins an event must never get the wrong result or the wrong call.
- Avoid "I've seen everything": variety in ball paths, cameras, callouts.
- Ball size and look stay consistent across views.
- **Every throw follows one line to the target: feet (stride), shoulders, the ball's flight, the target** (owner, 1 Dec: extremely important). Measure it for any new or changed throw; never ship a thrower facing one way while the ball goes another. The one exception (owner, 2 Dec): the shortstop's drop-step flip to second on a double play, where the feet and shoulders need not point at second, but the hand's motion and the ball still go on a clear line to the bag.

## Never

- Never write any API key into a file, commit or artifact. A Tripo key was once pasted in chat and must not appear anywhere.
- The owner's email is private; never send it to an outside service.
- Ask before deleting or anything hard to undo.

## The owner's to-do doc

Everything only the owner can give (playtests, decisions, animations to capture, lore questions, assets, outside tasks) lives in one Google Doc in his Drive folder "Moonshot Mayhem": https://docs.google.com/document/d/1sVYLGSrP0afvjmgVqjqjRjlBIWeqZB0M1O4iomHeo_E/edit ("Moonshot Mayhem: What I Need From You", made 1 Dec; he asked for Google Drive). Keep it current: when a new ask for him comes up, add it there; when he answers one, tick it. The Drive connector can create files but not edit them; editing in place needs the Google Docs connector turned on. An earlier copy is a Claude doc (https://claude.ai/artifact/RAVakmpPaFxsXaCaBntUL2); the Google Doc is the one he uses.

## Performance reports

Players' builds post reports to the artifact database, collection `perf`. A scheduled task checks them twice a day (about 2 am and 2 pm Eastern; cut back from every four hours on 30 Nov to save usage): summarize what is new, keep the newest 40 when it grows past 60, and only make low-risk fixes unattended.

## Known limits

- iPhone shows a steady share of slow frames from browser frame pacing; not fixable in this build.
- Stitched animations here are placeholders; real polish happens in Unity.
