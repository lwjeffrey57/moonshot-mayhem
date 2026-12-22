# BLITZ: Wed 23 Dec 6 am to Thu 24 Dec night (owner, 22 Dec: "go fast and furious with usage")

Why: weekly resets Wed 6 am ET; all use counts half until 3 Jan (Fable too); the owner's banked reset expires Thu 24 Dec 11:59 pm PT (2:59 am ET Fri). He taps it Thu ~10-11 pm ET, whatever the meter says.
Bottleneck = ONE editor and ONE phone, not usage. So lanes work offline in parallel, patches queue compiled, and the editor only merges, films and ships.

## Editor (OWNER OK 22 Dec: "Split works")
| ET | Wed 23 | Thu 24 |
|---|---|---|
| 6 am - 2 pm | CLAUDE | CLAUDE |
| 2 pm - 10 pm | ASTRA | ASTRA |
| 10 pm - 6 am | CLAUDE | CLAUDE (after the banked reset) |
Claude ships 2 builds per window: a freeze list at the start, 45 min box, no late adds.

## Chats (6 at once; job brief template in START_FAST.md)
| Chat | Jobs, in order | Model |
|---|---|---|
| FOREMAN 36 (new, fresh context) | land the prepped stack, ship, film | Opus 5.5 |
| PREP 1 | real store (StoreKit 2), restore button, MVP Pass + trial lines, boss-retry rewarded ad | Opus 5.5 |
| PREP 2 | R257 if ruled in, R236 balance review, camera math, seeded checks of every build | Opus 5.6 (trial) |
| FABLE A | fable_briefs/cameras.md: contact turn pilot (J17), then od_homer_shows.md (R240) | Fable 5.2 |
| FABLE B | fielder_locomotion.md (R80, J21), gassed body (R258), hands_on_bats.md (R241) | Fable 5.2 |
| REVIEWER (fresh chat per diff) | /code-review + REVIEW.md on anything in Core/Hitting, Core/Pitching, money | Opus 5.5 |

## Reporting
Lanes post "PREP 1 -> MASTER 17: ..." on PR #1 (a PR comment wakes the master; timers and lane send_message do not). Full reports in Handover/reports/.

## Usage checkpoints (weekly %)
Wed 2 pm ~20, Wed 10 pm ~40, Thu 2 pm ~65, Thu 10 pm = whatever it is. Behind pace: start another Fable lane only if it has a job off the editor and off the other lanes' files. Never burn for its own sake.

## Quality rule (D285, owner worried much of it will be wrong)
At most 2 builds a day on his phone; each with 3 things to look at. Before/after clip first for look and motion. Fixing and checking what is built beats starting new features. The release-form build he plays is the real approval of the 124.

## Order of value
0. THE LEAGUE IN A RELEASE BUILD (found missing 22 Dec) + the launch defaults ruling. 1. Money: the real store. 2. Pitching R257. 3. The cameras and shows players see most. 4. Fielder movement. 5. Jank left on the list.

## Owner calls that unblock it
R257 in or out; editor hours above; Mission backstop at launch; ad package + tracking question; D38.

## New chats to start (needs the master chat in AUTO mode: create_session refused auto from a "default" parent, 22 Dec ~1:20 pm)
- PREP LANE 3 (takes PREP 1's queue; Prep 1 is near full context): Opus 5.6, Mac env, auto. Job 1 = TASTE TEST page (R265), job 2 = STEADY MITT in release. Own worktree ~/moonshot-prep3, base foreman/land-55, reads Handover/reports/prep1.md first, reports in prep3.md + PR #1.
- FOREMAN 36, FABLE A, FABLE B, as in the table above.
