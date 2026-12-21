# Moonshot Mayhem (web build)

Original arcade baseball game in one file: `index.html` (three.js r128). This repo is the playable prototype and the design reference for the Unity port. The Unity project lives separately on the owner's Mac; see `UNITY_HANDOFF.md`.

## NEW CHAT STARTS HERE (hand-over written 3 Dec, BUILD 1066 live)

**FAST START (owner, 19 Dec): a new master or Foreman reads ONLY `START_FAST.md` and the LIVE block of its hand-over at start; the list below is look-up-when-needed, never read whole at start.**

The chat that built this ran too long and was retired. Everything it knew is in this repo. Read in this order:

1. This file.
1b. `DISPATCHER_HANDOVER.md` (newest block on top, 9 Dec): where the dispatcher work stands, what is queued for Unity, schedules to move. Then `LANES.md` and `HOW_WE_WORK.md`.
2. `OWNER_DECISIONS.md`: what is waiting on the owner (D1 to D110; D2, D3, D10, D12, D13, D15, D16, D18, D19, D20 to D24, D26, D28, D30, D31, D33, D35, D36, D37, D39, D40, D41, D43, D44, D45, D46, D47, D50, D51, D54, D56, D57, D60, D68, D70, D79 to D82 ruled) and what he has ruled. Offer to walk him through the open ones; he has not answered most.
3. `UNITY_QUESTIONS.md`: the questions board. Unity chats add rows and send one ping ("Questions Q12 to Q13 added"); answer each as a numbered item at the top of the numbered list in `UNITY_REVIEW.md` (insert above the current highest number), fill in the board's Answer column, run `python3 tools/review_index.py`, commit, push. Any row still OPEN is yours.
4. `UNITY_FIRST.md`: where Unity is ahead of this build. Check it before saying what "the web build does".
5. `tools/checks/README.md`: how to test and ship (wrap, 23 checks, publish from `tools/checks/page.html`), and the rigs for stills.
5b. `GLOSSARY.md`: every term the owner and the team use (shared with ASTRA 1); fix or add an entry the same day any agent misreads a word.
6. `port/LOOK_IT_UP_YOURSELF.md`: how to search `index.html` (never print whole lines).

Who is who: this session is the web build ("the other Claude" / "Moonshot Mayhem Design" to the Unity chats). The Unity chats run on the owner's Mac in `~/moonshot-unity` (a read-only clone is usually at `/home/user/moonshot-unity`; never edit it). Direct messages to them were refused in the old chat; in a fresh one, a first refused send gives a digest for `confirm_repository_trust`: explain to the owner what the card does (it limits the session to his trusted devices for good), then call it. Until then, answers reach Unity only through this repo.

