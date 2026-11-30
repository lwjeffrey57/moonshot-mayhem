# Posts the owner has shared, and what we take from each

A running log. Each entry: what the post said, whether it applies, and where the useful part was filed. Claims in the posts are theirs and have not been checked unless it says so.

## 30 Nov: four reel transcripts

### 1. "Fluid interfaces": the iPhone's power-off slider predicts where your finger is going

The post: the slider follows the finger exactly, and on release the phone projects the finger's speed about 0.3 s ahead to decide what was meant, so a quick flick works as well as a full drag. Apple described this approach in a 2018 talk on fluid interfaces.

The owner's point: "The main thing that comes to mind is the responsiveness and smoothness of the PCI control / left joystick. I want it to feel as good, accurate and responsive as possible. This is especially important for higher difficulties where accuracy and speed are everything."

Verdict: applies directly, and the web build already works this way (`touchAim` in `index.html`):
- The ring moves by exactly what the thumb moved, every touch sample the phone gives (raw and coalesced samples, not one per frame), using each sample's own timestamp.
- It runs a fiftieth of a second AHEAD of the thumb along its current motion (`TL.LEAD = .02`, capped), which cancels most of the screen's delay; when the thumb stops, the lead is taken back so the ring rests exactly where the thumb put it.
- A fast thumb covers more ground than a slow one (up to 1.7 times), so the corners are a flick away while fine aim stays fine.
- No smoothing is ever put between the thumb and the ring.

Filed: sent to the Unity session as review item 180, with a way to measure it. Worth a session of the owner's own tuning on the phone once Unity's aim is in his hands.

### 2. "10 GitHub repos for AAA-style games"

Named in the post: Jolt Physics, Terrain3D, Effekseer, Voxel Tools for Godot, Recast Navigation (five more were not named).

Verdict: none of these is needed here.
- **Jolt Physics** (a physics engine): the ball's flight in this game is the game's own math, repeatable to the last digit, which the fairness rules and any future player-against-player depend on. A general physics engine would replace that with something that is not repeatable. Unity also ships its own physics.
- **Terrain3D** and **Voxel Tools**: for the Godot engine, and for open landscapes and diggable worlds. This game is one ballpark, in Unity.
- **Effekseer** (a particle-effect editor, with a Unity plugin): Unity's own particle tools already cover the fire, trails and fireworks, and every added plugin is another license to track and another thing in the store's privacy answers.
- **Recast Navigation** (path-finding for characters): Unity's built-in navigation is based on it, and the fielders here run by baseball rules, not by path-finding.

Standing rule that applies to any list like this: nothing third-party goes into the Unity project without the owner's say, and each one needs its license checked first. (Licenses of the above were not looked up, since none is recommended.)

### 3. "Publish your website on the App Store with Capacitor or Cordova"

The post: tools can wrap an existing website as a phone app; Apple requires purchases to go through its own system and takes a cut; a service was named that handles subscriptions, notifications and submission.

Verdict: does not change the plan, with two useful reminders.
- Wrapping the web prototype as an app is possible in principle, but it is the wrong ship: it runs at about half the Unity build's frame rate on the same phone, it carries the uncleared sound and unconfirmed models, and Apple looks hard at apps that are a website in a wrapper. The Unity build is the app.
- True and already on the checklist: anything sold inside the app goes through Apple's purchase system (commission 30%, or 15% under the Small Business Program), never a web checkout (`LEGAL_DUE_DILIGENCE.md`).
- The named service was not checked; no third-party service handles the store account or submissions without the owner deciding it.

### 4. "How Duolingo keeps 50 million people coming back"

The post claims: the app scores each user's chance of returning each day from how they open it, how much they did, mistakes and crashes; it fingerprints Wi-Fi networks to guess when the user is home and whether the phone is on silent, to time notifications; and it picks which nudge to send from what the user seems to care about.

