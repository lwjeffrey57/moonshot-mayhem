# Moonshot Mayhem backlog

North star: a casual player picks it up and, by the end of the first nine outs, thinks they're pretty good at it. Then wants another game.

## Reminders for the owner (things he asked not to be allowed to forget)
- **Posts he shares (ongoing).** Each one is logged with a verdict in `port/SHARED_POSTS.md` (first four on 30 Nov: the aim-feel post, the GitHub repos list, the App Store wrapper, the Duolingo retention post). He has more saved; ask now and then.
- **How the game makes money (1 Dec).** Not decided. He asked about a Duolingo-style energy system; recommendation was no (limit rewards, never play). Options and trade-offs: `port/MONEY_AND_ENERGY.md`.
- **Branding strategy session (29 Nov).** He wants one before the look is locked: identity, logo, lettering, palette, shapes, voice. Agenda and what exists today: `port/BRANDING.md`. Raise it when the stadium and menus are being finished in Unity, and before any marketing art is made.
- **Organ recordings (29 Nov): DONE 1 Dec.** Seven arrived (Drive "organ 1" to "organ 7"), now `org_r1` to `org_r7` in the general rotation (BUILD 1047). Open: ask him whether any belongs to a special moment (rally, two strikes, new inning, new pitcher, last inning).
- **Make the repo private (29 Nov).** He said "we'll make it private eventually". Reason and what it touches: `port/LEGAL_DUE_DILIGENCE.md` section 1. Raise it again before any marketing starts or the game link is shared more widely.
- **Foul-ball sounds from the stands (29 Nov).** His verdict so far: "kinda mid", leaning toward removing them. He will playtest more before deciding. Do not add more of them; if he says cut, remove `FOUL_FILES` and the `fb_*` files here and tell Unity to drop `Core/StandsGag` sounds.

## Before going public
- SKIP TO PITCHING in the full game: owner (10 Dec) 'I don't think we'll keep skip to pitching in the full game.' Decide before the 29 Dec freeze whether to remove it (fixed for now: the third out ends the half).

- **The new player's first experience (owner, 3 Dec: "important for this to be extremely good").** The plan is `port/FIRST_TIME_EXPERIENCE.md`: store page, first open, first swing inside a minute, a promised first homer, the first results screen, the reason to come back, and testing it on people who have never seen the game. Waiting on his rulings D20 to D24. Not built yet.
- Replace all ripped audio (crowd pops, boos, umpire calls, crushed-ball effect) with original or licensed sound.
- Set the tutorial back to showing once, not on every launch.

## Next up
- **Audio design (crucial).** Original sound set: bat cracks by contact quality, mitt pops, layered crowd, Juice/Overdrive stingers, menu sounds. Longer crowd bed, more cheer variations, chants.
- **Home vs away crowd dynamics**, audio first, then visual: the crowd reacts differently depending on who is at the plate and who is winning.
- **Overdrive look.** A clearly different feel when it is on (reference: the Gamebreaker moment in NFL Street), by changing the scene itself rather than the screen border.
- **Stadium design pass.** Decide what Moonshot Park is (dome or open sky, landmarks, where Earth sits, lighting mood) and build to it.
- **Frame rate.** Next candidates: merge the stadium's many small pieces, tune render resolution.
- **Real player models** instead of one shared character for everyone.

## Audio still needed
Recordings to find or make (the game currently fakes most of these by reshaping the few cheers it has):
- Crowd groan ("aww"), two or three versions.
- Rising "ohhh" as a ball climbs, 2-4 seconds, a couple of versions.
- A real surprised gasp for hard-hit balls that get caught.
- Medium cheers for singles and doubles, three or four different ones.
- Bat cracks in three tiers: weak, solid, crushed.
- Umpire "SAFE!" call (the out call exists; safe does not), for quick time events and close plays.
- Hit-by-pitch: a real ball-off-the-body thud and a grunt (the current one is synthesised), plus punch and kick impacts for the brawl.
- Juice pitch sounds, a different one per pitch (the crushed-contact effect, pitched down, is the placeholder for all of them).
- A pitch-release sound and a catcher's-mitt pop that cut through on a phone speaker.
- Electrical zap and power-down hum for the short circuit; an Overdrive activation sting.
- More organ riffs and a chant or two.

## Home-run show (the soul of the game)
- **All the show pieces on one homer (owner, 5 Dec, D41).** Jets, lights, lasers and aerial shots playing together on one timeline. After launch; the three from-below jet shots go in for launch.
North star for these: the over-the-top screen animations a bowling alley plays after a strike. Loud, silly, instantly readable, a
different one each time, and a reason to want the next one. Reserved for no-doubters and Overdrive homers so they stay a reward.
- Built so far: power surge / short circuit, ball leaves orbit, satellite knocked out, laser show, lights out (smashed light tower), walk-off.
- Ideas to pick from:
  - The scoreboard takes over with a full-screen cartoon: a ball smashing through the glass, a rocket launching, an alien abducting
    the outfielder, a slot machine landing on three baseballs.
  - A UFO drifts over the park and beams the ball up.
  - The Earth in the sky gets a ring of fireworks, or the ball visibly lands on it with a tiny puff.
  - The crater behind the wall erupts like a geyser; a moon buggy does a victory lap on the warning track.
  - The crowd does a card stunt that spells the hitter's name or number.
  - The mascot (to be designed) rides the rocket, or the rocket actually launches.
  - Low-gravity confetti that falls in slow motion across the whole field.
  - A giant foam-finger blimp, a marching band of astronauts, a disco-ball moon.
- Rules of thumb: under four seconds, skippable, never the same one twice in a row, and each one gets its own sound.

