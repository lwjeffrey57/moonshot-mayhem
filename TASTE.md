# The owner's taste (read before any design, look or feel job)

Every lane reads this before designing anything the player sees or feels. Add a line whenever the owner says he likes or hates something, with the date and his words. Newest at the top of each section. Dispatcher keeps it current.

**PITCH LOOK RULE (owner, 16 Dec):** pitches break MORE than real life (outside Juice pitches too), but must still feel believable: sharp, nasty bite/life/break that the eye registers as a REAL pitch, never 'a low-poly 3D ball model gliding across a screen'. Exaggerate the break, never the cartoon: real ball read (size, seams, spin, motion blur/streak, speed-up feel), late sharp break, no floaty constant pace, no drawn-looking curves. Juice pitches may go further.

## NORTH STAR FOR PLAYERS: real athletes (owner, 16 Dec)
"Up until now it hasn't really felt like these are baseball players on the field, like absolute athletes. It feels like random 3D models rigged to do some baseball animations ... I really want the game to get to where it looks like a genuine, high level, smooth, fast-paced, high octane, athletic game of baseball being played with character models that just happen to not be real world baseball players but move and feel like superstar baseball players ... I want ball knowers to be like 'yeah, they used real athletes, real baseball players to do the motion capture for the players'."
Every motion job is judged against this.
- **Grounded:** no skating, floating or sliding.
- **Explosive first steps and reads:** a ready stance, a hop or split step at contact, reacting to the ball's real line.
- **Real body mechanics:** hips lead, the throw is on one line, catches come with give.
- **Real speed and timing:** one clock.
- **No dead pauses or snaps between clips:** smooth and fast.
- **Swagger:** the right celly or reaction for the moment.
If a ball knower would call a motion "a rig playing an animation", it isn't done.

## PITCHING AND DEFENSE AS SMOOTH AS HITTING (owner, 14 Dec)
"Would love this game to feel as smooth on pitching and defense as it does hitting. Would have something really special if and when that happens." Hitting is the bar; every pitching and defense job is judged against how hitting feels.

