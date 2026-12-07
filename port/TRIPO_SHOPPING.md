# Tripo shopping list (ART lane, 7 Dec)

**WAITING ON THE OWNER'S D49 KEEP / REPLACE MARKS** (`Proof/art/d49_lineup.png`). Nothing here is bought until he marks a body "replace". He has about 4,300 Tripo credits; this list covers 13 bodies, so even if each takes a couple of tries, it uses a small part of them.

**The same target for every body:**
- About 10,000 vertices (Tripo's low-poly / "smart mesh" setting).
- One 1024 x 1024 picture.
- T-pose, arms straight out, for rigging.
- Adult build, standing ballplayer proportions, no weapon in the hands, no cape or long tail (they clip the bat and the glove), the face clear of the helmet's brim.

**Rights, every prompt:**
- No real logo, letter or number on the uniform: plain panels only. We paint the club's colors and numbers on in the game.
- No real person, no known character.
- If a cap or chest comes back with something that reads like a real brand (FIREFLY's and LOCUST's caps were the red flags in D49), throw that try away.

Why these bodies:
- **The seven store-bought rigs** are each 22,000 to 33,000 control points, the heaviest on the phone (the item 35 / D95 memory worry).
- **The four defense bodies** each play two or three positions, so the same man stands at first, in center and behind the plate.
- **WEEVIL** is a bird on a bug team.
- **CARLOS:** the owner wants him gone.

## The list, in order

| # | Replaces | For (club, spot) | Paste into Tripo | Why |
|---|---|---|---|---|
| 1 | WEEVIL (`tripobug8`) | Bugz, C #52 | `Original insect-humanoid baseball catcher, stocky beetle body, glossy dark-green carapace plates over chest and shoulders, segmented forearms, compound eyes, short mandibles, padded plain catcher's gear without logos, low-poly game character, T-pose` | He is a bird on the insect team (D49 flag "a bird, not a bug"). |
| 2 | brady (BRAXX) | Krakens, arm #40, the PAINTER (control righty) | `Original deep-sea alien baseball pitcher, lean and tall, smooth aqua-teal skin with soft bioluminescent spots, small fin ridges on forearms and head, calm focused face, plain deep-teal and aqua uniform without logos or lettering, low-poly game character, T-pose` | Store-bought rig, 32,697 points, the heaviest body in the game. |
| 3 | astra (LEE) | Krakens, arm #48, lefty (curve, screwball) | `Original aquatic alien baseball pitcher, wiry build, pale-aqua skin with darker stripes like a reef fish, gill slits on the neck, large dark eyes, plain teal uniform without logos, low-poly game character, T-pose` | Store-bought rig, 31,515 points. |
| 4 | jones (XANDU) | Krakens, CF #4, bats and throws left | `Original squid-like alien outfielder, athletic runner's build, teal skin, short head tentacles swept back like dreadlocks, bright eyes, plain teal and aqua baseball uniform without logos, low-poly game character, T-pose` | Store-bought rig, 25,598 points. |
| 5 | jolleen (ZEPHRA) | Comets, #12, the BURNER (lefty) | `Original female alien baseball player, fast sprinter build, warm copper skin with faint orange glowing freckles, short flame-shaped crest of hair, plain navy and orange uniform without logos, low-poly game character, T-pose` | Store-bought rig, 25,340 points. |
| 6 | romero (CARLOS) | Krakens, arm #66, HIGH HEAT (power righty, sinker and splitter) | `Original hulking sea-creature baseball pitcher, broad shoulders, thick arms, rough dark-teal hide with barnacle-like bumps on the shoulders, heavy brow, plain deep-teal uniform without logos, low-poly game character, T-pose` | The owner wants CARLOS gone; also a store-bought rig, 25,251 points. **Also a new name** (Design / the owner). |
| 7 | alien (VREL) | Comets, #3, LOW BALL HITTER | `Original short stocky alien baseball hitter, low center of gravity, gray-blue skin, wide head with small antennae, strong forearms, plain navy and orange uniform without logos, low-poly game character, T-pose` | Store-bought rig, 23,243 points. |
| 8 | drake (DRAAK) | Comets, #19, BAD INTENTIONS (the sword stance) | `Original reptilian alien baseball slugger, tall and muscular, dark scales with orange-edged plates on the shoulders, short horns, fierce face, plain navy and orange uniform without logos, low-poly game character, T-pose` | Store-bought rig, 22,183 points. |
| 9 | ARKON (`tripoalien4`) | Krakens C #22, and your club's 1B and CF | `Original amphibian alien baseball catcher, thick sturdy build, mottled teal and gray skin, wide mouth, plain deep-teal uniform and plain catcher's gear without logos, low-poly game character, T-pose` | One body at three positions. A new one splits him off the catcher; ARKON keeps 1B and CF. |
| 10 | EDDIE (`tripoalien9`) | Krakens LF #25, and your club's 2B and LF | `Original eel-like alien baseball outfielder, slim and long-limbed, smooth dark-aqua skin with a lighter belly stripe, narrow face, plain teal uniform without logos, low-poly game character, T-pose` | One body at three positions. |
| 11 | TODD (`tripoalien11`) | Krakens DH #9, and your club's 3B and RF | `Original crab-like alien baseball slugger, broad and heavy, reddish-orange shell plates on shoulders and back, strong arms, plain deep-teal uniform without logos, low-poly game character, T-pose` | One body at three positions. |
| 12 | MAC (`tripoalien10`) | Krakens arm #99, the BULLDOG, and your club's SS | `Original tough alien baseball pitcher, compact bulldog build, thick neck, dark-teal leathery skin with a jagged brow ridge, plain deep-teal uniform without logos, low-poly game character, T-pose` | One body, pitcher and shortstop. A new one splits the arm off the infield. |
| 13 | CARLOS | (see row 6) | (row 6's prompt) | Listed by the dispatcher on its own. It is the same body as row 6, so it costs nothing extra. |

**The order if credits or time run short:** 1, 6, 2, 3, then the rest.
- Rows 9 to 12 give every fielder his own body only if their new bodies are placed where the old ones repeat. One line each in `StandIns`; the Foreman's turn.

## How to export from Tripo for us

For each body you keep:
1. Turn on Tripo's **rig** (humanoid, T-pose) before you download. We already work with Tripo's auto-rig; the import fixes its chin.
2. Download as **GLB**, with the textures inside: the 1024 picture, nothing else. FBX is fine too.
3. Name the file by the row it replaces, for example `weevil.glb` or `carlos.glb`.
4. Drop it in a folder on this Mac called **`~/Downloads/tripo_new/`**. Drive is fine too: put the same folder there.
5. Send one line: "tripo_new is in, rows 1, 2, 6".

ART then checks each body:
- its vertex count and picture;
- its proportions next to the others, in a portrait still;
- that nothing on it reads as a real brand.

It goes in as a patch for the Foreman: the body file in `Art/Resources/Models`, `StandIns`, and the portraits drawn again. **Do not paste any Tripo key anywhere**, not in chat and not in a file: download by hand from the Tripo site.
