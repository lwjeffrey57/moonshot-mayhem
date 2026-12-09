# Dispatcher hand-over (written Wed 9 Dec, about 8:25 am Eastern)

For the next master chat, "Moonshot Mayhem Design (master)". Read CLAUDE.md first, then this block, then LANES.md (models, usage pacing, model check), HOW_WE_WORK.md, and the top of WEEKEND_LOG.md (the "## Wed 9 Dec" section, newest on top). Older blocks below are history.

## Right now (9 Dec, evening; written by master session_0188FLK3doNkpZVxgdRUn7Uq before hand-over at ~61%+ memory)
- **Read first:** CLAUDE.md, this block, LANES.md (all rules added today are at the bottom: usage track, Fable plan, saved keys, ads in the flow, UI v1 target, sound in Drive, SOUND pushes to a branch, batching Mac messages), TASTE.md (the owner's likes / hates / our misses: READ before any look job), WEEKEND_LOG.md "## Wed 9 Dec" (newest on top; everything today), OWNER_DECISIONS.md (OPEN D38-D126 with recs; today's rulings at the top of DECIDED).
- **Usage:** ~15% at 2 pm Wed, target ~20% by bed; Thursday aims ~30% (track ~15%/day, LANES.md). Week resets Wed 16 Dec 6 am ET.
- **Builds today:** U1209.0902 (MAKE THE PLAY cam, bats pass 1, League save), U1209.1123 (catcher pops, QTE polish, salsa), U1209.1259 (menu animations, payout, Reset Profile, silent umps), U1209.1322 (5 themes + jukebox), U1209.1414 = 4a (seams dip/fades, FINAL readable, no Unity splash). **4b in progress** (Foreman 4): shows_62, 48a/b, 47a/b, 63a-d, 368 fire trails, juice callout out, od1-3 (straight-line OD shows incl. alien), 3D Derby spray chart, mountains hitbox + spray end, taunts, ads_in_flow + final_plate. Owner said: shut everything down after 4b. Push-notify him with the build note when it lands.
- **Lane fixes owed tomorrow (send first thing):** SHOWS 12: mountains test fail at phi -8 (called distance short of the strike on the left-center ridges; patch held out of 4b). SCREENS 5: 3D spray chart lower half shows the stadium outer shell as flat navy (Proof/F/dec9/4b/derby_spray.jpg).
- **3D HR Challenge spray chart REDO (owner: "I need a better effort"; held out of 4b):** give SCREENS 5 (or Fable if usage allows; it is a feel/look job) a real brief: the real park lit and readable (no flat navy shell), CAMERA (owner, 9 Dec): a slowly ROTATING orbit around the park, about 45 degrees above the mini stadium model, so you get a good aerial view of every arc (the park as a miniature model); tap shows all, the orbit keeps turning, each arc a glowing ribbon that races out at ball speed with a ball head, a landing burst + distance tag where it lands (seats, Moon, mountains), the longest in gold with a comet trail, a running count, a tap to show all at once with a bloom, the theme stinger under it, sized so 700 ft fits; Canva or a still frame for his OK FIRST, then build. Stills now: Unity Proof/F/dec9/4b/derby_spray.jpg.
- **Copy sheet 1 answers to implement (SHOWS 12, callouts; port/copy_answers/sheet1_owner_answers_9dec.md).** Sheets 2 and 2B still unanswered (his answers live in his Mac browser on those pages).
- **SCENARIO KIT (owner asked 9 Dec how to stop the Foreman burning editor time reproducing moments; dispatcher rec, start tomorrow with an idle lane, e.g. ONLINE or FIELDING 9):** one command per named moment (e.g. scenario derby_final_5hr, league_boss_suspended, satellite_homer, reset_profile_confirm, level_up_payout, catcher_pop_mound, qte_needle_runner_on_2nd) that loads a fixture save (save_versions fixtures), sets the seed, game state, count, runners and camera, skips straight to the frame, and takes the still set; fast-forward with timescale and auto-inputs where play is needed; a rule that every patch ships its scenario line(s) in its .md. SAFETY (owner asked): compiled OUT of release builds under MOONSHOT_RELEASE with a test that fails if any scenario code or string is in the release build (like reset_profile / debugFakeAds); never touches a real save (back up mm_* first, restore after, or use a separate test profile; never on his phone's save); scenario-set state must be reachable in real play (the Foreman still does one real playthrough per build); no leaderboard submits from a scenario. Start by listing the moments the Foreman reproduced by hand this week (stuck League save, real payout, reset confirm, pop A-D, MAKE THE PLAY) from Unity Logs/foreman.md + Proof notes.
- **Owner asks queued for tomorrow:** the cosmetics LOCKER (see every cosmetic, owned and locked, with previews + a test-only UNLOCK ALL) to SCREENS first thing; drop "JUICE PITCH ·" from the pitch line if 4b didn't.
- **Next for the Foreman (tomorrow):** screens_challenge_setup (owner deciding tonight vs tomorrow; rec restore club on exit = yes, pending), save_versions + feature_flags (HOLD release_version until TestFlight: 4.0.1->1.0.0 install risk), fielding_warp, qa_sweep, streak_any_game (if not in), league_1b1c, screens_rename_exhibition + rename_sweep.py once after the queue, notifications 26 last; then 0b (88 bullpen, 90, careerline), Derby chain derby_1-3, homer cams p4, campaign R5-R8/T1/83 chain.
- **Lanes (Mac, env_01Mpa6XMYRJoRsng2eRarQja; all standing by tonight):** Foreman 4 session_0188FLK52qVBDyLru6gAJhmQ; MOTION 1 session_0188FLK4MkGLBUu3gTaRZK6j (UI v1 gaps est 12-16 h: split into patches tomorrow); SCREENS 5 session_0188FLK2VdDaoBoyT6pvjGSJ; SHOWS 12 session_0188FLK4QK3EEg5MBQzGGZbf; CAMPAIGN 9 session_0188FLK1LBRYYn4n2DJQsueE (ping when shows_62 lands: moonshot chip); FIELDING 9 session_0188FLK291Ek9ueu48rnwPLK; ONLINE 1 session_0188FLK1D7mWE5ZYPQGxCjfh; HITTING (Fable) session_0188FLK2Nv9CLEC8N7t2TPKp (parked: Fri bats pass 2 if <=30% Thu night). Cloud: SOUND 1 session_0188FLK3cVzHGxsue6UXUTw4 (ElevenLabs; pushes to the Unity 'sound' branch).
- **Sound:** all in Drive Moonshot Mayhem/Sounds. Owner: 5 themes in (shuffle), sounds = additions only (no replacements until he picks from SOUND_AUDIT), Juice pitch whooshes NOT liked (held; asked him for direction: baseball zip + fire crackle?), 13 UI remakes + tier 1 waiting for his picks by ear. Free-plan sounds never ship.
- **UI:** UI v1 suite APPROVED as target (design repo port/look/ui_v1/, 50 pages). Never redesign the loading screen or mode select.
- **Open calls to push (most blocking first):** D38 Apple account (blocks 5 Jan submission, TestFlight 1 Jan, leaderboards, ads, iCloud); League recs (D117 + plan: losing pays, batting-only runs, 1 ad continue, Moon Phases); D120 Challenge Juice (rec A EARN IT); D121 watch-to-double = coins; D118 leaderboards; D119 live.json; D122 unpark first five minutes next week; D124-D126 plans; Juice sound direction; organ cue org_neenaa (pop-song risk).
- **Tooling notes:** Mac messages each cost him a card: batch them. Helpers (subagents) uploading to Drive ask him per file even with always-allow: send files directly instead. Bound send_later fails on this trusted-devices chat. This chat's title once auto-renamed to "...active": if lanes say "master isn't listed", re-title.

## Right now (9 Dec, 8:25 am ET)
- **This master:** session_0188FLK3doNkpZVxgdRUn7Uq (Opus medium), started 8:24. The old one, session_0188FLK1fnsgo9kCZhMymc2N, is retitled "(retired 9 Dec, use master)"; archive it after a day of quiet.
- **Usage:** the owner said 7% of the week was used by Wed morning. "Be smart, don't slow real progress." Fable usage is fine if it's effective. Rule in LANES.md "Usage pacing": the editor is the bottleneck (~2 days of patches queued); prep lanes finish the job in hand and STAND BY; new prep only when the editor queue drops below about half a day. Keep relays short; don't answer pure acks at length.
- **Foreman 4** (session_0188FLK52qVBDyLru6gAJhmQ, Opus medium) was started 8:24 from Handover/foreman.md f0e7f31. Order: 1 the MAKE THE PLAY camera (89f, plus 89a smoother ball into the glove) together with foreman3_97_82ab_landed_unproved.patch (97 pitcher card + 82a/b League stuck save); 2 a PHONE BUILD (camera, bat first pass 46deb05, 97, League fix); 3 Fable's second turn; 4 then 0b (88 bullpen, 90, 62 moonshots, careerline, spray) and the rest. Foreman 3 (session_0188FLK2D8nXgbd9y5efLYhX) has signed off; archive it once Foreman 4 is clearly running.
- **When the phone build lands:** push-notify the owner (tag, what's in it, what to try first: MAKE THE PLAY on a vertical phone, the bat grips on Razor/Servo/Diode, his stuck League save should open; what isn't checked; what's next: Fable's bat turn, then the bullpen screen etc.; a time guess).
- **Lanes (all on the Mac, env_01Mpa6XMYRJoRsng2eRarQja):**
  - HITTING 6 (Fable) session_0188FLK2Nv9CLEC8N7t2TPKp, 35% memory. Waiting for the Foreman's "your turn". Turn-2 list: Diode per-body hand offset (item 27), Gormak head touch in w_milling, Korvo walk-up lean, other walk-up clips + clip x body grid, lefties. Prep patch Handover/drafts/hitting_turn2_prep.patch. Spec: port/BAT_IN_HANDS.md (items 1-27). Owner's real grip described in WEEKEND_LOG (barrel tipped forward 15-45 deg over the helmet).
  - FIELDING 9 session_0188FLK291Ek9ueu48rnwPLK (Opus high): the catcher picture patch + crow-hop brief for Fable, then STAND BY. Later: (h) snags, (b) base shot, 80, the seed-throw look.
  - SCREENS 5 session_0188FLK2VdDaoBoyT6pvjGSJ (Sonnet high): PRELAUNCH 31 QTE polish, the steps that don't wait on the owner, then STAND BY.
  - SHOWS 12 session_0188FLK4QK3EEg5MBQzGGZbf (Opus, effort NOT set: my mistake; set effort on every new start): 63a/b/c scoreboard, then STAND BY. The Derby polish waits for derby 1-3 to land (rulings in its note: no rob roll, plain OUT!, no throw, the ball finishes its flight, no OFF HIS HEAD).
  - CAMPAIGN 9 session_0188FLK1LBRYYn4n2DJQsueE (Opus high): 26 notifications patch, then STAND BY. The moonshot chip waits for 62 to land (ping it then).
  - Retired today, archive when convenient: FIELDING 8, SCREENS 4, CAMPAIGN 8, SHOWS 8 to 11.
- **Parked by the owner for today:** the new-player coach (fte2a-d), the HBP/brawl outline (85b), the Gauntlet line. At the bottom of the Foreman's queue, not deleted.
- **Catcher bundle:** fielding_44_catcher_rules + the catcher picture patch + shows_44_flights land TOGETHER, never alone.
- **Owner calls waiting (most blocking first):** D38 Apple account (individual vs LLC); D112 League table (rec: real table B; built behind LeagueTable.On); D104 login gift (built, off; rec separate and on at launch); D114 new hits' hit rate (rec ~50%); D115 scoreboard reach (rec reachable on a big OD drive); the coach opener (A short ~10 words, or B hold the first pitch); the bullpen tap (rec tap + SEND HIM IN; SendBar constant); the Derby repeat question (likely the first six identical fastballs); the two QTE questions (which kind feels worst, look vs response; OK a .6 s skippable miss hold?); the moonshot badge names; copy reviews 2 (https://claude.ai/artifact/6CppyfNKmoUiAavLtvuk6b) and 2B (https://claude.ai/artifact/Lu8qjKMn1rSyDitrq4tG6D, 197 rows; built from the private Unity CSV, never commit it to this repo); D105 Easy Swing; D110 Juice economy one-pager (dispatcher owes it).
- **Dispatcher owes:** Canva mocks (bullpen 6, Derby panel 4, League hub/intro/result/3 HOW IT WORKS panels/cap icon/ace head shots); D110 one-pager; analytics plan (98); must-replace sounds (D93); D95 re-estimate once Foreman actuals come in (lanes now give editor-minute estimates vs their own prep actuals; prep has run 5-15x under its estimates, editor actuals are the real test).
- **Model check:** do it at every new start and once a day (get_session: model, effort_level, context_usage); log it. Any chat past half memory hands over.
- **Scheduled tasks:** stall alarm trig_01Ep7jq1VHGoUq1DRFzwxkPK (fresh session, push) and perf check trig_0187r779eQFcHcmuvmPddJqt are on. Re-sign reminder trig_01VcQz2zGhvy7GnTKttc6d47 fires Sat 12 Dec (phone signing runs out Sun 13 Dec 9:47 am). The tasks bound to the old master (lanes check-in, Wednesday plan, Canva poll) were switched off at this hand-over: bound tasks fail "access denied" on a trusted-devices chat.
- **Next decision number:** D128. Next still: phone_230.
- **Private content:** never copy Unity repo content (copy sheets, stills from Proof/) into this public design repo; send stills to him with SendUserFile from the scratchpad.


---

# Dispatcher hand-over (written Sun 6 Dec, mid-morning Eastern)

For the next master chat ("Moonshot Mayhem Design"). Read CLAUDE.md first, then this, then LANES.md and HOW_WE_WORK.md. Everything else lives in the files those point to.

## Your job
You are the dispatcher. The owner tells you what he wants; you route it to one of the seven Unity lanes (LANES.md), keep the records, and keep him on the clock (CLAUDE.md). You don't build Unity yourself. The web build (`index.html`) is frozen for polish (review 333); change it only for a real need, following CLAUDE.md's "Every change".

## Where things stand (updated Sun 6 Dec, about 10:30 am ET, at the hand-off)
- **Mac is back** (bridge environment env_01Mpa6XMYRJoRsng2eRarQja, "Joses-MacBook-Air"). He set it to stay awake on power.
- **Phone:** U1205.0758 (newest; has all five weekend builds) installed and re-signed by the "CPU batter placard positioning for lefties" chat (session_0188FLK3e5FU3EBLvzuRi3tb). Signing good to **Sun 13 Dec**; re-sign before then (free Apple account; he must be signed in to Xcode > Settings > Accounts).
- **create_session on the Mac works.** First one: "Notes trim: CLAUDE.md to master sheet" (session_0188FLK4PJX3EPGqAzEQbGQo, Opus), trimming Unity's CLAUDE.md per `port/UNITY_CLAUDE_TRIM.md`. Check its proof counts (zero lines missing from Docs/MASTER_NOTES.md) before starting lane chats, so they load the short core.
- **Archived 38 finished one-off Unity chats** (reversible). Still open: Campaign mode buildout (session_0188FLK1b6rVJ3ArgXzFmZos, about 431k of 530k: needs its hand-over), Tripo assets with hitboxes, iPhone volume level control, Lefty bat flips visibility, 3D model roster expansion (waiting: Opus now or Fable Wed), Unique homerun presentation variety (seeded-recipe replay proposal, feeds item 77), the placard chat, and four waiting on his review (Web version polish checklist, Tripo models chin shape, HBP/brawl effect visibility, Achievement badges).
- **The three asks sent while the Mac was off never arrived** (rocket hit box, haptics and menu taps, bat-in-hands survey only). Re-send them as lane jobs. The bat fix goes to a fresh Fable chat from Wed 9 Dec (`port/BAT_IN_HANDS.md`).
- **Usage: 74% at 10:30 am Sun 6 Dec.** Stop line 95% (owner raised it from 80% to 85% on 6 Dec, to 87% and then to 95% on 7 Dec: "let's aim to stop at 95% so we have at least 5% to work with tomorrow"). 86% at about 9 am Mon 7 Dec. The weekly limit (and Fable) resets about **Wed 9 Dec, 7 am ET**. So: start at most two lanes before Wednesday, Opus only, short jobs; the trim first.
- **Both scheduled tasks failed with "access denied"** while bound to the old chat (likely because that chat was limited to trusted devices). They were re-created bound to the new chat at hand-off; watch the first runs (performance check about 2:17 pm, lanes check-in 3:23 pm ET Sun 6 Dec). If they fail again, tell him and read the scheduled-task docs.
- **Ruled but not yet routed** (review items 337 to 347): moon hops both sides; big innings; change of sides and stamina bar mockups; hit by pitch camera; strikeout celebrations and taunts before launch; foul pole; aerial shots; comebackers; Overdrive blue all the way; badge plates; courtesy jog; halo board while pitching; needle ticks and a QTE polish pass before launch; crowd roar cut at INNING; jets from below and jets in place of the trot; halo corners and the stadium polish before launch; the orange call look (phone_192). Also: blue call on every Overdrive ball, mountains and the gold distance tier, brawl combo punches removed.
- **Catch-up handoff** (`port/UNITY_CATCH_UP.md`, special Overdrive shows first): give it to the SHOWS AND CAMERAS lane once usage allows.
- **New this morning (all on PRELAUNCH_LIST):** 77 sharing (`port/SHARING.md`), 78 languages and units (`port/LANGUAGES.md`, D86; he checks the Spanish himself), 79 the announcer (`port/ANNOUNCER.md`, D87). Item 78 step 1 (pull every word into one translation sheet) should start this week in SCREENS AND APP.
- **Rokoku:** he is uploading every raw mocap phone video to Drive, folder "Rokoku raw". When he says done, list it for the FIELDING lane (item 27).
- **Pre-launch polish load is heavy.** Get Unity's honest read on dates on Mon 7 Dec and have him pick what slides.

## The pre-launch list
`PRELAUNCH_LIST.md` (6 Dec): his full list with lanes, models and tiers; route tier A items first once the lanes are up.

## First job for Unity when the Mac is back
Trim Unity's CLAUDE.md (about 380 KB) to a short core, following `port/UNITY_CLAUDE_TRIM.md` exactly: move, never delete (owner's hard rule, 6 Dec); master sheet first, proof that nothing was lost (pre-launch item 41). Also tell the campaign lane its Docs/campaign_draft/DESIGN.md is stale: the Lunar League is in the launch build (D37, 5 Dec).