## THE HIGHLIGHT REEL (owner, 14 Dec: the whole game's design idea)
"This game is really just one big highlight reel, that's how it's being designed." "Every league run should feel like a highlight reel into key moments of winning each league, and each run is a unique story... it gets you invested and caring about wanting to beat x team or win y league."
So: every stop is a big moment, never filler; every run tells its own story (rivals you lost to, your guy's clutch homer, the boss you finally beat); cut anything that plays like 'getting it over with'.

## NOTHING RIGGED (owner, 14 Dec)
Air props that slide into the ball's path or have giant hit boxes 'feel rigged, like it was predestined'. Targets stay where they are; hit boxes match what you see; a prop hit must be EARNED by the flight. (Reverses 11 Dec 'the prop comes to the ball'.)

## AN OUT MUST LOOK LIKE AN OUT (owner, 14 Dec)
A comebacker caught by the CPU pitcher 'wasn't clear that the ball was caught so it felt cheap'. A fair result still feels cheap if the player can't SEE why: every catch shows the ball entering the glove, holds a beat, and gets a call.

## FIRE MUST LOOK LIKE FIRE (owner, 14 Dec)
Also (14 Dec): LOCKED IN must show on homers, never leave a player standing awkwardly at the base, and play as ONE sequence with the celly; its fire looks bad and unbelievable.
"Flame animation on bat for juice and od both need a hard revision. Same with their bat path through the zone. Neither looks like fire and the ignition animation is boring. Also need to take another look at how the flames are drawn on the border."

## THE EARNED RULE (owner, 10 Dec: read this first)
"I want the player to always feel like they EARNED the outcome with their inputs and not like it was forced. Same goes for cool things like bounces for double points. That's part of why I hate a lot of the special home run cameras right now and the weird bends in ball flight. It's obvious that the outcome was pre-coded instead of 'things happened as such so that'."
- After contact, the ball is pure physics from the swing (timing, contact, power, aim, Juice): no steering, no magnet, no retarget, no bend, no speed change to hit a mark.
- Presentation FOLLOWS reality: a show, call, camera or target reaction is chosen from where the ball really goes, never the other way round. If it misses, it misses.
- Props, targets and combos: real colliders, real bounces; a double-points carom happens only when the physics produced it.
- Cameras show the real ball on its real path; no cut or angle implies a path the ball didn't take.
- Show targets in the sky (saucer, satellite) must look like they were already there before contact, never visibly swooping in to meet the ball.
- Guard test for every show/target: the drawn ball path equals the physics path computed at contact.

## What he loves (the bar to hit)
- The Canva 'ITEM UNLOCKED!' frame (9 Dec, Canva media MAHdPhdlZo4; port/look/ui_v1/reveal_card_target.jpg): a tall trading card, rarity tag + grade badge, the purple bat diagonal on a glowing swirl, nameplate, EQUIP/NEXT. Every unlock ends on this card (no stat lines: cosmetics never change play).
- The ALIEN Overdrive homer show: the only special show he calls decent (9 Dec). Its cameras and pacing are the bar; but its ball also turns off the bat, which he flagged (9 Dec): fix that too.
- The web build's Juice pitch trails: their unique design and color per pitch (9 Dec). Keep them, just make them more visible (fire).
- The bats in the hands after the first pass: "much much better... not perfect but way way better" (9 Dec).
- Broadcast-TV moments: the Derby spray chart of arcs over the park, the longest in its own color (9 Dec, sent TV stills as reference only).
- "Sweet, addicting" menu motion: rewards, XP, level up, streak (9 Dec).

- Easy to come back to: open the app and be back in the action in a tap or two; the game remembers where you were (9 Dec).
- Grind for a year: 5 minutes a day or hours a day, both feel worth it (9 Dec, D117).

- The 5 menu theme candidates (9 Dec): 'fucking hell these are amazing'. High-energy electronic / hip-hop, organ-riff hooks, arena swagger: the music bar.

## What he hates (never ship these)
- Replacing the bat-contact sounds with a new synthesized crack (build 11): 'the contact sfx replaced basically all our sounds', reverted (10 Dec). Contact sounds are his; change them only as A/B with his pick.
- Callouts that narrate what the player can already see ('HE'S MIXING IT UP') (10 Dec). Let the play speak.
- A random ball floating in a QTE shot with no thrower/receiver context (10 Dec). Running QTE cams show the runner, the bag AND the throw coming in slow motion to a fielder squared up to receive it.
- The plain text-and-two-buttons League screens (BOSS GAME / SUSPENDED GAME interstitial, phone_235): 'I hate these screens... very hard to understand what's going on' (10 Dec). Every League moment needs a designed card: who, what's at stake, what happens next, in one look.
- Cosmetics that look alike: 'several of the gem bat skins look way too identical; each should feel and look unique' (10 Dec).
- Spelling out timing in words or numbers ('2 MS FROM PERFECT', an ms readout): the timing bar's picture is the feedback; players read it themselves (10 Dec).
- Catcher foul pop-ups: a bad camera and a result nobody wants at the plate (9 Dec). A foul keeps the at-bat alive.
- Anything that looks FORCED or RIGGED: a ball that turns in mid-flight toward a show's target. The ball must look like you hit it that way: one straight line from the bat, at rocket speed the whole way (9 Dec).
- A ball that looks slow or floaty in the second half of a show (9 Dec).
- The ball changing size between shots, or a giant ball (9 Dec, scoreboard hit; standing rule: ball size consistent).
- A ball clipping through scenery (the scoreboard) (9 Dec).
- Fat blue trails in the special homer shows (9 Dec).
- Weak payoffs: a scoreboard short-out that doesn't hit hard; too few camera angles on a big moment (9 Dec).
- Skating / running in place: feet not matching the ground gained (SS through a grounder, OF crow hop) (9 Dec).
- Fielders warping or snapping to the ball (9 Dec).
- A bat clipping through a player's head or body in any clip (9 Dec: Zephra's crying strikeout reaction; check walk-ups too).
- Hands not on the bat as one grip; bottom hand open or off the handle (9 Dec, CPU hitters and Tripo bodies).
- A taunt aimed at nobody: taunts face the pitcher (9 Dec).
- A thrower facing one way while the ball goes another (1 Dec, standing rule).
- Dead waits; anything not skippable (standing rule).

- A flat rewards screen: a static list of three numbers with icons, lots of dead space, a generic glowing podium, one CLAIM button. He called a big baseball game's mobile rewards screen "very mid" (9 Dec). Ours must move, count up, burst and feel earned. (The one idea worth keeping: showing WHERE the points came from, e.g. +204 gameplay, +400 moment, as lines that count in one by one.)

- Anything JARRING or 'clearly vibe coded' (9 Dec): hard cuts, flashes, two screens at once, text before its panel, layout jumps, mismatched speeds, sound cutting off. Every hand-off (game to menu to animation) must be smooth and feel like one designed product.

- The 12 Canva UI mocks (9 Dec): "a little vibe coded, AI slop, but a start": placeholders, not targets. The real build must look hand-made and consistent.
- STANDING: don't change the Home loading screen or the mode select screen (he likes them as they are, 9 Dec).

- Extra callout text that repeats what the HUD already says (e.g. 'JUICE PITCH: METEOR'); let the pitch line and the trail do it (9 Dec).

## How he judges
- On his phone, in motion. Stills and mocks are a first look only.
- Against the web build: "the web game did this better" is a fail. Check the web version first and match or beat it.
- Variety: he notices repeats ("I've seen everything").
- Plain words. He'll say "do your best, let's see how it looks": take the call, build it, ship it to the phone.

## How we've been wrong before (so we aren't again)
- 6 Dec: read "a fire trail" as one violet trail for every pitch; he meant a fire trail per pitch type. When a message seems cut off or vague, ask once in one line.
- 9 Dec: lane time estimates ran 5-15x high on prep; editor time is the real constraint.
- 9 Dec: the catcher was paced to arrive WITH the ball and was still running at the catch. A fielder who makes a catch is set before the ball arrives.
- 3 Dec / 9 Dec: "ball goes through the board" was a dispatcher default; he doesn't want clipping. Don't lock in a default that touches the look without showing him.
- 9 Dec (build 5): the straight-line OD show fix (od1-3) was shipped without checking the first half second off the bat; he called the HIT IT INTO ORBIT and alien launches 'atrocious'. Prove the launch frames (0 to .5 s) on every show, not just the flight.
- 9 Dec (build 7): ORBIT 'fixed' and checked at only 2 frames (.1 s, 1.5 s); he hit an empty black frame mid-show. Prove a show with a frame every .25 s from contact to the cut back, never a frame with no ball and no lit park.
- 10 Dec (build 9): a Challenge-only layout change (JuiceDock) moved the Juice bars, call spot, timing bar and callouts in EXHIBITION too; it shipped because nobody stilled Exhibition. Any HUD change gets an Exhibition mid-callout still and a 'non-target modes unchanged' rect test.

## THE GRIND TEST (owner, 10 Dec)
"I want to get to the point where I myself want to grind the game as I playtest it ... do I enjoy/want to play it as I build it without getting tired of it." This is the acid test. After each build, ask him three things: (1) did you want one more game? (2) what made you stop? (3) what got old? Log the answers in WEEKEND_LOG under the build and turn every "made me stop" or "got old" into a lane job the same day. Pace, variety (cameras, calls, shows) and a next goal always in view count more than new features.

## THE IN-BETWEEN COUNTS (owner, 10 Dec)
"The core gameplay needs to be fantastic, but so does the in-between stuff." Every moment between swings (boot, menus, between at-bats and innings, game end, payout, level up, unlocks, Locker, Daily, League hub) gets the same care as hitting: motion, sound, vibration, no dead waits, skippable. Judge each with the grind test.

## Homer swagger (owner, 10 Dec)
Big homers need swagger in the box: a smooth follow-through held a beat, then a bat drop / flip / admire / slow first step. He believes this lifts the homer presentation more than cameras do. (PRELAUNCH 106)

## THE FLIGHT IS THE FLIGHT (owner, 10 Dec, part of the Earned Rule)
"Make sure the ball off the bat actually goes on the trajectory it shows in the camera in the box on a no-doubter." He hit a very high launch that the show drew as a line drive to the RF concourse. Every camera draws the physics flight from the contact (launch angle, direction, apex, landing). Shows add effects and cameras, never re-aim or flatten the ball. A guard test enforces it.

## Cosmetics must read different (owner, 10 Dec)
Like the bats: no two trails too similar. Trails that share (or nearly share) a primary color must have clearly different effects (shape, motion, texture), not just a shade shift. Applies to every future cosmetic kind.
Trails are never so thin or faint that you cannot tell what they are: at least about ball-wide through most of their length, readable over sky, lit field and Moon ground, identifiable in the first 0.3 s (owner, 10 Dec). A test enforces it.
"Full" not "fat" (owner, 10 Dec): when he asks for a thicker or fuller trail he means dense, rich, gap-free and readable, not wider. Trail width stays modest (about ball-wide, ribbons up to ~1.35x).

## Rating gem beside the name (owner, 10 Dec)
Wherever a player name shows (placards, walk-up card, squad, player card, lineups, results), the rating gem sits right next to it, big enough to read at a glance. One gem look for a rating everywhere (the cut stone), and it has to read on navy and over the field.

## Graphics target (owner, 10 Dec)
"PS2-like" means AT LEAST PS2 quality, a floor, not a style to imitate. Never make it look worse for nostalgia. Push the look as far as the phone allows (lighting, materials, close-up detail) within the graphics budget (port/duet/GRAPHICS_BUDGET.md tiers) and the frame-rate/size limits; the art style stays stylized and readable.

## Emoji stay (owner, 10 Dec)
He wants to KEEP the emoji icons (Home buttons, tabs, trophies). The master removed them on its own taste call; that was wrong. Never replace emoji without his say. The drawn icon set stays on file, unused.

## Field up close (owner, 10 Dec)
Both Moon fields look solid from afar but rough up close, worst from the hitting view, which is where players look most of the time. Close-up surface quality from the batting cam is a top look priority (detail layer, filtering, no tiling), calm under the zone.

- **The park must not get old** (owner, 10 Dec evening): "people are gonna spend a lot of time at this ballpark; if I get tired of looking at it while playtesting that is not a good sign." Treat sameness at the park as a launch problem, not polish: variety layers (sky and time of day, lighting, neon mode, surfaces, boards and crowd that change) plus fixing the weak spots up close.

- **Trail cam never backs up** (owner, 11 Dec): "keep the trail cam and follow the ball through the bounce." No pull-back before an air hit; same distance and speed into the hit and through the carom. A pull-back swells the ball and reads as the ball slowing.

- **Lighting must not wash out** (owner, 10 Dec night, on the NEW lighting): "I don't like how washed out everything looks from the field lights." Keep contrast and color; the lights make things pop, never flat or milky.

- **3D Derby spray chart is a keeper** (owner, 10 Dec night): "Love the 3D home run challenge result. I wouldn't call it finalized but I'm impressed. Great addition." A reward screen that replays your own round in 3D is the kind of in-between he wants; polish it, don't replace it.

- **Old lighting wins** (owner, 11 Dec, after the wash-out fix): "Old lighting still looks better." OLD is the default; NEW lighting is parked unless he asks.

- **No sting before the menu theme** (owner, 11 Dec): "The sting does not go with the theme song. It should just be the theme song." App opens straight on the theme.

- **Week check-in** (owner, 11 Dec): pleased with cosmetics progress this week, not finished. The big things now: progression screens, sounds, the dopamine loop. Pitching is still a weak point; he'll give thoughts later.
- **Not hooked yet** (owner, 11 Dec): "it's not that it's not fun, the dopamine loop isn't dialed in just yet... we haven't passed the test of me getting addicted to the game myself." Suspects the late game, or it's not built out yet. He knows he's a worn-out tester. Plan: D141 one-more-shot, MOTION late-game chase map, fresh testers on the 1 Jan build.
- **"No two homers look or feel the same"** (owner, 11 Dec): the chase. Varying launch angles, exit velos, ball flights (PCI-earned hook/slice/backspin/topspin, spray down the lines) and timing together. Earned, never rigged or precoded; realism alongside spectacle; more barely-out homers and screamer liners; OD specials stay straight with the blue fire trail.
- **Off the bat must look organic, every homer** (owner, 11 Dec): whenever the in-the-box shot shows the hit, the ball must leave the bat at its REAL launch angle and trajectory, looking natural, never 'forced', on every homer including special OD homers (e.g. the Alien's high line). No re-aiming, no snap to a show path, the camera framing what the flight really does.
- **SHOOT IT LIKE A WORLD-CLASS TV BROADCAST** (owner, 11 Dec): "not just a video game camera but a world-class TV production... SNY as a down-to-earth analogy who still does a great job with all their shots, cuts and presentation." The bar for every homer and big play (style principles only, never another network's branding or graphics):
  - ADD, DON'T REPLACE (owner, same day): keep everything already working and everything the game needs to show to play (controls, readable action, gameplay cameras); these principles add shots and polish on top.
  - Cut on action (the swing, the catch, the landing), never mid-nothing; a clean cut beats a wobbly half-move.
  - Hold a shot long enough to read it; let the big moment breathe, then move on (pace of play still rules: skippable).
  - Keep screen direction consistent (the ball keeps travelling the same way across a cut; don't cross the line).
  - The story in order: contact -> the ball's flight -> where it lands -> the reaction (batter's admire / bat drop, dugout, crowd, the pitcher's head dropping) -> back to the field.
  - Reaction shots are part of the show; the human moment sells the homer.
  - Smooth, motivated camera moves (follow the ball, rise with it), no snap zooms or random jumps.
  - Variety from a real menu of shots, picked by what the play actually did (launch, distance, direction), never repeating the same package back to back.
  - Graphics small, clean and timed: the number when it matters, then off the screen.
- **THE PLAY IS THE TRUTH; CAMERAS ONLY WATCH IT** (owner, 11 Dec, the biggest rule for endless presentation): never force a shot that makes what happened on the field or to the ball change to fit the camera cut or angle. Build it like a real broadcast's many cameras all covering one real event: every angle tracks the same real ball, players and timing from its own point of view, so any cut between them lines up seamlessly. Pick a shot because it suits what the play really did; if no shot fits, use a plain one; never bend the play to suit a shot.
- **ONE CLOCK, SILKY PACE** (owner, 11 Dec): "pace to how things move along, but it should feel like everything is happening at the same time... no base runners rounding bags too fast so it looks off, or passing one another... a smooth pace optimized for fast play and skipping ahead that doesn't feel jarring. Silky smooth, variable presentation and animation." Rules: (1) one game clock: ball, runners, fielders and cameras all run on the same time; nothing gets its own speed-up to catch up or fit a shot; (2) human speeds that look right, strides matching ground speed (no foot slide); a runner never passes the runner ahead; (3) pace comes from EDITING (cut away from dead time and back to where the play really is by then, like TV), not from speeding parts up; (4) a SKIP or fast-forward moves the whole world together at one rate with a smooth ramp, or cuts to the true result; KEEP THE BLEED (owner, same day): a tap-to-skip may let the world carry on behind the next beat (the jets still flying over from the batting view, the light show's residue): those keep happening on their own clock and are GOOD; don't cut them off; (5) animations blend, never pop.
- **THE RESULTS SCREEN IS WHERE WE KEEP THEM HOOKED** (owner, 11 Dec, on the post-game XP screen: "a bad results screen, hard to see/read, too much going on, not enough dopamine elements, clearly vibe coded... needs to be visually and sonically appealing"). Rule: one thing at a time in beats (the result, then XP counting into the bar, then each reward popping, then the next goal, then the buttons), big readable type, every beat with sound + haptic + motion, nothing cut off, nothing dim. Canva mock first (master, this weekend), then MOTION + SCREENS + SOUND rebuild Wed.
- **HOME DECK: EVERY SLIDE ITS OWN DESIGN** (owner, 11 Dec, on the 'what's next' deck, e.g. the LUNAR LEAGUE 'CONTINUE YOUR RUN' slide): bigger is good, but the text is still too small and hard to read, and there aren't enough easy-to-understand visuals. Each slide type (League run, Daily, streak, level, challenge, new item, etc.) gets its own layout, art and hierarchy instead of everything forced into one template: one big headline, one big visual that says it at a glance (the opponent's crest big, the streak flame, the item's render), secondary text large and bright (no small grey-on-purple), one clear button. Canva mocks per slide type (master, weekend, after the results screen), MOTION + SCREENS rebuild Wed.
- **HR CHALLENGE CARD = THE HEADLINE OF THE SALES PAGE** (owner, 11 Dec): centered and lower so the eye finds it, never clipping or competing with callouts/UI (timed around them); thick crisp outlines, readable labels and numbers; stays up until contact, gone at contact (environment shows during flight), not popping too fast to read, never slowing pace; outs instantly clear; on long-ball trail cams it can return and count points up alongside the distance counter (never clipping it); target bonuses added in real time; jackpot animation + addictive count-up and bar-fill sounds. 'Like racking up a massive high score at an arcade or hitting a jackpot. It's a show, a spectacle.'
- **THE LITTLE DETAILS ARE THE FEEL** (owner, 11 Dec): 'very important we get these little details down for gameplay look and feel', e.g. the plain smoke trail starting at contact, not at the apex. Every ball, every trail, every camera beat from frame 0: a detail he can see on every swing outranks a new feature.
- 11 Dec eve: special-OD high-trajectory cam = the no-doubter shot seen FROM BEHIND: straight off the bat (no curve), batter stays in the box with his follow-through, one body only (never a twin running while he's in the box).
- 11 Dec eve: homers are the payoff: on the trail cam the ball stays in view from contact to landing (or until a show takes over on screen). Never hide it or cut away early for pace; only the player's tap-to-skip ends it early.
- 11 Dec eve: foul balls into the stands: follow the ball until it lands (short beat on the landing), then a quick smooth return to the field, never a snap. Tap skips.
- 11 Dec eve: homer distance = how far from home plate to the spot the ball first touched (seat, wall, board, tower, prop), or where it lands on open ground. Never a projected "would have gone" number: "seeing 700 not leave the stadium doesn't feel right." No PROJECTED word.
- 13 Dec (owner, via Astra): TUNNELING must be accurate AND immediately intuitive for beginners and casual players who know little baseball: they should SEE how to make two pitches look alike early and split late, with no jargon, no calculations and no extra steps.
- 13 Dec (owner, via Astra): PITCHES SHOULD FEEL ABSOLUTELY DISGUSTING. "the goal of pitches is for them to feel absolutely disgusting, it's not normal baseball. it's lunar league baseball." And: "nasty can mean that but it also just generally means feeling unhittable": a straight heater blowing past the hitter counts as much as late movement; the test is the pitcher feeling dominant (pace, command, movement and mitt impact together). Exaggerated, late, nasty movement is on-brand; each pitch type must be identifiable at game speed from the broadcast angle (four-seam carries, two-seam bores arm-side, sinker dives under the barrel, slider tears away). Still under the earned rule (drawn = physics). Any change to break amounts is an owner decision, and he must also say whether it applies to the CPU's pitches when he bats (one flight model, P9).
- 12 Dec evening (owner): THE LOOP IS KING. The loop = the fastest, simplest path from opening the app to playing, and from one game straight into the next, so players stay in and keep being served ads (free-to-play business model). Model: a simple free Mahjong game: open, PLAY, win or lose, boom, next level. Rules: jump into action as soon as the app loads; resume exactly where they left off; short sessions, little downtime between them; avoid menu fatigue: KEEP THE MENU (owner, same evening: 'the menu can be a great asset and can help dangle the carrot of what's to come if done properly'), but few options and screens, nothing required, and always one quick tap back into the action; first-time players go straight into a tutorial (detail next week); level-ups and unlocks between games end one tap from the next game (quick equip, plus add-to-rotation / shuffle); an endless progression grind keeps them coming back. Every feature, screen and fix gets judged against the loop first.
- 12 Dec (owner): THE META SERVES THE LOOP. We have ads (the big licensed games don't), so every system keeps players IN games: every reward, claim, gift and unlock happens on the results screen or Home and ends one tap from PLAY / RUN IT BACK; no menu trips needed to collect anything; no feature that takes more than a few seconds away from playing. Ads live at natural breaks only (results screen: double XP/coins; one more shot/extra swings; gifts doubled), never mid-at-bat or mid-round; forced interstitials capped (e.g. every 3rd game, never after a tough loss or in the first sessions).

## The glove goes to the ball, never the ball to the glove (owner, 16 Dec)
"It looks like the ball quickly teleports into his mitt from the location it lands in ... instead of it looking like he beat the ball to the spot. This takes away from the pitch break/life." Rule for every catch (catcher, fielders, camped): the ball stays on its true path and clock to the catch frame; the glove/pocket arrives FIRST (or exactly on time) and the ball enters the pocket along its own line. No snapping, blending or warping the ball toward the glove. If they miss by a few cm, move the GLOVE (reach, frame), not the ball.

## Pitch paths: sharp, fast, snap off the table (owner, 16 Dec, on Fable 2's target v1)
"I don't want the off speed pitches to feel slow or loopy unless it's a purposefully slow pitch like an eephus or change. Cb can be slower since it's got a pretty high apex. Sweeper can be slower too I suppose. But I want sliders to feel both sharp but also have wicked break at the end. The depth of the trajectories helps with the implied break but I don't want to take away from the velo or sharpness of pitches either. And for most offspeeds that have break I want them to have a pretty nasty snap off the table feel whenever possible."
Rules that follow from it:
- **No corners.** The curve tightens late in one smooth path.
- **Short early drift** for the slider, cutter, splitter, sinker and 2-seamer. Their flight times stay fast.
- **Allowed slower:** the curve (with its high hump), the sweeper, the change and the eephus.
- **A late snap** on every breaking or off-speed pitch.
More from the owner the same day: "I want cutters to feel sharp and like they ride in on the hands of lefties. I want sinkers to have nasty run and sink. I want 2 seamers to follow suit. I want to avoid the feeling of 'flat' fastballs or pitches in general."
- **Cutter:** a short, hard, late cut that bores in on a lefty's hands.
- **Sinker:** run and sink together.
- **2-seamer:** the same family as the sinker.
- **No flat pitch, ever:** the four-seamer rides, and no pitch reads as a straight line.

## Running catches: the fielder does the work (owner, 16 Dec)
His words: "(a) I don't want to alter the ball fielding circle in response. (b) I'd like it to be as accurate as possible, but the biggest thing is rn it's like the ball flies into the chest and disappears instead of going into the glove with the fielder angling themselves naturally and appropriately to make the catch. I don't want the ball flight to warp to go into the glove."
- The ball's path and the fielding circle are never touched.
- The body turns and leans, and the glove arm reaches, so the pocket meets the ball on its real line.
- The ball stays visible all the way into the pocket.

## Never hurt human hitting to fix something else (owner, 16 Dec)
"Let's not mess up how swings in the box and ball flight look for human batters with the changes to the running out the box animation. If you recall we had to revert some changes last week bc it hurt presentation on hitting."
- Any change near the batter must leave the human swing untouched, along with the contact frame, the follow-through, the ball's flight and the cameras off the bat.
- It goes to the CPU batter first. The human version gets its own row, OFF by default.

- GEM BATS = THE WHOLE BAT IS THE GEM (owner 16 Dec, on the ruby v2 inlay stills): "not too impressed... a decent design for a bat, but I like the full gemstone covered look of the current gemstone bats." Upgrade the material (real facets, depth, glints), keep the full coverage; inlaid stones on wood are not a gem bat.
- BAT SHEEN IN PLAY = AS GOOD AS THE LOCKER (owner 16 Dec): the ruby v2 lacquer wrap shining in the Locker preview "looks much better than a lot of our bats", but in game it "looks flat/boring comparatively". Every bat skin must read with sheen at the plate camera, not only in the Locker. (R172)
- COSMETICS ARE JUDGED IN GAME (owner 16 Dec): "cosmetics def need to look good in game if a: we want people to value them b: we expect people to pay for them c: we want a reputation for having sick cosmetics in general (like The Finals)." Every cosmetic (bats, trails, cellies, skies, frames) is proven at the PLAY camera on the phone, not only in the Locker or on a card; Locker-only beauty is a fail. Quality bar only, never copy another game's look.
- MULTIPLE WAYS TO SHOW A PLAY (owner 16 Dec, on double plays): keep the per-player DP presentation (one cut per QTE, each player highlighted; "okay, not perfect, don't want it to go away fully") and add other ways (high-wide); rotate for variety. Don't replace a working presentation with a single new one.
- DEFENSE CAMERAS = FOUNDATION (owner 16 Dec): even unperfected, today's defense camera work is a loose foundation for a later Fable pass; keep it behind switches, never throw it away.
- NO UGLY GAME (owner 16 Dec): "I don't want an ugly game. Idc if it's on mobile, it needs to look good and be pleasing to look at and have a unique, attractive art style." The Moon must read as the Moon but be pleasant up close, above all from the pitching broadcast view. Mobile is no excuse.
- MOON SURFACE = LUNAR FIRST, PLEASANT SECOND (owner 16 Dec on R179 A/B/C): clean groomed dust "looks flat/boring/almost like concrete or cement" (same as Astra's try); the ugly old one "at least registers more as moon". Keep real lunar character (texture, craters, rims, tonal variation); remove only what makes it ugly up close (swirl/smear, harsh relief light). Never cement.
- PLAYERS READ ON THE FIELD (owner 16 Dec): the grey lunar ground makes players hard to see from TV/far views. Any surface must keep players standing out at the far cameras (value contrast, contact shadows, rim light).
