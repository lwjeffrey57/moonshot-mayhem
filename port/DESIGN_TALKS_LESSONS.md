# Lessons from 14 game design talks, applied to Moonshot Mayhem

The owner watched 14 talks on level design, game design and game feel (2 Dec) and sent the transcripts so neither Claude has blind spots. This file is what applies to **this** game, written in our own words, with the talk each idea came from. The transcripts themselves are not copied into this public repo (they belong to the speakers); the links are at the bottom.

Tags: **HERE** = rules, numbers, feedback the web build can try now. **UNITY** = belongs in the port (animation, cameras, screens, saves, network). **OWNER** = his call; nothing changes until he decides.

---

## 1. What the talks say we already do right (keep doing it)

| Talk idea | Where Moonshot already does it |
|---|---|
| Screen shake, hit stop, bigger effects, more bass (Vlambeer; "Juice it or lose it"; GMTK juice) | Contact freeze and slow motion, camera shake, shock ring, contact flash, trail colors, tape measure, haptics. Shake rides on top of the camera, never added into it. A reduce-motion setting halves it. |
| Every input gets an answer right away (Destiny: "the minute the button is pushed, motion starts") | The swing reaches contact .07 s after the press; contact haptics fire on the same frame. |
| Hold the important pose a beat so it reads (Destiny's knife held on screen 7 frames) | Follow-through held after a no-doubter, the bat drop / flip, the pickup frame held while GO / NO is up. |
| One vision, everything pointing the same way (DOOM "push forward combat"; MDA talk) | Pace of play, everything skippable, the player who earns it always gets the right call. See section 2.1: it is not yet written as one line. |
| Limit how many things attack you at once (DOOM's attack tokens) | One event at a time; the fielding events are rolled once per ball and never stacked. |
| The player is the center of attention; nothing starts while he is in his big moment (DOOM's "combat pause" during a glory kill) | Nothing new starts while a QTE input is up; the camera stops on the pickup frame. |
| Telegraph, don't surprise unfairly (Into the Breach; Mark of the Ninja) | Scouting Report, hot and cold squares, ring tells, the pitch wheel's letters. |
| Catch-up help for the player who is behind (Mario Kart) | Easy first at-bats for new players; difficulty ramps instead of fixed cheats. |
| Balance is "does it last", change numbers by at least 10%, never ship weaknesses, cut what does not earn its place (Halo 3 sniper talk) | Stretch clip and take-and-reset cut when they did not work; numbers tuned in passes. |
| Don't copy a mechanic without knowing why it worked (Alien: Isolation save points) | The rule that the port moves behavior, not just formulas. |

## 2. Gaps and ideas worth trying

### 2.1 Write the one-line vision (OWNER) — most important item in this file
DOOM's team checked every idea against "push forward combat"; Subnautica had "thrill of the unknown"; Resident Evil Village had "struggle to survive". When a feature argued with the line, the feature lost. We have many rules but no single line. Candidates to react to (he picks, rewrites or throws them out):
- "Every swing could leave the planet."
- "Swing big, play fast, never get cheated."
- "Arcade power, real ballplayer feel."
Once he picks one, it goes at the top of both CLAUDE.md files and every new feature is checked against it, the way DOOM checked reload (and cut it).

### 2.2 Tap-to-motion and the touch timestamp (HERE measure, UNITY build)
Destiny and Celeste: the game should honor what the player *meant*. Unity still owes "tap timing from the touch's own timestamp" (pitching). Rule for both builds: timing is judged from the moment the finger landed, not the frame the game noticed it, and the bat starts moving on the next drawn frame. Worth a measurement here on iPhone: frames from touch to first bat motion.

### 2.3 Feedback loops that snowball (HERE check, OWNER decides)
The Halo talk: loops that reward success with more success push a game away from balance. Locked In (hit, hit, lent Overdrive) and Juice earned by hitting are positive loops. That is fine in a short arcade game, but check two things with numbers: how often a Locked In streak decides a whole game, and whether a player who falls behind early has any way back other than luck. Mario Kart's answer is help for the trailer; DOOM's is "the best health comes from attacking". A small Juice bonus for the team that is behind would be the Mario Kart move. Not changing anything without his say.

### 2.4 Show the odds honestly, or don't show them (OWNER)
XCOM's designer regrets percent-to-hit shown on screen and then quietly fudged. If we ever show a chance (steal success, a perk's proc, GO / NO "safe" odds), the number shown must be the number used. Today we mostly show rings and tells, not percentages: keep it that way unless he wants numbers.

### 2.5 Permanence (OWNER, UNITY)
Vlambeer: leave the evidence of the fight on the field. Ideas that fit baseball: a scuff where a long homer landed stays for the inning; the foul balls stay in the stands where the fan caught them; dirt on a runner's uniform after a slide; the batter's box dug out a little more each inning. All cheap, none covers a player or a control.

### 2.6 Each park needs a landmark seen from the box (UNITY, stadium section)
Level design talks: a big, distinct landmark orients the player and gives the place its identity (Breath of the Wild's towers, Disney's "weenie"). For the parks across the solar system, give each one landmark visible from the batting camera and from the trail cam (a ringed planet, a launch tower, a volcano) and make the moonshot target it. Silhouettes must differ at a glance.

### 2.7 The squint test (HERE and UNITY, every screen)
Squint at the screen: what stands out is what the player sees first. Run it on the batting view (the ball must win), the mound view, every callout (it must not beat the ball or the hitter) and the batter's eye (it must stay dark and calm). Cheap to do on every proof still.

### 2.8 One idea per round, with a twist (OWNER, for Gauntlet and the cup leagues)
Mario 3D World's four steps: introduce safely, develop, twist, finish. For the "cups as leagues" idea: each league could bring one new idea (low gravity, a knuckleballer staff, a short porch, night lights), teach it in game one, push it, twist it, and finish with a boss pitcher. Only a shape to react to; he has said not to invent the leagues' details.

### 2.9 Difficulty chosen by playing, not by a menu (OWNER)
"Ten principles": risk and reward lets players set their own difficulty. We already have it in the swing (power vs contact, Juice pitches, going for the extra base). Keep the tier menu, but every new feature should also offer a riskier, bigger-payoff way to do it.

### 2.10 Speed up what repeats (UNITY)
Destiny scaled its reloads up 150% and players liked it better. Anything the player sees a hundred times (the walk back to the box, the throw back to the pitcher, the side change) should get faster as the game goes, or after the first time, on top of being skippable.

### 2.11 Camera comfort (UNITY)
Destiny: move a camera by sliding it, not rolling or turning it, for anything that shakes or kicks; the head leads the action. Our rule already says shake rides on top; add: no roll in shake, and test every new camera on someone who gets carsick.

### 2.12 Cursed problems to know before multiplayer (OWNER, later)
- **Skill inflation:** years in, new players only meet experts. Plan matchmaking by tier from day one.
- **Free-for-all politics:** if a mode ever has three or more sides, players will gang up on the leader. Head-to-head avoids it.
- **A marketplace eats the reward:** if players can buy and sell players or perks, every reward becomes coins. Fits the existing "no loot boxes" rule.
- **Every loser wants a just result:** in PvP, never let luck (a random perk proc) decide a close game where the better swing lost; the "right call for the winner" rule is our answer.

## 3. Rules for the Unity Claude to apply while building

1. Every input moves something on the next frame, judged from the touch's own timestamp.
2. Hold the pose that tells the story for a few frames (contact, the catch, the throw's release, the slide).
3. One big thing at a time; nothing new starts during the player's moment.
4. Effects: bigger, more bass, a beat of hit stop on the hits that matter, permanence where it is cheap; never over a player or a control; halved under reduce motion.
5. Change a tuned number by 10% or more, or not at all; ask before changing any of the prototype's tuned numbers.
6. Limit strengths, never add weaknesses; cut what does not earn its place.
7. Squint test on every proof still.
8. Cameras: slide, don't roll; test for motion sickness.
9. Anything seen often gets faster or skippable.
10. When copying an idea from another game, write down why it worked there before building it here.

## 4. Not for us
Open-world wayfinding, cover shooting, survival horror's scarcity, punishing failure (Getting Over It), long cutscenes, and anything that takes control away from the player for a story beat.

## Sources (talks, by their speakers)
1. Spatial Communication in Level Design (Peter Field) — youtube.com/watch?v=AKeUZVikPV8
2. Level Design Workshop: Blockmesh and Lighting Tips (David Shaver, Robert Yang) — youtube.com/watch?v=09r1B9cVEQY
3. Super Mario 3D World's 4 Step Level Design (Game Maker's Toolkit) — youtube.com/watch?v=dBmIkEvEBtA
4. Ten Principles for Good Level Design (Dan Taylor) — youtube.com/watch?v=iNEe3KhMvXM
5. The Design Philosophy of Famous Game Designers — youtube.com/watch?v=3CYCVT_G6Zk
6. How To Think Like A Game Designer (Game Maker's Toolkit) — youtube.com/watch?v=iIOIT3dCy5w
7. Cursed Problems in Game Design (Alex Jaffe) — youtube.com/watch?v=8uE6-vIi1rQ
8. The 100 Games That Taught Me Game Design (Game Maker's Toolkit) — youtube.com/watch?v=gWNXGfXOrro
9. The Art of Screenshake (Jan Willem Nijman, Vlambeer) — youtube.com/watch?v=SkgkIXZ_13Y
10. Juice it or lose it (Martin Jonasson, Petri Purho) — youtube.com/watch?v=Fy0aCDmgnxg
11. Secrets of Game Feel and Juice (Game Maker's Toolkit) — youtube.com/watch?v=216_5nu4aVQ
12. Changing the Time Between Shots for the Sniper Rifle (Jaime Griesemer, Halo 3) — youtube.com/watch?v=8YJ53skc-k4
13. The Art of Destiny's First-Person Animation (David Helsby) — youtube.com/watch?v=CXFLu8cityA
14. Embracing Push Forward Combat in DOOM (Kurt Loudy, Jake Campbell) — youtube.com/watch?v=2KQNpQD8Ayo
