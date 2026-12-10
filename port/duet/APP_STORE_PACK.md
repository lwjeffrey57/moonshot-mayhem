# App Store and TestFlight readiness pack

Written 10 Dec 2026 by a helper session, for Jose and the master design session. Documents only: nothing here has been done in App Store Connect, the Apple Developer site, or any store. Every Apple rule below was checked on Apple's own pages on 10 Dec (links in Sources at the end); anything that couldn't be confirmed is marked **OPEN**.

Read from this repo: `CLAUDE.md`, `TASTE.md`, `PRELAUNCH_LIST.md` (items 1 to 122), `LAUNCH_TIMELINE.md`, `OWNER_DECISIONS.md` (D38, D79 to D82, D85, D92, D93, D118, D119, D124 to D127), `CREDITS.md`, `port/MONETIZATION.md`, `port/SECURITY_AND_LAUNCH.md`, `port/LEGAL_DUE_DILIGENCE.md`, `port/TRADEMARK_CHECK.md`, `port/CAMPAIGN_LEAGUES.md`, `port/MUSIC.md`, `WEEKEND_LOG.md` (the 6 Dec network check). Not read: the Unity repo's `Docs/DATA_AND_NETWORK.md`, `Docs/audit/RIGHTS.md` and `Handover/purchases_plan.md` (the Unity repo is off limits for this job). Whoever owns those should check sections 4 and 6 against them.

## 0. The fastest path (what unblocks the most, in order)

1. **D38: get the paid Apple Developer account this week.** Everything below waits on it: TestFlight, Game Center boards, purchases, ads review, the store page. Personal account is the path of least resistance (live in a day or two; shows Jose's legal name as the seller). A company account needs a D-U-N-S number first and can take weeks.
2. **A one-page website on a domain** with the privacy policy, terms, support contact and (once ads are in) `app-ads.txt`. Apple needs the privacy and support links to open real pages. A game-only support email, not Jose's own (D125).
3. **First upload to TestFlight as soon as the account exists**, even of a rough build, so signing and upload problems show up before the holidays, not on 31 Dec.
4. **Rights proof (D92):** a dated screenshot of the Tripo plan, plus the must-replace sound list. The store asks you to declare you have the rights to everything in the app.

## 1. Step by step to TestFlight (once D38 exists)

Target: friends playing on **Fri 1 Jan**. Apple's review of the first external build, plus the holiday slowdown (about 22 to 27 Dec per `LAUNCH_TIMELINE.md`), means the first external build should be sent for Beta App Review by about **Fri 18 Dec** (my estimate, not an Apple date). Internal testing (Jose's own phone) needs no review.

### A. Account and agreements (Jose, on developer.apple.com and App Store Connect)

1. Enroll in the Apple Developer Program ($99 a year). Individual = his legal name on the store; Organization = needs a company and a D-U-N-S number.
2. In App Store Connect, **Business**: accept the Paid Apps agreement and fill in bank and tax info. Needed for the MVP Pass and the cosmetic store, even to test them properly. Apply for the **App Store Small Business Program** (15% fee instead of 30%).
3. **EU trader status** (Business or App Information): say whether he is a trader. Selling in the EU (purchases are at launch) makes him one; Apple then shows his address, phone and email on the EU store page. Apple removed apps without this answer in Feb 2025. **Decide before submitting** (a reason some people pick a company account or a business address).
4. Add the Foreman's Apple ID as a user (role: Developer or App Manager) only if the Mac that archives builds is signed in to a different Apple ID. Otherwise skip.

### B. The app's identity (Jose or the Foreman, one time)

