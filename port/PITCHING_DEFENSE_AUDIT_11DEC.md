# Pitching + defense audit, Unity vs web (Fable OD SHOWS lane, 11 Dec, read-only)

Made from the web spec sheets (port/04-you-pitch, port/05-defense), the Unity code, lane notes and the owner's open list (owner/NEVER_SHIPPED, ~4 Dec). No frames seen, nothing run. Items marked (open list) may be partly fixed since: confirm with stills before building.

## Pitching, worst first
1. Kraken arm changes + "defeated" moments mostly missing (open list A85/A86): web has walk-off, calls, new arm intro + warm-up toss, defeated pitcher at four moments; Unity only on the trot cut. Fix: build from review 267/268 sheets.
2. Ball back to YOUR pitcher cuts to overhead instead of showing him field it and flip to first; his captures (covering first, fielding to second) unused (A26/A30). Pitching.cs MoundCamera ~1063 / DrawMound ~561.
3. Release timing feels a hair late, never measured (A5). Core/Pitching/PitchingMath.cs + PitchingDuel.cs. Measure ring-on-target frame vs judged perfect, shift.
4. Human-pitching parity with web never run row by row (A14): movement arc, Juice heavy line, spinning-ball cursor, perfect ring, crossing marker at true size. PitchingHud.cs.
5. Perfect-perfect release payoff (freeze, camera kick, flash, shock ring, fingertip sparks; scaled by quality) not found in Unity. Copy web pdThrow/pdTick (~1797, ~1848).
6. After a Kraken homer off you: his trot, your pitcher reacting; walk off after an inning-ending K (A13).
7. Juice pitches too quiet; each needs its own sound (A78/A80). Additions only.
8. Behind-the-plate pitching view as a setting (A10): park, later.
- CPU batter's swings: not judgeable from code; needs stills.

## Defense, worst first
1. Gloves ~90 deg off the palm; fit never solved (A20). Sandbox/Gloves.cs (ModelYaw, cuff ~19). Fit per hand bone axis; tight still + [glove] cm line.
2. Outfielder on a base hit while you pitch glitches to the final spot after the crow hop (A16); auto-fielded infield out jumps. FielderBodies.cs (StrideFix ~126). One continuous field-shuffle-throw, foot pin held.
3. Balls off the wall: ball vanishes, hitch step + spin, feet not set on the throw line (A18); wall hides the throw from the camera (A21). Set-then-throw wall clip + side camera.
4. Outfield diving catches below web level (A19): one clip x_dive2; missing clips.
5. THE THROW LINE: rule built for throw_cap, but throw, throw_lob, throw_shuf, throw_stand not in the project, so every throw is one clip turned to fit (FielderBodies.cs ~21, ~586, ~666). Bring clips in, debugThrowAudit each (5 deg rule).
6. "Split" legs after a catch (A29): never confirmed fixed. Held strip of ten catches.
7. MAKE THE PLAY shot order not proven (A33); DP runners early / clipping (A37). Kit lines per event.
8. Knocked-out close-up only for balls that eat a man up (A25); CF running in back-to-camera before a misplay.
