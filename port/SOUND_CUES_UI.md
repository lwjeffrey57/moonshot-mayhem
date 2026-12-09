# Menu and reward sounds: the cue list (9 Dec)

These are the sounds the MOTION lane wired in as quick synth placeholders. To replace one, make the sound, name the file exactly as the **File name** column (for example `level_up.wav`), and drop it in. A real file with the same name automatically wins over the placeholder. No code change is needed.

## One sound family (do this first)
They should all sound like the same game. Pick these once and put them at the end of every prompt:
- **Instrument:** bright glassy synth bells and plucks, with a punchy low hit for the big moments. A little space shimmer (a light airy echo), since the game is on the Moon.
- **Key:** everything in C major, so the rising ones stack nicely.
- **Feel:** arcade, clean, upbeat, satisfying. No cartoon boings, no voices, no real songs.

Paste-on tail for every prompt: *"glassy synth bells, space shimmer, arcade, clean, C major, no voice, no music bed"*

**Format:** WAV or high-quality M4A, 44.1 kHz, mono is fine, no silence at the start (the sound must hit on the frame), trimmed tight at the end.

## The cues (most important first)

| # | File name | When it plays | Length | Mood | ElevenLabs prompt (add the tail) |
|---|---|---|---|---|---|
| 1 | `level_up` | The new level number slams into the ring | 1.2-1.6 s | The biggest payoff in the menus | "Triumphant arcade level-up fanfare, five quick rising notes ending on a bright chord with a deep punchy low hit under the last note, 1.4 seconds" |
| 2 | `streak_day7` | Day 7 (and every 7th day): the ring of fire | 1.5-2 s | Big, fiery, earned | "Celebratory reward fanfare with a fiery whoosh and a big bright chord, sparkling tail, 1.8 seconds" |
| 3 | `reveal_pop` | A reward or grade pops in (after the wind-up) | 0.4-0.6 s | Bright, surprising | "Bright two-note rising pop for a reward reveal, sparkly, 0.5 seconds" |
| 4 | `reveal_wind` | The short wind-up right before a reveal | 0.3-0.5 s | Anticipation | "Short rising anticipation swell, quick reverse shimmer building up, 0.4 seconds" |
| 5 | `count_tick` | Each tick as a number counts up (played up to 20 times, raised a step each time by the game) | 0.05-0.08 s | Tiny, addictive | "Single tiny glassy tick, very short and clean, 0.06 seconds" (make ONE; the game raises the pitch) |
| 6 | `count_done` | The count-up lands on its final number | 0.3 s | Satisfying finish | "Short satisfying landing chime, two bright notes resolving, 0.3 seconds" |
| 7 | `bar_chunk` | Each chunk of the XP bar filling | 0.1-0.15 s | Quick progress blip | "Short rising synth blip, quick and bright, 0.12 seconds" |
| 8 | `stamp` | A number or word slams in (NEW BEST!, LEVEL 4) | 0.3-0.4 s | Weighty | "Heavy stamp impact, low thud with a sharp slap on top, no ring-out, 0.35 seconds" |
| 9 | `coin_land` | Each coin or moon rock landing in the counter (played many times, raised a step each) | 0.08-0.12 s | Shiny, collectible | "Single small crystal clink, like a pebble of glass landing, 0.1 seconds" (make ONE; the game raises the pitch) |
| 10 | `streak_grow` | The streak flame swells to its new size | 0.5-0.8 s | Warm, rising | "Soft fire whoosh swelling up with a warm crackle, 0.6 seconds" |
| 11 | `streak_pip` | Each of the 7 day dots lighting up before day 7 (played 7 times, rising) | 0.08-0.1 s | Building | "Tiny bright bell ping, single note, 0.09 seconds" (make ONE; the game raises the pitch) |
| 12 | `badge` | A badge is earned | 0.6-0.9 s | Proud | "Medal earned sound: a solid thud followed by a clear ringing bell, 0.8 seconds" |
| 13 | `new_best` | A new personal record | 0.6-0.9 s | Hype | "Short hype sting for a new record, quick rising arpeggio ending on a bright accent, 0.8 seconds" |
| 14 | `ui_press` | Every button press | 0.04-0.06 s | Soft, never annoying | "Very soft short UI click, rounded and quiet, 0.05 seconds" |
| 15 | `ui_in` | A screen slides in | 0.15-0.25 s | Light air | "Soft quick air swish, subtle, 0.2 seconds" |

