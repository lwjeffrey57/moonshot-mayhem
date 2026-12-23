# Store page draft (English)

Limits are from Apple's [app information](https://developer.apple.com/help/app-store-connect/reference/app-information/app-information/) and [version information](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information/) pages. The page stays plain and clear; the "bro" voice is for social only (`LAUNCH_TIMELINE.md`, Social voice).

**Basis:** the launch list ruled on 5 December and the repo's notes. Nobody has checked this copy against the 5 January build; the CHECK list at the bottom comes first.

## Name (15 of 30)

Moonshot Mayhem

The trademark question is still open: `port/TRADEMARK_CHECK.md` found another baseball game with a mode of the same name and asks for a lawyer's look.

## Subtitle, pick one (30 max)

| | Subtitle | Count |
|---|---|---|
| A, recommended | Arcade baseball on the Moon | 27 |
| B | 3-inning baseball on the Moon | 29 |
| C | Big swings. Low gravity. | 24 |

A says what it is in five words and carries three words people search for. B adds how short a game is. C has the most swagger but never says baseball.

## Promo text (161 of 170, can change any time without a review)

> Step in, dig in, and see how far a baseball flies on the Moon. Quick 3-inning games, a Home Run Challenge, a new Daily Challenge every day, and the Lunar League.

## Description (1,220 of 4,000)

```
Baseball on the Moon. Less gravity. Much bigger home runs.

Moonshot Mayhem is loud, fast arcade baseball for your iPhone. Games are three innings. You hit, you pitch, you run the bases, and when you square one up, you get to watch it go.

HIT
Read the pitch, pick your spot, time your swing. Every homer gets its distance, and the big ones get a show. Fill your Juice, set off Overdrive, and the ball leaves in blue fire.

PITCH
Work the corners, change speeds, and make them chase. Leave one over the middle and you'll hear about it.

GET INTO IT
Beat out a grounder. Break up a double play. Plunk the wrong guy and he may come out to the mound to discuss it.

WAYS TO PLAY
- Play Ball: a full three-inning game against the computer
- Lunar League: take your club through the other four, with a boss game at the end of each
- Home Run Challenge: nothing but swings and distance
- Daily Challenge: one new situation every day, with a streak to keep alive
- Batting Practice: no outs, no score, just hacks

MAKE IT YOURS
Earn bats, ball trails and celebrations by playing. They change how you look, never how well you hit.

Free to play, with ads and optional purchases. Nothing you can buy makes you better at baseball.
```

**Add only if the MVP Pass is in the build** (Apple wants both links in the store text when there is a subscription):

```
MVP PASS
An optional membership that takes away the ads between games. It renews automatically until you cancel in your Apple Account settings.
Terms of Use: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
Privacy Policy: [PRIVACY PAGE ADDRESS]
```

## Keywords (98 of 100 bytes)

```
homer,batting,pitching,slugger,derby,bat,strikeout,space,lunar,sports,league,inning,swing,fastball
```

Apple already searches the name, so its words aren't repeated. With subtitle B or C, swap `fastball` for `arcade`. No team, league, player or other game's name, ever: Apple bars it and so do we.

## The rest

| Field | Draft |
|---|---|
| Category | Games. Subcategories: Sports, Action |
| Second category | None. Apple's "Sports" category is for real-world sports apps |
| Price | Free |
| Copyright | 2027 [LEGAL NAME, owner types it in] |
| Support page | [ADDRESS NEEDED] must be live, with a real way to reach you |
| Privacy page | [ADDRESS NEEDED] must be live (`rating_privacy.md`) |
| Release | Manual, so it goes live on 15 January and not the minute Apple approves it |
| What's New | Not asked for on a first version |

## CHECK before it goes in

- The 5 January build has all five modes in the description, and the "Home Run Challenge" name is what the screen says.
- Five clubs exist and four of them are the League's opponents.
- Leaderboards are left out because they still ran on made-up boards at last report. Add a line if Game Center is live.
- "Coming soon" leagues are left out. Apple rejects unfinished content, and D62 (showing locked leagues) is still open.
- "Ads and optional purchases" matches the build. If either is out on 5 January, cut it.
- "Nothing you can buy makes you better": one idea on file gives Pass holders a free League continue after a loss. If that ships, the line isn't quite true and has to change.
- Not claimed: works offline, iPad, controller, satellite and saucer homers. I found no proof of the first three, and the last two were off in release builds on 16 December.
