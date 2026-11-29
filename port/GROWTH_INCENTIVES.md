# Incentives for linking email and following social accounts (design; nothing here is built yet)

The owner asked for both (29 Nov). Both are common and worth having. Each has a catch that has to be settled before it is built. Not legal advice: a lawyer looks at this with the privacy policy before launch (`port/SECURITY_AND_LAUNCH.md`).

## Linking an email

**What the player gets:** the real benefit (progress saved and carried across devices, once accounts and a server exist) plus a one-time thank-you gift: a card pack, a celebration, or earned coin. Never paid currency, never a gameplay advantage that cannot be earned by playing.

**The catch:**
- The launch rule today is **collect nothing**, partly because children will play. An email address is personal data. Collecting it brings: a privacy policy and store privacy labels that say so; account deletion inside the app; data-protection rules (GDPR, CCPA); and stricter rules for children under 13.
- Accounts need a server, which does not exist yet. If the game offers its own sign-in, Apple generally expects Sign in with Apple to be offered as well; Sign in with Apple and Game Center can give a saved account without the game ever holding an email.
- An email asked for only to send marketing is a different promise from an email used to save progress: say which, and ask separately.

**Recommendation:** optional, never needed to play; framed as "save your progress" with the gift as a thank-you; marketing email a separate, unticked choice; built with accounts in a later update, not at launch; the age question (who is under 13 and what they are shown) decided first.

## Following social accounts

**What the player gets:** a small one-time gift per account, or better, codes posted on the accounts that are redeemed in the game.

**The catch:**
- The game cannot check that someone followed. "Follow to get X" becomes "tap the link to get X", which rewards nothing real.
- Apple's review rules restrict rewarding players for certain outside actions (rating or reviewing the app is the clear one). Whether "follow us" falls under the current wording must be checked before building; do not assume.
- Links out to social platforms from a game children play need care (age gates on those platforms, and a parental gate in the app if the game is rated for children).

**Recommendation:** **redeem codes** posted on the social accounts (a code of the week, a code at a milestone) rather than "follow to get X": it rewards people who really follow, needs nothing from the player, and avoids the verification and review problems. Plus plain, unrewarded links to the accounts in the settings and credits.

## Fits with what is already designed

- Daily rewards (`port/DAILY_REWARDS.md`) and the rating prompt (`port/NOTIFICATIONS.md`): the rating prompt must stay unrewarded.
- Earned coin, card packs, celebrations and trophies (`port/ROSTER_DRAFT.md`) are the gifts to draw on. No loot boxes and no paid currency (launch rule).

## Open questions for the owner

1. Is the launch version still "collect nothing", with email linking arriving with accounts in a later update? (Recommended.)
2. Which social accounts, and who runs them?
3. What is the game's age rating to be, since it decides how much of this can be shown to whom?
