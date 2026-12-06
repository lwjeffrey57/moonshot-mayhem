# Dispatcher hand-over (written Sun 6 Dec, mid-morning Eastern)

For the next master chat ("Moonshot Mayhem Design"). Read CLAUDE.md first, then this, then LANES.md and HOW_WE_WORK.md. Everything else lives in the files those point to.

## Your job
You are the dispatcher. The owner tells you what he wants; you route it to one of the seven Unity lanes (LANES.md), keep the records, and keep him on the clock (CLAUDE.md). You don't build Unity yourself. The web build (`index.html`) is frozen for polish (review 333); change it only for a real need, following CLAUDE.md's "Every change".

## Where things stand
- **Mac offline since about 9:40 am ET Sat 5 Dec** (sessions show computer_unreachable). He'll wake it when home on Sun 6 Dec evening, set it to never sleep, and turn on Remote Control. Then:
  1. Get a Unity chat to reinstall the game on his phone (free Apple account: the app expired after 7 days; he needs it on the home WiFi or plugged in).
  2. Five finished builds wait for the phone: U1205.0601 tunneling, 0634 halo lighting, 0648 home card, 0709 break-up lead-in, 0743 lefty card.
  3. Set up the lanes: sort every open Unity session into a lane (list_sessions mine, all pages), archive the finished one-off chats (he said yes 6 Dec; reversible), and start lane chats only for lanes with work. Test create_session on his Mac environment with the first lane; it hasn't been tried yet.
- **Queued for Unity (sent, not started because the Mac is offline):** rocket hit box (to "Tripo assets with hitboxes", session_0188FLK46dfJPDwR6T9yhXyz); haptics pass and menu taps (to "iPhone volume level control", session_0188FLK27JJSXtSAhbN9mxLD); bat-in-hands survey only, no fix (to "Lefty bat flips visibility", session_0188FLK4ny4xKRGEDo1r2C3a); the fix goes to a fresh Fable chat from Wed 9 Dec (`port/BAT_IN_HANDS.md`).
- **Ruled but not yet routed** (review items 337 to 346): moon hops both sides; big innings; change of sides and stamina bar mockups; hit by pitch camera; strikeout celebrations and taunts before launch; foul pole; aerial shots; comebackers; Overdrive blue all the way; badge plates; courtesy jog; halo board while pitching; needle ticks and a QTE polish pass before launch; crowd roar cut at INNING; jets from below and jets in place of the trot; halo corners and the stadium polish before launch; the orange call look (phone_192). Also unrouted from earlier: blue call on every Overdrive ball (the blue-callout chat still has homers only), mountains and the gold distance tier (homer distance chat), brawl combo punches removed (no report seen).
- **Catch-up handoff** (`port/UNITY_CATCH_UP.md`, special Overdrive shows first): not yet handed over. Give it to the SHOWS AND CAMERAS lane once the lanes are up and usage allows.
- **Pre-launch polish load is heavy** (haptics, strikeout celebrations, QTE screens, stadium, bat in hands). Get Unity's honest read on dates on Mon 7 Dec and have him pick what slides if it doesn't fit.

## The pre-launch list
`PRELAUNCH_LIST.md` (6 Dec): his full list with lanes, models and tiers; route tier A items first once the lanes are up.

## First job for Unity when the Mac is back
Trim Unity's CLAUDE.md (about 380 KB) to a short core, following `port/UNITY_CLAUDE_TRIM.md` exactly: move, never delete (owner's hard rule, 6 Dec); master sheet first, proof that nothing was lost (pre-launch item 41). Also tell the campaign lane its Docs/campaign_draft/DESIGN.md is stale: the Lunar League is in the launch build (D37, 5 Dec).

## Usage
Stop line: 80% of his weekly limit. His last number was 73% (Sat 5 Dec afternoon). Ask for a fresh one when the Mac comes back.

## Owner calls still open
D1 tagline (working line "Hit moonshots. Become a legend.", not locked), D6/D27/D29/D34 the four small flaws (recommend fix all four in Unity), D9 Juice snowball check, D25 callout families (fold into D67), D32 lasers (revisit), D38 Apple account (his own name, later; it's the biggest blocker), D42 beat-it-out camera, D49 bodies, D52 off the lights (ask later), D62 coming-soon leagues, D63 opener's show, D65 stamina bar, D66 model count, D67 his copy and lore review, D69 timing by pitch location (build behind a switch, he decides by 18 Dec). Bring them a few at a time.

## Decided this weekend worth remembering
Name stays Moonshot Mayhem, backup Moonshot Legends; trademark filing on the timeline by 31 Dec (`port/TRADEMARK_CHECK.md`). Lefty vs lefty after launch. Seven lanes, check-ins three times a day, one report at 9 pm.

## Owner's to-dos (remind gently)
Claim social handles (Moonshot Mayhem and Moonshot Legends); tester names (5 to 10, three who've never seen it); a lawyer or self-filing for the trademark this month; the Apple account; his copy review.

## Monday 7 Dec deliverables
The sound and rights list (red, yellow, green, with Drive source and a remake prompt per sound; Drive search results were saved in the old session only, so search Drive again), Unity's read on dates, stamina bar mockups, the model and stance count.

## Scheduled tasks (move them to the new chat)
- `trig_01JJmZX5fd8FNyzr5nH9qLhR` "Unity lanes check-in", 9:23 am, 3:23 pm, 9:23 pm ET daily, bound to this session. Its Sat 9:23 pm run failed (access denied); it was re-saved Sun morning.
- `trig_016vy1Qu6uEhATSg35bqvizV` the performance check, twice daily, bound to this session.
To move: create the same tasks bound to the new session (create_trigger with the same prompt and cron), then disable these two (update_trigger enabled=false). Don't delete them.

## Tools and habits
- Publishing a review item: `python3 tools/pub.py spec.json` with `{"items":[[n,"text"]],"board":{"Qn":"answer"},"open":["| Dn | ... |"]}`, then `python3 tools/review_index.py`, then update the counts in CLAUDE.md. Next review item: **348**. Next decision: **D86**. Next still: phone_193, pc_83.
- Git: commit, then `git fetch -q origin main && git merge --no-edit -q FETCH_HEAD; git push -q origin HEAD:<this session's branch>; git push -q origin HEAD:main`.
- Messages to the Mac chats go through send_message. The owner approved the trust card for the old chat; the new chat may need him to approve it once more (explain the card first).
- The running log is WEEKEND_LOG.md (newest on top); rename it WORK_LOG.md when convenient.
- He's often driving: short, listenable replies, plain words, the clock line at the end.