## Usage
Stop line: 95% of his weekly limit, BUT owner 7 Dec: "don't stop the work until i say so" (he calls the stop himself; tell him the number when asked) (80, 85, 87, then 95 on 7 Dec, keeping 5% for Tue). 86% Mon 7 Dec morning. 74% at 10:30 am Sun 6 Dec; resets about Wed 9 Dec 7 am ET.

## Owner calls still open
D1 tagline (working line "Hit moonshots. Become a legend.", not locked), D6/D27/D29/D34 the four small flaws (recommend fix all four in Unity), D9 Juice snowball check, D25 callout families (fold into D67), D32 lasers (revisit), D38 Apple account (his own name, later; it's the biggest blocker), D42 beat-it-out camera, D49 bodies, D52 off the lights (ask later), D62 coming-soon leagues, D63 opener's show, D65 stamina bar, D66 model count, D67 his copy and lore review, D69 timing by pitch location (build behind a switch, he decides by 18 Dec), D74 to D78, D83 moonshot definition, D84 invite rewards, D85 email, D86 languages (Japanese checker), D87 announcer. D77 is effectively answered by D82 (move it). Bring them a few at a time.

## Decided this weekend worth remembering
Name stays Moonshot Mayhem, backup Moonshot Legends; trademark filing on the timeline by 31 Dec (`port/TRADEMARK_CHECK.md`). Lefty vs lefty after launch. Seven lanes, check-ins three times a day, one report at 9 pm.

## Owner's to-dos (remind gently)
Claim social handles (Moonshot Mayhem and Moonshot Legends); tester names (5 to 10, three who've never seen it); a lawyer or self-filing for the trademark this month; the Apple account; his copy review.

## Monday 7 Dec deliverables
The sound and rights list (red, yellow, green, with Drive source and a remake prompt per sound; Drive search results were saved in the old session only, so search Drive again), Unity's read on dates, stamina bar mockups, the model and stance count.

## Scheduled tasks (moved at the hand-off, 6 Dec)
- A scheduled task can't be bound to a chat that is limited to the owner's trusted devices (the trust card does that), which is why both old ones failed with "access denied". So:
- **Performance check:** new task `trig_0187r779eQFcHcmuvmPddJqt`, same times (2:17 am and 2:17 pm ET). It starts a fresh session each time and writes its findings to `PERF_LOG.md` (newest on top), with a push notification to him. Read PERF_LOG.md at the start of each working session.
- **Lanes check-in:** can't run on its own any more, because a fresh session can't message the Mac chats without the trust card. The master chat does the check-in whenever he messages it. Ask him if he wants another way (for example, a Unity chat on the Mac keeping its own timer).
- Old tasks `trig_016vy1Qu6uEhATSg35bqvizV` and `trig_01JJmZX5fd8FNyzr5nH9qLhR` are switched off, not deleted.

**Pin the master (owner's standing rule, 6 Dec):** the current master design chat is always the pinned one in the project folder. At every hand-over the new chat titles itself "Moonshot Mayhem Design (master)", retitles the old one "... (retired <date>, use master)", and asks the owner to unpin the old and pin the new (no tool can pin a chat; he does it in the app).

## Tools and habits
- Publishing a review item: `python3 tools/pub.py spec.json` with `{"items":[[n,"text"]],"board":{"Qn":"answer"},"open":["| Dn | ... |"]}`, then `python3 tools/review_index.py`, then update the counts in CLAUDE.md. Next review item: **389**. Next decision: **D97**. Next still: phone_200, pc_83.
- Git: commit, then `git fetch -q origin main && git merge --no-edit -q FETCH_HEAD; git push -q origin HEAD:<this session's branch>; git push -q origin HEAD:main`.
- Messages to the Mac chats go through send_message. The owner approved the trust card for the old chat; the new chat may need him to approve it once more (explain the card first).
- The running log is WEEKEND_LOG.md (newest on top); rename it WORK_LOG.md when convenient.
- He's often driving: short, listenable replies, plain words, the clock line at the end.


## Stall alarm (7 Dec)
Scheduled task trig_01Ep7jq1VHGoUq1DRFzwxkPK, hourly at :07 ET, fresh session, push to the owner only when a lane is blocked 30+ min. Read-only.

## Unity Foreman (7 Dec)
The editor is owned by one Mac chat, "Unity Foreman (editor owner)" (first: session_0188FLK3UkRE8JHSCrTDZrip; second started 7 Dec morning). Lanes write patches to Handover/patches/. When it hands over (Handover/foreman.md), start a new Foreman with the same brief.

## Paused 7 Dec ~3 pm (owner at 95%)
All lanes paused except the Foreman. Stall alarm and perf check scheduled tasks are OFF; re-enable both after the Wed 9 Dec reset, then wake the lanes from their Handover/ notes.

- 8 Dec: MODEL AND EFFORT PER JOB table added to LANES.md (owner asked to implement Anthropic's model/effort guidance). Apply it every time a chat is started or handed over; Foreman 2 keeps Opus medium for landing, high for bug hunts.
- 8 Dec: Foreman is now Unity Foreman (3), session_0188FLK2D8nXgbd9y5efLYhX (Foreman 2 archived after the Mac restart).
- WED FIRST JOBS for the dispatcher: launch-readiness research check (owner OK pending), analytics plan (PRELAUNCH 98), Juice economy one-pager (D110), must-replace sounds list (D93), D95 re-estimate after a few days of est/actual data.
- WED+ dispatcher job (owner, 8 Dec): SOCIAL CLIPPING PLAN for posts, Reels, TikTok, X: build on port/SHARING.md (PRELAUNCH 77: record big plays as recipes, render upright branded clips at a break, one-tap share). Add: which moments auto-clip (moonshots, Overdrive shows, walk-offs, robbed homers, big K's), vertical 9:16 framing, length 6-15 s, sound on, watermark/logo end card, captions with distance, the owner's own posting plan (a clip a day to launch), and what each platform favors. Original look only.
- WED PLAN: WED_PLAN.md; a one-time reminder (trig_01PZ9bnNRRvCkbX6mPzjjUE6) wakes this chat at 6:01 am Eastern Wed to fire it.
- 9 Dec: HITTING lane (6, Fable) = session_0188FLK2Nv9CLEC8N7t2TPKp, bat in the hands.
- 9 Dec lanes: FIELDING 9 session_0188FLK291Ek9ueu48rnwPLK (Opus high); SCREENS 5 session_0188FLK2VdDaoBoyT6pvjGSJ (Sonnet high); SHOWS 12 session_0188FLK4QK3EEg5MBQzGGZbf (SHOWS 8-11 retired at half memory); CAMPAIGN 9 session_0188FLK1LBRYYn4n2DJQsueE (Opus high); HITTING 6 (Fable) session_0188FLK2Nv9CLEC8N7t2TPKp; Foreman 3 session_0188FLK2D8nXgbd9y5efLYhX. Stall alarm + perf check back on.