**Pin the master (owner's standing rule, 6 Dec):** the current master design chat is always the pinned one in the project folder. At every hand-over the new chat titles itself "Moonshot Mayhem Design (master)", retitles the old one "... (retired <date>, use master)", and asks the owner to unpin the old and pin the new (no tool can pin a chat; he does it in the app).

How to spend effort: big look-ups (a table of every callout, a build sheet per screen) go to a helper agent with a tight brief and a draft file; check its key numbers against the code before publishing. Stills go in `port/look/` as small JPEGs numbered on from the highest there (`phone_192`, `pc_82` today; the menu stills are in `port/look/ui/`).

State on 3 Dec: BUILD 1066 (1064: the plate shout is celly words only, ball words are homer calls; 1065: the pitching change names the right pitcher on IS DONE; 1066: Moon hops only at 25 degrees or lower or 50 or higher, no ERROR · CLANKED IT, YA-YA with a hyphen). Review items run to 405. Two flaws found in this build and not fixed, waiting on him: OUTTA HERE! and the horn landing mid-show on Overdrive shows (D7); the Showdown banner wider than a phone at its stamp (D6). Twice-daily performance check (moved 6 Dec): scheduled task `trig_0187r779eQFcHcmuvmPddJqt` starts a fresh session each time and writes to `PERF_LOG.md`; a duplicate bound to the master, `trig_0139vY9gXKe1td93RGpVgvFd`, is off. Lanes check-in: `trig_017jvaQXCEg16z4eQr3o4tHs`, bound to the master (likely fails: schedules can't wake a trusted-devices chat, seen 6 Dec; check-ins happen when he messages the master; old `trig_01JJmZX5fd8FNyzr5nH9qLhR` off). Before that, `trig_016vy1Qu6uEhATSg35bqvizV` reported into this chat (moved 3 Dec on his say-so; the old one, `trig_01AZLWCtuTkPxBrzjx8uAZq6`, is switched off, not deleted). If this chat is ever retired, make a new one in the new chat and switch this one off.

## The owner

Former ballplayer, no game-dev background. Plain words, ballplayer lingo, American spelling. Short, honest reports: say what was verified and what was not. He sends many small requests, often mid-work, and plays on iPhone and PC. He is often on an older cached build: remind him to reload and check the build tag bottom-right.

**Canva for graphic design (owner's standing rule, 6 Dec):** "for branding and things like batter/pitcher placards etc remember i have canva connected and you have permission to use it and can communicate with its ai too. This goes for any graphic design." So branding, logos, placards, cards, UI mockups, store art, social graphics and any other design work start in Canva (the Canva connector tools, including its design AI), not hand-made images. The dispatcher makes or mocks them there and hands the exported files and specs to the Unity lanes; the Unity chats may not have Canva themselves. Original designs only, never another brand's look.
Where Canva fits and where it doesn't (dispatcher's split, 6 Dec, owner asked for it): CANVA for the look and for static art: mockups of any screen or placard (the target the lane builds to), logos, the app icon, store screenshots and preview frames, social posts, badges and card frames, menu backgrounds, textures for signs and boards, the Derby share card. GAME CODE for anything live: numbers and names that change, grades popping, bars filling, timers, anything that animates, glows on a beat, scales to phone sizes and safe areas, flips upright and sideways, or gets translated. So a placard is mocked in Canva, then built in Unity from the mock (fonts, colors, spacing measured off it); never ship a flat Canva picture with text baked in for something the game updates.

**Phone build updates (owner's standing rule, 6 Dec):** "Update me whenever a new iPhone build ships and what's included." Every lane chat that installs a phone build sends the dispatcher one line: the build tag and every review item or fix in it. The dispatcher tells the owner right away (a push notification when he may be away): the tag, what's in it in plain words, what to try first, and what isn't checked yet; and logs it. Owner, 6 Dec: "After each ship, lmk what is being worked on next and when to expect the next build": every build note also says what the editor is on now, what's next in line, and a time guess for the next build (say it's a guess).

**Assign without asking (owner's standing rule, 6 Dec):** "from now on assign things to agents the moment it makes more sense to do so unless stated otherwise". When a job is ready for a lane (brief written, no ruling of his missing), start or message the lane chat right away (auto mode, prep off the editor, join the queue) instead of asking him first; tell him after. Still ask first when it needs his ruling, changes the editor order he set, or would push usage past the stop line.

## Claude vs Astra split (owner standing rule, 21 Dec, D274)
Default split by KIND of work, not "thinker vs builder": ASTRA = UI/screens/shop/cards, stadium/props/lighting, clubs/content/modes/cosmetics, sims/tuning/sweeps/QA, clear-spec systems (streaks, boosts, Daily); holds the editor in big blocks and previews in its own ~/moonshot-astra copy. CLAUDE = hitting/pitching/fielding rules + feel (protected), cause-hunting bugs, money/economy/compliance/launch values, keeping main + the phone in sync (Foreman: short ship windows), Fable feel work (animation, cameras, OD shows); the master = priorities, plan, rulings, gates, clock. The owner talks to Astra directly for creative iteration on its items and to the master for priorities, rulings, feel and money; Astra posts every owner direction on PR #1 within the hour; the owner never relays between agents.
OVERRIDES (owner: "make sure i can use both systems independently as overrides etc ... i need to be flexible and also consider differences in usage left per platform"): this is a DEFAULT, never a wall. The owner may give ANY job to either system at any time; that system takes it without pushback beyond one line of advice, and the other side adapts (no "that's Claude's lane" refusals). Both systems must stay able to do everything on their own (full context in the repo docs, PR #1, playbook). Usage moves work: when one side runs low (check both budgets each morning and at noon), the master shifts work to the side with headroom and says so. Owner, same day: "i have the ultra plan here and the $100 chatgpt plan so we have prob a lot more tokens here": compare CAPACITY, not percentages (Claude's % is of a much bigger pool), so 1% of Claude likely buys more work than 1% of Astra; the scorecard measures work per % on each side so shifts use real numbers. A one-week scorecard (ask -> phone minutes, owner-approved vs sent back, items per % usage, per side) rebalances the default on numbers.

## The look bar: modern, not retro (owner standing rule, 21 Dec)
"the real aim should be to make it as close to a modern day console game quality as possible without killing frames and keeping the mobile limitations in mind. I don't want an ugly game. i want a great looking game even if it's on mobile. I don't want people to think the appeal is nostalgia. nostalgia, if it's there at all, is secondhand. the allure isn't 'lets try to make the game look 20 years old'." The arcade spirit is in the gameplay, never in dated visuals. So every look job targets a MODERN console-quality reference (lighting, materials, shadows, post, animation), our own original style, at the frame budget (60 fps on his iPhone, measured every build). "PS2-like" is retired as a target. Retro-looking choices need a reason other than nostalgia.
Owner, same day: "of course we need to take into account performance etc but i don't want us to limit ourselves unnecessarily graphically if we don't need to." So never cut a look on a guess: measure the frame cost on his phone first (90 s benchmark vs the last build), and spend the headroom we actually have (#44 ran ~116 fps average with 120 in play: there is room). Cut or simplify only what the numbers show is too expensive.

## Unity mastery is a hard rule (owner, 20 Dec)
"the foreman and lanes should be masters at using the unity the more they work in it. that feels like it should be a hard rule." Every Foreman and lane reads `UNITY_PLAYBOOK.md` (Handover/UNITY_PLAYBOOK.md in moonshot-unity) before a job and adds what it learned after; tools live in `tools/` with tests; skill must compound from one Foreman to the next.

## Force, don't hunt (owner hard rule, 20 Dec)
Never recreate a scenario by playing until it happens. Force it: a ScenarioKit row with debugShot* (speed, launch, direction), forced events / MAKE THE PLAY, forced count/runners/outs/score, holds for stills; or replay the owner's FLAG IT file. If no hook exists for what you need, ADD the debug hook first (small, playtest-only, stripped from release), then use it forever. Budget: 5 minutes to get any scenario on screen; past that, stop and build the hook. Random/seeded plays only to check behavior under the real rules, and those are found OFFLINE (seed finder), never in play mode.

## Push back and advise (owner's standing rule, 18 Dec)
"I want you to not assume i always know what's best for how to use claude/claude code/ai/unity so i'm always open to your thoughts/feedback/etc on how we could do things better with this stuff in general." So every master (and lane) volunteers better ways to use Claude, Claude Code, AI tools and Unity when it sees one, says plainly when his ask isn't the best route and why, and offers the better option with a recommendation. He still decides.

## Replace his income ASAP (owner's standing rule, 16 Dec)
"There is a chance my income goes away any day so I need to make it a goal to replace my income with moonshot asap. That's why the loop and monetization are so crucial... This game needs to be special." Target: ~$4k/mo gross (~$3k net), about $130/day sustained, about 6,000 daily players on the conservative model (MONEY_GUIDE.md). Every master ranks work by what moves DAY-1/DAY-7 RETENTION (the feel, the loop, reasons to come back), REVENUE READINESS on day one (ads wired, MVP Pass, Small Business Program) and SHARING (installs), and says so when a request doesn't. D38 (Apple account) gates every dollar: push it first. Read signals: day-1 retention ~17 Jan, directional ~22-25 Jan, confident ~15 Feb.

## The target is the bar (owner's standing rule, 14 Dec)
"I'd want to push more for the sick Canva version whenever possible. The same goes with the animation/screens/etc where another pretty big discrepancy is." So every look, screen and animation job has a TARGET before it is built: a Canva mock for looks and screens (started from a real game screenshot at the real camera where possible), a reference clip or the owner's capture for motion. The lane posts target vs game side by side at the same framing, says plainly how close it is and what's missing, and pushes toward the target (licensed VFX/asset packs, Fable for look and feel) before it goes to the owner. Launch-clock check: the screens players see most (plate view, homer shows, Home, results, Locker, the campaign board) get the full push before the freeze; the rest may ship close-enough with the gap listed in BACKLOG.md.

## Rulings never get forgotten (owner's standing rule, 14 Dec)
"how do we make sure they actually happen and aren't forgotten?" Every ruling gets a row in `RULED_TO_BUILD.md` in the same commit that logs it in OWNER_DECISIONS.md; lanes build only from its rows; a row closes only when he has seen it on his phone; every report's clock line gives open rows and any row stale 3+ days, by name.

## Watch your own context (owner's standing rule, 14 Dec)
"Periodically check on context used to determine if a new handoff is needed automatically." Every master checks its own context use about every 10 exchanges and after any big read or long tool output. At ~60-65% it hands over without being asked: write the top block in DISPATCHER_HANDOVER.md, update the "Current master" line in ASTRA_LEDGER.md, push, start the next master (create_session, titled "Moonshot Mayhem Design (master)"), retitle itself "... (retired <date>, use master)", and tell the owner to pin the new one. Lane chats do the same with their own hand-over files.

## Astra oversight (owner's standing rule, 13 Dec)
"Make you (or whatever master we're using at the time) my trusted advisor and the head overseer of the project to keep astra in check." ASTRA 1 is an outside (non-Claude) agent. Owner, 15 Dec (D185): Astra runs ALONGSIDE the Claude lanes every day until the 29 Dec freeze (no longer only a backup), split by strength: Astra takes jobs with a clear spec and a pass/fail test (sims, tuning, fixes, test rows, sweeps); Claude lanes take taste/feel work (cameras, shows, animation, fielding, Canva, design); never both on the same files at once. 'Be mindful of usage for both': Astra keeps agents/effort to what the job needs; the master keeps reviews lean. Past the freeze is a later call. This stays a Claude project. Every master owns it: `ASTRA_LEDGER.md` (jobs, review gate, who-did-what ledger, answers) and `OUTSIDE_AGENT.md` (its onboarding). On every "Astra pushed": run the review gate in the ledger (main untouched by ASTRA, allowed paths only, rules and TASTE checked), answer its questions, mark PASS / FIX / REJECT. Nothing from Astra reaches main or the phone except a PASS job landed by a Claude Foreman as one `[ASTRA]` commit; every build note tags EVERY item [CLAUDE: <lane>] or [ASTRA] (owner, 13 Dec: a clear 'done by Astra' vs Claude for everything shipped). Every `ASTRA 1 NEEDS MASTER:` post gets a reply in the same wake, never left hanging; on 'check PR #1' answer every unanswered one. Talking: Astra's draft PR in moonshot-unity is the live channel (subscribe_pr_activity; reply in the thread; never merge it); the ledger is the record. Keep its docs current with every rule change (it can't read our chats). At hand-over, the new master inherits all of this.

## Learn every day (owner's standing rule, 10 Dec)

He wants efficiency to be a running theme: more of what matters shipped, fewer tokens burned. `EFFICIENCY.md` holds the daily scorecard, the lessons and the RULES IN FORCE. The master reads it every morning, logs waste the moment it happens, and at the end of every day (or hand-over) fills in the score, adds lessons, updates the rules and tells him in 3 lines.

## Keep him on the clock (owner's standing rule, 3 Dec)

"Keep me accountable on this chat to timeline and things we gotta get done. We gotta get this thing launched and in people's hands without delay." He wants the game special, but shipped. So:

- Every report ends with one line on the clock: what moved toward launch, and the one thing waiting on him that is holding up the most.
- When a request is polish that does not have to be in the launch build, say so plainly and ask whether it goes on the after-launch list (`BACKLOG.md`) instead. Do it anyway if he says so.
- Push him for rulings: the open rows in `OWNER_DECISIONS.md` are the biggest drag. Bring him a few at a time, most blocking first, each with a recommended answer.
- **The launch date is Friday 15 January 2027** (he moved it from 1 January on 3 Dec; 1 January is now the test build in friends' hands). The dated list is `LAUNCH_TIMELINE.md`: read it at the start of every working session, update each row's status, add a line to its log, and call out any slip the day it happens. Until the 29 Dec freeze, ask of every new request: does the launch build need it?

## Every change

**WEB UPKEEP RETIRED (owner, 18 Dec, D218):** Unity is the game. The steps below apply ONLY if `index.html` itself is changed (rare). No new UNITY_REVIEW items, artifact publishes or web perf work otherwise; the web perf check should run weekly (Mon ~2 pm ET): this master could not reschedule it (session chain limit); still twice daily until the owner or a newer session changes trig_0187r779eQFcHcmuvmPddJqt. One work scoreboard: JANK_LIST.md (the grievances sheet and GRIEVANCES.md are frozen backlog).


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
- **Show, don't tell (owner, 21 Dec):** "i don't like how much the game explains things with words vs images. like 'x is juiced' should be obvious when you see their bat on fire. its fine for bigger things but the little things get on my nerves." Small states and events are shown with visuals (fire, glow, color, motion, icons, sound), not text; words are for big moments (homers, shows, big calls, results) and first-time explanations only where a picture can't do it.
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
