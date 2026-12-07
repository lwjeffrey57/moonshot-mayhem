# The MVP Pass and the cosmetic store: proposal (D97, 7 Dec)

Owner, 7 Dec: "start the money work". Built on port/MONETIZATION.md (his 5 Dec rules). **The rule over everything: money buys looks, convenience and no ads. Never power.** Every number below is a starting guess for him to mark up.

## The MVP Pass
- **$4.99 a month or $29.99 a year** (the year saves 50%). A **7-day free trial** on the yearly plan only (Apple's intro offer; it's the plan most people should pick).
- **What it gives:**
  1. No ads between games.
  2. Optional-ad rewards without watching (double XP, bonus coins: tap and get it).
  3. **One MVP-only cosmetic every month,** kept forever even if the pass ends (a bat skin one month, a trail the next).
  4. **+50% coins** from every game (convenience: coins only buy looks).
  5. **A gold MVP badge** on the player card and the name plate.
- **Never:** ratings, Juice, cards, training, rocks, rain checks, Rally Caps, streak freezes. Nothing that helps win.
- Shown plainly before buying: price, length, renewal, how to cancel through Apple. Restore Purchases in the store and settings.

## Coins (earned by playing)
- About **50 to 100 coins a game** (more for a win, a Daily, a League stop), plus optional-ad bonus coins.
- A common cosmetic costs about **1,500 coins** (roughly 20 games), a rare one about 4,000. So a free player earns a new look every week or two of normal play.
- Every store item can be earned with coins **except** the monthly MVP items and 3 "showcase" items per season (dollars only). That keeps it fair and still gives a reason to pay.

## The launch store (about 24 items)
| Kind | Items (names are placeholders) | Dollars | Coins |
|---|---|---|---|
| **Bat skins** (8) | Moonrock, Ruby, Sapphire, Emerald, Obsidian, Solar Gold, Neon Grid, Comet Tail | $2.99 | 4,000 |
| **Bat fire colors** (4) for the Juice/Overdrive flame and swing swoosh (review 400) | Solar White, Nebula Purple, Toxic Green, Ice Blue (Juice's orange and Overdrive's blue stay free) | $1.99 | 2,500 |
| **Homer trails** (4) | Comet, Stardust, Plasma, Rainbow Wake | $1.99 | 2,500 |
| **Fireworks colors** (3) | Club colors, Gold Rush, Aurora | $0.99 | 1,500 |
| **Celebrations** (3) | three bat flips / plate cellys from the existing set | $1.99 | 2,500 |
| ~~Uniforms~~ | OUT for now (owner, 7 Dec: "haven't decided if we can even properly draw uniforms onto players yet"); the Krakens Moon Night art is parked | | |
| **Bundles** | Starter Pack (a bat, a trail, 1,000 coins) $4.99; Season Pack (3 items) $9.99 | | |

Cheap to build: bat skins and uniforms are material and color swaps; fire colors and trails reuse the new bat-fire / trail system; celebrations reuse animations we have. All mocked in Canva first (original designs only), then built live in code.

## Free rewards that overlap (keep the store from feeling greedy)
- Rookie Contract 5 gives a bat skin (review 331).
- Streak day 7 gift (D98) can be a cosmetic.
- League first clears (if tiers come back, D-tiers) can give cosmetics.

## Ads (needs his ad network account)
As MONETIZATION.md: optional rewarded ads after a game; forced ads only between games, alternating with the optional offer, none on day one, at most one every 8 to 10 minutes, all remote-tunable. Family-safe ads only.

## What only the owner can do
- **D38: the paid Apple account.** Then in App Store Connect: the paid apps agreement, bank and tax forms, the Small Business Program (15% fee instead of 30%), and the products themselves (the lane will hand him the exact list).
- An ad network account (AdMob or Unity LevelPlay) and a simple privacy-policy page.

## Build plan (MONEY lane, patches for the Foreman; ~60 editor hours)
1. Purchases core: Unity IAP with the fake store / an Xcode StoreKit test file, so it works without the real account; Restore Purchases; purchases saved with the player's save.
2. Coins: earning per game, the wallet, the +50% for MVP.
3. The store screen and the MVP Pass screen, built to our mockup family.
4. Cosmetics equip: a LOCKER screen to pick bat skin, fire color, trail, fireworks, celly, uniform; shown in game.
5. The first 6 cosmetics end to end (one of each kind), then the rest.
6. Ads last (needs his account).
