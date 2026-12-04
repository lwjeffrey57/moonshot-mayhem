# Badge notices: the six open points (Q55)

Written 4 Dec at BUILD 1066 by the web session, as the follow-on to `BADGES_BUILD_SHEET.md`. Read from the code: the menu lines (section 5), the proud list, the sound and buzz, all 149 names and descriptions. Design calls marked NEW are this session's recommendation, not something the web build does, and were not seen on a screen. Nothing was run for this page. Owner choices are D29 and D54.

## 1. D29: not ruled yet

The owner has not answered D29. Unity's two stand-ins are the recommended answers, keep them:

- Sideways phone: plate up top, 8 px under the safe area, centered. At scale .82 the plate is about 240 wide, which clears the score bug on the left and PAUSE on the right on a 956 wide screen (my math, not seen).
- The proudest always leads. But do not send every id that is off the list to the back: that would put LEAVING THE SOLAR SYSTEM behind KNOCK. Use this longer list (NEW; the web list with the missing big ones added):

`slam, cycle, b2b, hat, five, hr650, hr600, hr550, hr500, rev, earth, eagle, sat, ufo, lamp, pole, board, eye, cove, aura, duel, showboat, charge, juicehr, ambush, odhr, hr450, oppo, hr, walkoff, trucked, jump, brawl, send, thief, heater, ten, win, wore, hit`

Anything not on it goes last, in the order earned. On the mound the 16 pitching badges lead in this order (NEW): `immac, kside, machine, side, cannon, gunned, web, paint, gas, buckle, tunnel, dialed, plunk, corn, pk, maxpow`.

## 2. Where the plate sits, scene by scene

Upright phone unless noted. "Top slot" is the normal spot (172 px upright, 8 px under the safe area sideways). "Low slot" is 76% down, the web's under-the-feet spot.

| Scene | Where | Why | Status |
|---|---|---|---|
| You pitch: aiming, wheel, K zone up | no plate starts; hold it | hands are busy and the zone is the whole picture | NEW |
| You pitch: the result of the pitch (K, paint, out) | top slot, as the lead plate in place of the call | pitching badges are earned on results, and the wheel is gone by then | web as-is for the lead rule |
| You pitch: GASSED chip up | top slot wins, the chip hides while the plate is up | they share the same band (chip at 214 px) | NEW |
| Event close-up after the inputs (throw to the plate, tag, catch) | top slot, lead plate in place of the call | the play is at mid-screen and below | NEW |
| Walk-up | top slot; NOW BATTING label waits until the plate is gone | the hitter card owns the bottom third | NEW |
| Strikeout scene | nothing until 3.5 s after the K, then top slot | web rule (DEFEAT 3.5) | web as-is |
| Home run trot | top slot | runner is mid-screen and low | web as-is (seen in rig stills) |
| Admiring a homer | low slot (76%) | he fills the top of the frame | web as-is |
| Plate celebration close-up | top slot | the celly is in the lower two thirds; the celly shout waits for the plate | web as-is for the spot |
| Between-halves screen | top slot, only if the feat is under 9 s old; otherwise it is dropped (it is in the trophy case) | never hold a plate over into the next half | NEW |
| Overdrive shows (lap, saucer, satellite, Earth, Apollo, lights out) | hold through the show's camera shots; it leads in place of GONE! at the payoff, top slot. The 9 s clock for a show badge starts at the payoff | the show is the reward; the plate is the receipt | NEW (web has this only for orbit) |
| Lights-out dark | top slot, no change | the plate carries its own rim and glow | not viewed |
| Brawl, charging the mound, hit by pitch, orbit | as in `BADGES_BUILD_SHEET.md` a5 | | web as-is |

## 3. Sound and buzz: review 298 does not replace the chime

The four triangle tones ARE the medium sting, and the 20-40-20-40-90 buzz is the thump. Keep both. What 298 adds is timing and rank:

- The stamp frame is the landing at 0.28 s (the 9% keyframe, plate at full size plus 8%).
- Start the four tones at plate start as the web does (0, .07, .14, .21 s); the last note rings into the landing. Put the heavy 90 ms pulse ON the landing at 0.28 s (the web fires it at 0.12 s; move it). On iPhone: two light taps at 0 and 0.07 s, one medium at 0.28 s.
- When a plate lands inside a BIG moment (game won, Daily Challenge won), the win jingle plays and the plate's chime is skipped; the plate keeps its buzz.
- Two plates in a row: each gets its chime; never closer than the 3.3 s the queue already keeps.

