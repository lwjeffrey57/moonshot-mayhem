# Money guide: making it and spending it (written for the owner, 5 Dec)

Plain-words guide to how Moonshot Mayhem makes money and what it costs. Every dollar figure is a ballpark from general knowledge, not a promise: check current prices and terms on each company's own site before paying for anything. The launch rules themselves are in `port/MONETIZATION.md`.

## Part 1: How the game makes money

Free to play, four pieces at launch (ruled 5 Dec):
1. **Optional ads**: the player chooses to watch for a reward (double XP or coins).
2. **Ads between games**, alternating with the optional offer, with guardrails (none on day one, never mid-play, at most one every 8 to 10 minutes).
3. **The MVP Pass**: about $4.99 a month or $29.99 a year. No forced ads, perks, a gold badge.
4. **The cosmetic store**: bat skins, trails, fireworks, celebrations, uniforms.
The rule over all of it: **money buys looks, convenience and no ads, never power.**

## Part 2: How ads work

- You join an **ad network**. Advertisers bid to show their ad each time a player watches one; you get paid per view. A "mediation" network runs that auction across many ad companies at once, so you get the best price.
- Common picks for a Unity game: **Unity LevelPlay**, **AppLovin MAX**, **Google AdMob**. All free to join.
- Unity wires the network's code into the game (a few days of work). During development the game shows **test ads**. **Never click your own real ads**: networks ban accounts for it.
- Some networks review the app once it is live in the store; full ad fill can take a few days.

### What you need for ads
- The Apple developer account, with the app live in the store.
- The ad network account: name, address, tax form (W-9 in the US), bank account.
- A simple website with the privacy policy and the network's small required text file (`app-ads.txt`). Claude drafts both.

### When the money comes
- Ad networks pay **monthly**, usually about 3 to 8 weeks after the month ends, once you pass a minimum (often $100).
- Apple pays for the MVP Pass and store items on its own monthly schedule, also weeks after the month ends.
- **A 15 January launch means the first real payout lands around late February or March.** Plan cash for that gap.

### How much ads pay (ballpark, US players)
- Priced per thousand views ("eCPM").
- Optional (rewarded) ads: about **$10 to $30 per thousand**.
- Between-game ads: about **$5 to $15 per thousand**.
- Other countries pay less. **January is the slowest month** for ad prices, right after the holidays. Family-safe ads (kids play this game) pay somewhat less.

### Rough math

| Players a day | Ads each a day | Views a day | At about $10 per thousand | A month |
|---|---|---|---|---|
| 1,000 | 4 | 4,000 | about $40 a day | about $1,200 |
| 10,000 | 4 | 40,000 | about $400 a day | about $12,000 |
| 100,000 | 4 | 400,000 | about $4,000 a day | about $120,000 |

**Conservative version (14 Dec, owner asked; Small Business Program, tighter ad rules: every 3rd finished game at most, never after a loss, none early):** at 10,000 players a day, 1.5 to 2.5 ad views each a day at about $6 to $10 per thousand = about $2,700 to $7,500 a month from ads, plus about $1,300 to $3,800 from the MVP Pass (1-3% of ~30,000 monthly players, $4.99, 15% cut). Total about $4,000 to $11,000 a month, middle guess ~$6,500 (~$75,000 a year) before cosmetics. Scales roughly with players. The real ads-per-player count comes from the owner's own playtest (below).

**Owner playtest of ad frequency (owner, 14 Dec):** when the placeholder ads ship, he plays normally to see how many ads a player really sees. The placeholder build must show a small test-only counter (ads seen this session / today, and games played) so he can read the number instead of counting, and it stays out of release builds.

### The MVP Pass and the store
- Usually **1 to 3 in every 100 players** pay for a membership. 30,000 players a month with 1% subscribing at $4.99 is about $1,500 a month after Apple's cut.
- **Apple's cut: 30%, or 15% in the App Store Small Business Program** (for developers under $1 million a year). Enroll as soon as the account exists.
- Cosmetics add on top; a small share of players buys most of them.

**The big picture:** ads earn from every player, the Pass and store from the biggest fans. If the game goes viral, ad money grows with it automatically, which is why it is ready on day one.

## Part 3: Servers: not needed on day one

What needs servers, and what doesn't, for the launch build:
- **Ads and purchases:** run on the ad network's and Apple's servers. Free to you.
- **Saves:** stored on the phone (iCloud backup can come later). No server.
- **The daily challenge:** the same challenge for everyone can be worked out on the phone from the date. No server.
- **Ad spacing settings, crash reports, basic player stats:** free tiers of Unity Gaming Services or Google Firebase cover a launch easily.
- **Accounts, usernames, online leaderboards, friends:** these need servers, and they are **after launch** (ruled 5 Dec).

So: **no server bill at launch.** When online features come later, the usual services have free tiers and then charge small amounts that grow with players (pennies per thousand players for simple leaderboards and saves). By then the game is earning, and those costs grow slower than ad money does.

## Part 4: What it costs you (ballparks; check current prices)

### Before launch
| Item | Cost | Needed? |
|---|---|---|
| Apple developer account | $99 a year | Yes |
| Claude, Tripo, Rokoko (what you use now) | your current plans | Yes, through launch |
| ElevenLabs (remaking sounds) | about $5 to $22 a month, one or two months, on a plan that allows commercial use | Only for sounds we remake |
| Licensed sound packs | $0 to about $100 | Maybe |
| Domain name for the website | about $12 to $20 a year | Yes (privacy policy, ads file) |
| Website hosting | free (for example GitHub Pages) | Yes |
| Unity | free (Unity Personal) under a revenue limit; check Unity's current terms | Yes |
| Ad network, Firebase or Unity Gaming Services | free to join | Yes |

**Rough total beyond what you already pay: about $150 to $300 to launch.**

### Later, when it makes sense
| Item | Cost | When |
|---|---|---|
| A company (LLC) | about $50 to $500 to form, depending on the state, plus yearly fees | If you move the app off your own name |
| D-U-N-S number | free | With the company account |
| Trademark filing | a few hundred dollars per category at the US trademark office | Once the name proves itself |
| A lawyer | varies | Once the game is earning |
| Paid marketing | your choice | After launch, if organic clips aren't enough |
| Servers for online features | small, grows with players | With accounts and leaderboards |

### Taxes
Ad and store money is income. The ad network and Apple ask for your tax info and report what they pay you. Set aside a share of every payout for taxes; a tax preparer can tell you how much.
