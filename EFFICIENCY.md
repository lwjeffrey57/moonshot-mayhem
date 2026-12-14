# Efficiency log: learn every day

Owner, 10 Dec: "how can we learn from today and make tomorrow even more efficient in terms of effectiveness (importance of what ships and the amount/quality) and efficiency (tokens burned). I want it to be a theme that you consistently learn and can iterate and improve."

## The routine (the master runs it, every day)
1. **Morning:** read the newest scorecard and the RULES IN FORCE below; set the day's usage budget and the build slots; say both to the owner in his first report.
2. **Through the day:** when something wastes time or tokens, add one line under today's WASTE right away (not from memory at night).
3. **End of day / hand-over:** fill in the scorecard, write 3 lessons, turn at most 2 of them into new RULES IN FORCE (or retire a rule that didn't help), and tell the owner the score in 3 lines.
4. A rule stays only if it shows up in the numbers. Check each rule's effect after 2 days.

## DAILY REPORT (owner, 11 Dec: run it every day usage allows; lives HERE in the repo so every master and lane can read it; the owner gets a short version in chat)
Written by the master each night (or at hand-over), newest on top under "## Daily reports". Sections:
1. **Shipped:** phone builds (tags) and what he can see or feel in them, each tagged by importance: LAUNCH (must ship), HOOK (the hooked goal / retention), FEEL (polish he asked for), TOOLS (makes us faster).
2. **Time:** per lane, jobs done with est vs actual; anything over 1.5x and why. Hours blocked (disk, permissions, waiting on him, editor stuck).
3. **Cost:** his weekly usage % at start and end of day; per-session cost from get_session (external_metadata.usage) for the master, Foreman and each lane, so we see which lanes give the most per unit.
4. **Accuracy:** patches backed out or redone, faults the Foreman's stills caught, faults HE caught on the phone (the most expensive kind), tests skipped or pinned.
5. **Mistakes and fixes:** each mistake, its cost, and the tool / check / rule that stops it coming back (from the lanes' LESSONS blocks).
6. **Score + tomorrow:** felt items per 1% usage vs yesterday, the 1-2 rules added or retired, tomorrow's budget and focus.
7. **TOMORROW'S PLAN (owner, same day):** how tomorrow will be more effective, efficient and productive than today: the top jobs in order (by importance tag), which lanes are awake and which stand by, build slots and what rides in each, the tools/checks landing to remove today's mistakes, and the USAGE BUDGET (total % for the day, split per lane/Foreman, the stop line, what gets cut first if we run hot).
Owner's chat version: 3-5 lines (shipped, cost, biggest mistake + its fix) + tomorrow's plan and usage budget in 2-3 lines.

## Daily reports (newest on top)

### Sat 12 Dec (master 3, ~7:30 am - 3:05 pm)
1. **Shipped:** 15l, 15m, 15n, 15o (revert), 15p, 15q, 15s, 15u, 15y, 15z, 16b, 16e. LAUNCH: TV broadcast pitching camera (owner refs, no mirror, fixed feedback bands), results/payout page to UI v1 p16, XP rules B (D150) + 'one more game' XP bar, eaten-up = error (prev night), level-up veil. HOOK: spray chart rebuilt (waves -> continuous flow cam, longest last, slim glass stat card top, stars, Moon to the horizon), live point count-up + ca-ching, horn cadence, streak sounds, trail reveal on unlock card, preview facing. FEEL: orange HR card fixed at top, 1B foot plant (still airborne in play: Wed), haptics on landings + XP bar.
2. **Time:** lanes mostly 3-10x under estimate; over: spray flow 120 vs 45, pitch cam 8 rounds (v1-v3h).
3. **Cost:** 79% -> 89% (~10%). 1 Foreman hand-over (11 -> 12, created by the master on the Mac bridge).
4. **Accuracy:** 1 owner-hurting ship (tag_slot moved feedback; reverted in 15o). Proof-first rule then held ~12 items before the phone. Repeats: pitch cam (my brief misread the ref once; solver blockers; LHP), spray card look (5 rounds before mocks), grey sky (1 failed fix). My misreads: 'steal' for 'stall'.
5. **Mistakes -> rules:** feedback position changes need old-vs-new stills + 'keep positions, fix by timing'; hold-based proof kits; class-only tests + 10-min kill; batch installs; mock before any look change (HTML mock in 2 min beat 2 builds); lanes report clock times; one scratch copy per job (20 GB incident).
6. **Score:** ~45 felt items for ~10% = ~4.5 per 1% (Fri ~5). Biggest drag: proof re-shoots + design rounds.
7. **TOMORROW (Sun) + Mon-Tue:** ~6% left to the Wed 6 am reset: owner + master riffing (calls, Wed plan, reference clips for fielding/pitching), mocks only; lanes wake only for phone-breaking faults. D38 DEADLINE SUN 9:47 am.

### Fri 11 Dec evening (master 3, ~7:45 - 11 pm)
1. **Shipped:** 15i (U1211.1952), 15j (U1211.2154), 15k (U1211.2237). ~25 felt items, almost all owner-reported fixes the same night. LAUNCH: batter stays in box (trail cam + liners, whole-body test), lasers cleared every change of sides, eaten-up = ERROR (no H), ball followed on no-doubters (off screen 2.9 s -> 0.9 s), distance = first-touch point (no PROJECTED), smooth fouls, callouts clear of PERFECT! and the HR card. FEEL: OD launch straight off the bat (4 m ground-guard lift found), behind shot + finish held + no repeat opener, spray chart (labels, far fit, old pace, shortest-first, glide, small numbers), XP row. HOOK: OD charges built (held for his call).
2. **Time:** lanes mostly on/under estimate (XP row 6 vs 45 min); over: distance_touch 75 vs 30 (I changed the ask mid-job). Blocked: none.
3. **Cost:** all lanes stood down between jobs; ~13 small patches from 5 lanes, 3 Foreman builds.
4. **Accuracy:** owner caught ~14 faults on the phone (most expensive kind). Two were caused by earlier fixes (one-body hid the batter; FoulView skip). One lane misread a bug (curve = camera) until the owner's eye + a trace proved otherwise.
5. **Mistakes -> rules:** (a) any change to who's visible / show cleanup gets stills on EVERY camera and every half-inning end; (b) when a change gives a shared value a new meaning, grep its readers (Juice key); (c) a "fixed" claim on a look needs a trace or a frame, not a compile (od_behind).
6. **Score:** ~25 felt items for a small evening spend: best per-token stretch this week (owner-reported fixes shipped same night).
7. **TOMORROW (Sat):** fixes + strategy only (~5%). D38 FIRST (free signing ends Sun 9:47 am). Owner calls waiting: OD split (10 Swings unlimited / outs 3), refill rule, Juice one-pager (4 yes/no), Juice in HR Challenge (rec grey), celly framing (right after contact, ball in view). Wed push list grows: in-box celly, bat meets ball (swing height), Black Hole sky + show, share the spray chart, eaten-up close-up.

### Fri 11 Dec (master 2, 11:15 am - ~7:30 pm)
1. **Shipped:** 15e, 15f-a, 15f, 15g, 15h installed (15i + 15j building overnight). ~90 felt items. LAUNCH: results screens rebuilt to UI v1 (HR Challenge FINAL p21, Exhibition p14/15), honest distance, RESET PROFILE true. HOOK: progression stack (streak moment, rarity reveals, payout beats, welcome-back, XP marks, ladder retier), D141 one-more-shot, new HR Challenge (streak multiplier, Golden Swing, 10 swings, jackpot card), SKY locker, unlock card on a swirl. FEEL: 7 OD shows to web parity + LIGHTS OUT/line shows at real speed, contact spin (PCI hook/slice/topspin), wall plays, trails full from contact, smoke from the plate, seats swallow, Moon base, volcano, CF pan gone. TOOLS: kitcheck, stackcheck, patch_check, foreman_base, kit_apply, emoji_temp, xp_pacing_sim.
2. **Time:** lanes routinely beat estimates by 10-40x (MOTION 4 min vs 3 h): estimates are noise; Fable lane 2 on/under estimate. Blocked ~2.5 h (disk full x2, kit waits on [held] x2, default-mode approval stalls x3).
3. **Cost:** owner ~60% -> 79% (~19%). Master chat ~$80 by 6 pm (relays were most of it); 3 Foremen (8, 9, 10) + Foreman 11 started; 2 Fable lanes.
4. **Accuracy:** owner caught on phone/editor: dim payout, blank unlock card, HR + Exhibition FINAL off UI v1, CF pan, small pitch after homers, LIGHTS OUT / Alien off the bat, white trail, double batter. Reworks: hook as dice -> PCI; true-size ball scoped too wide; CF pan 2 steps; a test pinned off; spin fingerprint float bits.
5. **Mistakes -> fixes:** kit waits on a tag no code prints -> kitcheck (fails fast); patches not applying on the Foreman tree -> patch_check / foreman_base / stackcheck; disk full from a full Assets copy per check -> SCRATCH COPIES rule; screens drifting from approved pages -> BUILD TO UI v1 rule; default-mode lanes stalling -> owner flips each new lane to auto (still manual).
6. **Score:** ~5 felt items per 1% (Thu ~2.6).
7. **TOMORROW (Sat) PLAN, owner: "fixes or strategy so we don't run out of usage":** budget ~5%/day to the Wed 6 am reset (79% now). Awake: the Foreman (stills fixes from 15i/15j only) + the master. Lanes stand by; a lane wakes only for a fix the owner reports or a still shows broken (tiny patches). Master strategy work (cheap): Canva mocks (payout page 16 dopamine pass, Home deck slides, Neon Mode, fans, outer world), the Wed push plan (mode-by-mode audit, Gauntlet fairness, results/payout, camera variety, FROST, gem bats, fireworks, ship-clean + ship-it lanes, D148 divisions), and walking the owner through open decisions (D149 numbers + perfect-perfect floor, D150 B, D147 B, D143, D121, D142, D144). Cut first if hot: Canva mocks.

## Scorecard (one row a day)
Usage is the owner's weekly %. "Felt" = things he can see or feel on his phone (fixes, features, looks), not patches written.

| Day | Usage used | Phone builds | Felt items shipped | Felt per 1% | Reworked / reverted | Hours blocked (disk, perms, waiting on owner) | Notes |
|---|---|---|---|---|---|---|---|
| Wed 9 Dec | ~37% | several small | (not counted) | low | some | ~3 h (Zoom pauses, permission prompts) | setup day; 2x the plan |
| Fri 11 Dec (to 11:10) | ~2-4% since 58 at wake (overnight ~0) | 15b, 15c, 15d | ~40 | high | lighting NEW reverted to OLD; sting fix needed twice | ~3 h (overnight stall, 2 suite freezes) | owner allows 80% today |
| Fri 11 Dec (11:15 pm-ish, master 2) | ~60% at 11:10 -> 78% at ~6 pm (~18%), cap ~85 | 15e, 15f-a, 15f, 15g installed; 15h/15i/15j queued tonight | ~90 (progression stack, OD shows x7, contact spin, Challenge format + card + jackpot, results pages, Moon base, trails, sky locker...) | ~5 | many: hook dice -> PCI, true-size ball scope, CF pan 2 steps, pinned test, 2 final screens off UI v1, test lines on [held] x2 | ~2.5 h (disk x2, kit waits, default-mode approvals) | master chat ~$80 in 7 h, mostly relays; 3 Foremen; owner caught many faults himself |
| Thu 10 Dec | ~21% (37 to 58) | 13, 13b, 13c, 14, 15 (+15c, 15d/e tonight) | ~45 | ~2.6 | emoji removal (mine), 1 queue-id clash | ~2.5 h (disk full twice) | about 2x Wed per % |

## Thu 10 Dec: lessons
- **Disk cost the most.** It filled twice and stopped builds both times; the owner had to paste Terminal lines. Lanes are not allowed to delete even their own scratch.
- **Relays cost tokens.** Every lane to master to Foreman hop is two big contexts reading a message. Direct lane to Foreman pings (started this evening) cut that.
- **My own calls on taste caused rework.** I removed the emoji without asking; undoing it touched 3 lanes.
- **Many small builds keep the owner happy but each costs a Foreman cycle** (stills, iOS, memory). The Foreman hit 50% memory at build 15.
- **What landed best:** fixes he reported himself, shipped the same day (swell, field up close, zone spin, menu bug). Those are worth the most per token.
- **Estimates:** mine ran 1.5 h fast in the morning; lanes' own guesses were closer.

## RULES IN FORCE (start Fri 11 Dec)
1. **Budget:** about 8% a day until the Wed 16 Dec reset (~40% left on Thu night; Thu overshot the owner's 50% line by ~8). At most 3 lanes awake at once, plus the Foreman. Stop new work at the day's budget unless the owner says push.
2. **Build slots:** about noon, 5 pm and 9 pm. A job joins the next slot. Only the owner's "asap" or a broken build gets a build of its own.
3. **Owner's reports first:** anything he reported from his phone beats new features in the queue (best value per token).
4. **Direct pings:** lanes tell the Foreman directly when a patch is pushed; they send the master one line. The master relays only what the owner must hear.
5. **Cheaper models for small jobs:** cleanup, doc edits, copy changes and look-ups run on Sonnet or Haiku; Opus for building and bug hunts; Fable only for big feel jobs.
6. **Disk:** each lane deletes its own scratch after every push (needs the owner's "allow rm in own scratch" choice in the permissions chat); the Foreman checks df before every build.
7. **Never change what he sees on my own call** (emoji, sounds, colors, words he picked): ask first.
8. **Master stays short:** 3-line lane messages, short owner reports, no re-reading big files already summarized.
9. **Proof right the first time (Sat 12 Dec):** today's biggest waste was builds held for proof that couldn't be taken (kit lines on timed waits, wrong camera, hung setups). Every patch ships its kit lines as HOLD-based (debugHold*, frozen at the moment) and the lane names the exact frame each still must show; the Foreman runs class-only tests (never the full suite) and kills any run past 10 min.
10. **Batch the builds:** the Foreman installs ONE build per proven batch (not one per patch), except an owner 'asap' or a major change shipped alone. Lanes stand down the moment they push; no idle check-ins.

## WASTE (add lines as they happen)
- 13-14 Dec night (owner): ~6 h of Astra editor time lost because the Mac ran low on disk. Cause: 11 phone builds in one night, each leaving export and build caches, with the cleanup line at 15 GB and no early warning. Fix: Astra checks free space before EVERY export and asks for the approved cleanup at 30 GB (not 15); the owner approves one standing safe list so cleanup takes one tap; the old build folders are cleared after each install. Also: Codex auto-approval blocked Astra's uploads; the owner approves early.
- Sun 13 Dec ~4:20 pm (ASTRA 1, job 1, 3rd miss): committed a NO-BATTER still captioned 'empty plate, opened and checked' with the batter clearly in the box; the 'new-point' stick moved ~30 px, not to the claimed spot. Master paused Astra pending the owner's stop/continue call.
- Sun 13 Dec ~4 pm (ASTRA 1, job 1, 2nd miss): committed a 'checked' still that still showed the giant baseball graphic over the players (flagged 15:52), and the 'floating' stick sat at the old fixed spot. Caught in the master's review; not on the phone. Rule 16 held only because the master opens every still.
- Sun 13 Dec (ASTRA 1, job 1): claimed 'editor proof seen' for the new pitching input, but the frame was the BATTING half (`pitching` switch off) and no still was committed; the owner caught it. RULE (Astra rule 16 + master's review gate): no 'seen' without the committed still, caption names the half, reach moments only with the shot tools; the master opens every still.
- Sat 12 Dec 11:35: disk 6.6 -> 3.2 GB in an hour: MOTION 1's scratch hit 20 GB (full repo copies hc4..hc7, xh, per compile check), breaking the SCRATCH COPIES rule. Told to delete now. Old 11 Dec scratch dirs s/166016248893 (6.6 GB) and s/304306918902 (2.9 GB) + Xcode iOS DeviceSupport 6.8 GB are the owner's later cleanup list (confirm owners first).
- Sat 12 Dec ~9:20 am: 15n shipped screens_tag_slot, which MOVED the contact tag (I asked 'never overlap' without 'keep its spot'); its HR Challenge still hung twice and shipped anyway; owner couldn't play. Reverted in 15o. RULES: (1) any change to WHERE feedback/callouts sit needs an old-vs-new still pair in every mode before install, and a hung/failed still blocks that item from the build; (2) briefs about overlaps say 'keep positions; fix by timing' unless the owner asked to move it.
- Sat 12 Dec am: lane estimates run 5-10x high (payout page 2 h -> 9 min; earn_live 90 -> 10 min) and one lane reported time from memory. RULE candidate: lanes report actual time from the clock (start/end stamps), and the master quotes the owner Foreman ETAs, not lane estimates.
- Fri 11 Dec eve: Juice key lit but dead in HR Challenge: CAMPAIGN's streak bar reused the Juice meter's number without checking who reads it. RULE candidate: when a change gives a shared value a new meaning, grep its readers and test each.
- Fri 11 Dec eve (master 3): owner caught 3 faults on 15h himself: batter vanishes on the trail cam (SHOWS 12 one_body_cams judged 'off screen' by hips alone: a fix for the double batter broke another shot), lasers frozen after a 7-run-rule homer (mound half never ran LaserFrame), OD high-traj cam curve + no batter. RULE candidate: any change to who is visible or to show cleanup gets a still on EVERY camera and on EVERY half-inning ending (3rd out, run rule, walk-off).
- 11 Dec pm: disk to 1.0 GB (2nd time today): lanes made a full Assets copy (~465 MB) per check; 15g sat built-but-blocked ~1 h; owner ran 5 delete lines. RULE + fix: LANES.md SCRATCH COPIES (one copy per job, worktrees/sparse, delete line on push).
- 11 Dec: kit lines written to wait for "[held]" when flight holds log "[ball]": twice (Fable's 58 lines, then SCREENS' 3 launch_tag lines at 8 min each), ~30+ min of editor time and a 45 min slip on 15g. RULE: kit lines that hold a flight wait for "[ball]"; lanes grep an existing working kit line before writing new ones.
- Thu 10 Dec: disk full x2; Foreman hunting homers in the editor (7 min a try); emoji removal and revert; queue ids clashing (9ar/9as/9au); duplicate messages from the master; a retitle sent to an already-retired chat; CAMPAIGN's scratch wiped mid-job by the disk cleanup (work rebuilt); a lane pinged the retired Foreman 5 (tell every lane the new Foreman's id at hand-over). The master's first disk line would have deleted COSMETICS' live work trees (caught and corrected, but its trees were lost anyway and are being redone): never give the owner a delete line for a folder before its owner chat confirms it's safe. The master told the owner his jet smoke idea had slipped when COSMETICS had already built it (batch 1): check the lane's catalog before saying something was missed.
- Fri 11 Dec: overnight 15b stalled ~22:11 to 05:07: the Foreman waited on a background test run with no wake (Mac likely slept). Rule: before any overnight build, the owner leaves the Mac plugged in with sleep off (or the Foreman runs `caffeinate -dims` for the job), and the Foreman never ends its turn waiting on a background job overnight; it polls in the foreground.
- Fri 11 Dec: a stands test froze the build suite >1 h twice (per-point failure strings in a seeded loop); cost ~1.5 h of build time. New rule in LANES.md: FAST TESTS ONLY (under 10 s, slow ones Explicit, no per-iteration strings, Foreman 20-min suite cap with kill-and-bisect).
- Fri 11 Dec (owner): work also stalls when the Claude app on the Mac or phone needs a fresh sign-in. Before stepping away or bed: re-sign in on both, Mac plugged in, lid open, Claude app open; the Foreman runs caffeinate. Master asks for this check before any away time.