## 4. Wording audit (all 149 read)

Fit: the name wraps at about 15 letters at 20 px (my estimate, not measured). 23 names are longer and take two lines; the longest is LEAVING THE SOLAR SYSTEM (24). A two-line name over a two-line description is about 80 px of words in a 100 px plate, so everything fits. Longest description: 47 letters (`cannon`).

Would change:

| id | Now | Change to | Why |
|---|---|---|---|
| `heater` / `streak5` | ON A HEATER and FIVE STRAIGHT, both "Five hits in a row" | keep ON A HEATER; make FIVE STRAIGHT "Six hits in a row" or drop it | two trophies for one feat |
| `duel` / `aura` | BEAT THE HEAT and MAX AURA, both a homer off a pitcher in Overdrive | keep MAX AURA for that; make BEAT THE HEAT "Homer off a pitch thrown 100 or harder" or drop it | two trophies for one feat |
| `five` | DERBY NIGHT, "Five homers in one game" | FIVE-HOMER NIGHT | reads like a Home Run Derby badge; matches SEVEN-HOMER NIGHT |
| `immac` | IMMACULATE, a three-pitch strikeout | THREE AND DONE, or keep the name and make it three strikeouts on nine pitches in a half | a ballplayer knows an immaculate inning is nine pitches, three Ks |
| `rev` | "Put one into orbit round the Moon" | "Put one into orbit around the Moon" | American spelling |
| `cannon` | "Throw a runner out at the plate while you pitch" | "Throw a runner out at home while you pitch" | the longest line; saves a wrap |
| `gunned` | earned on a caught liner in the web (review 294) | only on a throw that beats a runner | wrong call for the play |

The repeat plate (ACHIEVEMENT with no UNLOCKED): recommended to keep it only for the feats on the proud list in section 1, where the plate takes the place of the call. For everything else a repeat shows nothing. PUNCHOUT and TWO BAGS plating every game is noise. This is the owner's call (D54).

## 5. Badges earned on a menu: the exact line

| Where | Badges | Line in the web build |
|---|---|---|
| Daily Challenge result | `d1, dwin, d3s, dboss, dstk3, dstk7, dstk30, dstk100, dfrz` | bold `ACHIEVEMENT UNLOCKED` (or `ACHIEVEMENTS UNLOCKED` for two or more), then the names joined by ` · ` (line 7167) |
| Gauntlet result | `shot3, shot5, shot7, shot10k, shot25k` | same line (7203) |
| Home Run Derby result | `derbytg, derby5k, derby10k, derby5, derby10, derby15, derby20, derbylong` | same line (7206) |
| Levels | `lv5, lv10, lv15, lv25, lv50` | none. The XP line says `+120 XP · LEVEL UP! NOW LEVEL 5 PROSPECT · NEW CELEBRATION: name` but never names the badge (7306, 7307) |
| Name | `named` | none (7343) |
| Batting practice | `cage` | none (7189) |
| Invites | `invin, inv1, inv3, inv5, inv10` | none (7292, 7300) |
| Batting order | `skipper` | not checked |

For Unity (NEW): no silent trophies. Every menu badge gets the same one line on the screen where it is earned, names only, in gold: `ACHIEVEMENT UNLOCKED · PROSPECT`. On a result screen it sits under the XP line and gets the small tick and light tap from review 298, once for the whole line. No plate on a menu.

## 6. Other notices that share the plate

One shell (the pill, rim, glow, entrance, slots and queue), three top lines. Nothing else gets its own popup style.

| Notice | Top line | Where | Launch? |
|---|---|---|---|
| Trophy | ACHIEVEMENT UNLOCKED | in play, as built | yes |
| New record (longest homer; best Derby round) | NEW RECORD | in play, top slot, leads in place of the call; the name line is the number, like `512 FT` | waiting on the owner's word (it is on the after-launch list today) |
| Level up | none in play | result screen XP line only | yes, as the line |
| Streak | none in play | the Daily Victories screen (review 297) | yes, if D37 keeps the Daily Challenge |
| New celebration unlocked | none in play | rides on the XP line | yes, as the line |
