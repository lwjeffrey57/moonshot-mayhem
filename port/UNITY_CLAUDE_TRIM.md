# Trimming Unity's CLAUDE.md without losing anything (owner ruling, 6 Dec)

Owner's words: "I absolutely do not want to delete any ounce of detail that we have anywhere related to what we've worked on, talked through, fixed, edited, or improved on this game. So if we trim things, I don't want to delete things." He wants a master sheet with everything, an easy way for each agent to find only what it needs, a clear path to more (the hub, then the dispatcher, then him as the last step), and no confusion, extra steps or misfires.

## The rule: move, never delete
1. **Master copy first.** Copy today's CLAUDE.md, byte for byte, to `Docs/MASTER_NOTES.md` (the master sheet). Commit that alone, before anything else changes.
2. **Topic files.** Split the master's sections by lane into `Docs/notes/<topic>.md` (hitting, pitching, fielding, baserunning, shows-and-cameras, screens-and-app, art-and-stadium, build-and-phone, history). Copy, don't cut: the master keeps everything.
3. **New short CLAUDE.md (aim 10 to 20 KB):** the never-break rules (design rules, the throw-line rule, the phone install steps, the editor queue, tests and Proof before reporting, no secrets), the lane list, and an index: one line per topic file saying what's in it.
4. **Proof nothing was lost.** A script checks that every non-blank line of the old CLAUDE.md appears in `Docs/MASTER_NOTES.md`; it must report zero missing. Run it, save its output in Proof/, and report the count.
5. **One commit per step,** so any step can be undone on its own.

## How an agent finds more (in this order, no other steps)
1. CLAUDE.md's index, then the one topic file for its lane.
2. Search the master sheet (`Docs/MASTER_NOTES.md`) and `REVIEW_REPLIES.md` by keyword; read only the matching part.
3. Ask the dispatcher (the web chat, "Moonshot Mayhem Design").
4. Ask the owner, last.

## Keeping it current
New lessons go into the topic file for the lane AND the master sheet in the same commit. CLAUDE.md only changes when a never-break rule changes.
