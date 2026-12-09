# The bat in the hitter's hands: deep dive (asked 5 Dec)

Owner, 5 Dec: "We also need to do a deep dive into the bat in the models hands". Seen every pitch, so this is a launch item, not polish. Work is Unity's (models, rigs, animation); this sheet is the brief.

## What he sees (owner, 5 Dec)
"the bat clips through the hands badly on the Tripo models. And in the mixamo models it's clipping too. Not angled correctly in certain walk ups or batting stances". He suggested it may be a job for a Fable session.
- Tripo bodies: worst; the bat passes through the hands.
- Mixamo bodies: clipping too, and the bat sits at the wrong angle in some walk-ups and stances.
Start with the Tripo bodies, then the Mixamo walk-ups and stances one by one.

- 6 Dec, owner's words relayed: "For the tripo model it makes their hands do this like wavy thing as it clips through them." So on the Tripo models the bat doesn't only pass through the hands: the hand and finger mesh ripples or bends where the bat goes through. Likely the skin bending around bones the bat is pushing against (skinning weights, or IK pulling the hand off its pose), not only a placement error. The survey must catch this on its own line: which Tripo hitters, which phase (stance, load, swing, follow-through), with a still of each.

## What the web build does (reference only, it is a placeholder)
- The fingers are posed once into a fixed grip from a table of finger-bone rotations (`GRIP`, about line 5693 in `index.html`, applied in `setupModel`).
- The bat hangs off the batter's root, not off a hand bone, and is placed each frame. So hands and bat can drift apart in a swing.

## What to check in Unity, every hitter, both sides (righty and lefty)
1. Both hands on the handle, stacked, bottom hand at the knob, no gap and no overlap through the bat.
2. Fingers wrapped round the handle, not flat or poking through.
3. The bat attached to the hands (top hand drives, bottom hand follows by IK), so it never slides out mid-swing.
4. Every phase: stance, load, swing, follow-through, bat flip, drop on the walk to first, celebrations, walk-ups, and holding it on deck or at the plate between pitches.
5. Lefties: mirrored grip, not a right-hander's grip flipped.
6. Bat size and look the same in every camera (design rule).
7. Every body type: the grip has to fit big and small hands across all the models.

## Deliverable
Stills of each phase, righty and lefty, on at least three bodies, and a short list of what's wrong and the fix for each. Owner signs off on the stills.

## Plan (5 Dec)
Fable isn't available to him until Wed 9 Dec. Until then (once the Mac is back), a regular Unity chat does the survey only: stills of every body, walk-up and stance where the bat clips or sits at the wrong angle, ranked worst first. The fix starts Wednesday in a fresh Fable chat, using that list.

## How the fix should work (for the Fable chat; confirm causes in the survey first)
1. Bat parented to the top hand bone with a per-body offset, so it can't drift.
2. Bottom hand pulled onto the handle (just above the knob) by two-bone arm IK every frame.
3. A grip pose per body: fingers curled round the handle. Suspicion to confirm: the Tripo auto-rigs may have no working finger bones (mitten hands). If so, re-rig the hands with finger bones; fallback, batting-glove meshes to hide what's left.
4. Mixamo walk-ups and stances with a bad bat angle: a correction per clip.
5. A test that measures hand-to-handle distance every frame of every batting clip and fails on any gap or overlap, so new walk-ups can't bring it back.
6. Owner signs off on stills: every phase, righty and lefty, several bodies.

## OWNER'S SPEC (worksheet inning 7, 8 Dec) — the rules Fable builds to

1. **The bat follows the hands, never the other way.** The bat's line runs through both hands: anchor it in the bottom hand, aim it through the top hand, and turn it with the wrists. If the wrists tilt, the bat tilts with them. Today's Tripo bodies have a bat "wiggle" that moves on its own, so the bat clips through the hands and the hands and wrists don't match it. The fix: the bat is driven by the hands (no independent wiggle), so any wiggle comes from the hands and wrists moving.
2. **Believable angle beats perfect contact.** He accepts a little finger clipping if the bat's angle looks right. Hard limit: the bat must NEVER pass through the palms.
3. **Grip in the stance:** ideally hands stacked, knob just below the bottom hand, knuckles lined up ("door-knocking"). The big thing is the angle: hands and bat on one believable line, not hands stacked one way with the bat off at another angle.
4. **Bat angle in the stance varies by hitter:** it comes from each stance's hand placement, not one fixed angle.
5. **Walk-ups:** depends on the clip. When a hitter walks up with his hands together (RAZOR has one), the bat must lie along the plane of his hands. Today Razor's hands are together but the bat is angled wrong.
6. **Reference:** the owner will send a photo or clip of his own grip, stance and walk-up.
7. **Proof:** stills of every body type (Tripo and Mixamo) at stance, load, contact, follow-through and one walk-up each, plus Razor's hands-together walk-up, reviewed on the animation review screen (item 87) when it exists.

