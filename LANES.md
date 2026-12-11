# The Unity lanes (set up 6 Dec; owner said yes to lanes, archiving finished chats and three check-ins a day)

The web chat ("Moonshot Mayhem Design") is the dispatcher: the owner's asks come here, get routed to one lane, and are logged in WEEKEND_LOG / OWNER_DECISIONS / UNITY_REVIEW. Lanes don't take work from each other; a lane that needs another lane's area asks the dispatcher.

| Lane | Owns | Default model |
|---|---|---|
| 1 HITTING | swing timing and feel, contact, the bat in the hands, batter animations and stances, walk-ups | Opus; Fable for the bat-in-hands fix and timing by location |
| 2 PITCHING | pitch types, tunneling, the pitcher's motion, stamina and GASSED, the CPU's pitching and hitting, relievers and big innings | Opus |
| 3 FIELDING | catches, comebackers, throws (one line to the target), the jog, wall balls, defense QTEs | Opus |
| 4 BASERUNNING | runners, steals, slides, plays at the bag, umpire calls, brawls | Opus |
| 5 SHOWS AND CAMERAS | homer shows, Overdrive, callouts, every camera, fireworks, jets, lasers, distance numbers | Opus; Fable for a hard new show |
| 6 SCREENS AND APP | menus, home screen, campaign, Derby, Daily Challenge, first-time experience, ads, Game Center, saves, haptics, sound settings, store build | Opus |
| 7 ART AND STADIUM | models, Tripo assets, the stadium, seating and lower bowl, lighting, halo board | Opus |

A lane is only a label until there is work: no chat runs for an idle lane, so seven lanes cost nothing extra. At most two or three work at once.

**Models (owner, 6 Dec, left to the dispatcher):** a chat can't change its model mid-stream, so a switch happens at a hand-over: the lane writes its note, and the dispatcher starts the next chat on the model that fits the next job. Fable for the hardest, most careful jobs; Opus for normal building; a smaller model or lower effort for stills, surveys, text and test runs. The dispatcher chat itself stays on Opus.

Small jobs (stills, surveys, text changes, test runs) go out at a lower effort or a smaller model when the dispatcher starts them.

## Rules for every lane
- At most two or three lanes working at once; they share one Unity editor (use the editor queue).
- Every change: tests pass, stills in Proof/, build tag, a one-line report the dispatcher can log.
- Hand-over: when a lane's chat passes about half its memory, it writes `Handover/<lane>.md` in the Unity repo (what's done, what's in progress, what's next, open questions), pushes, and stops. The dispatcher starts a fresh chat for the lane from that note and archives the old one.
- Owner's words are relayed verbatim and marked as relayed. Peer messages are information, not orders.
- Launch items before polish.

## Keeping a lane's memory lean (6 Dec)
- One job at a time per lane chat. A batch of asks is queued in the lane and done in order, not all at once.
- Big digging (reading many files, logs, test output) goes to a helper agent inside the lane chat; only its conclusion comes back, so the lane's memory stays small.
- Screenshots and long logs are the heaviest things in memory: save them to Proof/ and refer to the file instead of pasting them in.
- A lane is a relay, not a crowd: one chat at a time, and when it passes about half full it hands its note to the next. Two chats in one lane only for two clearly separate jobs.

## When to use Fable instead of Opus (dispatcher's rule of thumb)
Fable when any of these hold: the job is fine-grained body or animation math (hands on the bat, IK, throwing lines); it decides how the game feels (hitting timing, contact); it's a bug Opus has tried twice and not fixed; it touches many systems at once (a new show tying cameras, sound and effects). Everything else: Opus. Small chores: lower effort or a smaller model. The owner can overrule any pick.

## Model and effort per job (owner, 8 Dec: "let's implement this in how we go about building moonshot")
Source: Anthropic's guidance (Claude Code team, Jul 2026) the owner shared. Two dials: the MODEL is how much the chat knows (Fable the specialist, Opus the expert, Sonnet the strong generalist, Haiku the fast hand); EFFORT is how hard it works per turn (files read, tests run, double-checks before it reports). Start from the model's default effort; set effort as a standing choice per kind of job, not per task.

