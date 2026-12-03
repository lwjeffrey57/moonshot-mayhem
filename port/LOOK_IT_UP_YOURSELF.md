# Look it up yourself: reading the web build's code in a minute

`index.html` is one file of very long lines, so never open it whole and never print a whole line. These recipes answer most "what exactly does the web build do" questions without waiting on the web session. Run them from the prototype repo's folder.

## The one command

```bash
grep -n -o '.\{0,200\}WORDS.\{0,300\}' index.html | cut -c1-520 | head
```

Put what you are looking for in place of WORDS: it prints the line number and the code around each match.

## What to search for

| You want | Search for |
|---|---|
| The look of anything on the glass (size, color, outline, glow) | its id or class in the style rules: `#stealbtn{`, `#nowbat span{`, `#tbar .trk`, `#pop.sup .t`, `.tb.pw.fire{`, `#bdg{` |
| An animation's timing | `@keyframes NAME` (the name is in the rule's `animation:`) |
| What is on a screen (the ids to search) | `id="pop"`, `id="walk"`, `id="card"`, `id="touch"` in the markup, about lines 1100 to 1250 |
| A call's exact words and style | the words themselves, e.g. `WHAT A GRAB!`; the third argument of `pop(` is the style (`hot`, `cool`, `sup`, `sdn`), the fourth `true` means long (3.2 s) |
| A camera | `S.state==='NAME'` near `camPos.set(` (position) and `camLook.set(` (look-at). Web axes: the mound is at z = -18.4, center field is -z |
| A sound | `SND.NAME` and `sfx('NAME'`; the crowd is `roar(`, `cheer(`, `boo(`, `crowdRise(`, `crowdPump(` |
| A haptic | `buzz([` : the numbers are milliseconds on, off, on |
| Shake, flash | `shake=Math.max(shake,` and `flash(` |
| Odds and rules | `Math.random()<` near the feature's name; the capitalized comments are the owner's requirements |
| A clip and its speed | the clip's name (`f_stretch`, `c_hbpfall`): `t0` is where in the clip it starts, `rate` its speed |
| A trophy | its id or name in `BADGES` (`'cove','MELTDOWN'`) |
| A test switch | `DBG\.` |

## Where things are (BUILD 1062; search rather than trust the numbers)

Styles: lines 1 to about 1090. Markup: about 1100 to 1250. Pitching (you on the mound): about 1540 to 2050. The park and its props: about 2200 to 3000. Sound: about 3430 to 3720. Calls, HUD, Overdrive: about 3720 to 4050. Fielding throws, brawl, hit by pitch, events: about 4250 to 4500. Pitches and the CPU pitcher: about 4640 to 4760. Contact and the homer shows: about 4900 to 5270. Trophies: about 5265 to 5300. Input: about 5310 to 5460. Animation: about 5800 to 6650. The frame loop and flights: about 6660 to 6830. Cameras: about 6840 to 6945.

## When to ask the web session anyway

- You need a **picture** of the running game (it has a rig that takes stills).
- The code and a written spec **disagree**, or the code looks like a bug.
- The answer needs a **ruling** (check `OWNER_DECISIONS.md` first).
- You want the **web build changed** to match something better you built.

Then add a row to `UNITY_QUESTIONS.md` and send one ping.
