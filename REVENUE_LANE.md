# REVENUE 1 lane brief (MASTER 11, 17 Dec)

Owner, 17 Dec: "revenue is NOT SMALL or an afterthought. it's EXTREMELY important that this thing makes money. we need to have a superior product and make it clear that's what we went for instead of just a cash grab, especially since our marketing is clipping gameplay on social media."
Owner, 16 Dec: "i trust claude more than astra for things that will impact my finances." CLAUDE ONLY. Astra never touches money code.

**Scope 17 Dec (owner): gameplay/loop/presentation first, then a HARD pivot to money + marketing. Until the master calls the pivot: job 1 (audit) only.**

## The model (ruled 5 Dec, MONEY_GUIDE.md)
1. Optional rewarded ads (double XP/coins, League continue, free shop pick).
2. Interstitials only on FINAL -> Home / RUN IT BACK, never mid-play, none on day one, at most one per 8-10 min (AdPacing).
3. MVP Pass ~$4.99/mo, $29.99/yr: no forced ads, perks, gold badge.
4. Cosmetic store (bats, trails, fireworks, celebrations, uniforms, FIELDS: Domed/backstop/OF wall, R202).
Rule over all: money buys looks, convenience and no ads, NEVER power. Nothing that feels like a cash grab: no pop-ups mid-game, no paywalls on fun, no fake timers.

## What already exists in moonshot-unity (start here, read first)
- `Assets/Game/Core/Ads/AdSlot.cs`: IAdSlot interface, NoAdSlot / FakeAdSlot, AdPacing, placements (final_double, final_exit, league_continue).
- `Assets/Game/Core/Money/`: Store.cs (IStore, Unity IAP door, Restore, PassChecked), Catalog.cs, Entitlements.cs, ShopPage.cs; `Core/Game/PassPage.cs`.
- Tests: AdSlotTests, OnlinePagesTests.

## Jobs, in order (each one: spec read-back to master, build off the editor, editor slot only through FOREMAN 17's "free", proof, master review, Foreman lands)
1. **Audit + gap list (today, off editor, no code):** what's built vs. what launch needs for each of the 4 pieces; every place money touches the player (screens, moments); anything that reads as a cash grab. Post to `Handover/patches/revenue1_status.md`.
2. **Ad network pick + wiring plan:** Unity LevelPlay vs AppLovin MAX vs AdMob for this game (fill, eCPM for US casual sports, Unity 6 support, privacy/ATT, kids-safety settings). Recommend one; the owner rules. Then wire the real SDK behind IAdSlot in TEST MODE only (test ads, never real), plus an impressions/rewards counter for our own numbers.
3. **MVP Pass + store purchase flow in Apple SANDBOX:** product ids, Unity IAP, buy/restore/pass check, receipts, what the Pass removes/grants, the Pass page and shop look (Canva mock first per CLAUDE.md, built in code).
4. **Paperwork Claude drafts for the owner:** privacy policy + app-ads.txt + the tiny site that hosts them; App Store privacy labels; ATT prompt wording; Small Business Program steps; ad-network account checklist (W-9, bank). Into the owner's to-do doc.
5. **Fair-play review:** walk every money moment against "superior product, not a cash grab"; numbers for the 19 Dec review (how often an ad can show per session, rewarded value).

## Gate
D38 (Apple developer account) gates sandbox purchases, TestFlight, real ads. Everything above that doesn't need the account goes now; flag each blocked step with "needs D38".

## Never
No API keys/secrets in files or commits (keys go in the Mac's environment only, owner enters them). Never click real ads. Never ship real ads before the owner says so. No change to gameplay power from money.