5. **Certificates, Identifiers & Profiles > Identifiers:** register an App ID with an explicit bundle ID, for example `com.<publisher>.moonshotmayhem` (OPEN: the publisher word; it can't be changed after the first upload). Turn on the capabilities the launch build uses: **Game Center**, **In-App Purchase**. Push Notifications are not needed for local reminders (the streak reminders are local, `PRELAUNCH_LIST.md` 74).
6. **App Store Connect > Apps > New App:** platform iOS, name "Moonshot Mayhem", primary language English (U.S.), the bundle ID above, a SKU (internal, e.g. `MOONSHOT-001`), full access. If the name is taken, the backup is MOONSHOT LEGENDS (ruled 5 Dec).
7. **Features tab:** turn on Game Center, add the leaderboards (D118: DAILY, HR CHALLENGE, LONGEST homer; GAUNTLET only if in the launch build) with the same IDs the Unity build uses. Add the in-app purchases: the MVP Pass as an auto-renewable subscription group (monthly about $4.99, yearly about $29.99), and the cosmetics as non-consumables. Each purchase needs a display name, description, price and a review screenshot before it can be sent for review.

### C. The build (the Foreman, on the Mac: the editor is his alone)

8. **Unity Player Settings (iOS):** bundle ID as step 5; version `1.0.0`; build number `1` (raise it every upload); Target Device **iPhone only** (ruled 6 Dec: iPhone only, runs on iPad as an iPhone app, so no iPad screenshots are required); minimum iOS per D125 (rec 17); signing team ID; automatic signing; strip debug menus and rig switches from release builds.
9. **Export compliance:** if the game uses no encryption beyond Apple's standard HTTPS, set `ITSAppUsesNonExemptEncryption` to `NO` in Info.plist so each upload doesn't stop on the question. Answer truthfully (`LEGAL_DUE_DILIGENCE.md` 6).
10. **Privacy manifest:** the build must carry `PrivacyInfo.xcprivacy` files for the app and every SDK (Unity writes one for the engine; Google Mobile Ads ships its own from 11.2.0). Check the required-reason APIs list in the final Xcode project.
11. **Tracking prompt text** (only once the ad package is in), `NSUserTrackingUsageDescription`, draft: "Lets us show you ads that fit you better. The game plays the same either way."
12. **Xcode 26 or later is required:** since 28 Apr 2026 every upload must be built with Xcode 26+ and the iOS 26 SDK. Check the Mac's Xcode version now.
13. Unity: Build for iOS > open the Xcode project > Product > Archive (Any iOS Device) > Organizer > Validate App > Distribute App > App Store Connect > Upload. The build shows in App Store Connect after processing (usually minutes to an hour).

### D. Testers

14. **Internal group** (TestFlight tab): up to 100 people who are App Store Connect users. No review. Put Jose (and the Foreman) here; install the TestFlight app on the phone and the build appears.
15. **External group** "Friends 1 Jan": up to 10,000 people by email or a public link. Fill in **Test Information**: a short beta description, what to test, a feedback email (the game's support address), and contact info for Apple. The **first build sent to an external group goes through Beta App Review**; later builds of the same version often don't need a full one.
16. Draft beta description: "Moonshot Mayhem is loud arcade baseball on the Moon. Play a few games, try the Lunar League and today's Daily Challenge, and tell us what made you want one more game and what made you stop." Draft what to test: "1) a full three-inning game, batting and pitching; 2) one Lunar League run; 3) the Daily Challenge; 4) Home Run Derby. Use the screenshot button in TestFlight to send anything that looks wrong."
17. A TestFlight build lasts **90 days**. Testers' crashes and screenshot feedback show in App Store Connect; that is the QA lane's crash source from 1 Jan (`LAUNCH_TIMELINE.md` 21 Dec row).
18. Purchases in TestFlight are free test purchases (sandbox); ads should run in **test mode** until release.

### E. From TestFlight to the store (5 Jan submission, manual release on 15 Jan)

19. Fill in section 2 (listing), 3 (screenshots), 4 (privacy), 5 (age rating), the support and privacy URLs, the content-rights answer (section 6), the Accessibility Nutrition Labels (section 7), and App Review notes (section 8).
20. Pick the build, set **Manually release this version**, submit. A first review can be sent back; the cushion is 9 to 14 Jan.

## 2. Store listing draft

Apple's limits: name 30 characters, subtitle 30, promotional text 170, description 4,000, keywords 100 **bytes** (comma separated, each word more than two characters). The store page stays plain and clear; the stunned-viewer voice is for social only (`LAUNCH_TIMELINE.md`, social voice).

**Name (15):** Moonshot Mayhem

**Subtitle (pick one, all 30 or under):**
- A (rec): `Arcade Baseball. Hit Moonshots` (30). Says what it is and the main promise; "baseball" is the word people search.
- B: `Hit Moonshots. Become a Legend` (30). Pure promise, but "baseball" then has to live in the keywords.
- C: `Arcade Baseball on the Moon` (27).

**Promotional text (152 of 170; can change any time without a new version):**
> Swing for the Moon. Crush 500-footers, pimp your homers, win the Lunar League and climb today's Daily Challenge board. Loud, fast, fair arcade baseball.

**Keywords (96 of 100 bytes):**
`homerun,batting,slugger,pitching,derby,ballpark,league,lunar,space,swing,bat,hitter,sports,pitch`
Rules kept: no word already in the name or subtitle (Apple indexes those), no other game's or league's name (MLB, Slugfest and so on are out: trademark risk and a review rejection).

**Category:** Games. Subcategories: **Sports** and **Arcade**.

**Description draft (about 1,700 characters).** Every line names something in the launch cut (D37, 5 Dec). Lines marked * depend on a ruling or build that isn't settled; cut them if they don't ship.

> Step in. Time it up. Send it to the Moon.
>
> Moonshot Mayhem is over-the-top arcade baseball played under the lights of a ballpark on the Moon. Every swing is yours: your timing, your contact, your power decide where the ball goes. Square one up and watch it fly 500 feet.
>
> HIT MOONSHOTS
> Crush no-doubters and pimp them: bat flips, the stare, the slow walk, fireworks and the horn. Juice up for fire and go Overdrive for blue flame.
>
> BECOME A LEGEND
> Take your club through the Lunar League: win your way past rival clubs, pick a perk after every win, and take the title series for the LUNAR LEAGUE CHAMPS trophy. Every run plays out differently.
>
> OWN THE COMPETITION
> A new Daily Challenge every day. Keep your streak alive, then climb the Game Center leaderboards against everyone or just your friends.*
>
> LEVEL UP
> Every game earns XP. Level up, unlock bats, trails, celebrations and more, and show them off.
>
> PLAY IT YOUR WAY
> Full three-inning games where you hit and pitch. Home Run Derby*. Batting Practice when you just want to swing. Short sessions or all night.
>
> FAIR, ALWAYS
> Money buys looks and no ads. Never power. Ratings, Juice and anything that helps you win are earned on the field.
>
> MVP PASS (optional subscription)
> No ads between games, optional-ad rewards without watching, a free cosmetic every month, and the gold MVP badge. $4.99 a month or $29.99 a year*. Payment is charged to your Apple Account at confirmation. It renews automatically unless turned off at least 24 hours before the end of the period, and you can manage or cancel it in your Apple Account settings.
>
> Terms of Use: <link on the game's website>
> Privacy Policy: <link on the game's website>

Notes on the description:
- The subscription paragraph and working **Terms and Privacy links** are what Apple expects for an auto-renewing subscription (guideline 3.1.2). Apple's standard license can be the Terms link if no custom terms exist yet. **OPEN:** confirm wording against the current guideline text on the day of submission; prices are the plan in `port/MONETIZATION.md`, not set yet.
- **"Home Run Derby" (OPEN, lawyer):** search records show "HOME RUN DERBY" filings in Major League Baseball's name (at least one for clothing). I couldn't see whether any cover video games. Until a lawyer looks, the store text could say "a home run contest" or the mode can get its own name. Raise with the trademark pass (D68 follow-up).
- Nothing in the text or art says or implies "official", "licensed", a real team, league or player.

**Other fields:**
- Copyright: `2027 <Jose's legal name or company>` (OPEN, ties to D38).
- Support URL and Privacy Policy URL: pages on the game's website (required, must open on the day of submission).
- Marketing URL: optional, the same site.
- Age rating: section 5.

## 3. Screenshot shot-list (capture instructions for real game footage)

Jose's direction (10 Dec): show what the target player wants, one promise per screen, and **use real shots from the actual game wherever possible**. So every screenshot below is a frame captured from the game itself. The only thing added on top is a short caption band. Anything made up (a Canva mock, a drawn frame) is a **PLACEHOLDER**, labeled as one in its file name (`PLACEHOLDER_` prefix), and is swapped for a real capture before submission. The first three screenshots matter most (they show in search results).

**Apple's rules (checked 10 Dec):** 1 to 10 screenshots per size; JPG or PNG, no transparency. Required: at least one for iPhone with Dynamic Island, medium display (1206 x 2622 or 1179 x 2556 portrait). App Store Connect scales down from the largest size you give where the UI is the same. No iPad set needed while the build is iPhone only. Up to 3 app preview videos per size (optional).

### How to capture (for the Foreman)

- **Device and size:** capture upright on an iPhone whose screen is **1320 x 2868** (iPhone 16 Pro Max or 17 Pro Max) with the phone's own screenshot (side button + volume up), so the file is the exact store size. Then make a **1206 x 2622** copy of each for the required medium size (a straight resize keeps the layout; or re-capture on an iPhone 16 Pro, 17 Pro or 17). If no Pro Max is at hand, capture in the Unity editor's Game view set to 1320 x 2868 from a **release-style build config** (debug and test unlocks off), and say so in the file name (`_editor`), so Jose knows which ones still need a phone capture.
- **Build:** the release-style build (the 27 Dec Level 0 check build or later). No debug menus, rig switches, test unlocks, frame counters or build tags in frame. Battery full, no notifications, Wi-Fi bars showing (or hide the status bar if the scene allows).
- **Staging:** set up each moment with the scenario kit / test scenes (review 162) so it can be repeated, but the frame itself must come from real play: the ball on its real physics path (THE EARNED RULE), the real camera, the real UI. Take 10 or more frames per shot and keep the best one.
- **Rules for every frame:** upright first (sideways only if it passes the 28 Dec review); no real team, league or brand look; leaderboard names are made-up defaults (SWEETSWING42 style), never a real person's Game Center name; anything paid that shows is marked as paid; nothing that isn't in the release build.
- **Caption band:** a short caps headline at the top, made in **Canva** (standing rule, 6 Dec) as a template that the real frame drops into. It never covers the ball, the hitter or the moment.
- **Naming:** `store_01_hit_moonshots_1320x2868.png`, `store_01_hit_moonshots_1206x2622.png`, and so on. These stay **out of the public design repo** if they come from the Unity build (master session's rule on Unity proof images); keep them in Jose's Drive folder.

### The shots

| # | Promise (caption) | Mode and setup | Camera and moment to grab | Needs in the build first |
|---|---|---|---|---|
| 1 | **HIT MOONSHOTS** | Batting Practice or a game at night, a righty, a PERFECT-contact no-doubter pulled toward the line (scenario kit: no-doubter) | The low side shot from below, old-school derby style (`PRELAUNCH_LIST.md` item 4, his idea): grab the frame about 0.2 to 0.4 s after contact, ball clearly off the bat and rising, hitter still in frame mid follow-through, trail readable against the sky | Item 4 camera; towers (101) and backstop (122) looking right |
| 2 | **BECOME A LEGEND** | Lunar League, win the title series (scenario kit or a saved run one win from the title) | WINNING A TITLE screen (`port/CAMPAIGN_LEAGUES.md` screen 6): the frame right after LUNAR LEAGUE CHAMPS stamps over the trophy, confetti mid-air, season line visible | The title screen built to UI v1 (not a plain text-and-buttons screen) |
| 3 | **OWN THE COMPETITION** | Daily Challenge finished, Game Center signed in with a test account, board filled with made-up test names | The result screen with "YOU BEAT 62% OF PLAYERS TODAY · #3 OF 7 FRIENDS" and the board, streak flame and count showing | D118 and D38 (Game Center live at launch). Fallback if not: the streak screen with the flame and count |
| 4 | **LEVEL UP** | End of a game that crosses a level and unlocks an item | The LEVEL UP screen with the XP lines counted in (+204 gameplay, +400 moment), then a second candidate frame of the ITEM UNLOCKED card; keep whichever reads better | Reward screens built to the UI v1 target |
| 5 | **THE PARK** | Any night game, between pitches | A wide high camera (the high homer cam or a stadium-tour shot): lit towers, halo board, batter's eye, Earth and the Milky Way over the outfield | Towers (101), backstop (122), outside-the-park layout (116) |
| 6 | **GO OVERDRIVE** | A game with the Overdrive meter full | The batting view the instant an Overdrive swing connects, or a fire Juice pitch mid-flight from the mound view; call text readable | Trails readable (owner's trail rules) |
| 7 | **PIMP IT** | A no-doubter | The box camera during the homer swagger (item 106): bat flip mid-air or the admire held a beat | Item 106 |
| 8 | **PITCH IT TOO** | Your half on the mound | The mound view with the pitch wheel up and a Juice pitch on its way to the plate | |
| 9 | **HOME RUN DERBY** (name per section 2 note) | A Derby round with 8 or more homers | The spray chart of arcs over the park at the round's end, longest in its own color | Derby polish |
| 10 | **MAKE IT YOURS** | The Locker | The redesigned Locker page with real thumbnails and rarity frames, a bat in the live preview, paid items labeled | Item 119; skip if not shipped |

**Placeholders until the real frames exist:** if the store page draft is due (29 Dec) before a shot's feature is in the build, put a Canva mock in that slot named `PLACEHOLDER_store_0N_...` and list it in the hand-off; it never goes to Apple.

**App preview video (optional, rec yes if time):** 15 to 30 seconds, upright, cut only from real screen recordings of the game: the homer from the box, the LUNAR LEAGUE CHAMPS stamp, Overdrive, the Derby arcs. **Sound only once every sound in it is cleared** (or no sound).

**Dates:** real captures need the release-style build (Level 0 check 27 Dec, freeze 29 Dec); the store page draft is due **Tue 29 Dec** (`LAUNCH_TIMELINE.md`). The Canva caption template can be made now, so the real frames just drop in.

## 4. Privacy label draft (App Store Connect > App Privacy)

Apple's definitions (checked 10 Dec): "collect" means sending data off the device where we or a partner (an SDK) can keep it. We are not responsible for data Apple itself collects (Game Center, App Store purchases, App Analytics, Apple's crash reports). Every SDK we add counts as ours.

What the repo's data notes say the launch build does:
- 6 Dec network check: **zero network calls, no third-party SDKs today** (`WEEKEND_LOG.md`).
- Ruled for launch: optional and between-game **ads** (5 Dec, `port/MONETIZATION.md`; ad package OK'd 6 Dec), **Game Center** sign-in and boards (5 Dec), **Apple in-app purchases**, local reminders only, saves on the phone, a birth-year question asked only when it matters (9 Dec, under 13 = non-personalized ads, no tracking prompt).
- Open: D124 (analytics: Apple's own tools only at launch, rec), D126 (AdMob plus Google's consent tool, ATT asked late), D119 (live content file, rec 1.1), D84 (invite rewards server), D85 (email).

### Label A: no ad SDK in the build (only if ads slip)

**Data Not Collected.** True only if the network check of the release build (`PRELAUNCH_LIST.md` 38) shows no calls except Apple's own services.

### Label B: the expected launch build (AdMob in, Apple-only analytics, no server)

Based on Google's own disclosure page for the Google Mobile Ads Unity plugin (checked 10 Dec). Draft, conservative. **OPEN:** re-check Google's page against the exact SDK version and any mediation adapters on the day of submission, and against the Unity repo's `Docs/DATA_AND_NETWORK.md`.

| Data type | Collected by | Purposes | Linked to the player | Used to track |
|---|---|---|---|---|
| Identifiers: **Device ID** (advertising ID when allowed, other device IDs) | Google Mobile Ads | Third-Party Advertising, Analytics | Yes | **Yes** (when the player allows tracking) |
| Location: **Coarse Location** (estimated from the IP address) | Google Mobile Ads | Third-Party Advertising, Analytics | Yes | Yes |
| Usage Data: **Advertising Data** (ads seen) | Google Mobile Ads | Third-Party Advertising, Analytics | Yes | Yes |
| Usage Data: **Product Interaction** (app launches, taps, video views) | Google Mobile Ads | Third-Party Advertising, Analytics | Yes | Yes |
| Diagnostics: **Performance Data** (launch time, hangs, energy) | Google Mobile Ads | Third-Party Advertising, Analytics | Yes | No |
| Diagnostics: **Crash Data** (SDK crash logs) | Google Mobile Ads | Analytics, App Functionality | No | No |
| Diagnostics: **Other Diagnostic Data** | Google Mobile Ads | Analytics | No | No |
| Contact Info: **Email Address** and User Content: **Customer Support** | Us, when a player writes to support from the Help page (D125) | App Functionality | Yes | No |

Not declared, and why:
- Game Center name, player ID, leaderboard scores: kept by Apple on Apple's servers; we send nothing anywhere else.
- Purchases: handled by Apple (StoreKit, checked on the phone). If a receipt server or a purchase service is ever added, add **Purchase History**.
- Birth year, saves, settings, streak, names: stay on the phone. If the name is ever sent to a server (invite codes, D84; challenge links, D124c), add **User ID / Gameplay Content**.
- Share card: the player sends it through Apple's share sheet; nothing comes to us.
- App Analytics and Xcode crash reports: Apple's.

**The support email line (OPEN):** Apple lets you skip data that is "optional to disclose" only if all four of its tests pass, including that the player's name or account is shown on the form and they choose to send it each time. A player writing from their own Mail app probably passes, but it is a judgment call. Declaring it costs nothing and can't be wrong; rec: declare it.

**Things the label forces in the build** (for the lane that adds ads): the tracking prompt asked only for 13 and older and only behind our own card (D126), non-personalized ads and child-directed flags for under 13, Google's consent message for EU and UK players, the privacy manifests (section 1 step 10), `app-ads.txt` on the website. The privacy policy must say the same as the label.

**Age laws (OPEN, lawyer and the Unity lane, new since the 9 Dec age ruling):** Texas (SB 2420, in effect from 4 Jun 2026, still in court), Utah (new accounts from 6 May 2026) and Louisiana (from 1 Jul 2026) now have app-store age laws. Apple's tools for them are the **Declared Age Range API**, the Significant Change API and a new StoreKit age rating property; developers in Texas must get parental consent for minors and re-ask after a "significant change". Our plan (one neutral birth-year question) may not be enough in those states. Ask the lawyer whether the game must adopt Declared Age Range at launch, and if so it replaces or feeds the birth-year question.

## 5. Age rating answers

Apple replaced the rating system in 2025: tiers are now **4+, 9+, 13+, 16+, 18+** on iOS 26 and later (older devices still see the old 4+, 9+, 12+, 17+ scale). So the 6 Dec "12+" ruling and the 9 Dec "13+" ruling are the same intent; **13+ is the tier name now**. New questions had to be answered by 31 Jan 2026 for existing apps; a new app answers them all on its first submission.

Proposed answers (each must be true of the release build; the owner answers in App Store Connect):

| Section | Question | Answer | Why |
|---|---|---|---|
| In-app controls | Parental controls | No | none in the game |
| | Age assurance | **OPEN** | a birth-year question is not clearly "age assurance"; depends on section 4's age-law answer |
| Capabilities | Unrestricted web access | No | links only to our own pages |
| | User-generated content | No | names are word-list or filtered and stay on the phone; Game Center names are Apple's (re-check if typed names ever show to other players) |
| | Social media; Messaging and chat; Shared location | No | |
| | Advertising | **Yes** | ads at launch |
| Mature themes | Profanity or crude humor | **Infrequent** | trash talk and taunts (insult-style humor); p_upyours is out (6 Dec) |
| | Horror or fear; Alcohol, tobacco or drugs; Dating | None | re-check signs and crowd gags for any drink or tobacco |
| Medical or wellness | both | No | |
| Sexuality or nudity | Mature or suggestive themes | **Infrequent** | p_twerk is in (6 Dec); that reads as suggestive. Remove it and this becomes None |
| | Sexual content or nudity; graphic | None | |
| Violence | Cartoon or fantasy violence | **Infrequent or Frequent (owner's honest call)** | brawls with knockouts, hit-by-pitch, charging the mound, take-out slides; "Frequent" alone puts the app at 13+ |
| | Realistic violence; graphic violence | None | |
| | Guns or other weapons | None | **check** the alien soldier and other bodies carry no weapon |
| Chance-based | Gambling; simulated gambling | No | |
| | Contests | No | no prizes for winning boards |
| | Loot boxes | No | no paid random rewards (rule); daily gifts are shown in full |
| Made for Kids | | No | not the Kids category (`port/MONETIZATION.md`) |

**What that gives:** with violence answered "Infrequent", Apple's tables point to **9+**; with "Frequent", **13+**. The 13+ ruling was made for the ads and data rules, not the content. **OPEN:** whether App Store Connect lets an app choose a higher rating than its answers give (I could not confirm it on Apple's pages). If it can't, 9+ is fine for the store, and the in-game age question still decides ads and tracking for under 13s. Either way, answer honestly: a wrong answer is a rejection or a removal.

## 6. Rights checklist (before answering the content-rights question)

App Store Connect asks whether the app contains third-party content and whether you have the rights to all of it. Answer "yes, and I have the rights" only when every row below is green. Proof = a dated screenshot or PDF of the license or plan page, kept with the asset list.

| Asset | Where it stands (from the repo) | What clears it | Who | Status |
|---|---|---|---|---|
| **Tripo models** (54 bodies, 16 props per D92; air props and portraits since) | Plan unknown (D92 open) | Tripo's own help page (checked 10 Dec) says paid subscribers own and may sell their outputs; it says nothing clear about free-plan outputs. Dated screenshot of the plan used for each batch | Jose | OPEN |
| **Mixamo** characters and clips (Ely, Vanguard, Exo Gray, crypto, alien soldier, 22 total) | Adobe allows use inside games, not as standalone files | Save Adobe's terms page with the date; confirm none came from anywhere else (D92 q2). **Also:** this public repo holds the bodies and clips as files, which may count as handing them out (`LEGAL_DUE_DILIGENCE.md` 1); making the repo private fixes it | Jose | OPEN |
| **Bodies from the Drive** (racer, zlorp, drake, maynar, jones, parker, exo red, dreyar, david, jolleen, abe, romero, astra, brady, demon, olivia, dummy) | "Source and licence to confirm" (`CREDITS.md`) | Source for each, or replace | Jose | OPEN |
| **Sounds in `sfx/`** (crowd, umpire, organ, effects, horns, gags) | Placeholders from online sources; **cannot ship** (`CREDITS.md`) | D93 ruled: remake as little as possible, replace the clearly risky ones first (org_neenaa); the rest made in code, by a paid AI tool whose plan grants commercial use, or recorded by Jose | SOUND lane, Jose | OPEN, due 23 Dec |
| **Jose's own sounds** (throw1, throw2, jp_whoosh1 to 4?) | D92 q3 unanswered | His yes that he recorded them | Jose | OPEN |
| **ElevenLabs sounds and music** (theme, stings, trail sounds) | Made on a paid plan (`PRELAUNCH_LIST.md` 104, 120) | Dated screenshot of the plan and its commercial-use terms; nothing that sounds like a known song or chant (`port/MUSIC.md`) | SOUND lane, Jose | OPEN |
| **Music: the 5 menu theme candidates** | Source not in this repo's notes | Where they were made and on which plan | Jose | OPEN |
| **Fonts:** Russo One, Saira Condensed | Open Font License | Keep the license text; list in the credits screen | Unity | likely OK |
| **Fielder's glove** (Sketchfab, CC BY 4.0) | Credit to players required | Credits screen line (`CREDITS.md` has the wording) | Unity | OK once credited |
| **Sky panorama** (ESO, CC BY 4.0) | Credit required | Credits screen line | Unity | OK once credited |
| **Earth** (NASA Blue Marble) | Public domain | Credit is polite; never imply NASA backs the game | Unity | OK |
| **Moon surface maps, star field** | "Supplied by the owner; source to confirm" | Source, or replace | Jose | OPEN |
| **Motion capture from Jose's Rokoku videos** | His own videos | A signed release from anyone else who appears in them | Jose | check |
| **Canva art** (mocks, store screenshots, card frames, app icon and logo if made there) | Canva used by standing rule | Canva's content license allows use in products for sale, but as far as I know it **doesn't let stock elements be part of a trademark or logo**. **OPEN:** confirm on Canva's license page; make the logo and icon from original shapes, or have a designer do them (`port/BRANDING.md` rec) | dispatcher, Jose | OPEN |
| **Google Mobile Ads SDK, Unity engine** | Their licenses | Third-party licenses screen; Unity plan and splash-screen rules | Unity | check |
| **Names:** Moonshot Mayhem, Krakens, Comets, made-up sponsors, "Home Run Derby" mode name | First pass done (`port/TRADEMARK_CHECK.md`); lawyer pass recommended this month | Trademark filing on the name; the lawyer's word on Krakens and on "Home Run Derby" (section 2 note) | Jose | OPEN |
| **Dances and celebrations** (dance names used as labels) | Flagged in `LEGAL_DUE_DILIGENCE.md` 4 | Lawyer glance at the list | Jose | OPEN |

A **credits and third-party licenses screen** in the game covers the CC BY credits, the font licenses and the SDK notices in one place.

## 7. Other forms on the way to the store

- **Accessibility Nutrition Labels** (App Store Connect, new in 2025): say which accessibility features the app supports on iPhone (for example larger text, sufficient contrast, reduced motion). One developer reported an app stuck in "Processing" until this section was filled; not confirmed by Apple. Rec: fill it in honestly before release (the color-blind mode in the D95 cut list would count).
- **Content rights** (section 6), **export compliance** (section 1 step 9), **EU trader** (section 1 step 3), **privacy policy URL** (required even for "Data Not Collected").

## 8. App Review notes draft

> No account or login is needed. Game Center sign-in is optional. To see ads, finish one full game (forced ads are off on a player's first day; use the optional reward offer after a game). The MVP Pass and the cosmetic store are in the Store tab; Restore Purchases is in Settings and the Store. The game is fully playable offline.

(OPEN: confirm the tab names and that the first-day ad rule doesn't hide ads from the reviewer; if it does, say how to see one.)

## 9. Open items only Jose can settle

1. **D38:** personal or company Apple account, and enroll now. Blocks TestFlight on 1 Jan.
2. **Domain and website** with privacy, terms, support and a game-only support email.
3. **EU trader status:** OK with his contact details showing on the EU store page, or set up a business address or company first.
4. **D92:** Tripo plan screenshot; which sounds he recorded himself; where the 5 theme candidates came from; the source of the Drive bodies and the Moon and star textures.
5. **Make the design repo private?** It holds Mixamo files and placeholder sounds in public (`LEGAL_DUE_DILIGENCE.md` 1).
6. **Age rating:** answer the violence question (infrequent or frequent), and keep or drop p_twerk.
7. **Lawyer pass this month:** the name, "Home Run Derby" as a mode name, Krakens, the Texas, Utah and Louisiana age laws, the privacy policy and terms.
8. **D124 and D126:** analytics and ads plans, since they decide whether the label is A or B.
9. **Subtitle pick:** A, B or C.

## Sources (Apple and partner pages read 10 Dec 2026)

- Apple, platform version information (promotional text, description, keywords limits): https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information
- Apple, app information (name and subtitle limits, categories, content rights, bundle ID, SKU): https://developer.apple.com/help/app-store-connect/reference/app-information/app-information
- Apple, screenshot specifications: https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications
- Apple, TestFlight overview: https://developer.apple.com/help/app-store-connect/test-a-beta-version/overview-of-testflight/
- Apple, SDK minimum requirements (Xcode 26 since 28 Apr 2026): https://developer.apple.com/news/upcoming-requirements/?id=04282026a
- Apple, age rating updates: https://developer.apple.com/support/upcoming-requirements/requirement-20260131a
- Apple, age ratings values and definitions: https://developer.apple.com/help/app-store-connect/reference/age-ratings-values-and-definitions/
- Apple, app privacy details: https://developer.apple.com/support/app-privacy-on-the-app-store
- Apple, age requirements for Brazil, Australia, Singapore, Utah and Louisiana: https://developer.apple.com/news?id=f5zj08ey
- MacRumors on Texas SB 2420 (3 Jun 2026): https://www.macrumors.com/2026/06/03/apple-app-store-texas-sb-2420/
- Apple, apps without EU trader status removed: https://developer.apple.com/news/?id=einwn76m
- Apple, Accessibility Nutrition Labels: https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels
- Google, Mobile Ads Unity plugin data disclosure: https://developers.google.com/admob/unity/privacy/data-disclosure
- Tripo, commercial use: https://www.tripo3d.ai/help/privacy-policy/can-i-use-models-commercially
- Trademark records, HOME RUN DERBY (serial 90570474): https://trademark.justia.com/905/70/home-run-90570474.html