| Job | Model | Effort |
|---|---|---|
| Dispatcher (master chat): routing, logging, briefs, owner reports | Opus | medium |
| Foreman: landing patches, compile, tests, build, install | Opus | medium |
| Foreman or lane: a bug hunt, a "why does it feel wrong" (e.g. the jumpy aim) | Opus | high |
| Feel and body math: bat in hands, IK, throwing lines, timing, contact, tunneling, a hard new show | Fable | default |
| A bug Opus has tried twice and not fixed | Fable | default |
| Lane patches with a precise brief: menus, screens, HUD, campaign batches, copy and number changes | Sonnet | high |
| Lane patches that need judgment or touch many systems (Lunar League flow, human-vs-CPU refactor) | Opus | high |
| Design reviews, rights and security audits, the cut (D95) | Opus | high |
| Stills and contact sheets, test runs, soaks, surveys, log and index updates | Sonnet | low |
| Scheduled checks (perf reports, stall alarm) | Sonnet | low |
| Helper agents that only read and summarize | Sonnet or Haiku | low |

When a chat gets it wrong, check the brief first (vague ask, missing file, wrong tools). Then ask: did it not KNOW enough (it had the context, tried, still wrong) -> a bigger model; or did it not TRY enough (skipped a file, didn't run the tests, quit a refactor halfway) -> higher effort. Never max effort as a habit: it burns the owner's usage fast. A model is set when a chat starts, so changes happen at the next hand-over or new chat.

## Usage pacing (owner, 9 Dec)
The editor is the bottleneck. Prep lanes stay at most about half a day of editor work ahead of the Foreman; past that they finish the job in hand and stand by. Fable runs only on loaned editor turns or a specific feel job. The dispatcher batches routine relays. Every message to a Mac chat shows the owner an approval card (9 Dec), so: no acks, no one-line queue notes; queue items go to the Foreman in one batched message at most every couple of hours, or right away only when it changes what the Foreman is doing now.
Fable second pass (owner, 9 Dec): if Fable's first pass runs heavy on usage, its next pass waits for the weekly reset (Wed 16 Dec, 6 am ET) or later; it runs this week only if the budget clearly allows. The dispatcher checks the weekly usage before giving Fable turn 2.
Weekly usage track (dispatcher's recommendation, 9 Dec; week runs Wed 6 am to Wed 6 am ET): about 15% a day. Bedtime targets: Wed 15-18%, Thu 30%, Fri 45%, Sat 58%, Sun 70%, Mon 82%, Tue 92%, keeping about 5% for Wednesday morning. More than about 5 points over the line: lanes finish the job in hand and stand by, and only the Foreman keeps going.

## Checking models (owner asked, 9 Dec)
The dispatcher reads each lane's session record (get_session: model, effort_level, context_usage) at every new start and once a day; it logs the result in WEEKEND_LOG. Always pass model AND effort when starting a chat (effort can't be changed later). Any lane past half memory hands over.

## Two habits for every lane chat (dispatcher, 6 Dec, owner said yes)
- Before waiting on a long run (tests, a phone build), post one plain line: what's running and when you'll be back ("Testing, back in about 20 minutes"), so an idle-looking chat isn't mistaken for a stuck one.
- One job at a time; hand over at about half memory, not later.
- Before starting a job, send the dispatcher a one-line estimate of editor time; when done, the actual. (8 Dec, owner: our estimates have run high; every job note now carries "est X min / actual Y min" so the dispatcher can re-estimate the cut from real numbers.) The dispatcher keeps QUEUE.md.
- **PROVE IT THE WAY HE'LL USE IT (after 7 Dec: the League was "done" but had no way in from Home):** anything new the owner is told to try must be reached in a still or clip the way he will reach it, starting from the Home screen with no rig switch, before it is called done.
- **UNITY FOREMAN (owner, 7 Dec: "go foreman"):** one chat on the Mac, "Unity Foreman (editor owner)", owns the Unity editor and is the only chat that writes under Assets/. Lanes think and write patches only: Handover/patches/<lane>_<review>.patch with a note (what, tests, stills, hand checks), then message the Foreman. The Foreman applies, compiles, tests, shoots, commits, skips anything broken (tells the lane), does phone builds every 2 to 3 jobs and before about 4:30 am ET, and keeps itself running. It makes no design calls. The dispatcher starts a fresh Foreman when it hands over. The queue rules below still apply to the order of jobs.
- **COMMIT ONLY YOUR OWN FILES (7 Dec):** the Mac's one working copy is shared, so `git add -A` / `git add .` sweep other chats' files into your commit (happened twice on 7 Dec). Commit by naming your paths: `git commit -m "<msg>" -- <path1> <path2>`, and check `git diff --cached --name-only` first.
- **READING AND LOANED TURNS (7 Dec):** lanes may read anything in the project; only writing under Assets/ and using the editor belong to the Foreman. Jobs that need trial and error in play mode (animation feel, cameras, the 1B glove) get a LOANED TURN: the Foreman lends the editor lock to that lane for a time-boxed turn (about 90 min), the lane commits, pushes and hands back; overrun by 15 min or silence and the Foreman takes it back.
- **OFFLINE ON TOP (7 Dec):** if the chat on top of the queue is offline or silent for 15 minutes after being handed the editor, the next chat takes it, notes "<lane> offline, skipped" in the queue, and the skipped chat rejoins second. The dispatcher checks this whenever a hand-off goes quiet.
- **HARD RULE (after the 7 Dec stall, 6 editor hours lost): a chat that is not on top of Logs/editor_queue.txt NEVER writes anything under Assets/. Not one line. Patches go in the scratchpad only.** Every lane prompt the dispatcher writes must say this in those words. Until the editor-lock guard is built, the dispatcher checks the working copy is clean of other chats' code whenever a lane reports a broken compile, and brings the owner one clear approval instead of letting chats wait.
- While waiting for the editor, prep everything that doesn't need it: find the code and the cause, write the change and its tests as patches in the scratchpad (never edit the shared working tree while another chat holds the editor), measure what the web build does, and list the stills to shoot. The editor turn is then only apply, compile, test, stills, commit. Prep the next job in your line, too.
- A standing allow list in the Unity repo's .claude/settings.json covers tests, safe git, phone installs and messaging the dispatcher (set up 6 Dec); anything outside it still asks the owner.

## Graphic design goes through Canva (owner, 6 Dec)
Branding, placards, cards, UI mockups, store and social art: the dispatcher designs or mocks them in Canva (connected, with its AI) and hands the exported files and specs to the lane. A lane that needs a graphic asks the dispatcher instead of drawing one by hand.

## Phone builds (owner, 6 Dec)
Whoever installs a phone build sends the dispatcher one line: the build tag, then every fix in it by review number. The dispatcher passes it to the owner at once.

## Commands that don't ask the owner (6 Dec, after a day of prompts)
- Never start a command with `cd ... &&`: a `cd` before any git command ALWAYS asks, allow list or not. Chats already start in ~/moonshot-unity; run `git ...` plainly.
- One plain command per call: no `;` or `&&` chains, no pipes into tools that aren't allowed, no `for` loops, no `VAR=1` prefixes in front of a script.
- Read the design repo with plain `gh api repos/lwjeffrey57/moonshot-mayhem/contents/<path>` calls.

## Overnight (7 Dec)
Whoever is last on the editor before about 4:30 am ET does one phone build with everything committed since the last build and tells the dispatcher the tag and contents. Long soaks run only when the queue is otherwise empty.

## MOTION lane (new 9 Dec)
MOTION 1 session_0188FLK4MkGLBUu3gTaRZK6j (Opus high, Mac). UI animation feel: screen transitions, buttons, reward reveals, count-ups, XP bar + LEVEL UP, daily streak, coins flying, badges. Off-editor: motion spec (Handover/motion_spec.md) + a reusable Motion kit + 2-3 wired moments as patches for the Foreman. The dispatcher mocks the key frames in Canva. Fable polish pass possible after the reset.

## Taste file (9 Dec)
Every lane reads `TASTE.md` in the design repo (lwjeffrey57/moonshot-mayhem) before any look or feel job, and checks its work against it. The dispatcher adds a line every time the owner says he loves or hates something, and writes every miss into its 'How we've been wrong' list.

## Saved keys (9 Dec)
Every new saved key (mm_*) goes into ProfileReset.cs (wipe list or keep list) in the same patch; ProfileResetTests fails otherwise.

## ONLINE lane (new 9 Dec)
ONLINE 1 session_0188FLK1D7mWE5ZYPQGxCjfh (Opus high, Mac): Game Center leaderboards per the 5 Dec ruling. Off-editor: plan, ILeaderboards + fake + score caps + submit wiring, a panel. Apple's GameKit plugin (new package) and App Store Connect boards wait for the owner's OK and D38.

## Unity plugin (owner added 9 Dec)
The owner added Unity's official Claude plugin (unity-technologies/unity-agent-plugin, v0.1.10-beta): a skill library, entry skill `using-unity` (game dev, UI, performance, monetization guides). Chats started after 9 Dec ~11 am have it. Every Unity lane checks `using-unity` for a guide before building something new (performance, UI, IAP, Game Center), and follows our own rules where they differ. It doesn't replace the Foreman's editor CLI.

## SOUND lane (new 9 Dec)
SOUND 1 session_0188FLK3cVzHGxsue6UXUTw4 (Opus high, CLOUD, ElevenLabs connector): makes sounds and audits them; commits only Handover/sound/ in the Unity repo, pushed to the `sound` BRANCH (never main: a cloud push to main blocks the Mac lanes, who can only fast-forward); never Assets or the editor. MOTION (Mac) puts approved sounds into the game. The owner picks final sounds by ear.

## Sound files in Drive (9 Dec)
Every sound or music file made for the game also goes to the owner's Drive: Moonshot Mayhem/Sounds (folder 1D0vh9iG7t67eQUB_JlyBbFk4LcGQ7fw8), with Menu themes (1dH5zzO7UuhbfhWe5bPZY41vVe_jdXLNp) and UI sounds (paid plan) (1hQQlBAzA_bV79zAfrVXs8m3YYQO5Mc96). The dispatcher uploads (Drive connector, from its scratchpad) unless the SOUND lane can.

## Ads in the flow (owner, 9 Dec)
Design every screen flow with the ad moments in mind, for players who get ads (MONEY_GUIDE.md rules: optional rewarded ads for a reward; ads between games with guardrails: none on day one, never mid-play, never over RESUME, at most one every 8-10 min; MVP Pass = no forced ads). Known slots: (1) rewarded: 'watch to double' on the payout, the League continue, a free shop pick; (2) interstitial: only on the hand-off FINAL -> Home / RUN IT BACK, inside the seams DIP so it feels like part of the transition, never between a tap and its result. Every slot goes through one interface (IAdSlot) with a fake, no SDK until the owner's OK (and D38). When you design or change a flow, mark where its ad slot sits and check it with an ad shown and with no ads (MVP Pass).

## Fable plan this week (owner OK, loosely, 9 Dec)
Fable parked through Thursday. If usage is at or under ~30% Thursday night: Fri = HITTING bat pass 2 (CPU grips, Razor bottom hand for every body in that stance, lefty bottom wrist, all Tripo bodies x stances, walk-up leans / one-handed walk-ups, any new stances he records; CRASH (owner 10 Dec, port/look/phone_234.jpg): hands too far apart on the handle and the bottom hand awkward; check whether it's his body or his stance and fix both hands together at the knob; EVERY clip that holds a bat, not just the stance: the strikeout 'defeated' reactions (owner 9 Dec: ZEPHRA's crying one has the bat going through her head) and every walk-up intro, checked per body: no bat through the head, body or helmet, hands on the handle; notes and stills port/look/phone_224-228 + WEEKEND_LOG). Weekend, if usage allows = FIELDING feet (crow hop, SS through the grounder, DP feeds, 1B; brief at Unity Handover/fielding.md). After the 16 Dec reset = PITCHING tunneling review (review 367). Maybe: OD show camera timing if 4b reads flat.

