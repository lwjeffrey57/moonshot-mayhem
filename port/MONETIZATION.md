# Making money: the launch plan (owner, 5 Dec)

The owner: free to play, marketed as free to play, and ready to make money on day one ("if we go viral, I'm already set up"). Ruled 5 Dec: "MVP Pass works, all four at launch". This sheet is the launch build's rules.

## The one rule over all of it

**Money buys looks, convenience and no ads. Never power.** Rain checks, TRAIN points, cards, ratings, Juice and anything that helps win can never be bought (his rules: fair, no paying to win). Every item below is checked against this.

## The four pieces

1. **Optional (rewarded) ads.** After a game the player may choose to watch a short ad for a reward: double the game's XP, or bonus coins for the store. Never forced, never mid-play.
2. **Ads between games**, alternating with the optional offer (the owner's idea): one break offers the optional ad, the next break shows an ad between games, and so on. Guardrails:
   - None in a new player's first day (optional ads only that day).
   - If the player took the optional ad, the next forced one is skipped.
   - Only at natural breaks: after a full game, a Derby round, a Batting Practice session ending, a campaign run ending, or between campaign clubs. Never between campaign stops, never during play, never over the first-time experience.
   - At most one forced ad every 8 to 10 minutes of play.
   - Spacing, cap and alternation are remote settings, so they can be tuned without an app update.
3. **The MVP Pass** (membership, like Duolingo's): about $4.99 a month or $29.99 a year. No forced ads; optional-ad rewards given without watching; one free cosmetic every month; a gold MVP badge on the player card. No power.
4. **The cosmetic store.** Bat skins (the gem bats), home run trails, fireworks colors, celebrations, uniforms. Straight prices in dollars, no premium currency at launch. Coins earned in play (and from optional ads) buy some items too, so a free player can earn looks by playing.

## What Apple requires (check each on Apple's own pages before building)

- Purchases through Apple's in-app purchases. (US apps may also link to a web checkout since a 2025 court ruling; the rules keep moving, so launch with Apple's purchases only.)
- A **Restore Purchases** button (settings and the store).
- The "allow tracking?" prompt before ads use tracking, and the privacy labels filled in honestly.
- The Pass's price, length and renewal shown plainly before purchase, with a way to cancel through Apple.
- Kids play this game: do not list it in Apple's Kids category (it bars most outside ads); pick the age rating with care, and the ad network set to family-safe ads only.

## What only the owner can do

- The paid Apple developer account (D38). Nothing here works without it.
- In App Store Connect: the paid apps agreement, bank account and tax forms; enroll in the **App Store Small Business Program** (Apple's fee 15% instead of 30%).
- An ad network account (for example Google AdMob or Unity LevelPlay), and a simple website for the privacy policy and the ad network's required file.

## What Unity builds for launch

The ad network wired in with the rules above; the tracking prompt; Apple purchases for the Pass and the store items; Restore Purchases; the store screen; the MVP Pass screen; coins earned in play; the remote settings for ad spacing. Purchases are saved with the player's save and restorable through Apple (accounts come after launch).
