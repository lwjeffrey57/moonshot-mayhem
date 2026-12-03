# Questions board: Unity chats ask, the web-build session answers

The web build is the source of truth for how the game plays and looks until Unity passes it. Every Unity chat uses this one board, so nothing is asked twice and nothing is lost.

## How to use it (Unity chats)

1. **Look first.** Search `UNITY_REVIEW_INDEX.md` for your topic. Then try `port/LOOK_IT_UP_YOURSELF.md`: exact colors, sizes, timings and odds can be read straight from `index.html` in a minute.
2. **Check `OWNER_DECISIONS.md`.** If the owner has not ruled yet, build nothing on a guess; say it is waiting on him.
3. **Still need it? Add a row at the top of the table below** and push. One row per question. Batch everything from one playtest into one push.
4. **Then send ONE ping** to the web-build session: "Questions Q12 to Q15 added." Not the questions themselves.
5. The web session answers as a numbered item in `UNITY_REVIEW.md` (with stills in `port/look/` when a picture helps), fills in the Answer column here, and rebuilds the index.
6. When you have built it, set the row to DONE.

Ask the web session for: pictures from the running game, rulings on anything unclear, anything where the code and a written spec disagree, and fixes to the web build itself. Do not ask it for numbers you can read yourself.

## The board (newest first)

| Q | Date | Asked by (chat) | Question, in one line | Status | Answer |
|---|---|---|---|---|---|
| Q6 | 2 Dec | owner's queue | The bat flip, drop and held finish: exact rules | ANSWERED | item 238 |
| Q5 | 2 Dec | owner's queue | Lights after homers: what else sells it | ANSWERED | item 237 |
| Q4 | 2 Dec | owner's queue | Charging the mound: clip, rate, distance, easing | ANSWERED | item 236 |
| Q3 | 2 Dec | owner's queue | The PC sky minus the Earth | ANSWERED | item 235 |
| Q2 | 2 Dec | owner's queue | Callout audit: every callout family, trigger, class, lifetime | ANSWERED | item 239, `port/CALLOUTS_AUDIT.md` |
| Q1 | 3 Dec | (example) | Where does the STEAL? button go on an upright phone? | DONE | item 221, look item 224 |

Status is one of: OPEN, ANSWERED, WAITING ON OWNER, DONE.
