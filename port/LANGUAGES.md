# Languages and units: an international game (owner, 6 Dec)

Owner's goal: make this an international game. Latin America first (the energy and big celebrations fit), then Japan. Language and units should be set up smoothly from install: Americans get today's English, and everyone else gets their own language without having to look for it. Wanted by launch.

## Detecting it automatically (yes, the phone tells us)
- The iPhone already knows the player's language and region. On first launch the game reads them and picks the matching language and units. Nobody sees a setup screen.
- Unity's Localization package (free, made by Unity) does this: it picks the language from the phone's settings and falls back to English.
- iOS also lets a player pick a different language for just this app (Settings, Moonshot Mayhem, Language) once the app lists its languages. On top of that, we add a Language row in our own settings screen.
- **Units follow the region, not the language.** Americans get feet and mph. Most of the world, including Japan and Latin America, gets meters and km/h. A Spanish speaker in the US still gets feet. A Units switch in settings (feet/mph or meters/km/h) overrides the default.
- Rounding for meters: 612 ft shows as 187 m. Distance tiers and records are stored in feet underneath, so leaderboards and achievements don't change.

## What gets translated
Menus, buttons, tips, the tutorial, the campaign text, trophy and achievement names, result screens, the share caption, notification and streak reminders, and the App Store page (the listing, keywords and screenshots). Apple converts prices to local money automatically.

**The callouts need care.** OUTTA HERE!, YA-YA, the celly words and the Overdrive calls are the soul of the game. They shouldn't be word-for-word translations; they need to sound the way a real broadcaster in that country calls a homer:
- **Spanish (Latin America):** the home-run call culture is huge there ("¡SE FUE!", "¡ADIÓS, PELOTA!", "¡JONRÓN!", "¡CUADRANGULAR!"). Lean into it.
- **Japanese:** players know the English baseball words, so some calls may stay in English as style. Japanese text gets the big, bold anime-banner look. A native player decides which calls stay English.
- Some names stay English everywhere as brand words: MOONSHOT MAYHEM, MOONSHOTS, OVERDRIVE, JUICE, and the player names.

## The work, in order
1. **Pull every word out of the code into one sheet** (the string tables): one row per piece of text, one column per language. This is the biggest job and must come first. After it, adding a language is filling in a column. SCREENS AND APP lane, Opus.
2. **Units switch and auto-detect.** Small job, same lane.
3. **Fonts.** Our callout font has no accents (¡ ñ á) or Japanese characters. Spanish needs a font with accents. Japanese needs a Japanese font, which adds a few MB, so include only the characters we use to keep it small.
4. **Make every banner fit longer words.** Spanish runs about 25 to 30% longer than English. Banners shrink to fit and never cover players or controls (the same problem as the Showdown banner, D6). Japanese is shorter but taller.
5. **Draft translations.** Claude drafts Spanish and Japanese with baseball lingo.
6. **A native speaker who loves baseball checks each language.** Without this, the calls will sound like a robot wrote them, and fans in those countries will notice right away. One per language, before the freeze (Tue 29 Dec).
7. **Store page in each language** (Apple listing, keywords, screenshots with translated text).
8. **Test:** a test phone set to Spanish/Mexico and one set to Japanese/Japan, and a screenshot check of every screen for words cut off or overlapping.

## Later, after launch
Spoken PA and announcer voice in Spanish and Japanese (the sounds stay English at launch), more languages (Portuguese for Brazil, Korean, Chinese for Taiwan, where baseball is big too), and regional events (a Caribbean Series weekend, a Japan summer tournament theme).

## Dates
The words have to be pulled out early: every screen built after that should use the sheet from day one. Proposed: pull the words out and add the units switch the week of 7 Dec; Spanish and Japanese drafts by 14 Dec; native checks back by 22 Dec; fix and screenshot check before the 29 Dec freeze. The friends' test build on 1 Jan should include one tester on each language.

## Tiers
Language system, auto-detect and the units switch: A. Spanish (Latin America): A. Japanese: A if a native checker is found by 14 Dec, otherwise the first update after launch. App Store page in both: A with its language. Spoken voice and more languages: C.
