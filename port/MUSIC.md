# Music (owner's idea, 1 Dec; not built, not decided)

His words: "What are your thoughts on adding music to the game? Obviously not ripping anything. But it would be sick if we could have a cool soundtrack for the menu. Not sure if it's feasible with it being a mobile game."

## Is it feasible on a phone

Yes. Most mobile games have menu music. A few minutes of compressed music is a few megabytes, and playing one track costs the phone almost nothing.

## Where music belongs in this game

- **The menus:** a main theme on the title screen, and a lighter loop for My Squad, trophies and settings. This is where a soundtrack does the most for the game's identity.
- **Around the game, not over it:** the loading screen, the FINAL screen (a win sting and a loss sting), the walk-up (each hitter's own short riff is a natural cosmetic, see `COSMETICS.md`), the home-run show.
- **Not under live pitches.** In play the park is the soundtrack: the crowd, the organ, the horn, the bat. Music under the at-bat would fight the sounds the player times his swing to.

## Rules for a phone

- **Never stop the player's own music or podcast.** If he is listening to something when he opens the game, the game's music stays off and its effects play over his audio. Asked once, remembered.
- **Its own volume setting,** separate from effects, with off.
- **It respects the silent switch** the way the rest of the sound does (already the owner's decision).
- **Loops with no seam,** fades when a game starts, and is loaded at start-up, never at the moment it is needed.

## Where the music comes from (the rights matter more than the tune)

| Source | Good | Watch out for |
|---|---|---|
| **A composer, hired** | The game's own sound, owned outright; fits the "no slop" bar; a theme people hum | Costs money; get a written agreement that the company owns it, for games, ads and trailers, worldwide, forever |
| **Licensed library tracks** | Cheap and fast | The license must cover apps and games AND marketing clips; many library tracks are registered with video platforms' copyright systems, so players and creators who post clips get claims or muted audio, which would hurt the clip-driven launch plan; other games use the same tracks |
| **AI-generated music** | Cheap, fast, endless variations | Rights are unsettled and each tool's terms differ; it may not be protectable as ours; it is the easiest thing in the game to get called slop |
| **The owner's own circle** | Personal, a story to tell | Still needs the same written agreement |

Recommendation: a hired composer for one main theme and a handful of stings and riffs. It is a small commission, it is the cleanest on rights, it gives the brand a sound (`BRANDING.md` lists a sound identity as something the branding session decides), and nothing about it can be claimed on a creator's clip. Until then, no music at all is better than placeholder music that might ship by accident.

Whatever is chosen: nothing that imitates a known song or stadium chant, and every track goes on the asset list with its license (`LEGAL_DUE_DILIGENCE.md`).

## The owner's direction: AI music (1 Dec)

He plans to make the music with AI tools. Not legal advice; the law on AI music is moving, so this is the lay of the land to check with the lawyer.

### Sampling other songs

- Any music software can sample (Ableton, FL Studio, Logic, AI tools that split a song into parts or take a song as a reference). The software does not change the law: using any piece of someone else's recording, even a few seconds chopped or slowed, generally needs permission from two owners, the recording's and the song's. Re-playing the melody still needs the song owner's. For this game, that is out.
- **The legal way to get a sampled sound:** royalty-free sample packs (Splice and similar), licensed for use in your own tracks. Check each pack's license.

### Using a description instead of the original

The safer way to borrow a feel: describe the song in words and give the AI tool the description, never the audio.

- **Tools that can describe a track:** some AI assistants that accept audio; music-tagging services built for music libraries (genre, mood, tempo, key, instruments); the web session can measure tempo, key and loudness from a file with code but cannot hear instruments or mood; the owner's own ear, which is the best of them.
- **Safe to describe:** genre, tempo, key, mood, instruments, energy, era, the general shape of the track (builds up, big horn hit, drops into a groove).
- **Not safe to describe:** the specific hook, the melody note for note, the lyrics, a signature riff. A description detailed enough to rebuild one particular song is recreating it, with the same problem.
- Some analysis tools forbid uploading audio you do not own: check their terms first.
- The web session can turn a description of the feel he wants into a style prompt with no titles, artist names or specific hooks.

### How big a deal the legal side is

Manageable if careful, real if not.

- **The tool's terms decide most of it.** Paid plans of the big AI music tools generally grant commercial use; free plans often do not. Read the terms of the exact plan and save a dated copy.
- **Ownership is weak.** In the US, purely AI-generated material generally cannot be copyrighted, so someone could reuse the track. Real human work on top (arranging, editing, layering played parts and licensed samples) helps.
- **Sounding like a real song is the main danger,** and the person who publishes it carries it, not the tool. The record labels sued the best-known AI music companies over training; some of those suits are believed to have settled into licensing deals (not verified).
- **Clip claims:** if a platform's copyright system flags a track, players' and creators' clips get muted or claimed, which would hurt the clip-driven launch (`MARKETING.md`).
- **The slop label** is the bigger practical risk: generic AI music is easy to spot (`COSMETICS.md`, the quality bar).

### The checklist for every track

1. A paid plan whose terms allow commercial use in a game and in marketing.
2. No artist names or song titles in any prompt; no copyrighted song uploaded as a reference.
3. A record per track: the tool, the plan, the date, the prompt, the saved terms.
4. Made his own: arranged, cut and layered, ideally with licensed samples and some played parts.
5. Before launch, each track uploaded privately to a video platform to see whether it gets flagged.
6. The lawyer reads the tool's terms.
7. On the asset list with its source (`LEGAL_DUE_DILIGENCE.md`).

A middle path: AI to sketch the ideas, a producer paid a modest fee to finish the main theme.

## The owner's open decisions

- AI-made (his direction), a producer to finish the main theme, or a composer; and when (after the branding session is the natural time).
- The style: the session should name it (arcade, funk, Latin brass, synth; the game's swagger suggests brass and percussion).
- Walk-up riffs per hitter, yes or no.

## Sound effects sources to remember
- **VEED's sound library** (owner, 1 Dec: "pretty solid if we run out of sfx"). Check the license first: libraries inside video editors are often cleared only for videos made in that editor, not for use inside a game. Use it only if its terms allow use in a commercial app, and log each sound with where it came from and its license (launch rule: every sound cleared).
