# Left-handed pitchers (answer to Unity Q48, web BUILD 1066)

Written 3 Dec from a read of the code by a helper. Spot-checked against `index.html`: the root flip (line 6475), the `BULLPEN` hands (line 4269), the five left-handed Comets (lines 1932 to 1945), the spin flip (line 6712), the hard-wired card text (line 1842). **Checked in a running game (rig `tools/checks/lefty.js`, still `port/look/phone_183`: top row a right-hander, bottom row LEE set as the pitcher, front and back):** the flip is real (root scale x goes negative, the glove moves to the other hand). The Krakens' bodies are creatures with no number or lettering on them, so nothing reads backward on LEE or MALGOR in the web build. Our own Comets pitcher (body 14) was not looked at. Section C is a suggestion, not the owner's ruling (see `OWNER_DECISIONS.md` D44).

Read from the code only. Nothing here was viewed in a running game. Line numbers are `index.html` at BUILD 1066.
Web axes: plate at the origin, mound z = -18.4, center field -z, +x = first-base side, y up, meters.

**Headline: the question's premise is wrong for the web build.** The web build does not only turn the break round. It also flips the whole pitcher body left for right (line 6475), so the ball comes out of the other hand, the glove is on the other hand, and the release point moves to the other side. It does it the cheap way (a negative x scale on the rig's root), which is the part Unity should not copy.

---

## A. What the web build does today for a left-hander

### Who is left-handed

**Krakens (they pitch when we bat).** `BULLPEN`, line 4269; arsenals `ARS`, line 4268. Row = name, number, hand, body, initial.

| Arm | # | Hand | Body | Throws |
|---|---|---|---|---|
| MAC | 99 | R | 0 | FASTBALL, SLIDER, CURVEBALL, CHANGEUP |
| CARLOS | 66 | R | 10 | FASTBALL, SINKER, SPLITTER |
| **LEE** | 48 | **L** | 11 | FASTBALL, CURVEBALL, CHANGEUP, SCREWBALL |
| BRAXX | 40 | R | 12 | FASTBALL, CUTTER, SWEEPER, KNUCKLE CURVE |
| **MALGOR** | 6 | **L** | 13 | FASTBALL, SLIDER, EEPHUS |

The starter rotates each game (`S.pStart=gamesPlayed%BULLPEN.length`, line 4639, comment "a different starter each game, so left-handers start some of them"). Relievers come in order from there (line 4017). So LEE starts every fifth game and MALGOR every fifth.

**Comets (ours, when we pitch).** `STAFF`, lines 1930 to 1946. Fifteen arms; five are left-handed (`hand:'L'`):

| Arm | # | Line | Throws |
|---|---|---|---|
| **SOUTHPAW** | 33 | 1932 | FASTBALL, CURVEBALL, CHANGEUP, SCREWBALL |
| **VIPER** | 7 | 1934 | FASTBALL, SLIDER, SWEEPER |
| **ONE TRICK** (test arm) | 13 | 1938 | FASTBALL, SWEEPER |
| **JOURNEYMAN** (test arm) | 28 | 1942 | FASTBALL, CURVEBALL, CHANGEUP |
| **BATTING PRACTICE** (test arm) | 70 | 1945 | FASTBALL, CHANGEUP, CURVEBALL |

Right-handers: ACE 21, BLAZE 45, DOC 12, WILD THING 99, SOFT TOSS 50, MOP-UP 61, AVERAGE JOE 40, INNINGS EATER 54, RAW ROOKIE 67, LAST RESORT 2.

Our man always wears body 14 whoever he is (`pitcherModel`, line 6004: "while the player pitches it is always the Comets' own man on the mound"). While we pitch, `S.pName` is set to `[name, number, hand, 14, '']` (lines 1739 and 1950), so one hand flag, `S.pName[2]`, drives both halves. `PDHS()` (line 1948) is the same flag as a sign: -1 for a lefty, +1 for a righty.

Do not mix this up with `MX.lefty` / `curBatter().lh`: that is the BATTER hitting left-handed (30 places). It never looks at the pitcher's hand.

### Item by item