Not used yet: `ui_out` (screen leaving; exits have no motion on purpose, so input never waits).

The stars on the post-game screen each ring a rising note today; that reuses the tick family. If you want a special sound for them, make one called `star` (0.2 s, a bright bell).


## Copy-paste prompts (ElevenLabs > Sound Effects)
Copy each box whole and save the download with the name above it. If `stamp`, `streak_grow` or `ui_in` sound odd with "synth bells", delete those words for those three.

**1. level_up**
```
Triumphant arcade level-up fanfare, five quick rising notes ending on a bright chord with a deep punchy low hit under the last note, 1.4 seconds, glassy synth bells, space shimmer, arcade, clean, C major, no voice, no music bed
```
**2. streak_day7**
```
Celebratory reward fanfare with a fiery whoosh and a big bright chord, sparkling tail, 1.8 seconds, glassy synth bells, space shimmer, arcade, clean, C major, no voice, no music bed
```
**3. reveal_pop**
```
Bright two-note rising pop for a reward reveal, sparkly, 0.5 seconds, glassy synth bells, space shimmer, arcade, clean, C major, no voice, no music bed
```
**4. reveal_wind**
```
Short rising anticipation swell, quick reverse shimmer building up, 0.4 seconds, glassy synth bells, space shimmer, arcade, clean, C major, no voice, no music bed
```
**5. count_tick**
```
Single tiny glassy tick, very short and clean, 0.06 seconds, glassy synth bells, space shimmer, arcade, clean, C major, no voice, no music bed
```
**6. count_done**
```
Short satisfying landing chime, two bright notes resolving, 0.3 seconds, glassy synth bells, space shimmer, arcade, clean, C major, no voice, no music bed
```
**7. bar_chunk**
```
Short rising synth blip, quick and bright, 0.12 seconds, glassy synth bells, space shimmer, arcade, clean, C major, no voice, no music bed
```
**8. stamp**
```
Heavy stamp impact, low thud with a sharp slap on top, no ring-out, 0.35 seconds, glassy synth bells, space shimmer, arcade, clean, C major, no voice, no music bed
```
**9. coin_land**
```
Single small crystal clink, like a pebble of glass landing, 0.1 seconds, glassy synth bells, space shimmer, arcade, clean, C major, no voice, no music bed
```
**10. streak_grow**
```
Soft fire whoosh swelling up with a warm crackle, 0.6 seconds, glassy synth bells, space shimmer, arcade, clean, C major, no voice, no music bed
```
**11. streak_pip**
```
Tiny bright bell ping, single note, 0.09 seconds, glassy synth bells, space shimmer, arcade, clean, C major, no voice, no music bed
```
**12. badge**
```
Medal earned sound, a solid thud followed by a clear ringing bell, 0.8 seconds, glassy synth bells, space shimmer, arcade, clean, C major, no voice, no music bed
```
**13. new_best**
```
Short hype sting for a new record, quick rising arpeggio ending on a bright accent, 0.8 seconds, glassy synth bells, space shimmer, arcade, clean, C major, no voice, no music bed
```
**14. ui_press**
```
Very soft short UI click, rounded and quiet, 0.05 seconds, glassy synth bells, space shimmer, arcade, clean, C major, no voice, no music bed
```
**15. ui_in**
```
Soft quick air swish, subtle, 0.2 seconds, glassy synth bells, space shimmer, arcade, clean, C major, no voice, no music bed
```

## How to make them
1. Make #1 (`level_up`) first, about 5 tries, and pick the one you love. It sets the sound family for the rest.
2. Then #5, #9 and #11. These three play many times in a row, so they must be tiny and never annoying.
3. Then the rest.
4. Keep the license or receipt for each one (paid plan screenshot, pack name, or CC0 link). The dispatcher logs it on the must-replace sounds list (D93).

## Where they go
Send the files to the dispatcher (or drop them in Drive in a folder called "UI sounds"). The MOTION lane puts them in the project with the matching names, and the Foreman ships them in the next phone build.