Verdict: take the principles, not the tracking.
- NOT for this game: Wi-Fi fingerprinting, tracking silent mode, building a profile to time notifications. It runs against "collect nothing", against the rules for an audience that includes kids, and it is exactly what store privacy labels and privacy laws are about.
- Worth having, and needing no personal data: a streak the player can see, a streak freeze (already in the game's text), one reminder a day at a time the PLAYER picks, a home-screen widget showing the streak and today's challenge, the next-reward strip, and coming back to something new (daily challenge, events).
- If the game ever measures anything about retention, it is anonymous counts decided by the owner and written into the privacy policy first.

Filed: `NOTIFICATIONS.md` and `DAILY_REWARDS.md` already hold the reminder and streak designs; the widget idea is added to `NOTIFICATIONS.md`.

## 30 Nov, second batch: four more reel transcripts

### 5. "Twelve reasons Apple rejects apps"

The post's list, and where each stands for this game:

| Reason given | For this game |
|---|---|
| A web checkout (Stripe) inside the app | No purchases planned at launch; if ever, Apple's system only. On the checklist. |
| Google sign-in with no Apple sign-in | No sign-in at launch. If any is added, Apple's must be offered. On the checklist. |
| No way to delete an account | Only if accounts exist. On the checklist. |
| "A website in a box" | The reason the web prototype is not what ships (entry 3). |
| The reviewer's demo login is broken or locked out of features | No login at launch; if there is one, a working test account goes in the review notes. ADDED to the checklist. |
| Broken layout on iPad | The Unity session already proves each section at iPad shapes. Must be re-checked on the release build. ADDED. |
| Screenshots that do not match the app | Store screenshots come from the release build itself. ADDED. |
| "Coming soon" screens | NEEDS ACTION: the game has perks marked "soon" that do nothing yet. Nothing unfinished or marked "soon" may be in the release build. ADDED, and sent to the Unity session. |
| Dead support or privacy links | The website with both pages must be live before submitting. On the checklist. |
| Comments with no report button | No chat or comments at launch. If ever: report and block. On the checklist. |
| Restore purchases broken | Only if purchases exist. On the checklist. |
| Screenshots show paid features without saying so | Only if purchases exist. ADDED. |

### 6, 7, 8. Three posts on security holes in AI-built apps

What they say: apps built quickly with AI often ship with basic holes (pages that do not check who is asking, prices and IDs that can be edited, keys left in the browser or the repo, databases open to anyone, logins that can be guessed or skipped), attackers find them within hours, and the AI that wrote the code is poor at checking its own work. One post says a free, open-source bug-hunting tool from Cloudflare maps an app, attacks every input and has a second agent try to disprove each finding, and that one run finds about half the problems. One post quotes a figure of 45% of AI-written code failing a security test. None of these claims has been checked here.

Where this game stands today:
- Almost none of the listed attacks have anything to hit yet: there are no accounts, no server, no payments, no user data, and no keys in either build. That is the best protection there is, and the reason "collect nothing" at launch is worth holding to.
- **One thing does apply now:** the web prototype writes its performance reports and the owner's review verdicts to a small database that anyone with the game's link can read and write. Nothing personal is in it (device type, frame rates, item names and notes), but a stranger with the link could read the notes or fill it with junk. Worth tightening or accepting knowingly; it goes away when the prototype is retired.
- The public prototype repo holds no secrets (and the Unity repo is private and scanned before every push), but it is still on the list to be made private.

What changes the day there is a server, accounts, leaderboards or purchases (already the rule in `SECURITY_AND_LAUNCH.md`, now with these added):
- The app is never trusted: every score, unlock, price and purchase is decided or re-checked on the server.
- Every request is checked for WHO is asking, not only whether they are logged in (the hole in the third post's story).
- No hand-built sign-in or payments; no secret in the app or the repo; database rules that deny by default.
- **An attack review before any launch with a server, and again before each big release:** run by something other than the session that wrote the code, since a builder checking its own work misses things; more than one pass, since one pass finds only part; and a paid, independent human review before real players' data or money is involved. The Cloudflare tool the post names is worth evaluating at that point (its license and what it does must be checked first; it has not been).
- A written plan for a leak.

Filed: `LEGAL_DUE_DILIGENCE.md` (store review items), `SECURITY_AND_LAUNCH.md` (the attack-review rule).

## 30 Nov, third batch

### 9. "Turn a photo of yourself into a rigged 3D character with Tripo"

The post: take a photo with the arms held away from the body, generate the model in Tripo (quad topology), use its rigging tool to add a humanoid skeleton including fingers, pick a skeleton preset to match the engine, export; props come from Tripo's library. It ends with a sign-up referral code (ignored: that is the poster's promotion).

Verdict: applies, and it bears on an open decision (Mixamo bodies in the shipped game, or original characters).

- **It is a real path to original players.** Today every body is a Mixamo character, which may be used in a game but is not ours and is in thousands of other projects. Characters generated from our own designs or photos, rigged to a standard humanoid skeleton, would be the game's own, which also answers the "looks like every other AI game" worry if they are finished properly.
- **What makes it work with what we have:** the skeleton must be a standard humanoid that Unity can map (Unity's Humanoid rig), so all the animation clips already converted keep working by retargeting. Choose the humanoid preset, with fingers; the engine-specific preset in the post is for a different engine. A-pose or T-pose with arms away from the body, as the post says.
- **Rules that apply:** a generated body is a starting block, not a finished asset (proportions, hands, face and textures get a human look before it ships); every player on the field needs the same level of finish and one art direction (`BRANDING.md`); the phone's budget per body still holds (the Unity session sets the triangle and texture limits).
- **Likeness:** a character made from a photo of a real person needs that person's written permission (a release), including friends and family; the owner as a character is his own call. No real ballplayers, ever.
- **Rights:** check Tripo's current terms for commercial use of generated and rigged models, and of anything taken from its library, and keep the receipt (`LEGAL_DUE_DILIGENCE.md`, "who owns what").
- **Keys:** the Tripo key stays out of every file and chat.

Good first test, cheap: one original hitter made this way, dropped into the Unity build beside a Mixamo body, playing the same swing and one celebration. If the clips retarget cleanly and he looks like he belongs, the roster can follow.

Filed: noted for the Unity session's asset wish list (review item 182).

### 10. "Two things your coding agent does behind your back"

The post: (a) AI-built apps often ask the server for new data every few seconds forever ("polling"), which drains the battery and costs frames; modern backends can push changes to the app instead. (b) When asked to change something, an AI often leaves the old version in place and builds a second one on top "just in case", so the code fills with dead versions and later work gets confused about which one is live. The fix it gives: say plainly to replace the old thing, with no fallbacks or backwards compatibility.

Verdict:
- **(a) Polling: nothing to fix today, a rule for later.** Neither build talks to a server in play. The web prototype sends a performance report when the page is hidden or closed, not on a timer. When a server exists (leaderboards, community goals, events), the app subscribes to changes or asks at natural moments (opening the menu, finishing a game), never on a repeating timer during play.
- **(b) Stacked versions: a fair criticism of the web prototype, and a rule for the port.** The prototype's one file has grown by small additions for weeks and carries switched-off branches and old paths (for example the hitter's reaction after being robbed, turned off in place rather than removed). That is tolerable in a prototype that will be retired and whose job is to be the reference. It must not be copied into the Unity project: there, a changed feature replaces the old one, the old code and its switch are deleted in the same change, and the tests are what keep it safe, not a kept-around old version.
- One exception that is deliberate, not drift: features switched off until something else exists (cameras waiting for the stadium) and development tools stripped by the release switch. Those are listed and each has a reason.

Filed: review item 183 for the Unity session.

### 11. "Four plugins that fix Claude Code" (token savers, a router to 350 free AI providers, a code knowledge graph, a skills pack)

Verdict: pass on all four. The claims ("half the tokens with no loss", "1.6 billion free tokens a month") are not believable and the post funnels to a Telegram channel. The router is the dangerous one: it would send the project's code and chat to companies nobody chose, and swap in weaker models mid-task that do not know the project's rules. Any plugin can read the project, so none is installed from a stranger's link. What actually saves effort here is already in place: the rules files, everything written to files, notes sorted before they reach the Unity session. None of the plugins was examined.

### 12. "Why AI coding gets worse as the app grows: labeled drawers"

The post: the AI re-reads the project every session; in a messy project it finds the wrong copy of something or fixes one of three duplicates. Fix: folders by job (screens, shared pieces, saving and loading), one job per file, no huge files, check whether something exists before writing it, keep the rules in the rules file, and clean an existing mess one folder at a time with a save point before each step.

Verdict: sound, and it describes both builds accurately.
- **The web prototype is the junk drawer in the post:** one file of about 1.6 MB. Every change there starts with a search, and several edits in this project have failed on the first try for that reason. It will NOT be reorganized: it is the tuned reference, it is being retired, and splitting it risks the feel for no lasting gain.
- **The Unity project is already organized this way** (rules in `Core/`, tests, the rig, editor tools; 83 code files; a rules file read at the start of every session). The drift to watch: a few files have grown large, above all the test rig (`BattingPractice.cs`, about 2,800 lines, with `HittingLoop.cs` at about 1,500), which is where "it was quicker to add it here" ends up.
- A fixed line limit per file is not the point; one job per file is.

Filed: review item 184.