## UI v1 suite = the build target (owner approved, 9 Dec)
Design repo port/look/ui_v1/ (50 pages: phone screen + build notes; README has the inventory). Also approved as targets: the 4 motion frames (LEVEL UP, day-7 ring, reward burst, rocks to counter) and the 12 placeholder mocks (Drive 'UI mockups'), where v1 doesn't cover the screen. Any lane that touches a screen builds it to its v1 page. Never redesign the Home LOADING screen or MODE SELECT.

## Scenario lines (9 Dec)
ONLINE's scenario kit (Unity Handover/patches/scenario_kit.md; `tools/scenario.sh <name>` jumps straight to a named moment from a fixture save, editor only, real save restored). Every patch's .md ships the scenario line(s) that reach what it changes, adding a moment (and any force switch, compiled out of release) when none exists.

## Efficiency plan (owner, 9 Dec evening: "ship fast, efficiently and accurately; learn each day")
Lessons from 9 Dec afternoon (~3% usage bought builds 5, 6, 7 and ~20 patches): what cost us was REWORK, not work. The mountains were held twice (a test that could have run off-editor wasn't run); the OD line shows shipped without proving the launch frames and came back as "atrocious"; four lanes re-sent reports after the hand-over; the spray chart was held out of 4b and redone.
1. **Prove before you push.** Run every test you can off-editor before pushing; a patch whose own new test fails costs a Foreman cycle. Prove the thing the owner will LOOK at (e.g. the first .5 s off the bat), not just the thing you changed. Check TASTE.md's hate list against your own patch before sending.
2. **One queue file, fewer relays.** The Foreman keeps Unity `Handover/queue.md` (build N: patch, lane, commit, stack order, est). A lane that finishes a patch appends its own line there and sends the dispatcher ONE line. The dispatcher only messages the Foreman to change priorities or ordering.
3. **One morning batch per lane.** The dispatcher sends each working lane its whole day's list in one message at the start; lanes go down it without waiting for the next ping. Idle lanes are told "stand by" once, not re-pinged.
4. **Scenario lines carry the stills.** Every patch ships its scenario line; the Foreman shoots all stills for a build in one pass with `tools/scenario.sh`; no replaying by hand.
5. **Builds every ~1.5-2 h, batched.** Each phone build takes everything pushed and proven when it starts; nothing waits for a straggler.
6. **Short reports both ways.** Lane reports: what, commit, proved / not seen, est vs actual, in under ~10 lines. Parked lanes get notes through files (LANES.md, their Handover .md), not wake-up messages.
7. **Right model for the job.** Sonnet for copy and simple wiring; Opus for rules, cameras and screens; Fable only for feel/animation passes that Opus has missed.
8. **Usage checkpoints.** Owner reads usage at about noon and at evening; the dispatcher stops new jobs at the day's line and lets the queued builds land.
9. **Learn daily.** At the end of each day the dispatcher logs one line in WEEKEND_LOG: builds, patches landed, patches held/reworked (and why), usage spent; and adds any new miss to TASTE.md.

## Everything stays visible in the owner's test builds (owner, 9 Dec)
"Keep all our stuff in the game so I can keep seeing it and judging it and testing it." Every phone build for him ships with a test-only SEE EVERYTHING setting ON by default: all cosmetics, celebrations, bats, trails, music, clubs, hitters, shows and modes unlocked for viewing and use (the Locker's UNLOCK ALL, plus any gate that would hide content). It never writes over his earned progress (a view/override flag, not a save change), it is compiled out of release (MOONSHOT_RELEASE, with a test), and he can switch it off to see the real new-player path. Nothing built gets hidden behind a lock, a flag or a level in his builds unless he asks. The real level 0 list is checked before launch (LAUNCH_TIMELINE, Sun 27 Dec).

## COSMETICS lane (new 10 Dec, owner approved 9 Dec)
COSMETICS 1 (Opus, Mac), started by scheduled task trig_01KBFmGJt4Tj3N4gvCQVyjjL at 8:23 am ET Thu 10 Dec. Owns every cosmetic: Unity Handover/cosmetics_catalog.md (catalog + unlock ladder, feeds the Level 0 check), the SEE EVERYTHING test switch, Locker registration + previews, art requests (2D Canva via the dispatcher, 3D Tripo, gem/trail shaders), post-launch drops. Off-editor prep; the Foreman lands its patches.
OWNER 10 Dec: 'mix in bats to the unlockables.' First patch of the progression map: the level ladder alternates rewards so a bat stone lands about every third level (dispatcher draft: L3, L6, L9, L12, L15, L18, L20+ each give a stone whose rarity matches its level band; celebrations fill the other levels and move down the ladder; trails slot in at L5/L10/L15/L20 per D129), with the League keeping its own exclusive stones as title drops. Extend the ladder past 20 so something always comes next. Make it a data table, tested, and wire the reveal card + next-unlock tease to it. Owner: 'and trails' too: trails get their own steady beat on the ladder (not just L5/10/15/20: roughly every 4th level, plus season/League exclusives), once the held art_cosmetics1/2b/3 trail patches land (Foreman checking; re-cut them if they don't apply). Send the owner the table first.
SEE EVERYTHING must REMEMBER his choice across app launches in test builds (today Locker.UnlockAll is a static default true, so it flips back ON at every relaunch); keep it out of the real save; show its state in Settings too (owner wants to reset and walk the real unlock path).
OWNER 10 Dec: 'we'll have to start thinking through what gets unlocked / when / how / by who as we keep working on cosmetics, unlockables, progression.' So job 1's catalog grows into the PROGRESSION MAP (Unity Handover/progression_map.md): every unlockable (cosmetics, clubs, hitters, modes, Moon Phases, titles, badges, card frames), WHEN (level, streak day, League title, season tier, achievement, store), HOW (earned / coins / MVP Pass / season track / event), BY WHOM (any player / Pass holders / League champs), and the curve (something new every 1-2 sessions early, a big tease always in view, nothing gated behind real money that changes play). Present it to the owner as a one-page summary with the open calls marked.
OWNER 10 Dec on the 22 gem bats: 'several look way too identical; each should feel and look unique.' Today they're one shader with four colors each, so neighbors (ruby/garnet/spinel, sapphire/tanzanite, emerald/jade/peridot...) read the same. In Bat Skins 2.0, give EVERY stone its own identity, not just a hue: its own cut/facet pattern, inner structure (opal fire flecks, black opal flash, moonstone sheen/adularescence, alexandrite color shift by angle, tourmaline two-tone, turquoise matrix veins, onyx banding, amber with trapped bubbles, rose quartz soft milk), its own sparkle behavior and contact flash, and grouped tiers so the rarer ones are visibly fancier. A side-by-side turntable sheet of all 22 for his OK; no two may read alike at phone size.
ADDED 9 Dec night (owner): (a) a REWARD REVEAL for cosmetics after LEVEL UP (and any unlock): a build-up, the item's RARITY color (common/rare/epic/legendary/mythic), a burst, the item itself shown live (bat spinning, trail drawn, celebration played), its own sound per rarity + a haptic on the same frame, tap to skip, then EQUIP; (b) a NEXT UNLOCK preview: an icon of the next level's reward riding the end of the XP bar wherever it shows (FINAL, payout, LEVEL UP, Profile, Home), tap for a peek ('LEVEL 7: MOLTEN TRAIL'). Owner: 'as a TEASE, dangling the carrot': show the real item, alive but locked (spinning under a shimmer/glass, its glow leaking out), with how close he is ('68% TO MOLTEN TRAIL', '1 MORE GAME'); on FINAL the XP fills TOWARD it; when one game away it pulses; also a far-off rare/legendary tease a few levels up. Build with MOTION (motion/sound) after jobs 1-2; mock in Canva via the dispatcher first.

## Fable on the Overdrive shows (owner, 9 Dec evening)
"Yes Fable on OD shows Saturday if not sooner. Tired of looking at the lackluster cameras compared to the web game. I want to finally be able to say we've finished thinking about the web game." So: SHOWS 12 writes the Fable brief Thu 10 Dec (every OD/special show: today's frames, his notes, the alien show as the bar, the hard rules: one straight line off the bat, ball always in frame, consistent ball size, no empty frames (OrbitShotTests-style guard for every show)) PLUS a WEB PARITY CHECKLIST: every show and homer camera in the web build (index.html) with its Unity match and pass/fail, judged 'match or beat'. Fable (a fresh chat, effort set) takes the shows as soon as usage allows (Fri if Thu ends <=30%, else Sat), AHEAD of bat pass 2 and fielding feet. Fable also BUILDS the missing shows from the web checklist (owner 10 Dec: 'we didn't even code the Apollo show into our game; we'll need to do that along with the other Fable passes at the horrific special OD camera/animations'): the APOLLO show (picture + call), the Cove's MELTDOWN, the foul-pole camera, each straight-line and frame-proven like the rest. Done = every checklist row passes on his phone, and the web build is retired as a reference for shows and cameras.

## Every screen in by Friday night (owner, 10 Dec)
"I want all the screens, animations, vibrations and sfx in game after build 9. Obviously not the final version on the presentation side, but I need to start seeing all of the screens, how/when they show, what they show, like a player would, so I can provide feedback." Every UI v1 page reachable in his phone builds by Fri 11 Dec night: v1 quality, real data where it exists, marked stand-ins where it doesn't (fake store, fake boards, fake ads; never in release), each with its transition, sound and haptic. Split: SCREENS (League, setup v2, first launch, bullpen, player card, shop, MVP, leaderboards), CAMPAIGN (Daily pages, PB alerts, goals, League moment triggers), ONLINE (Home card + gift, WHAT'S NEW/update/offline, fake boards, the SCREEN MAP for the owner), MOTION 2 (sound + haptic pass over every new screen), COSMETICS (reveal card in the Locker). App Store listing: COPY drafts it; the owner says it needs a serious human revision before going live.

## Missing art goes to Canva (owner, 10 Dec)
"If we're missing anything as far as screens go for exposition, etc, use Canva." Any lane that hits a screen needing static art that doesn't exist (story/exposition panels, club and boss intros, lore cards, icons like rally caps / Moon Rocks / League cards, backgrounds, badges, card frames) does NOT draw a placeholder by hand: add a row to Unity Handover/art_requests.md (screen, what, size + safe area, live text kept OUT of the art, due build) and tell the dispatcher in one line. The dispatcher batches them and makes them in Canva (original designs only; matched to the UI v1 suite's style), drops the exported files where the lane says, and the lane wires them. Live text and numbers always stay in game code.

## The earned rule (owner, 10 Dec)
Every lane touching flight, shows, cameras, targets, props or combos follows TASTE.md 'THE EARNED RULE': the outcome comes only from the player's inputs and real physics; presentation follows reality; guard test that the drawn path equals the physics path at contact.

## Challenge rules are data (owner, 10 Dec)
"Make sure HR Challenge rules etc are easily editable for if/when we include it in the League mode, chopping it up into smaller segments or challenges." All HR Challenge rules live in one Core data object (ChallengeRules presets: outs/limits, scoring, targets/combos, Juice rules, escalation steps, pitcher pool, callouts, end conditions); no Challenge numbers hard-coded in Sandbox. League stops can reuse a preset later.

## Sounds: never remove or replace without the owner (10 Dec)
"Don't get rid of certain sounds unless I give the approval, even the ones that are questionable from legal etc." No lane removes, mutes, replaces or re-synthesizes any existing sound (contact, crowd, calls, music, UI, anything) without his explicit OK. New sounds are ADDITIONS or A/B options he picks. Sounds with a rights question are FLAGGED (licenses log / the dispatcher), never pulled; he decides. Same for re-mixing a sound so it reads as a different sound.

## LANE MEMORY CHECK (owner, 10 Dec: "i thought we already had that automated")
The master runs get_session on the Foreman and every running lane each time a phone build lands and at each hand-over. Past 50% memory: the lane finishes its job in hand, writes its Handover/<lane>.md top block, pushes, and the master starts the next numbered chat from it the same hour. The Foreman hands over only between builds. Missed 10 Dec: Foreman 4 at 84% before anyone checked.

## THU 10 DEC BUDGET (owner, 9:08 am at ~38%)
"Let's see if we can end the day at 45%; if we end at 50 we need to have gotten some great stuff built and shipped." Running only: Foreman 5 (13b, then stills) and SHOWS (ground match). All other lanes stand by. Target 13b by noon, 13c (landing cam + ground match, if he OKs the stills) late afternoon, then stop. Ask him for the % at midday; past 43% nothing new starts.

## MAC DISK RULE (owner, 10 Dec, after the disk hit 0 and stopped build 13b)
- Every lane deletes its OWN scratch repo copies under /private/tmp/claude-501/s/<its folder> when its job is pushed (only folders it made; never ~/moonshot-unity, Builds/iOS, Proof/, Handover/). Ask the owner once at the lane's first start so the delete is pre-approved in that chat.
- The Foreman runs df -h ~ before every iOS build and stops under 12 GB free; it may clear Builds/iOS-derived and ~/Library/Developer/Xcode/DerivedData (they rebuild).
- The master asks for the free-space number with every build note. Under 15 GB: start a one-off cleanup chat on the Mac (list, skip anything written in the last 2 h, one owner yes, delete, report).
- 10 Dec cleanup: Builds/iOS-derived + DerivedData (owner, Terminal) + two old scratch folders (7.9 GB) -> 31 GB free. Still there, live at the time: 304306918902 (8.6 GB), 860866378197 (6 GB), 933785818260 (2.6 GB).

## NO HUNTING IN THE EDITOR (owner, 10 Dec: "learn from this moving forward")
Foreman 5 spent 7+ min per try swinging homers at the Moon Mart just to photograph a roof. Rules for every lane and every Foreman:
- A still of an OBJECT (a prop, a roof, a sign, a texture) uses a fixed camera pose or Scene-view framing, never a gameplay attempt.
- A still of a MOMENT uses a scenario line. If it fails twice, stop: note "not seen", ship, and send the lane a "scenario missing" fault.
- Every patch that adds something visible ships a scenario line or a camera pose that reaches it in one go (extends the scenario-kit rule).
- The master watches the Foreman during still passes; any loop over 10 min on one still gets cut.

## THREE-LINE REPORTS (owner, 10 Dec, token efficiency)
Every lane report to the master is at most 3 lines: (1) what is pushed (patch name + commit), (2) what is NOT seen/verified, (3) what is next or the one question. Everything else (numbers, tables, causes, file lists) goes in the patch's .md note. Small mechanical jobs (cleanups, file swaps, simple re-cuts) run on the cheaper model.

- **FAST TESTS ONLY (11 Dec, after the freeze):** one lane's stadium test froze the whole suite for over an hour, twice (it built a failure message for every flight point). Rules: (1) every new test must run in under 10 s off the editor; the lane states the time in its 3 lines. (2) Seeded or soak tests with thousands of cases are [Explicit] or [Category("Slow")] and never in the build suite. (3) Never build strings or allocate per iteration in a loop; build the message only when a check fails. (4) The Foreman runs the suite with a time cap (20 min); if it runs over, it stops it, finds the slow test from the partial results, marks it Explicit, sends it back to its lane and ships without it.

## EVERY LANE GETS BETTER EVERY DAY (owner, 11 Dec: "every agent in this system needs to get smarter, faster, more accurate and efficient every day we build Moonshot")
- At the end of every job, each lane writes ONE line in the LESSONS block at the top of its own handover file (Handover/<lane>.md; COSMETICS, MOTION, SCREENS, SHOWS, CAMPAIGN, FABLE OD SHOWS, FOREMAN, SOUND): what slowed it, broke, or got redone, and what now prevents it. Nothing went wrong = no line.
- A mistake that happens TWICE must become a TOOL or CHECK (a script, a test, a pre-flight lint, a template), not just a note. Notes are for first-time lessons only.
- Before starting a job, read your own LESSONS block (it is short on purpose) and copy from a working example rather than writing from memory (kit lines, patches, apply order).
- Estimate every job (est vs actual in the report); when actual runs over 1.5x, say why in one line.
- The master collects the day's lessons into EFFICIENCY.md each night, turns repeats into tools, and PRUNES rules that no longer change behavior. Short rule lists, more automation.
- New lane chats get this section in their first brief.

## SCRATCH COPIES (11 Dec, disk hit 1.0 GB, third disk-full this week)
- One working copy per JOB, reused for every check of that job; never a fresh full Assets copy per check (SHOWS 12 had ~30 x 465 MB).
- Prefer `git worktree add` (shares history) or a sparse checkout of only the folders you touch; compile outputs go in one reused folder.
- When a job is pushed, send the master ONE named delete line for its folders right away (the owner runs it; lanes can't rm). Never suggest deleting another chat's /s/ folder.
- **BUILD TO THE APPROVED UI v1 PAGES, EXACTLY** (11 Dec: the owner called the HR Challenge FINAL 'vibe-coded, doesn't look like the Canva mockups' while the approved target, port/look/ui_v1/21.jpg, already existed). Every screen job names its ui_v1 page in the brief and ships stills side by side with it; anything not on the page doesn't go on the screen. Before a Canva mock is made, check ui_v1 for an existing target.

## FABLE: GET MORE PER DOLLAR EVERY TIME (owner, 11 Dec: "get smarter and more efficient with Fable the more we use it")
What worked today: Fable shipped 7 OD show fixes, the Moon base kit, LIGHTS OUT + real line speed, mostly at or under estimate. What wasted it: a full context reached by mid-evening (a fresh lane had to re-read), blind work with no frames, waiting on stills, small jobs any lane could do.
1. **Fable only for feel/look jobs other lanes do worse:** cameras and shows, motion feel, hard shaders (gems), structures. Plumbing, data, UI layout, test fixes, label changes go to Opus lanes.
2. **Brief tight:** one goal, the owner's exact words, the rules that apply (TASTE sections by name), the files, what NOT to touch, the proof wanted. No re-explaining the project.
3. **Frames before blind code** when the problem is visual: the Foreman takes the 3-5 stills/log lines first (cheap Opus time), then Fable fixes from them.
4. **Audit first, then fix in ranked small patches** (the OD audit pattern: 25 min read -> 8 lines -> fixes worst-first).
5. **Fresh Fable per big job, with a hand-over file** (FABLE_SHOWS_BRIEF.md's last section): start fresh at ~60% context instead of pushing a long chat; the hand-over must list every line to change so the next one starts coding, not reading.
6. **Batch its small follow-ups** into one patch instead of many tiny round trips.
7. **Track it:** est vs actual and the session's cost per job go into the nightly report, so we see what Fable is worth per job type and tune what we give it.