8. **Razor example (owner, 9 Dec, port/look/phone_208 and phone_209, U1208.1430 NOW BATTING walk-up):** his hands are together in front of his chest, so the bat should stand MORE VERTICAL with only a slight lean to his left. Today it lies far over to the left, nearly flat, off the plane of his hands. First test case.
9. **Razor in the stance (owner, 9 Dec, port/look/phone_210):** the bat passes through his gloves. Tilt it a little more FORWARD (toward the pitcher) on the same plane so it sits in the grip instead of through the hands.
10. **VREL in the stance (owner, 9 Dec, port/look/phone_211):** better than Razor, but the bat clips through the TOP hand; the bottom hand is fine. Needs a little more angle so it seats in the top hand.
11. **HARD RULE (owner, 9 Dec):** any angle change must never put the bat through the batter's head or any other part of his body (helmet, shoulder, arm, torso). Check the whole body, not just the hands, through stance, load and swing.
12. **ZENON in the stance (owner, 9 Dec; his screenshot could not be saved to the repo, words only):** the angle isn't bad; tilt a little more FORWARD so it doesn't clip through his BOTTOM hand as badly.
13. **BRICKHOUSE (and maybe GORMAK) in the stance (owner, 9 Dec, port/look/phone_212):** the bat needs to be NEARLY VERTICAL in the hands. Worse on bodies without gloves: GORMAK's bare hands show really bad clipping. Check every gloveless body first.
14. **VANTA in the stance (owner, 9 Dec, port/look/phone_213):** not too bad; a little more FORWARD tilt so the bat doesn't clip through the BOTTOM hand as much (same note as Zenon).
15. **CRASH in the stance (owner, 9 Dec, port/look/phone_214):** clear clipping (bare hands). The bat should be more VERTICALLY STACKED with the hands, tilted less to his left.
16. **GORMAK in a different stance (owner, 9 Dec, port/look/phone_215):** clear clipping through the TOP hand; bottom hand fine. Angle the bat more forward and/or move it toward the pitcher's mound so the top hand closes around it, if the angle is right. (A translate toward the mound, not only a rotation, is an allowed fix.)
17. **TRIPO BODIES IN THE BOX (owner, 9 Dec, port/look/phone_216 and phone_217, VIXEN shown):** this is how most Tripo hitters look: bottom hand fine, but the TOP PALM is clearly clipped through. In the LOAD / LAUNCH position the bat angle is well off (phone_217: bat behind the head at the wrong angle, through the palm). Owner suspects this isn't only Tripo bodies, so check the load/launch pose on every body, not just the set stance.
18. **LUXA, Tripo (owner, 9 Dec, port/look/phone_218 and phone_219):** bottom-hand fingers spread oddly (these are today's build, U1208.1430, not Fable's work yet), clear clipping through the TOP hand; a more VERTICAL bat would help a lot; same problem again in the load.
19. **THE SHARED LOAD (owner, 9 Dec):** most if not all hitters likely use the SAME load animation. If so, fix the bat angle and clipping in that one load for every body, across the board; prove it on every body type.
20. **SABLE, Tripo (owner, 9 Dec, port/look/phone_220, today's build):** odd bottom hand (fingers), top hand clipped through badly, same load issue as everyone. The finger spread on Tripo bodies is a pattern: fingers should curl around the handle (a closed grip pose on both hands), not splay.
21. **TEMPEST, Tripo (owner, 9 Dec, port/look/phone_221, today's build):** same odd bottom hand, bat through the top hand, vertical bat may help, same load issue.
22. **PRIORITY (owner, 9 Dec):** swings are generally fine on hand placement and clipping (he'll keep an eye out). Focus on the grip IN THE BOX (set stance + the load) and in WALK-UPS, egregious ones first. Don't change contact/follow-through except to keep them from breaking.
23. **CPU BATTERS seen from the mound (owner, 9 Dec, port/look/phone_222, Kraken hitter in yellow mask):** clipping is very obvious from the pitcher's view (bat through the top hand). Owner: human batters first, CPU batters after is fine. If the same rule/clips drive both, one fix covers both; prove it from the mound view too.
24. **THINK PER ANIMATION (owner, 9 Dec):** fix each stance and walk-up CLIP for every body that uses it, not player by player; many bodies share stances and walk-ups at launch until the Rokoko stances come. Deliver a clip→bodies table and a proof grid (clip × body type, old vs new).

25. (9 Dec) SERVO (Tripo) walk-up, owner screenshot: 'really really bad hand separation'. Hands 8-10 in apart, bat nearly flat across the waist/chest, barrel to his right at ~20 deg, running past or through the far forearm. He thinks it's the same walk-up clip as Razor's (phone_208/209). Hands together, bat along the hand plane, angled to clear the body. Check every body on that clip and whether the Tripo rigs' hand bones differ. (Still not saved; described in words.)
26. (9 Dec) SERVO in the box, phone_223 (from behind, upright): the hands are split again. The top hand grips the handle up by his helmet; the bottom hand is off the bat, open and lower down by his chest. The barrel lies back toward the catcher at a low angle, across or behind the helmet, instead of tipped forward toward the pitcher. Target: the owner's real grip (hands together at back-shoulder/ear height, barrel tipped forward 15-45 deg, clear of the helmet).
27. (9 Dec) DIODE (big armored body) in the box (from behind, upright; still not saved, described in words): the bat's handle end runs INTO his back shoulder pad, so the bat clips the SHOULDER, not just the hands. Owner: 'Need to keep larger character models in mind for clipping through not just hands but shoulders, etc.' The proof grid must check the bat against the shoulders, upper arms, helmet and torso on the BIGGEST body on each clip. Big bodies may need a per-body offset setting the hands a little further off the shoulder, rather than a new clip.
