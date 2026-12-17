# Usage plan, Thu 17 to Tue 22 Dec (master 10, 16 Dec, owner asked)

**Thu 17 Dec ~7:50 am (owner): 42% used, about 6% ahead of the 9%/day line (plan: 45% by end of Thu). Thu = TWO builds (owner D205: elbow/glove/arm speed + CPU swing speed TODAY), was one batched build, Fable 3 pace only, CPU swing measure moved to Fri, lanes idle after their slots. Catch up over the weekend (Sat/Sun one build each).**

Budget: 36% used at 6:30 pm Wed 16 Dec. About 60% left to the Wed 23 Dec 6 am reset over 6 days: ~9% a day, plus ~6% reserve for phone-breaking faults. Stop line 95%.

Astra (Codex): 54% of its week left at ~7 pm Wed 16 Dec (owner). Pace it ~8-9%/day to its reset; spec-and-test sweeps first.

## Split by strength (D185)
- ASTRA (Codex usage, not Claude's): every job with a clear spec and a pass/fail test. Moved here this week:
  - SWEEPS: CPU chases 2-strike outside pitches (49/59), S vs F CPU power, ADVANCE/HOLD buttons late, runners teleporting (after R176), comebacker snag clarity, CPU OF throw with no animation, R154 launch-defaults sheet, Level 0 check prep, QA smoke/soak, text freeze + Spanish strings (22 Dec).
- CLAUDE FABLES (2 at a time, the Mac limit): taste and feel only, the screens players see every pitch first:
  1. Field surface + wall (R179/R178): owner picks from the 5 options, then ONE polish pass.
  2. Mound-half camera jerk (cam jump log) + dive-miss cam (R180) + defense cam polish (R175).
  3. Ground outs: throw release fit, 1B foot on bag, pitcher glove (Fable 1).
  4. Runner pace 0.80 + race at the bag (R176) + tag plays (Fable 3), then swing-to-run CPU.
  5. Ruby/gem bats rollout only on the owner's go.
- FOREMAN: 2-3 batched builds a day (morning, mid-afternoon, evening), not 6+; stills + a motion check on each.
- MASTER: lean: relays only when a lane can't reach another; no big reads; owner notes in one message per build.

## REVENUE = CLAUDE ONLY (owner, 16 Dec: "i trust claude more than astra for things that will impact my finances")
Ad SDK wiring (test ads + counter), MVP Pass purchase flow (sandbox), Small Business Program checklist, privacy policy + app-ads.txt, ad guardrails and compliance (family-safe, Apple rules): a Claude (Opus) lane, spec by the master, reviewed by the master, landed by the Foreman. Astra never touches revenue code, accounts or keys. Owner does accounts + real keys after D38.

## Cut waste (today's lessons)
- Looks = 2-3 options as stills first (no more built-then-rejected looks).
- Editor only on the Foreman's "free" (no collisions).
- Owner: one tap that would save many relay tokens: on each Mac lane, "always allow" its send_message to the master/Foreman (lanes currently need approval every send, so the master relays everything).

## Owner-only, launch critical (no usage, biggest drag)
D38 Apple account (blocks TestFlight 1 Jan, store, ads, Pass); mocap list (SS turn, dive get-up, cellies); trademark filing (31 Dec); social handles + first teaser; tester list (5-10, 3 new).

## Lane plan Thu 17 - Tue 22 (master 10, owner: "I leave it in your hands", 16 Dec)
- FABLE 2: KEEP. Field surface (round 2 pick + polish) + MISSION wall; next week: crater area / batter's eye / scoreboard.
- FABLE 4: KEEP. Mound-half camera jerk (jump log) first, dive-miss cam (R180), retire CLASSIC, defense cam polish (R175), trail_cam_planned fix.
- FABLE 3: R176 runner pace 0.80 (one clock; liner-to-RF headline case) + tag fix + k_of_dead slide proof, then STAND DOWN (~Fri).
- FABLE 1: Thu morning stills for its HOLDs (throw release fit, 1B foot on bag, glove part 2 rework), then STAND DOWN until next week's sprint (hands on the bat).
- OPUS lane (new, Thu/Fri): REVENUE (ads test-mode + counter, MVP Pass sandbox, Small Business checklist, privacy + app-ads.txt), spec by the master. Claude only.
- ASTRA: non-money sweeps + fixes (see list above). Never revenue.
- Max 2 Fables compiling; 2-3 batched builds a day; ~9%/day.
