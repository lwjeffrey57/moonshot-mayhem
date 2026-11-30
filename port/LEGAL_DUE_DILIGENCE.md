# Legal due diligence before launch (checklist, 29 Nov)

**This is not legal advice.** It is a list of things to look into, written by an AI for an owner who has never launched an app or a game. A lawyer who works with games or apps should go through it before launch; an hour or two with one, with this list in hand, is money well spent. Items marked **NOW** are worth looking at before launch because they already apply.

Companion files: `SECURITY_AND_LAUNCH.md` (security and privacy rules), `CREDITS.md` (where each asset came from), `GROWTH_INCENTIVES.md`, `MARKETING.md`.

## 1. Things that already apply (NOW)

- **The repo and the game link are public.** `lwjeffrey57/moonshot-mayhem` on GitHub is public and the playable page is "anyone with the link". They contain the placeholder audio (taken from online sources), the Mixamo characters and animation clips, and models whose source is not yet confirmed (`CREDITS.md`). Two questions for a lawyer or a careful read of the terms: (a) is hosting uncleared audio publicly a problem even before launch (it is being distributed, just not sold); (b) Mixamo's terms allow use inside a game but not handing out the characters and animations as standalone files, and a public repo holding the converted clips and bodies may count as that. The simple fix for both is to make the repo private and keep the play link to people you choose. (Owner's decision; making the repo private may need access set up again for the web session.)
- **Keep the asset list honest.** Every model, clip, sound, font, texture and name: where it came from, its license, and proof (a receipt, a screenshot of the license page with the date). `CREDITS.md` is the start; several lines there still say "source and licence to confirm".

## 2. The business itself

- **A company to own the game** (an LLC is the usual choice): it holds the rights, signs the store agreements and takes the liability instead of you personally. Ask an accountant or lawyer which state and what it costs to keep up.
- **The Apple Developer account in the company's name**, not your personal one (it needs a D-U-N-S number, which is free but takes time). Moving an app between accounts later is possible but a nuisance.
- **Apple's paperwork:** the paid apps agreement, banking and tax forms; the Small Business Program (lower commission under a revenue cap) is worth applying for. Apple collects and remits sales tax in most places as the seller; your income tax is still yours.
- **A separate bank account** for the company, and records of what you spend on the game.

## 3. The name and the brand

- **Trademark search on "Moonshot Mayhem"** (games and apps), then consider registering it. Do this before the handles, the domain and the store listing are committed to.
- **Everything else that is named:** the Comets, the Krakens, the Lunar League, the park, player names, perk names, the made-up ad brands on the wall. Two to look at first: **"Krakens"** (a major professional hockey team is the Kraken) and **"Comets"** (used by real teams). Rule already in place: nothing resembling real teams, players or leagues, in looks, names, colors or logos.
- **Domain and handles** under the company, with the brand email.

## 4. Who owns what is in the game

- **Work made with AI tools.** Code written with Claude, models made with Tripo, anything else generated: read each tool's commercial-use terms, and know that in the US purely AI-generated material may not be protectable by copyright on its own. Your design, your choices and your edits matter. Keep a record of what was made how.
- **Mixamo (Adobe).** Characters and animations are used here under Adobe's terms for games. Before launch confirm the current terms still allow a commercial game, and decide whether the shipped game keeps Mixamo bodies or replaces them with your own (your own characters are also better for the brand).
- **Anything from a marketplace or the web** (Sketchfab glove, the sky panorama, the Moon textures, the bodies from the Drive): the exact license for each. Some require credit shown to players (already noted in `CREDITS.md`); some forbid commercial use.
- **People.** If anyone else contributes (an artist, a sound designer, a voice, a friend who helps, someone whose movement or voice is recorded), get a short written agreement that the company owns the result, and a release for their voice or likeness. This includes your own recordings of other people.
- **Dances, gestures, songs and catchphrases.** A dance move by itself is generally not protected, but its music and its name are, and a recognizable signature celebration can still draw a complaint. Already ruled out: "Day-O" and anything imitating it; no song's name or letters on screen. Have the lawyer glance at the celebration list (the letters dance, the Macarena-style one, the well-known dance names used as labels).
- **Fonts and engine.** Russo One and Saira Condensed are under the Open Font License (keep the license files). Unity's own terms: which plan you are on, the revenue thresholds, and the splash screen rules. A third-party licenses screen in the game.
- **Other games.** No art, sound, names, levels or look taken from another game; references are for inspiration only and their screenshots stay out of the repo and the marketing.

## 5. Privacy and kids

- **Decide the age rating early.** Kids will want to play a cartoon baseball game. Things that push the rating up: the brawls, the crude taunt (`p_upyours`), any chat, any purchases. Simplest safe path: collect nothing, no chat, and keep the crude gesture behind a switch or out.
- **Children's privacy law** (COPPA in the US, similar rules elsewhere): if the game is aimed at or knowingly used by children under 13, collecting personal data needs verifiable parental consent. Collecting nothing avoids it.
- **A privacy policy and Apple's privacy labels** that match what the app really does, every SDK included. They are required even if the answer is "we collect nothing".
- **GDPR / CCPA** once there are accounts, analytics or email: consent, the right to delete, a contact.
- **The performance reports** the web prototype sends (device type, frame rates) are fine for private testing; the launched game must not send anything like them without it being in the policy and the labels.
- **Email and marketing:** collecting emails brings anti-spam rules (clear consent, an unsubscribe that works, a postal address in the US).

## 6. Store rules and money