## Modes
- Single-player mode ideas (1 Dec): challenge path, 100-floor tower with lives, galactic conquest. Write-up and recommendation: `port/SINGLE_PLAYER_MODES.md`.
- Home Run Derby (reuses everything; best value).
- Easy mode and exhibition (today's game plus a difficulty dial). Easy Swing (timing only, auto-aim) moved up as D105, 8 Dec.
- Skill challenges.
- Mini season with roguelike upgrades.
- Challenges.

## Gameplay
- **Lefty vs lefty (owner, 5 Dec: "Left vs right we can do after").** A same-side edge for the pitcher by the numbers. Not at launch. Notes: `port/LEFT_HANDED_PITCHERS.md`, review 283 and 340.
- **More Juice pitch types.** BUILT: Freeze Frame, Double Trouble, Riser, Gear Shift, Boomerang, Knuckler, Sky Drop (thirteen in all).
  Still open: a sound for each, tuning how hard each is, checking every trail on a phone. Before: Meteor, Zig-Zag, Corkscrew, and the Overdrive-only Supernova, Ghost Ball and Black Hole. Each new one
  needs its own movement, colour, trail shape and (eventually) sound. Ideas to start from: a pitch that stops dead and restarts, one that
  splits into two balls with only one real, a riser that jumps late, one that changes speed mid-flight, a boomerang that swings wide
  and comes back, a knuckler that jitters, one that drops out of a high lob.
- Difficulty levels: hide the timing target, later ring, pitch-colour cues, smaller power core, tighter windows.
- Give CONTACT a real job (two-strike protection, contact builds Juice, and so on).
- Hit by pitch: done, including the brawl (charge, three exchanges, knockdown). Still open: benches clearing, ejections, a quick time event to decide it.
- Clips still unused: the flat-brim cap and pants models (need fitting to the characters), the goalkeeper dive if a second dive is wanted.
- Stealing bases (needs a one-tap control design first).
- Pitching, not only hitting (effectively a second game).
- Fielder alignment and depth, dives and jumping catches.
- **Quick time events.** BUILT (first version): arrow-code events at the plate, breaking up a double play, stretching a hit, tagging up.
  The GO button is offered on every eligible hit for now; once the mechanic is tuned, offer it only some of the time so it cannot be farmed.
  Still open: a real slide and tag animation, the catcher taking the throw, tuning the clock, more scenarios (robbed homer, brawl, duel).
  Original note: a short burst of input at a big moment, with something real riding on it.
  - Input idea: a sequence of direction presses that has to be entered in order before time runs out, the way stratagem codes work in
    Helldivers 2. Arrow keys on desktop; on a phone, an on-screen d-pad that appears only for the event (leading idea), in place of the aim
    stick so the left thumb is already there. Flicks of the stick or swipes are the fallback if the d-pad feels cramped.
  - Stakes: get it right and the play goes your way; miss it and it goes the other way. Longer or faster sequences for bigger moments.
  - First example: a play at the plate. The runner comes home, the throw beats him, and a correct sequence has him go in with a running
    scissor kick that knocks the ball loose from the catcher: safe. Miss it and he is out.
  - Other places it could fit: beating out an infield hit, breaking up a double play, a robbed homer at the wall, a brawl after a
    hit-by-pitch, the Overdrive duel.
  - Needs: plays at the plate (runners are never thrown out at home today), new animations (the kick, the catcher losing the ball),
    and a rule for how often it comes up so it stays an event.
- A short "last swing" breakdown.

## Presentation
- Announcers: two original characters, captions first, voice later.
- Identity homework: the shouts over the hitter's head after a homer (placeholders are in) and the call-out wording generally.
- Lore: why baseball is on the Moon, the Comets and Krakens, batter bios.
- More celebrations and batting stances (Mixamo clips).
- Pitching change: the outgoing pitcher walks off the mound dejected before the new arm comes in.
- New stadiums.
- Fielder ready-stance clip; the unused on-deck clip.

## Marketing (for later)
- **Share your game.** A one-tap share from the final screen: a ready-made post such as "I hit a 512 ft moonshot and beat the Krakens 14-9
  on Moonshot Mayhem", with the score, rating and best moment filled in, a link to the game, and ideally a generated image card.
  Also shareable single feats ("left orbit", "won an Overdrive duel", "walk-off homer").

- **TikTok and Instagram Reels.** Short vertical highlight clips as the main way people find the game.
  - What to post: the moments that need no explanation in three seconds. Satellite knocked out, ball leaving orbit, the short circuit on
    the scoreboard, an infielder getting drilled, a diving catch, an Overdrive duel, a walk-off, the wildest walk-ups and celebrations.
  - Format: 6 to 15 seconds, vertical, the big moment inside the first two seconds, the game's name and link on screen at the end.
    The phone layout is already vertical, so a screen recording is the right shape with no editing.
  - Series ideas: "moonshot of the day", longest homer of the week, "can you beat this score", a new walk-up or celebration each post.
  - Needs before posting: original audio in place (ripped crowd and umpire sounds will get clips muted or taken down), a clean way to
    record (see below), and the link going somewhere a new player can start in one tap.
  - Possible in-game help, later: a "save that clip" button that records the last few seconds of play, and a clean-HUD replay mode so
    clips are not covered in buttons. Pairs with the share button above.

## Motion capture (parked until we really need it)
- Mixamo cannot capture; it is only the library and the skeleton everything uses. Capture needs a video-to-animation tool, then an FBX on the Mixamo skeleton.
- First choice to try: Rokoko Vision free tier (30 s of video a month, FBX export); about $12 for one month of 600 s would cover a full batch.
- Check before shipping: commercial-use terms of the tier used, and that the export lands on the Mixamo skeleton.
- Best uses: baseball-specific moves the library lacks (bat flip, follow-through, slide, tag, pitcher's delivery, the owner's own celebrations).

## Known gaps in testing
- Audio has never been listened to by the developer side; all levels and mixes need a human ear.
- Real-phone frame rate and feel are only checked on the owner's iPhone XR.
- Many cutscenes and effects have only been checked as stills, not in motion.

## Quick time event audio
- Proper sound cues for getting it right: a ding per correct arrow (rising), a build-up for the mash meter, a tick/tension loop and a hit sound for the needle game. Synth tones are in as placeholders (made louder 2026-11-23); replace with recorded sounds.

## Badges (built 2026-11-23, first pass)
- 23 badges, gold toast on unlock, badge case on the title screen, kept per device.
- Ideas not built: tiers (bronze/silver/gold), a badge shown on the end-of-game screen, hitting for the cycle, a no-strikeout game, beating each pitcher, career counters (100 homers), sharing a badge card for TikTok/Reels.

## Bat ring (PCI) settings
- Built 2026-11-23: centre marker choice (none / dot / crosshair / ring), on the title screen and in the pause menu, saved per device.
- Ideas: marker colour and size, ring thickness, ring opacity, a colour-blind palette for the green/red zones, hide the fill and keep only outlines, a "pro" ring with no timing ring.

## Modes
- Story / roguelike campaign. Inspiration for the STRUCTURE only (nothing copied): the roguelike story campaign in a well-known sci-fi podracing game the owner likes: a run of events on a branching map, choices between stops, upgrades and crew picked up along the way, permanent unlocks between runs, a rival who keeps turning up. Ours: a barnstorming tour of Moon ballparks, drafting hitters (the different bodies), buying Juice/ring/speed perks between games, boss pitchers with their own Overdrive pitches, and badges as run goals.
- Home Run Derby.
- Teams and rosters: named clubs with their own lineups, bullpens, colours and home parks; pick your team; each body gets a name, number and ratings that fit it.

## Home-run distance
- Built 2026-11-23: a homer stopped by the scoreboard, batter's eye, seats or pole reads PROJECTED n FT (the number was always the projected carry).
- Ideas: a live distance counter that keeps climbing past the obstacle, a "longest ever" banner when the personal record falls, distance tiers that change the crowd and the call (400 / 450 / 500 / 550), a tape-measure graphic on the replay.

## Look and feel: one theme (started 2026-11-23)
- Done: every painted surface in the park (scoreboard, wall distances, signs) now uses the same display face as the screen text (Russo One); screen text is Russo One for headlines and Saira Condensed for small labels.
- Next: one colour palette written down and applied (navy / chrome / volt yellow / heat red / ice blue / Overdrive blue / Juice orange); one button shape; one callout style (size tiers: shout, call, caption); same plate style for badges, batter card, walk-up banner, hit info; emoji icons replaced with drawn icons in the same style; a short style guide in the repo.

## Player cards and perks
- A card per player: portrait (his body), ratings (power / contact / speed), handedness, a signature walk-up and celebration, and one PERK.
- Perk ideas: CLUTCH (bigger rings with two strikes), JUICED (starts every at-bat with a bar), WHEELS (showdowns are a tier easier), BAD-BALL HITTER (less penalty for chasing), MOON LEGS (extra carry), ICE (the pitcher's Overdrive closes in slower), BRAWLER (wins brawls more often), GLASS BAT (huge power, tiny contact ring).
- Rarity tiers, earned from badges/wins or packs opened between games; build a nine from your collection (ties in with teams/rosters and the campaign mode).

## Loading screen
- Done 2026-11-23: animation file cut from 6.5 MB to 4 MB (finger motion only kept where a bat is held); the sky photo waits until the players are in; build number shown on the title screen.
- Ideas to keep people interested while it loads: recorded commentary / a PA announcer reading the lineup, a tappable baseball that pops into fireworks, the badge case teaser ("3 of 25"), lore cards for each hitter with his portrait, a "today's pitcher" scouting card, last game's line score, tips with little looping demos.

## Lore: the Lunar League (started 2026-11-23)
- The full list of world-building questions for the owner is in `port/LORE_QUESTIONS.md` (1 Dec). Open conflict: the roster draft's four clubs (with Dusters and Phantoms) against the game's eight.
- Eight clubs, named for where on the Moon they play, each with a colour (on the halo board): Tranquility Comets (orange), Kepler Krakens (ice blue), Tycho Thunder (yellow), Apollo Aces (red-pink), Mare Mammoths (violet), Crater Kings (gold), Eclipse Outlaws (steel), Darkside Djinn (green).
- To do: logos, home parks, rosters built from the character bodies, rivalries, a league table.

## Rosters v1 (BUILD 513) — every player has his own body
**Tranquility Comets (home, you bat):** VASQUEZ (ely) · OKAFOR (exo red) · DELACROIX (olivia) · BRICKHOUSE (dreyar) · TANAKA (exo grey) · MONTOYA (parker) · ZEPHRA (jolleen, alien body; was Abernathy) · CRASH (dummy; was Jackson-Bell) · GORMAK (abe, alien body; was Kowalski). Ratings live in `LINEUP`.
**Kepler Krakens (field):** 1B R. ARCHER #47 (crypto) · 2B T. HOLLIS #7 (racer) · SS VREL #13 (alien) · 3B ZLORP #50 · LF DRA'AK #25 (drake) · CF XANDU #4 (jones) · RF M'NAR #30 (maynar). Range/jump ratings live in `KRAKENS`.
**Krakens arms:** J. MACDONALD #99 (van) · C. ROMERO #66 · L. HARGROVE #48 (L, astra) · BRAXX #40 (brady) · MALGOR #6 (L, demon).
Still shared/unused: catcher wears the house body; `david` body unused; Parker body is worn by Montoya only.

**Roster update (BUILD 548):** Comets order: R. VASQUEZ, O. DELACROIX, XENON (exo red; was Okafor), BRICKHOUSE, E. MONTOYA, VANTA (crypto; was Tanaka), ZEPHRA, CRASH, GORMAK. Krakens 1B is ARKON (exo grey; was Archer). Aliens, exo suits and the dummy go by one name.

## Shipping: minimum viable App Store build (freemium) — owner's note, keep in mind for every decision
Not being built yet; this is the target to steer by.
- **Free:** the current game (one park, Comets v Krakens, three innings), achievements, daily play.
- **Paid, cosmetic or content only (no pay-to-win):** extra teams/rosters, extra parks, walk-up and celebration packs, bat/trail/flame skins, a one-time "remove ads / supporter" unlock.
- **Retention before monetisation:** a reason to come back (daily challenge, season ladder or Derby mode), saved career totals (home-run feet tree already exists).
- **Hard blockers before any store submission:** replace ripped audio; confirm licences for every model, the moon maps, horn and claps; show the ESO sky credit; set TUT_EVERY_LAUNCH false; wrap the web build as a native app (Capacitor or similar) and test on real iPhones; privacy policy; age rating (cartoon violence: brawls, hit-by-pitch).
- **Design rule this implies now:** keep the game one self-contained file with assets loaded on demand, keep phone frame rate first, and keep names, sponsors and likenesses original (no real teams, parks or brands).

**Names (BUILD 550):** humans go by a simple first name: RAZOR (Ely body; was Vasquez), OSCAR (Delacroix), EDDIE (Montoya), BRICKHOUSE; Krakens TODD (Hollis), pitchers MAC, CARLOS, LEE.

**Roster (BUILD 553):** Comets: RAZOR (ely), VREL (alien body), XENON, BRICKHOUSE, DRAAK (drake body), VANTA, ZEPHRA, CRASH, GORMAK. Krakens field: ARKON, TODD, LIV (olivia body, SS), ZLORP, EDDIE (parker body, LF), XANDU, M'NAR.

## Asset sources to keep in mind
- **Mixamo** (current): characters and animation clips. Commercial terms still to be confirmed before shipping.
- **Tripo 3D** (owner's suggestion, from ads): AI text/image-to-3D model generation. Candidate when Mixamo runs out or for things Mixamo does not have: original characters (so no licence question over the look), stadium props (bullpen carts, mascots, vendors, the catcher's gear), ball/bat skins for the cosmetics shop.
  Before relying on it, check: (1) the licence on the plan used (commercial use and ownership of generated models), (2) whether its characters come rigged in a Mixamo-compatible skeleton or need auto-rigging (our clips are retargeted by bone name), (3) triangle counts and texture sizes, which must be cut down for phones (our bodies are ~1024 px textures, 512 on phones).

## Pitching (v1 shipped in BUILD 573)
The Krakens' half of the 2nd and 3rd is now played: the player pitches to three hitters (ZLORP, XANDU, M'NAR) from behind the mound.
- Delivery styles: TWO-TAP (default; tap THROW, tap again as the closing ring meets the target) and METER (tap to start, tap at the top for power, tap on the yellow line for accuracy). Flick-to-throw is still an idea, not built.
- Outcome model lives in `pdDecide` (swing/chase, contact, result) and reads location, release grade, pitch type, repeat/speed-change and the hitter's ratings in `KBAT`.
- Not in v1: Comets fielders making the plays (balls in play are a quick flight and a call), Juice/Overdrive for the pitcher, pitcher stamina, hit-by-pitch, steals, a tutorial, sound design, runner figures on the bases.
- The old dice roll (`cpuInning`) is still used when models are missing and in the automated tests.
- BUILD 574 added to pitching: a PITCH / SKIP choice before each half, hot and cold zones per hitter (on the pad) and a K zone at the plate with the catcher and umpire behind it, pitch ratings (velocity, control, break), pitcher stamina (carries between innings), Juice pitches (a quarter bar each; a strikeout earns a bar), and five pitching achievements.
- OPEN (owner): the current batting game is to become its own batter-only arcade mode; pitching stays in it only until modes are separated.
- OPEN (owner, unfinished note): "The higher the stamina and the ..." — sentence was cut off; ask what stamina should scale.

## Stadium art (owner is exploring outside help)
One excellent reusable ballpark before any others. If a stadium model is made elsewhere (Blender, a bought low-poly kit, Tripo), what the game needs:
- Format: a single .glb (preferred) or .fbx. NOT via Mixamo (Mixamo only handles humanoid characters).
- Scale and origin: metres; home plate at the origin, centre field toward -Z, ground at Y=0. Fence about 99 m down the lines, 122 m to centre, to match the game's physics (or tell me the numbers and I change the physics).
- Budget for phones: roughly 30-60k triangles for the whole park, one or two 2048 px texture atlases, lighting BAKED into the textures (the game uses no real-time lights on the park).
- Separate named pieces help: field, walls, stands, scoreboard, foul poles, so the game can still animate the board, the crowd wave and wall collisions.

- Defensive QTEs while pitching: when a CPU runner gets aggressive and stretches a hit (extra base, tag-up, going first to third), the player becomes the defender and gets a QTE to throw him out (mirror of the batting-side advance QTE).
- Pitching audio: perfect-release and good-release need proper sound feedback (the 8-bit beeps were removed; perfect currently has only the turbo "crush" sound and a crowd pop, good release is silent). Sound not chosen yet.
- Before release: set `PTUT_EVERY_GAME` to false (pitching guide currently runs every game for QC), same as `TUT_EVERY_LAUNCH`.
- Playtesting rule (standing): the most recently built animation/show is the first one a game triggers (`PLAY_NEWEST_FIRST`; currently the Apollo-site shot is the first well-hit Overdrive ball each game). Set false before release.
- Performance recorder (BUILD 644): each session writes a summary doc to the artifact database, collection `perf` (one doc per session id). Only signed-in players who own or are Contributors on the artifact can write; public-link visitors cannot. Read with ArtifactData list/query on `perf`; delete old docs when it grows.
- Defensive QTEs (BUILD 659): `dstretch2` / `dstretch3` in QTE_MOVES (`def:true`); triggered from `pdFinish` on a Kraken single/double with the next base open. Not yet done: plays at the plate, tag-ups, first-to-third on defence.
- BUILD 677: Vanguard removed (files deleted); `cfg.def` is Parker (stand-in fielder/catcher body). Fielders still swap to their own Kraken bodies later via `f.body`.
- BUILD 678 pitching balance (40-half sims, random locations, ~55% perfect releases): Krakens went from 0.05-0.10 to about 0.2-0.25 runs per three-batter half, average about .330, whiffs down from 52% to ~35-45% of swings. Levers: `pC` base in `pdDecide`, `qq` floor and the monster-shot gate in `pdResolve`, defence boost in `pdStart`.
- Not done: Comets-bodied fielders while the player pitches (would need a second rig per fielder; memory risk on phones).
- BUILD 679: defensive play at the plate (`dplate`): a run that scores on a single/double is sometimes contested; win and it comes off the board. Still not done on defence: tag-ups, first-to-third.
- BUILD 680: phones are LITE (no bloom pass), so the stutter test now compares the shadow map redrawn every frame vs every third frame (`window.__shLite`, verdict in localStorage `mm_shl`, reported under `ab`). Next suspects if that is not it: MSAA (`antialias:true`), then DOM compositing of the HUD.
- BUILD 681: Kraken hitters get a head shot on their walk-up card.
- BUILD 684 (performance): the Overdrive edge flames (#odv, #odp) and showdown glow (#duelv) ran ~13 infinite CSS animations all game at opacity 0; now paused (and the flame strips `display:none`) unless showing. Infinite animations running: batting 19 -> 7, pitching 20 -> 2. Prime suspect for the constant ~7% dropped frames on iPhone; confirm with the next perf reports. The A/B test now has three arms (base / shadow every 3rd frame / hud-lite) reported under `ab`.
- BUILD 687: download queue for model files (`DLQ`: 3 at a time, 4 attempts with back-off, `dlBoost` to prioritise; images retry too). Reason: phone reports showed `Load failed` on several bodies and sessions where no extra body ever loaded. Hitter-body wait before a Kraken walk-up cut to 2.5 s (first man) / 1.2 s (others) / 0 if its download failed.
- Stutter test results so far (iPhone, builds 684-686): base 7.3-8.7% slow frames, shadow-every-3rd 6.6-7.7%, hud-lite 7.3-8.5%: no arm clearly better, and pausing the hidden animations (BUILD 684) did not move it. Not shadows, not HUD animation, not triangles, not main thread. Remaining suspects: MSAA (`antialias:true`), the host app/iframe compositing, or 120 Hz display pacing (the histogram shows ~15% of frames under 12 ms paired with the long ones).

- Team select for Play Ball (owner idea, 1 Dec): see `port/TEAM_SELECT.md`. Waits on the club list, names and logos.
- Loading screens with tips, and the art on them (owner idea, 1 Dec): see `port/LOADING_SCREENS.md`. Art waits on the age-rating decision.
- Sound effects source to remember (owner, 1 Dec): VEED has a solid sound library if we run out of sfx. Before using any of it, read its license: stock libraries inside video editors are often licensed only for videos made with that editor, not for use inside a game or app. Get it in writing or pick sounds marked for any commercial use, and log each one in the asset list.
- Ballparks at other places in the solar system, each with its own gravity, sky and features (owner idea, 1 Dec): see `port/BALLPARKS_ACROSS_THE_SOLAR_SYSTEM.md`. After the Moon park is finished in Unity.
- Catcher receiving set (owner idea, 1 Dec): nine zone catches plus out-of-zone ones, blended with a reach to the exact spot; see `port/ANIMATIONS_TO_CAPTURE.md`. Unity.
- Revisit the stretch delivery (owner, 1 Dec: leave it out for now). His capture `k_p_stretch` faces about 120 degrees off the plate, toward first. To try again: turn the pitcher so his stride and release point at the plate, make the set position between pitches unmistakable (hands together at the belt, still), and show him stills from the batting camera BEFORE it ships. Off in the game (`STRETCH_ON=false`, BUILD 1054); Unity review 204.
- Base umpires (owner, 1 Dec): build them in Unity, not here; they carry his two out-call captures (k_ump_out, k_ump_out_hot). Unity review 205.
- 2B flip to SS on a double play (owner will film it, 2 Dec): field, spin right ~45 degrees, sidearm flip. See port/ANIMATIONS_TO_CAPTURE.md. OWNER FLAGGED a 4-6(-3) on #27 (20 Dec) as data: the missing flip animation shows; 'not too upset'. Flag file is the reference play when the clip exists (owner's capture or a licensed/mocap flip).
- "You beat X% of players" on the result screen (owner idea, 3 Dec, from a puzzle game's end screen: one big number, one line "Beat 77.87% of players!", a progress bar to the next reward, one green button to keep going). Best fit: the Daily Challenge result and the end of a Derby round, where everyone played the same thing. The percent must be real: it needs scores stored on a server, so it waits for the shared leaderboard. Until then the honest version is "your best yet" or "better than N of your last 10". Unity.
- NEW RECORD! moments (owner idea, 3 Dec): a loud call the instant you beat your own best, mid-play, not only on the result screen. The web build already tracks bests and says NEW BEST! in small text on the mode result screens (Derby, the weekly challenge, Cove Shots), nothing during play. Candidates: longest homer ever, hardest hit ball, most homers in a game, most runs in an inning, longest hit streak, best Derby round, longest Daily Challenge streak. Needs no server (saved on the phone). One record call per play at most, never over the main call. Unity; a good one for the launch build if it stays small (longest homer and best Derby round first).
- Clock cheating guard (owner rule on resume and no dodging, 4 Dec, review 300): stop a player changing the phone's date to replay a daily or save a streak. Needs a server clock.
- Weekly leagues with promotion and relegation (owner idea, 4 Dec, from a mahjong app's "Bronze League" screen). Each week you are dropped in a group of about 30 real players at your tier; your best scores that week (Daily Challenge, Derby) rank you; the top few move up a tier, the bottom few drop. Tiers in our own words, a ladder up through the minors to the Moon: ROOKIE BALL, SINGLE-A, DOUBLE-A, TRIPLE-A, THE SHOW, LUNAR LEAGUE. Each tier gets its own trophy statue on the plate look (review 299 shell). The join screen: one card, the ladder of statues with an arrow up, two lines ("Top 7 move up. Bottom 5 move down."), one PLAY button that goes straight into the game (review 291). Why after launch: needs accounts, a server, and enough players in each group to feel real; a group of bots at launch reads as fake. Keep it separate from the level titles (PROSPECT, REGULAR IN THE LINEUP and so on), which stay as the solo ladder. The standings screen (second screenshot, 4 Dec): tier name big at the top with a countdown to the week's end (2D 14H 05M); the tier's statue; a segmented bar and one line, "40 MORE TO MOVE UP" (and "SAFE" or "IN THE DROP ZONE" when that applies); your own row pinned at the top in the team color so you never scroll to find yourself; each other row shows rank, avatar, name, flag, score, and a live tag (PLAYING NOW in green, or "4m ago"), which is what makes it feel like real people; one big CONTINUE button straight into the next game. Ties share a rank. Mark the promotion line and the drop line in the list itself (a green line under the last spot that moves up, a red line above the first that drops). Third screenshot (4 Dec): once you are in the move-up spots the bar is full and lit and the line turns to defending it: "YOU'RE IN THE TOP 7. HOLD YOUR SPOT!" So the line has three states: how far to move up, holding a move-up spot, and in the drop zone ("4 MORE TO GET SAFE"). Your own score climbs live in the pinned row after every game you play, so a single game visibly moves you.
- DOUBLE STEAL: a new base-running play (runners on first and second go together). Wanted as a campaign PLAY CALL (review 322); not in either build yet.
- A grade (S to D) at the end of regular Play Ball games, like the campaign's run grade (review 324).

## From the 6 Dec radar sweep (after launch; details in port/RADAR_REPO_DRAFT.md and port/RADAR_CHAT_DRAFT.md)
- Campaign ideas held for later: Bulletin Board Material, Dog Days, Rivals Who Remember, Trade Deadline, Short Porch; the clutch spot, signing, club traits (`port/CAMPAIGN_LEAGUES.md`).
- Limited-time events and community goals.
- A career mode.
- Player against player without live play (play a friend's saved team).
- Music in the menus and the park.
- Rewards for linking an email; redeem codes.
- Controller support on PC.
- Android.
- Weekly Cup (D108, 8 Dec): weekly featured mode, points per win, Game Center recurring leaderboard, bracket cosmetics. Recommended for the first update.
- Play Ball team select revamp (owner, 8 Dec): let the player pick home or road (today only home).
- Foul-ball camera and presentation polish (owner, 8 Dec).

- Trail cosmetics on the shared TrailStyle system (owner, 9 Dec): rainbow, diamond, water, lightning trails, for batted balls / homers / the bat. The system is built with the Juice fire trails (SHOWS 12); the looks are the cosmetics job.

- **HR Challenge short show** (10 Dec, owner: "keep it in the back pocket"). After a round's 3rd homer, cut the flight .5 s after it clears the wall, show distance/points over the next windup, next pitch right away. Same pitches, same points. Would bring ELITE CLASSIC rounds from up to ~6.5 min to ~2.5 min avg (estimate). Pull it out if Challenge runs feel long.
- **Gacha with the player cards** (10 Dec, a friend of the owner suggested it; owner: "keep it in the back pocket"). D137 stands: no gacha at launch. If ever: card packs bought with EARNED currency only, published odds, pity counter, duplicates turn into coins or card XP, and cards stay cosmetic (paid = flashier, never stronger, D121).
- **Novelty bats** (owner, 10 Dec): plastic fat bat (our own name, never "Wiffle"), samurai sword, laser sword (original "plasma blade", never a lightsaber look or name). Cosmetic only. Routed to COSMETICS for build 16; blades proposed as premium store items.
- **MONEY CHECK owed** (10 Dec): challenges pay a regular ~232 coins/day on top of per-game coins (cp12); trophy steps add more. Before the store prices are set, check what coins buy and how fast (no lane owns MONEY right now; the M2 wallet holds the coins).
- **BLACK HOLE Overdrive show** (owner, 10 Dec; Fable, next week or the week after): a monster Overdrive homer tears open a black hole: the sky warps, the stars and park lights bend toward it, the ball spirals in, an event-horizon flash, a beat of silence, then a release. Fable feel/camera work; obeys the Earned Rule (the hit line leads it) and pace (skippable); the Black Hole trail and BH sound stay distinct.

- **D141 (5) stakes nudge + (6) pitcher tells** (owner yes 11 Dec, after launch): after 3 easy wins offer 'TRY ALL-STAR? x1.15 XP' (never forced); each boss pitcher gets a tell and a pet pitch so a loss teaches.
- **BLOWOUT SPEED-UP (HELD, owner 11 Dec: 'hold it until I play the knockout build'):** when he leads by 5+ late, the CPU's half-innings play fast or jump straight to the result. Ask him again once he has played the knockout / pacing build.
- **HOMER REPLAY from the 3D spray chart** (owner, 11 Dec): reuse the HR Challenge 3D mini-park spray chart as an instant replay of ONE homer: only that arc races out (the rest hidden or dimmed), with distance, exit velo and launch angle; a room to get creative with launch-angle graphics (an angle arc off the plate, a ghost of the launch line). Optional and skippable (pace of play). Rec: after launch unless SCREENS says it's under half a day.
- **3D mini-park as a SPECIAL HOMER camera** (owner, 11 Dec): the 3D spray chart's miniature park, slowly orbiting, as one more shot inside special Overdrive homer shows (the arc racing out over the model, the blue fire trail, the landing burst at its true spot and distance). Variety for the shows; must keep the one-flight rule (same flight as the real ball), no swell, skippable. Pairs with the one-homer replay above. For the OD SHOWS (Fable) lane after its 7 show fixes; rec after launch unless cheap.
- **HR CHALLENGE: BULLSEYE mode** [owner 11 Dec: every homer still scores its normal distance points; landing in a ring adds BONUS points by band (center most); a miss (seats/props/off the rings) gets no bonus; CAMPAIGN cost: v1 ~1 day, full 1.5-2 days (Game Center ID needs D38); WHEN: decide after watching progress over the weekend] (owner, 11 Dec): an alternate Challenge where, instead of the Tripo objects outside the park, several big ring targets (bullseye bands in colors) sit out there; points by where the ball lands (center ring most). Its own leaderboard, separate from the object-target Challenge. For variety and replayability. Builds on challenge_rules presets (CAMPAIGN 9) + targets/points (SHOWS). Original look (our own rings, colors and moon setting; no copying any existing game's targets). Landing must use the real landing spot (one distance/landing rule). Rec: first update after launch, unless CAMPAIGN says it's a cheap preset.
- **LEAVING SHOT on some normal homers** (owner, 11 Dec: 'that above-the-ball shot as it's leaving is a cool camera; wouldn't mind seeing it for some non-special homers, sparingly, if easy... on a ball that naturally has that launch angle and trajectory'). SHOWS 12 adds Fable's OD leaving shot (od_launch, 26 m ahead looking back) to the normal homer camera picks: rare (~5-8%), only for homers whose real launch angle/EV suit it (e.g. 28-40 deg, no-doubters), same one-flight / no-swell / 22 m rules, never repeated twice in a row. QUEUED for the Wed reset push, after the owner sees the shot in 15g.
- **NEW IN-THE-BOX CAMERA FROM BEHIND** (owner, 11 Dec): a homer camera from behind the batter that shows the ball's flight going out (like the OD swing hold the editor shows), POLISHED with how the batter gets out of the box: swaggy animations (bat drops, flips, admire) framed fully, never clipped or cut mid-move, no awkward foot slide, the bat landing in frame. For normal and OD homers; real launch angle off the bat (organic rule). The existing no-doubter shot 'from the line' stays as is (owner: fine). SHOWS 12, QUEUED for the Wed reset push with the leaving-shot job.
- **TWO WAYS INTO EVERY HOMER** (owner, 11 Dec): the opening beat of any homer, special OD shows included, can be either (a) the no-doubter in-the-box shot (from the line, the batter's admire/bat drop) or (b) an organic ball cam (the trail/behind view following the real flight), then the rest of that homer's presentation. More combinations so even the same kind of homer plays differently. Rules: always smooth, never jarring (clean cut or a real smooth move, nothing half-way); the real launch angle off the bat (organic rule); the choice follows the game (no-doubter roll -> (a) more often, otherwise (b)) and never repeats the same opening 3 times in a row. SHOWS 12 (normal homers + the picker) + OD SHOWS Fable (special shows): Wed push, with the behind-the-batter camera and the leaving-shot jobs.
- **TIMING AUDIT (Wed push, owner 11 Dec 'one clock, silky pace')**: read-only check of where the game breaks one clock: runners sped up or teleported to catch up, runners passing each other, fielders/ball on different time scales, skip/fast-forward that speeds only some things, foot slide from speed vs stride, pops between animations. Ranked list with fixes; then fix worst first. DO NOT break the skip 'bleed' the owner likes (jets overhead from the batting POV after a skip, light-show residue). Cheap lane (Fable or CAMPAIGN).
- **FIREWORKS LOCKER KIND (owner 11 Dec: "all of them, start Wednesday unless I decide earlier")**: COSMETICS builds a FIREWORKS kind (SHUFFLE-ready) with all ten looks: CLASSIC GOLD (starter), MOON DUST, CRATER POP, COMET TAILS, TEAM COLORS, DOUBLE DOWN (2nd bigger volley on 500+ ft homers, real distance), STREAK STACK (more shells per homer in the current streak), RINGS OF SATURN, SUPERNOVA (MYTHIC), NUMBERS (the homer's real distance written in sparks, long homers only). Earned via ladder rungs, streak road (SUPERNOVA with day-100), trophies (e.g. 10 homers over 500 ft for DOUBLE DOWN), a couple in the store once D121 rules. Fireworks fire only when the game already does (homers); end-of-show fireworks shot only while bursting (SHOWS 12 fix). Batch 1 (Wed): kind + CLASSIC GOLD, MOON DUST, COMET TAILS, SUPERNOVA; the rest after. SOUND: SOUND 2 makes a fireworks pack Wed, ADDITIONS ONLY (no replacing existing fireworks sounds): launch thump variants, a crackle tail, a soft shimmer for MOON DUST, a comet whistle, a big delayed boom for SUPERNOVA, a sparkle-writing fizz for NUMBERS; the rest reuse existing bursts with pitch/volume variation. Paid-plan sounds only.
- **NEW OD SHOW: ERUPTION** [owner ruled 11 Dec: OPTION 1, an Overdrive homer that REALLY STRIKES THE VOLCANO ANYWHERE wakes it and it erupts; the crater can't be reached by any real flight (Fable's probe: crater lava 222 m up / 585 m out, max ball height 231 m at 245 m out), so no crater landing needed; no park change] (owner, 11 Dec): an Overdrive homer hit hard/high/far enough that it really comes down into the right-field VOLCANO's crater sets off an eruption (rumble, ground shake, lava fountain and lava bombs, smoke column lit from below, glow over the park, the crowd reacting). Play-is-the-truth: only when the real flight lands in the crater (place nothing to meet the ball; the crater is where it is); blue fire trail; organic off the bat; broadcast-style cuts (the ball's flight, the crater, the eruption from a wide, the reaction). Sounds additions only (rumble, blast, lava hiss via SOUND 2). Pairs with the volcano retouch + hitbox (SHOWS 12, in progress). OD SHOWS (Fable), after the Wed push items; rec before launch if it fits.
- **LOCKER CELLY PREVIEW: BOX / PLATE / BASES switch + faint base path** (owner 11 Dec; COSMETICS ~1 day; Wed push). Locker is reliable for PLATE facing today (except taunts, which face the mound in play), only rough for the box (walk-ups end side-on in play), and never shows the bases (different body + turn). Owner is listing wrong-way cellys from the plate preview now; his list + the bag/box check after the switch = one wrong-way fix job for COSMETICS.
- **LAVA RULE (owner 11 Dec): every ball that lands in lava, anywhere (Cove, the pit, the volcano's lava rivers), gets the splash effect AND the lava_hit sound (LAVA HIT 1).** Fable: Cove + pit done (od_cove), volcano rivers in progress.
- **ROCKET OUTSIDE THE PARK (owner 11 Dec; SHOWS 12, Wed push unless he says tonight):** (1) the flame trail is weak: a hotter layered exhaust (white-hot core, outer flame, flicker) + a smoke plume billowing at the pad and trailing the climb; phone frame-cost check. (2) the 'force pan': after a homer the overhead camera swings up to catch the rocket launching, then maybe back down: awkward, forced. Fix per THE PLAY IS THE TRUTH + broadcast rules: either the rocket launch is caught by a shot that already frames it (a wide that holds, or a clean cut to a rocket shot only when its launch is part of the moment), or it plays on its own clock in the background; never a camera yanked to it and back.
- **MOCAP WISHLIST (owner's Rokoko sessions), added 11 Dec: SWING-TO-RUN clips**: the finish of a swing breaking straight into the run to first (drop the bat / toss it / carry a step then drop), for a grounder, a gapper and a homer trot start, both batting sides if possible; start in the real follow-through so they stitch to our swing clips. Today's stand-in: a blended crossfade (SHOWS 12).
- **SWING-TO-RUN BLEND (owner 11 Dec; SHOWS 12, Wed push, est 2.5-3 h + Foreman stills rounds):** box body crossfades the swing finish into a run clip at the follow-through's end; root driven along the runner's rules position (no foot slide); bat tossed as a prop; hips turned to first; hand-off to the runner body at a matched pose/spot. Floor until then: one_body_cams (runner hidden while the box is in shot, box emptied off-screen). Real fix later: his swing-to-run mocap.
- **3D SPRAY CHART: FAR HOMERS BREAK THE SCENE** (owner 11 Dec, screenshot: a 2,416 ft homer made the fit pull way out: the park itself barely shows, a huge empty navy band, arcs invisible, labels floating in empty space, props scattered on bare ground). Fix (SCREENS, Wed): (1) frame the PARK and the bulk of the round's homers (e.g. fit to the 85th percentile distance), never let one outlier drive the whole camera; (2) an outlier gets an edge marker on its real bearing (arrow + "2,416 FT · THE MOON") and its arc runs off-frame, or a quick pull-out beat just for that arc at the end; (3) declutter labels (top N, leader lines, no overlaps); (4) always show the stadium itself as the anchor; same real flights (play is the truth).
- **[OWNER GO TONIGHT 11 Dec: SHOWS 12 layout/ground + Fable structures kit, push by ~11 pm, 15j]** **THE OUTSIDE OF THE STADIUM NEEDS DESIGN** (owner 11 Dec: "give some thought to how the outside of the stadium looks... because of this feature"): the 3D chart, trail cams and OD shows all show the land outside the park, today mostly bare ground with props dropped on it. A designed outer world: a believable Moon base around the park (lit paths and roads, landing pads, habitat clusters, cables and lights, the volcano and mountain ring as the horizon, varied terrain, target zones laid out with purpose), readable from the chart's aerial angle and the trail cams, phone cost in budget. Master makes a Canva concept board this weekend (add to the Canva list), then SHOWS 12 / Fable build in the Wed push.
- **3D SPRAY CHART ARC SOUND** (owner 11 Dec): each arc racing out gets a cool, addictive sound: a rising whoosh/zip that tracks the arc (pitch climbing with height/distance), a landing pop/chime at the touchdown, and something bigger and signature for the LONGEST homer of the round (the sound you want to hear again). Arcs in quick succession layer musically (each a step higher), never a mess. SOUND 2 makes them (additions only), SCREENS wires them on the chart's arc timing. With the Wed spray chart fix.
- **FANS (owner ruled 11 Dec: SPACE-SUIT FANS with a few ALIENS mixed in; he hates the web game's '3D' fans)**: hybrid crowd LOD. NEAR (rows behind the plate, dugouts, sections trail cams pass close): stylized chunky low-poly space-suit fans (~200-300 tris), GPU-instanced, baked vertex animations (sit, stand, cheer, arms up), per-fan color/size/visor variety, ~1 in 20 an alien (our own original designs). FAR: impostor cards rendered from the same models. LIFE: everyone up on a homer, a wave now and then, phone-light/visor glow at night, a fan reaching for a ball in the seats (ties to the seats-swallow fix). Original designs only. Plan: master's Canva concept of the fan look this weekend; prototype one section + far cards with an iPhone frame-time test after the Wed reset; roll out only if phones stay smooth; before launch.
- **BAT SKINS PASS** (owner 11 Dec: 'I'd want another pass at bat skins'): every bat skin reviewed against the Canva look (e.g. the purple bat), richer materials (wood grain, metal, gem facets, glow), readable in the box and on the ITEM UNLOCKED card's live render; COSMETICS (Fable only for the hardest feel/shader ones, e.g. gem bats). Wed push.
- **GAUNTLET FAIRNESS (owner yes, 11 Dec; Wed push)**: "I want it to feel fair... more control over timing and ball strike location." (1) READ-ONLY CHECK first: touch-to-swing latency on his iPhone, timing windows vs human ability, PCI precision, every place luck still enters a Gauntlet result. (2) Then, ranked: a TIMING CALIBRATION in settings (tap to a beat once, offset stored; helps every mode, ties to D91); an exact per-swing readout ("8 MS LATE" + a small diagram of where the PCI met the ball); NO LUCK in the Gauntlet (same timing + contact = same result; no quiet help); tasks that map to the controls (direction = timing, air/ground = PCI height) scored by how close; the target shown before the pitch. Each mode should be great alone so it can be a League 'stop' (owner).
- **EVERY MODE FLESHED OUT (owner, 11 Dec; Wed)**: grade Play Ball, Daily, Lunar League, HR Challenge, Gauntlet against: its own reason to replay, screens matching UI v1, feeds progression (XP, unlocks, challenges, divisions), its own spectacle moment, works for a new player. Ranked gap list per mode before the 29 Dec freeze.
- **GEM BATS PASS (owner notes 11 Dec; Wed push)**: (1) look like real GEMS, not glitter: faceted stones set into the bat (cut facets with sharp specular, light refracting/bouncing inside with colored depth, a clear table + crown, a thin metal setting/bezel), not a sparkle noise; (2) some look basically identical: every gem bat gets its own identity (stone type and color: ruby, sapphire, emerald, amethyst, diamond, citrine...; cut: round brilliant / emerald cut / marquise / pavé; pattern: a single big stone, a band, a spiral inlay, a full pavé barrel); (3) NOT the same pattern/size on each: size and layout vary per bat and get grander with rarity; (4) shine/glimmer more: moving glints that track the light and the swing, a brief star-flare on a big facet, never a blinking-glitter look; readable in the box and on the ITEM UNLOCKED card's live render; phone cost checked. Plan: COSMETICS first makes a side-by-side still sheet of every gem bat today + a 1-line identity per bat (which look alike) for the owner, then builds the gem shader + per-bat layouts; Fable only if the shader needs it.
- **SHIP-CLEAN LANE (owner, 11 Dec; start ~Mon 21 Dec, before the 29 Dec freeze)**: one lane that owns making the release build clean: (1) audit every debug/test-only thing that can reach a player: debug switches, kit/rig code paths (debugShow, debugHold*, debugPress, debugToday...), test-only buttons (RESET BADGES ONLY, SEE EVERYTHING, UNLOCK ALL), log spam, placeholder words (e.g. 'WALK-OFF' placeholder copy), temp art/emoji, fake boards; (2) make sure each is compiled out or hidden under the MOONSHOT_RELEASE define (never just defaulted off); (3) a release-build check that FAILS if any debug symbol, test button or placeholder string is reachable; (4) a final UI sweep of every screen in a release build on his iPhone (upright + sideways) for leftovers; (5) crash reporting + no dev logs in release. Pairs with the 'ship it' checklist lane (store paperwork, privacy, analytics).
- **BLACK HOLE SKY (owner, 11 Dec eve: "Black hole would be a great sky cosmetic, like the one from Interstellar")**: a new SKIES-tab sky: a black hole hanging over the outfield, a glowing ring of gas swirling around it, starlight bent around the edge, slow spin. OUR OWN design (the film's look is the mood only, not copied). Build it on the same warp/lensing effect as the BLACK HOLE Overdrive show (above), so the two cost about one build. Must keep ball, zone and PERFECT ring readable (dark sky: check ball contrast). Canva mood mock by the master first. Launch or after-launch: owner's call (master rec: ride with the Black Hole show; after launch if that show slips).
- **EATEN-UP CLOSE-UP (owner, 11 Dec; Wed push, after the reset)**: a short, skippable close-up of the infielder getting eaten up by a hard grounder (one body; never hides the play that follows). The correctness part (ERROR call, eaten-up only when the ball reaches him) is being fixed now by SHOWS 12.
- **SHARE THE SPRAY CHART (owner, 11 Dec eve; closer to launch, before the 29 Dec freeze)**: a one-tap SHARE button on the HR Challenge 3D spray chart: saves/shares a clean image (or a short clip of the shortest-to-longest build) with the round's HOME RUNS, POINTS, LONGEST and the game's name/logo, through the phone's own share sheet (no server). Frame mocked in Canva first (ties to PRELAUNCH 68 sharing + the Derby share card). Lanes: SCREENS (button + capture) after the Wed push.
- **[RE-RULED 11 Dec eve: owner 'I don't want him still in the box when the ball leaves the yard': NOT after the landing. Instead the celly plays IN THE BOX RIGHT AFTER CONTACT, in a shot that keeps the ball rising in view (hitter in front, ball climbing behind/above), ~1-1.5 s, then the trail cam takes the ball to the landing; he is out of the box and trotting by the time it lands. Master to confirm the framing with him; plan below is superseded where it conflicts.]** IN-BOX CELLY AFTER THE LANDING (owner, 11 Dec eve: "I want cellys in the box when they can be shown properly"; Wed push, SHOWS 12, ~1.5-2 h + editor stills)**: today Result goes straight to StartTrot (cuts in mid-trot ~2.45 bases), so there's no beat. Plan: (1) new loop state BoxCelly between Result and Trot, length from the clip (rig hands Core a length lookup), tap-skippable; (2) rig plays the in-box celly from the clip's frame 0 on that state; (3) hitter-in-box camera (reuse the admire framing); (4) one body (runner hidden until the trot); (5) trot cut-in unchanged after. Adds ~2-4 s per no-doubter: master rec to keep pace: play it on the bigger moments (no-doubters over ~450 ft, go-ahead/walk-off, milestones) and vary it, not every homer; owner to confirm.
- **BAT MEETS BALL AT CONTACT (found 11 Dec night by OD SHOWS 2 + Foreman 11 traces, 15j; Wed push, HITTING/bodies lane, must not change hitting feel)**: on the contact frame the bat is 61-73 cm from the ball: barrel at the right spot across and out front but ~80 cm BELOW it (ball met ~1.35 m up, bat pointing down). Shows are now right (drawn ball = flight start, trail straight). Fix belongs to the swing: the swing's plane/barrel follows the pitch height on the contact frame (IK or blended high/low swing clips), never moving the ball to the bat (TASTE). Measure at several pitch heights with the [od trace] logCover line; close behind shot will show 60-80 cm. Proof: Proof/foreman11/15j/od_origin_*.
- **STADIUM FACADE: RETRO CLASSIC (owner, 12 Dec: "before launch a polish would be nice so it looks like a proper retro classic")**: the outside of Moonshot Park (seen in the 3D spray chart and high cams) is a plain grey shell, and at high angles the cut shows the stands' innards (phone_247). Pre-launch: a facade design (brick/steel arches, light towers, signage, a proper roof edge; our own look) mocked in Canva first, then built (ART/SHOWS). Short-term fix: no camera angle shows open geometry.
- **FANS PASS (owner, 12 Dec; pre-launch, after pitching; matters MORE with the broadcast pitching camera, which shows the backstop seats every pitch)**: ref: a mobile baseball game uses low-poly 3D fans with baked textures in every stand. Plan: near seats (behind the plate/backstop, dugouts) = a few low-poly 3D fan models with variants (our space-suit fans + aliens; Canva mock first, owed), GPU-instanced with simple idle/cheer loops; mid/far stands = animated impostor cards rendered FROM those same models (cheap, same look). Load time: one shared atlas + instancing keeps it light (their long loads likely come from many unique assets). Includes the backstop wall redesign.
- Owner, 13 Dec: he'll record WIDER / OPEN batting stances with Rokoko mocap. When they land: re-run the pitch cam v4 stance contact sheet (tall / crouched / open, RHB and LHB) so the broadcast camera stays clean for every stance, and check the batting camera too.

- **PC + CONSOLE VERSIONS (owner asked 15 Dec, after launch)**: stay in UNITY (it already builds for Windows/Mac/Steam, Switch, PlayStation, Xbox); moving to Unreal = a full rewrite, months, and loses everything built. Order rec: (1) PC on Steam first (~$100 fee, controller + mouse/keyboard input, sideways-only UI pass, higher graphics settings; Steam wishlists double as marketing); (2) Nintendo Switch next (arcade fit; needs Nintendo developer approval + devkit + certification); (3) PlayStation/Xbox later (same: approval, devkits, NDA SDKs; often via a porting partner). Claude can write and port the code; the owner supplies the accounts, devkits and approvals. Unreal only if a sequel ever needs it.

- **WEEKLY GOAL YOU PICK (owner idea, 16 Dec; loop + retention):** like a streak-goal commitment: each week the player picks a goal tier (e.g. 10 / 25 / 50 homers, or 3 / 5 / 7 days played), with a reward that scales with the tier (coins, a cosmetic step; never power). Local push notifications (on-device, no server): "Only 4 more homers to your weekly goal", "1 day left to hit your goal: you got this!". Ties into the daily streak + Rain Delay (D140) and the MVP Pass (e.g. a goal-saver perk, looks/convenience only). Master rec: design it now (one page), build it in the first post-launch update unless a cheap v1 fits the 23-28 Dec sprint; ask for notification permission only AFTER the first goal is picked (better opt-in). Measure: day-7 retention of goal-pickers vs not.

- **MOONSHOT DOME (owner, 16 Dec; next week's sprint or after):** Moonshot Park under a pressurized ENERGY-FIELD dome (owner OK "as long as it doesn't mess with the look of anything"): air inside (answers "why no helmets/suits"), grass + clay field, the Moon outside the walls, stars and Earth through it. Homers pass through the field with a ripple. Rules: near-invisible by default (faint edge glint only); fades out entirely for overhead/far cameras (the 3D SPRAY CHART shows the field with no dome, at most a faint rim line at the park's edge); never over the ball, zone or players; ripple only on a ball passing through. Depends on the R179 surface pick. SKIES (cosmetic): the dome never tints, blurs or dims the sky; an equipped sky shows exactly as in the Locker; the dome takes its edge-glint color from the equipped sky so it matches every sky.
- 17 Dec (owner "fine for now"): MAX POWER! callout sits over the hitter and three calls show at once; breaks "text never covers players". Revisit after launch or in the callout pass. Also: ten-stop board polish (R184/D169) parked.
- 17 Dec (owner): OVERDRIVE POLISH before launch: some OD balls lack exit velo (likely ONE SWING glancing band caps ~80 mph even on OD). Owner: OD is not meant to be infallible or a guaranteed homer. Candidate: OD swings keep full power in the glancing band. After pitching + fielding jank.
- HOME-TO-FIRST DOUBLE PLAYS (owner 19 Dec ~2:50 pm, "at some point"): infielder or pitcher fields a grounder with the force at home (bases loaded), throws home, catcher steps on the plate and fires to 1B for two (1-2-3, 5-2-3, 6-2-3, 4-2-3). Pairs with the auto DP rules (JANK 30, D241). Master rec: after launch unless a bases-loaded grounder ever gives a wrong result; same throw-line rule (feet, shoulders, ball, target).
- EXIT-VELO + LAUNCH-ANGLE VARIETY (owner 20 Dec ~1:15 pm; LA incl. homers added ~1:20 pm: same thoughts, line-drive homers vs towering moonshots, not one band): "too many balls hit at seemingly the same exit velo" + "room for even higher exit velos" (novelty; a topspin 'frozen rope' that morning felt uniquely fast and good). PREP LANE 1 measuring the distribution offline (Proof/prep1/ev_variance.md); options must keep average EV, hit/HR rates and game length within ~5%. Owner's own hitting = protected: any change goes behind a TEST row with before/after + his feel check. Launch vs after-launch: owner's call once numbers are in.
- CPU PITCH SEQUENCING + LOCATIONS when he bats (owner 20 Dec ~1:25 pm, "feels fine for the most part, just thinking about it"): check variety (no same pitch/location over and over) and count logic (3-0, 0-2, first pitch); KEEP the ball rate (it builds Juice for higher difficulties) and pace. PREP LANE 1 measuring offline: Proof/prep1/cpu_pitch_mix.md.
- EDGE STRIKES + ABS CHALLENGE (owner 20 Dec ~1:30 pm): (a) are on-the-black strikes hittable (human + CPU)? (b) do they happen (he sees none when batting)? (c) contact on them; measured by PREP LANE 1 in Proof/prep1/cpu_pitch_mix.md. (d) IDEA: an ABS-challenge sequence. Master view: only meaningful if some calls can be wrong or borderline-dramatic; candidate = 1-2 challenges per game on calls within ~2 in of the edge, a 2-3 s skippable zone-overlay replay with a robo-ump verdict; or the lighter version: a 'PAINTED THE BLACK' replay on a called strike three at the edge. Rec: after launch (feature, not jank), unless the light replay is cheap; owner to decide after the numbers.

- R233 PAINTED THE BLACK replay INSET (owner 21 Dec: "more of a nice to have we can revisit it later"). Core rule patch ready (Handover/patches/r233_painted_replay_core.*); three looks mocked at https://claude.ai/artifact/NE2uRyNf2VmQjK9NYtej5y. Parked.

- CPU PITCHER STAMINA (owner 21 Dec: "cpu pitcher stamina prob not important for now"): CPU arms tire, flatter/wilder when gassed, same visuals as the human (R258), bullpen pull; ~half day Claude rules + Astra visuals. After launch.
