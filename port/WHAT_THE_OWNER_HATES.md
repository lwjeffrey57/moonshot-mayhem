# What the owner hates: check every screen and every scene against this

Asked for by the owner on 28 Nov: "make sure other Claude knows all the things I hate. Things like words covering up player models, assets being shown as clearly 2D from certain camera angles (the sheet of paper look), etc."

Gathered by the web session from two weeks of his playtest notes, about a thousand builds of fixes, and his notes on the Unity builds. Lines in quotes are his words. Each of these was reported by him at least once, most of them several times. **He should never have to report one of them again.** Run this list against every still and every scene before he sees it; one hit is a bug.

## 1. Things covering things

- **Words covering players.** Callouts, cards, name tags, read-outs or counters drawn across the hitter, the pitcher, a fielder, a runner or the man celebrating. The words move; the player is never hidden.
- **Words covering controls,** or controls drawn under a thumb's reach being hidden by a card. Nothing sits on the stick or the swing buttons.
- **Words covering words.** Two callouts stacked, a badge over a long name, a read-out under a count chip, debug text over the build tag.
- **Anything covering the ball.** Trails, glows, rings, flashes, fills. The ball is the clearest thing on screen.
- **A player's body covering a control** (the hitter standing on the AIM stick or under the swing buttons).
- **UI under the phone's black bar or off the edge of the screen.**

## 2. The "sheet of paper" look and other fake-3D giveaways

- **A flat asset seen edge-on or at a slant so it reads as a cut-out:** a card, a decal, a flame, a glow, a ring, a fan, a sign, a prop. "The sheet of paper look." If a camera can see it from the side, it needs thickness, or it must always turn to face the camera, or that camera must not go there. Check every camera, not just the batting view: the trail cam, the aerials, the event cameras and replays are where it shows.
- **Flat discs and stripes standing in for real shapes:** a mound that is a brown disc, batter's boxes that are fat stripes, a plate that is a floating tile, a wall that is a line.
- **Hairlines and outlines that shimmer, break up or z-fight** at distance on a phone.
- **Hollow things.** A ball passing through a wall, a pole, a tower, a sign, the batter's eye, a fielder. Everything it can hit is solid and it bounces off.
- **Things floating:** a ball hanging in mid-air, a ball stopping short of a wall or kinking off nothing, a player hovering off the ground, a prop not touching the surface.
- **Fat, blobby, smoky effects** where there should be a thin sharp one (trails especially).
- **A full-screen white flash,** or any effect that whites out the picture.
- **Player models as dark silhouettes,** badly lit faces, washed-out or blotchy portraits. Players are the stars: well lit, facing the camera in portraits.
- **Pixelated or blurry anything** that sits still long enough to be looked at (cards, portraits, markers, text).

## 3. Bodies doing things no ballplayer does

- **Goofy swings and follow-throughs,** a bat through the head or body, hands off the bat, fingers bent backward.
- **A stance that does not look like hitting** (he shelved one because the hands would not sit right).
- **Sliding, skating or turning on the spot** instead of stepping; snapping from one pose to another.
- **The wrong animation for the moment:** a catcher's squat for a fielder, a boxer's jab for a tag, a dance where a ballplayer would just catch the ball.
- **A fielder not squared up to the throw,** stretching the wrong way, or catching with the wrong hand. The glove is on the glove hand, fits, and the ball ends in it.
- **A ball shown flying in from nowhere,** or visible in the air when it should already be in a glove or a hand.
- **A thrower's shoulders not lined up with his target,** or a throw not shown long enough to read.
- **The play not being shown:** an out with no catch at the bag, a comebacker with no one fielding it, a runner who is simply gone.
- **The body on screen not being the man on the card.**

## 4. The game being unfair or lying to him

- **Winning an event and getting the wrong result or the wrong call.** The worst one. Picture, words, umpire and scoreboard must agree with what he did.
- **Inputs that do not register, or register late.** No implied input delay on a swing; every swing produces a swing.
- **Inputs carrying over** from one screen or event into the next (pause, skip, change sides).
- **A miss that does not explain itself.**
- **Feedback that is wrong:** a timing gauge that does not match the pitch, a distance that is not the true distance, two read-outs that disagree.
- **Errors that feel made up** ("pulled him off the bag", a bad throw that is not animated). Only errors he can see happen.
- **The same thing every time:** only fastballs, the same ball path, the same camera, the same callout twice running. "I've seen everything" is the enemy.

## 5. Wasting his time

- **Waiting.** Dead air between pitches, a scene he cannot skip, a skip that takes more than one tap, a skip that glitches or leaves things on screen.
- **Freezes and hitches,** above all during a pitch, a swing or an event input.
- **Loading he can feel:** an empty batter's box, a stand-in body, a card with no photo.
- **A rumble or sound that keeps going after he skipped.**
- **Silence where the park should be alive** (the crowd going quiet during an event).

## 6. Things that feel cheap

- **A soft little tick where a ball off the barrel should thump.** Firm contact is felt, and lasts.
- **The ball changing size or look between views.**
- **Stale things left on screen:** yesterday's runner back on second, the last hitter's card, flames from the last play, a strike zone floating after contact.
- **Wording that is not ballplayer talk,** or that mocks the player ("YOU GOT WHOOPED").
- **Hazard stripes, placeholder shapes and debug text** in what he is asked to judge.

## 6b. Anything that could earn the "AI slop" tag (owner, 29 Nov: a standing rule, big things and small)

His words: "We have to remember the general public's sentiment towards AI is neutral to slightly negative and we DESPERATELY need to avoid the 'AI slop' tag on anything we do whether it's big or small. That's why the game needs to have soul, flair and look sick so people genuinely don't care we created it with AI."

- **Generic or mismatched art.** One art direction, held to: one palette, one way of drawing shapes, one lighting mood, one lettering family. A model, texture or picture straight out of a generator is a starting block, never a finished asset; it is redone until it belongs with the rest.
- **Tell-tale flaws.** Garbled or nonsense lettering on a sign, a warped logo, melted or uneven detail, hands with the wrong fingers, textures that do not line up, visible seams. Checked up close and from every camera that will see it. One garbled sign on a far wall is enough to earn the tag.
- **Quantity over finish.** Fewer things, each finished. Never a pile of recolors or near-copies to pad a list.
- **No point of view.** The calls, names, jokes and bits are the owner's, in ballplayer's words. Never filler text, never invented lore, never a generic line where one of his would go.
- **Janky motion and cheap sound** (sections 3 and 6): clipping, sliding feet, snapping poses, stock-library sound.
- **Anything a player could screenshot and mock.** Before a section is called done, look for the one frame that would be posted with a laugh, and fix it.

The full note, with what to do about it, is in `COSMETICS.md` ("The quality bar").

## 7. How he wants to be worked with

- **Do not make him repeat himself.** If he said it once, it is a rule.
- **Do not make him playtest small pieces.** Check it yourself first; show him finished sections.
- **Short, honest reports:** what was checked and how, what was not. Never "done" for something nobody watched.
- **Do not guess his taste twice.** If a look is his call, show him two or three stills and let him pick.
- **Do not invent** rules, players, achievements or numbers. Ask, or build what the prototype has.

When something new comes up, the web session adds it here.