- **Apple's review guidelines:** purchases only through Apple's system, restore purchases, no misleading prices, an in-app way to delete an account if accounts exist, a working support link.
- **No loot boxes or paid random rewards, no paid currency** (already the plan): they bring gambling-style rules in some countries and disclosure rules on the store.
- **Terms of use / end-user license:** Apple's standard one applies by default; a custom one is worth having once there are accounts, purchases or online play.
- **Export compliance question** at upload (does the app use encryption): a normal game using only standard HTTPS usually qualifies for the exemption, but answer it truthfully.
- **Refunds and subscriptions,** if any, follow Apple's rules, not yours.

## 6b. What a player has to be shown or agree to, and what the store asks of you (launch checklist)

Plain version first: for a game that collects nothing and has no accounts, players do NOT have to tick a box. Apple's standard license covers the app automatically. The moment there are accounts, purchases, online play or any data collected, players should be shown the terms and the privacy policy and agree to them. A lawyer confirms which side of that line the launch version is on.

**Inside the app**

- [ ] **Privacy policy:** a link the player can open from the menu (required by Apple for every app, even one that collects nothing; it then simply says so).
- [ ] **Terms of use / license:** Apple's standard one applies if you do nothing. Write your own, and link it in the menu, once there are accounts, purchases, online play, user names or chat.
- [ ] **Agreeing to them:** if accounts exist, show both at sign-up with a clear "I agree" (and keep a record of which version was agreed to). Ask again when they change in a way that matters.
- [ ] **Age:** decide what happens for young children (see section 5). If personal data is collected at all, an age question or a parent's consent may be needed before it is.
- [ ] **Permissions, each asked only when needed and with a plain reason:** notifications (for the daily reward reminders in `NOTIFICATIONS.md`), tracking (Apple's "Ask App Not to Track" prompt, only if any SDK tracks; the plan is none), photos or the microphone only if a feature ever needs them (saving a clip may need photo access).
- [ ] **Delete my account** inside the app, if accounts exist (Apple requires it).
- [ ] **Purchases:** a "restore purchases" button, prices shown clearly before buying, and for any subscription the length, price and how to cancel (if there are ever purchases).
- [ ] **Credits and third-party licenses screen** (some licenses require the credit to be shown: see `CREDITS.md`).
- [ ] **A way to reach you:** a support email or page, in the app and on the store page.
- [ ] **Sign-in:** if any third-party sign-in is offered (Google and so on), Apple also requires "Sign in with Apple".

**In App Store Connect (the store's own forms)**

- [ ] The privacy "nutrition labels": a questionnaire about what data the app and every SDK in it collect. Must be truthful and kept up to date.
- [ ] The age-rating questionnaire (violence, crude humor, gambling-like features and so on).
- [ ] A privacy policy web address, a support web address, and contact details for Apple's reviewers.
- [ ] The content-rights question: you declare that you own or have licensed everything in the app (this is where the uncleared audio and unconfirmed models would be a false statement).
- [ ] The export-compliance question about encryption.
- [ ] Paid apps agreement, banking and tax forms, if anything is sold.
- [ ] For selling in the European Union: your "trader" contact details may have to be shown on the store page.
- [ ] If any SDK is included: its privacy manifest and Apple's "required reason" declarations (Unity and its packages supply most of this, but it must be checked for the final build).
- [ ] The Kids category has stricter rules (no third-party ads or analytics, a parental gate before links out): only choose it deliberately.

**Things Apple's reviewers reject for (from a list the owner shared, 30 Nov)**

- [ ] Nothing in the release build is unfinished or marked "coming soon" (the perks marked "soon" either work or are gone).
- [ ] The layout is right on iPad, checked on the release build itself.
- [ ] Store screenshots are taken from the release build and show only what is in it; anything paid is labeled as paid.
- [ ] Support and privacy links open real pages on the day of submission.
- [ ] If there is any login: a working test account with every feature unlocked, given to the reviewer in the review notes.
- [ ] The app is a real app, not a website in a wrapper (the Unity build, not the web prototype).

**Outside the app**

- [ ] A simple website with the privacy policy, the terms and a contact address (the store needs the links to go somewhere).
- [ ] If a community space is opened (Discord or similar): its own rules, moderation, and an age floor that matches that platform's.
- [ ] Rules for any giveaway or contest (section 7).

## 7. Marketing and promotion

- **Paid or gifted creators must disclose it** (the FTC's rules in the US: a clear "ad" or "sponsored"). Put it in whatever you agree with them.
- **Giveaways, contests and sweepstakes** have their own laws (official rules, no purchase necessary, some states and countries need registration) and each platform has promotion rules.
- **Rewards for following or sharing:** allowed on some platforms, restricted on others; see `GROWTH_INCENTIVES.md`.
- **Clips:** nothing in them that is not cleared (sound above all), no real teams or players, no other game's footage, no music you do not have the right to use (platform music libraries usually do not cover business accounts).
- **Claims:** do not say "official", "licensed" or "endorsed by" anything that is not.

## 8. Online features, when they come

- **Chat and player-made names:** moderation, reporting, blocking; or leave them out. Hosting anything players upload brings takedown duties.
- **Leaderboards, multiplayer, purchases:** the server rules in `SECURITY_AND_LAUNCH.md`, and terms that let you remove cheaters.
- **A plan for a leak or a breach:** who is told, how fast, and by whom.

## 9. Good habits that cost nothing

- Keep dated copies of every license and receipt.
- Keep the private owner record out of every repo.
- No keys, passwords or personal emails in any file, commit or chat.
- Before launch, one pass with a lawyer over: the company, the trademark, the asset list, the privacy policy and terms, the age rating, and anything aimed at children.

## The owner's open decisions

- Make the repo private now?
- Which state and which kind of company, and when?
- Keep "Krakens" and "Comets", or rename before the brand is public?
- Mixamo bodies in the shipped game, or original characters?
- Does the launch version collect anything at all?