| Thing | Turned round for a lefty? | Where | Exactly what happens |
|---|---|---|---|
| Body, delivery | YES, by a root flip | 6475 | `P.obj.scale.x = P.sx * (S.pName[2] ? -1 : 1)` every frame. One right-handed `pitch` clip; the whole rig is drawn mirrored. Both halves (ours and the Krakens'). |
| Ball hand | YES (follows the flip) | 6029, 6044 | The throwing hand is always the `RightHand` bone (`th`). Drawn mirrored, it is his left. |
| Glove | YES (follows the flip) | 6038 | Glove hangs on the `LeftHand` bone (`MX.pit.gh`). Drawn mirrored, it is on his right hand and is itself a mirror-image glove. |
| Ball in the hand before release | YES (follows the flip) | 1836 to 1837 | `pdBallHand` reads the hand bone's world spot, so it sits in the left hand. Scale 0.56. |
| Release point | YES (follows the flip) | 6682 (Krakens), 1863 (ours), 1606 (our preview line) | Not a typed number. It is the world position of the throwing-hand bone at the release frame, so it lands on the other side of the rubber by itself. Fallback only if the bone read fails: (0, 1.9, -17.2). He stands at x = 0 either hand (6026). |
| Horizontal break | YES | Krakens 4726 (also 4703, 4705 for the derby and practice); ours 1606, 1810 | `brk.x` times -1. Comment at 4726: "his slider runs toward the third-base side, his screwball and changeup fade toward first." |
| Vertical break, arc, speed, lateness (k) | NO, same | 4726, 1810 | Only x is signed. |
| Ball's spin | YES when we bat; NOT DRAWN when we pitch | 6712 | Spin axis `(sx, sy, sz)` becomes `(sx, -sy, -sz)` for `pitch.lh`. This line runs only in the batting half. Our own pitch carries `lh` (1810) but nothing spins it. |
| Wobble / zig-zag / corkscrew / boomerang / knuckle of Juice pitches | NO | 4735 to 4739 | Not hand-signed (boomerang and split pick a random side). |
| Where the pitch ends up | NO | 4732 | The pitch always finishes at its target; hand never moves the target. |
| Our aim "home" spot | YES | 1746 | `pdHomeXY`: the resting aim point shifts by `brk.x * PDHS() * .3` (capped at 30% of the zone width), so it sits on the side his stuff breaks to. |
| Break grows/shrinks as you pull the aim | YES | 1748 | `pdBm` uses `brk.x * PDHS()`: pull with the break for more, against it and it flattens to 40%. |
| Preview line of the pitch | YES | 1606 | Drawn with the signed break and from the real hand spot. |
| K zone, pitch buttons/wheel, aim pad | NO | 1567, 1653, 816 | Nothing there reads the pitcher's hand. No break arrows are drawn on the buttons. |
| Mound camera (we pitch) | NO for the pitcher's hand. YES for the HITTER's hand | 6853 | Phone: camera (-0.5·sg, 2.55, -26) looking at (0.16·sg, 0.35, 0). Wide/PC: (1.35·sg, 2.55, -30) looking at (-0.05·sg, 1.2, 0). `sg` = -1 for a left-handed hitter, else +1. Comment: "mirrored for a left-handed hitter, so the pitcher never stands between the camera and the man at the plate." |
| Hitter's view (we bat) | NO for the pitcher's hand | 6838 to 6841, 2124 | Camera keyed on the batter only (and the +1.0 m look slide for a lefty hitter on a phone). The ball simply starts from wherever the hand bone is. |
| Platoon rule (lefty on lefty tougher) | NONE | no match for "platoon"; contact code 4922 to 4983 never reads the pitcher's hand | A same-side matchup is not one bit harder or easier in the rules. Only the picture differs. |
| Strikeout taunts, shake-off taunts | YES (follow the flip) | 6479 to 6481 | Same clips on the same rig, drawn mirrored. |
| Entrance: loosen up, spell, clap/fist/threat; warm-up pitch on a Kraken change | YES (follow the flip) | 1842, updatePitcher | Same rig. |
| Comebacker catch by the pitcher (`k_p_snag`, `f_jumpcatch`), ball in the glove | YES (follow the flip) | 4996, 6507, 4462 | Ball rides the glove bone, which is now on his right. |
| Pitcher's throw in an event (`throw_cap`) | YES, only when it really is the pitcher | 6475, 4447 | See next row. |
| Other fielders in an event | NO, on purpose | 6475 comment | Events draw the fielder with the mound's body. With a lefty pitching, that man is NOT flipped unless the play is the pitcher's own (`dcatch` with `S.dcPit`, or `dmake` with `S.dmPit` and the throw on). "He is right-handed unless it really is the pitcher making the play." |
| Mug shot on his card | NOT mirrored, on purpose | 4525 | The rig is set back to unmirrored for the face photo, then flipped back. |
| Cards and words | Say the right hand | 1842 (NOW PITCHING · LEFTY/RIGHTY), 1953 (bullpen list), 4523 (Krakens: THROWS LEFT/RIGHT), 7319, 7327 | Plain text, never mirrored. |
| Numbers and lettering on the body | NOT protected | 6475; the jersey atlas paints number on the front, name and number on the back (5665 to 5669) | The flip mirrors the texture with the mesh. Nothing un-mirrors it. See B. |

### The working precedent: how a left-handed BATTER is mirrored

- Everything is worked out right-handed, then flipped at the end (5808: "everything below is worked out right-handed; a lefty is mirrored at the end").
- The flip (5890 to 5892): `o.scale.x = -o.scale.x; o.position.x = -o.position.x`. So the body is mirrored AND moved to the other box (same z, mirrored x).
- The bat is a separate object, not a child of the hand. It is placed from the hand bones (`clipBat`, 5732), then for a lefty its position x and its direction x are negated and its rotation rebuilt (5891). So the bat itself is never negatively scaled.
- Switched off when he is away from the plate (events, brawl, on a base, the trot): there the scale is forced back to positive (5895, 5898).
- Face photo taken unmirrored (4080).
- Numbers and lettering: no special handling. The mirrored body carries a mirrored texture.
- Captured batting clips that were shot left-handed were converted to right-handed in the data: "left and right tracks swapped, quaternion y and z negated, hips x negated" (UNITY_REVIEW item 203). That is the recipe for a true mirrored clip.

### Pitch break table (plate arrival offset, meters; `PITCHES`, lines 4646 to 4674)

x: + is toward first base, - toward third. A lefty flips x only.

| Pitch | Righty x | Lefty x | y (both) | Righty reads as | Lefty reads as |
|---|---|---|---|---|---|
| FASTBALL | -0.05 | +0.05 | +0.14 | tiny run to third side | tiny run to first side |
| CURVEBALL | +0.20 | -0.20 | -0.85 | drops, a little to first side | drops, a little to third side |
| SLIDER | +0.78 | -0.78 | -0.20 | darts to first side | darts to third side |
| CHANGEUP | -0.14 | +0.14 | -0.50 | fades to third side | fades to first side |
| SCREWBALL | -0.72 | +0.72 | -0.36 | breaks to third side | breaks to first side |
| SINKER | -0.34 | +0.34 | -0.36 | runs to third side, sinks | runs to first side, sinks |
| CUTTER | +0.36 | -0.36 | -0.05 | cuts to first side | cuts to third side |
| SPLITTER | -0.05 | +0.05 | -0.74 | straight down | straight down |
| SWEEPER | +1.08 | -1.08 | -0.14 | sweeps to first side | sweeps to third side |
| KNUCKLE CURVE | +0.12 | -0.12 | -1.02 | drops | drops |
| EEPHUS | 0 | 0 | -0.34 | lob | lob |
| GEAR SHIFT, GHOST BALL (Juice) | +0.10 | -0.10 | -0.20 / -0.30 | | |
| Other Juice pitches | 0 | 0 | as listed | no sideways break to flip | |

Path formula (`pitchPos`, 4729 to 4734): `x = lerp(rel.x, tx - brk.x, u) + brk.x * u^k`, same for y plus `arc*4*u*(1-u)`; z runs straight from release to the plate.

Spin axes (`SPIN`, line 3284; x, y, z, speed): FASTBALL (1,0,0,34), CURVEBALL (-1,0,0,30), SLIDER (.3,.25,.92,38), CHANGEUP (.85,.5,.1,17), SCREWBALL (-.5,.6,.6,26), SINKER (.9,-.4,.2,30), CUTTER (.8,.25,.55,35), SPLITTER (1,0,.1,11), SWEEPER (.1,.3,.95,40), KNUCKLE CURVE (-1,.1,.15,34), EEPHUS (1,0,0,9). Lefty: negate y and z, keep x and the speed (6712).

### What is already written for Unity

- `port/03-cpu-pitching.md` line 48 and `port/04-you-pitch.md` line 201: one line each, "a lefty's stuff breaks the other way." Nothing on the body.
- `PORT_SPEC_PITCHING.md`: no mention of left-handers at all.
- UNITY_REVIEW item 30: "A left-hander's pitches break the other way."
- Item 78: a fielder in an event is never mirrored because a lefty is pitching; "handedness belongs to the player, never to who is on the mound."
- Item 82: the ball in the hand; "Left-handers: the same bones on the left hand"; asks for proof stills for a righty and a lefty.
- Item 96: warns that a mirrored mesh flips its normals (said about left-handed hitters).
- Item 203: the true-mirror recipe for a clip (swap left and right tracks, negate quaternion y and z, negate hips x).
- Nowhere is the full left-handed pitcher rule written down. The lack of a body rule in the pitching specs is likely why Unity read it as "break only."

---

## B. Where it falls short

1. **The body flip is a negative scale.** It mirrors anything painted on him: uniform number, name on the back, chest lettering, any logo or patch. Nothing in the code un-mirrors them (same for left-handed hitters). Whether it shows depends on what is on each body's texture; not looked at in a running game.
2. **No spin on our own pitches.** The spin line (6712) runs only when we bat. `PD.pt.lh` is set (1810) and never used.
3. **No platoon rule.** Lefty on lefty plays exactly like righty on lefty.
4. **The mound camera ignores the pitcher's hand.** It was framed around a right-hander's arm and only mirrors for the hitter. With a lefty the throwing arm is on the other side of the picture; whether it crosses the zone or the hitter was not checked.
5. **The hitter's camera ignores it too.** Fine as a rule, but the dark backdrop and release window were tuned for a right-hand release.
6. **He stands in the middle of the rubber either hand** (x = 0, line 6026).
7. **The first-trip card is hard-wired**: `'#21 · SP · THROWS R'` (line 1842) on "YOU'RE ON THE MOUND!". If a lefty or any arm other than #21 is the one on the mound it looks wrong. Looks like a bug; the pitching-change call beside it reads the real hand.
8. **Juice pitch shapes are not hand-aware** (boomerang and double trouble pick a random side; zig-zag and corkscrew start the same way). Harmless, but not "mirrored."
9. **The blocky fallback pitcher** (used when the real models are off, line 6682 `pitcher.handR`) is never flipped.
10. **No break arrows on the pitch buttons**, so there is nothing on the wheel that tells the player which way a lefty's slider goes except the preview line.

---

## C. SUGGESTION: the finished rule for a left-hander (for Unity)

This is a recommendation, not a ruling. Items that change rules (platoon) need the owner.

**One flag.** Handedness belongs to the player (item 78). One `throwsLeft` flag on the pitcher drives everything below, the same on both halves.

**1. The body is a true mirror of the right-handed delivery.**
- Mirror the pose across the body's own left-right plane: swap left and right bone tracks, negate quaternion y and z, negate hips x (the item 203 recipe), or bake mirrored clips once (Unity's humanoid Mirror tick does this).
- Never a negative scale on the root or mesh. That is what the web build does and it is the one thing not to copy: it reverses numbers and lettering and can turn lighting inside out (item 96).
- Ball in the LEFT hand, glove on the RIGHT hand. Use a real right-hand glove model (a mirrored mesh of the glove alone is fine; it has no lettering. If the glove carries a logo, keep the logo readable).
- Ball-in-hand rule from item 82 unchanged, on the left hand's bones.

