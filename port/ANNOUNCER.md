# The announcer (owner, 6 Dec)

Owner's goal: an announcer who becomes the heart of the game, the way the booth was for Slugfest. The primary voice is a mix of Tim Kitzrow's energy and Scotty from The Finals. In the lore he's a former Lunar League player, maybe a Hall of Famer. Unique, funny homer calls that people clip and share, in English, Spanish and Japanese. Only if it truly adds: it can't fight the blistering pace or the skipping, bloat the app, or become a development nightmare.

## The core idea: barks, not commentary
Console games run a talking booth that narrates everything. We shouldn't. Our announcer speaks in **barks**: short lines (half a second to 2 seconds) on the moments that matter. That fits a fast, skippable game, and it's how mobile games with announcers handle it.

## Making it work with skipping and pace
1. **One voice line per event, tied to the event that's already there.** Every callout on screen (OUTTA HERE!, YA-YA, a strikeout, Overdrive) already fires from one spot in the code. The voice line hooks onto that same moment, so the right thing is said at the right time with no separate timing system to build.
2. **Two-part homer calls.** Part one at contact ("Oh, he got all of that one..."), part two on the landing ("GONE!"). If the player skips, the game jumps straight to the payoff word. The call always finishes on the big word, never cut off mid-sentence.
3. **Priority, never a queue.** A bigger moment cuts in over a smaller one. A line that would play late is dropped, never played after the moment has passed. Lines never stack up and talk over the next pitch.
4. **On a skip**, the current line fades out fast (about a tenth of a second), except a signature homer call, which may finish over the next screen the way a radio call trails off.
5. **He doesn't talk every pitch.** He speaks on homers, strikeouts, walk-offs, Overdrive, streaks and big innings. Ordinary pitches get a line about 1 time in 4, with a cooldown so he never gets repetitive or annoying.
6. **Variety with memory.** He picks from several lines per moment, by distance tier, ball type, inning, score and streak, and remembers the last ones so nothing repeats back to back (the same rule as the homer cameras). Rare lines, about 1 in 50, are the ones that get clipped and shared.
7. **Text and voice match.** The line ID lives in the same translation sheet as the on-screen words (`port/LANGUAGES.md`), so each language gets its own voice column. The announcer and the subtitle always say the same thing.
8. **Settings:** announcer on/off and his own volume slider, separate from the crowd and music.

## Size and performance
Voice clips are tiny. A 2-second line, mono and compressed, is about 5 to 10 KB. 500 lines per language is about 3 to 5 MB, and three languages about 15 MB. Clips load only when needed. There's almost no cost to frame rate; it's the same as playing any other sound.

## Making the voice
- **Original voice only.** We take the energy and style of Kitzrow and The Finals, never their actual voice. Cloning or copying a real person's voice is a legal risk and against ElevenLabs' rules. We design a new voice.
- **Two ways to make it:**
  - **ElevenLabs voice design:** cheap, fast, every language from one character, easy to add lines later. The weak spot is AI voices often sound flat on big screaming calls. Needs a paid plan for commercial use; check the terms before shipping.
  - **A real voice actor** (about $500 to $2,000 for a session through a voice-casting site): the best for real shouting energy, but each new line means another session, and each language needs its own actor.
- **Recommended:** prototype 20 English homer calls with ElevenLabs. You listen in the game. If it sounds as good as a pro, we go AI for all three languages. If the big calls sound flat, we hire an actor for English and maybe Spanish.
- **Spanish** should be a true Latin American call, with the famous long stretched-out "¡SE FUEEEEE!". **Japanese** should feel like Japanese broadcast energy. Each gets a native check, with you on Spanish.

## The character (ideas only; your call, D87)
A former Lunar League slugger, a Hall of Famer, now in the booth. He played the game, so he has stories, nicknames for players, a running grudge with a rival team, and old records that players can chase ("you just passed MY record, kid"). Later he gets a booth partner for back-and-forth. Name ideas to react to (check against the existing lore first): "Big Sal" Vega, Dutch "The Comet" Cassidy, "Moon Man" Marcus Reyes. You pick the name and the backstory.

## Lines to write
Homer calls by distance tier, moonshots, Overdrive, walk-offs, grand slams, back-to-back, strikeouts, the K corner, big innings, streaks, pitching changes, near misses at the wall, the Derby, and the first moonshot ever. The writing is the heart: the calls should be funny and quotable, not generic. Claude drafts; you bless.

## Dates (recommended)
- **Now (part of the translation-sheet job):** every callout gets a line ID with an empty voice slot. That's free and makes adding voice easy later.
- **Before Christmas:** the 20-line ElevenLabs test in the game. You hear it and decide.
- **Launch build:** no voice, unless the test is so good you want a small English homer pack (about 60 lines) and it fits before the 29 Dec freeze.
- **First big update (February):** the full announcer in English and Spanish; Japanese with or after it.

## Tiers
Line IDs in the sheet: A (now). Prototype: B. Full announcer: C (first update), A-minus if the prototype wows and the date fits.
