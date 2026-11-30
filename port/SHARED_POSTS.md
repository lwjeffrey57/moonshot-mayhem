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