**2. Release point: mirrored in x, same height, same distance.**
- In web axes the body faces the plate (+z), so a right-hander's hand is on the -x side: the third-base side of the rubber, the hitter's left. A left-hander releases at +x: the first-base side, the hitter's right.
- Rule: `release_L = (-x_R, y_R, z_R)`, read from the left hand bone at the release frame, the same way the web reads it from the hand (6682, 1863). Do not type a number in; measure it per body and confirm it is the mirror of the righty's within a couple of centimeters. The web's only typed number is the fallback (0, 1.9, -17.2).
- Unity's x has the same sign as the web's (right field +x, item 88), so the sign carries over; only z flips.

**3. The pitch path.**
- Horizontal break times -1 for every pitch (table in A). Vertical break, arc, speed, lateness unchanged.
- Target spot never changes with the hand.
- Spin axis mirrored: keep the x part, negate y and z, same speed. Draw the spin on both halves (the web only draws it when we bat).
- Juice pitches: no sideways break to flip. Leave their shapes alone.
- Our aim: home spot on his break side and the with/against-the-break rule both use the signed break (1746, 1748). Keep that.
- The preview line starts at his real hand, so it starts from the other side.

**4. The mound camera when we pitch: do NOT mirror it for the pitcher's hand.**
- Keep it where the player expects it. The code does not offset it by the pitcher's hand today; it mirrors only for the hitter's side (6853), and that stays.
- Move only the body and the release side. Then check two stills (lefty vs right-handed hitter, lefty vs left-handed hitter, phone and wide): his arm and the ball must not cross the strike zone or the hitter at the set, the top of the kick and one frame before release. If they do, slide the camera a little; do not flip it.

