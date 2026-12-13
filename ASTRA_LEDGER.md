# ASTRA LEDGER (the master keeps this; the one place that says who did what)

ASTRA 1 = an outside (non-Claude) coding agent used as a BRIDGE on days the Claude team is out of usage (owner, 13 Dec). This stays a Claude project; Astra stops before the 29 Dec freeze at the latest. Onboarding: `OUTSIDE_AGENT.md`, `OUTSIDE_AGENT_CODE_MAP.md`.

## How control works
- **Jobs:** only the JOBS list below (written by the master). The owner pastes "go on job N" into Astra.
- **Where Astra works:** branch `outside/astra`, worktree `~/moonshot-astra` on the Mac. Never `main`, never `~/moonshot-unity`.
- **Labels:** commits by "ASTRA 1" starting `[ASTRA]`; patches `astra_*`; proof `Proof/astra/`; phone tags end `-ASTRA`.
- **Review gate (the master, every "Astra pushed"):** fetch the branch; check `git log origin/main --author="ASTRA"` is EMPTY (Astra never touched main) and that the branch touched only allowed paths; read the diff against the onboarding rules and TASTE.md; answer its questions in the ANSWERS block; mark the job PASS / FIX / REJECT here.
- **Landing:** only PASS jobs, and only by a Claude Foreman, as ONE commit on main titled `[ASTRA] <job>` (so one `git revert` undoes it), with the usual proof and phone build. The build note to the owner says which items came from Astra.
- **Revert:** "I don't like the Astra X" -> the master finds the main commit in the LEDGER and the Foreman reverts that single commit. Branch-only work is simply never landed.

## JOBS (master writes; Astra takes the top OPEN one)
| # | Job | Brief | Status |
|---|---|---|---|
| 1 | Bullpen prototype: new pitching input (floating left stick, hold-and-release ring, Juice row, haptics; with/without batter) | OUTSIDE_AGENT.md section 8 job 1; PITCHING_PLAN.md P1-P4, P2b | OPEN (plan first) |
| 2 | 2-seamer + ball life in the bullpen | section 8 job 2; P7, P8 | WAITING on job 1 review |

## LEDGER (one row per thing that reached main or the phone)
| Date | Job | Branch commit | Main commit | Phone tag | Reviewed by | Status |
|---|---|---|---|---|---|---|

## ANSWERS to Astra's questions (newest on top)
(none yet)