**5. Controls never move.**
- K zone, pitch wheel/buttons, aim pad or stick, timing ring: same place for every pitcher. The thumbs stay where they are.
- Pitch names never change. If the wheel or buttons show a break arrow or a little path, it shows the true direction for his hand (a lefty's slider arrow points to the third-base side).

**6. Fielding and throws.**
- He throws left-handed with the glove on his right, in every clip: comebacker catch, the throw to a base, covering first. Mirrored clips, same recipe.
- Every throw still follows one line: stride, shoulders, ball, target. A mirrored clip turns his body the other way to get there, so measure it again for the lefty (owner's rule of 1 Dec). Do not assume the righty's facing angle works.
- Only the pitcher. No other fielder changes hand because a lefty is on the mound (item 78).

**7. Entrance and strikeout clips: mirrored**, so the fist pump, the point, the loosening arm are his left. Faces for cards and mug shots are taken unmirrored.

**8. What the hitter sees.**
- The ball comes from the other side of the rubber: from the hitter's right for a lefty, and breaks the other way. Hitter's camera unchanged; it is keyed on the hitter only.
- Check the release point still sits against the dark backdrop from the box on the phone.
- Platoon: the web has NO rule. Same-side matchups are not tougher by the numbers. If the owner wants lefty on lefty to be tougher, that is a new rule and his call. Recommendation: none for launch.

**9. Never mirrored.**
- Uniform numbers front and back, names, chest lettering, sleeve and cap logos, patches.
- Scoreboard, signs, the park, the crowd.
- All HUD: cards, the K zone, the wheel, callouts, pitch names, the radar reading.
- The catcher, the umpire, the hitter (he has his own hand), every other fielder.
- The face on the card.

**10. The left-handers.**
- Krakens: LEE #48 (FASTBALL, CURVEBALL, CHANGEUP, SCREWBALL) and MALGOR #6 (FASTBALL, SLIDER, EEPHUS).
- Comets: SOUTHPAW #33 and VIPER #7; test arms ONE TRICK #13, JOURNEYMAN #28, BATTING PRACTICE #70.
- The cards already say LEFTY / THROWS LEFT from the same flag. Keep one flag so the card and the body can never disagree.

**Proof to ask Unity for:** side-by-side stills, righty and lefty, from the mound camera and from the box, at the set, top of the kick and release; a close still of the back of a lefty showing the number reads right; the lefty's slider and screwball paths drawn over the righty's.

---

## D. Not confirmed

- Nothing was viewed in a running game. No stills were taken. Everything above is from reading the code.
- The release point's actual x and height (righty or lefty) were not measured; the code reads it off the hand bone at run time. The side (righty = third-base side, -x) is worked out from the body facing the plate, not printed from the game.
- Whether numbers or lettering really show backward on a left-handed pitcher or hitter in the web build. The code does nothing to stop it; whether each body's texture has lettering was not checked.
- Whether the mirrored lefty's arm or the ball crosses the zone or the hitter in the mound camera, phone or wide.
- Whether lighting on the mirrored body looks right (three.js normally handles a negative scale; not looked at).
- Whether the hard-wired "#21 · SP · THROWS R" card (line 1842) really shows with a lefty on the mound; read from the code only.
- Whether the stretch delivery matters: it is switched off (`STRETCH_ON=false`, line 6086; review item 204); not traced for lefties.
- The Kraken pitching-change walk-in camera and the comebacker cut (6905, fixed at (1.6, 1.35, -13.6)) were not checked for a lefty.
- What Unity has today for its lefty ("subbed in lefty") was not looked at; `/home/user/moonshot-unity` was not opened.
- Platoon: "none" is from searching the contact and pitch code for the pitcher's hand; no test was run.
