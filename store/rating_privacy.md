# Age rating, App Privacy and the privacy policy (drafts)

Not legal advice. Sources: this repo's notes and Apple's and Google's pages. The Unity code isn't visible from here, so facts I couldn't find say **UNKNOWN**. Nothing here is guessed or submitted.

## Fix these first

1. **The two privacy plans disagree.** D124 says the label stays "Data Not Collected". D126 adds Google's AdMob ads. Google says its ad kit may collect device, ad, usage and rough location data, so with those ads the label **can't** say that. Pick the row in "App Privacy" that matches the real build.
2. **Ads can show before we know a player's age.** The birth-year question only comes up when someone first types a name or shares. Until it is answered, treat the player like a child: no personalized ads and no tracking prompt. Or ask before the first ad.
3. **Google changed its child setting.** The old "child-directed" and "under age of consent" switches are replaced by one age setting (child, teen, unspecified). Whoever wires the ads should use the new one.

## Age rating: draft answers

Apple works the rating out from the answers. These should come out at **13+**, because of frequent contests. If Apple comes out lower, choose "Override to Higher Age Rating" and pick 13+, to match the ruling of 9 December. Do **not** tick Made for Kids.

| Question | Draft | From |
|---|---|---|
| Parental controls | No | None found |
| Age assurance | **UNKNOWN** | Is the birth-year question in the build? Does it count, given that it only asks? |
| Unrestricted web access | No | No browser in the plans |
| User-generated content, social media, chat | No | Only a short filtered name; no chat or posts |
| Shared location, dating | No | None. Both are new questions, required on every app by 12 January |
| Advertising | Yes, if ads are in the build | `MONEY_GUIDE.md`, D126 |
| Profanity or crude humor | Infrequent | Taunts and celebrations. The one crude gesture was removed on 6 December |
| Horror or fear | None | Cartoon aliens, nothing scary found |
| Alcohol, tobacco, drugs | None, **CHECK** | None found; someone should look over the signs and stands |
| Medical, wellness, sexual content | None | None found |
| Cartoon or fantasy violence | Infrequent | Hit-by-pitch brawls: punches, cartoon bodies, now and then |
| Realistic violence | None, **CHECK** | Apple's example is a bloody nose from a punch. Confirm no blood |
| Guns or other weapons | None, **CHECK** | Bats are sports gear. Fighter jets fly over; confirm nothing fires at anyone |
| Gambling, simulated gambling | No, **CHECK** | ON THE LINE risks a rally cap on a skill moment, not on luck, and pays no money. The name sounds like a bet, so expect a question |
| Contests | Frequent | Daily and weekly challenges, plus leaderboards if they are in |
| Loot boxes | No | D137: no paid random rewards |

If simulated gambling ever became "yes", Australia would rate the game R 18+.

## App Privacy: draft answers

Apple's rule: data "collected" means it leaves the phone and is kept. Saves, settings, birth year and a name that stay on the phone don't count. We answer for every kit inside the app too.

**If the 5 January build has no ads and sends nothing:** "No, we do not collect data from this app."

**If it has AdMob:** "Yes", with these rows. Check them against the privacy report Xcode makes from the final build.

| Data | Used for | Tied to the player? | Used to track? |
|---|---|---|---|
| Device ID | Ads, analytics | Yes | Yes, if personalized ads are on and the player says yes |
| Advertising data (ads seen) | Ads, analytics | Yes | Same |
| Product interaction (taps, video views) | Ads, analytics | Yes | Same |
| Coarse location (from the internet address) | Ads | Yes | Same |
| Performance data | Ads, analytics | Yes | Same |
| Crash data | Ads kit fixes, ads, analytics | No (Google calls it "non-user related") | No |

The "tied" and "track" columns are the cautious reading of Google's page, not Google's own answers. If every player gets non-personalized ads at launch, the tracking prompt and most "track" answers may go away. That earns less per ad but is simpler to get right by 5 January.

- **Purchases:** Apple handles payment. If we keep nothing on a server, there is nothing to list.
- **Game Center:** we don't list what Apple itself collects.
- **UNKNOWN:** whether Unity's own analytics or crash reports are off, whether any settings file is fetched online, and whether reminders are local only.

## Privacy policy draft

It needs its own live web page before 5 January. Cut the bracketed parts that aren't true of the final build.

> **Moonshot Mayhem Privacy Policy**
> Effective [DATE]
>
> Moonshot Mayhem is made by [LEGAL NAME] ("we"). This page says what the game does with information about you.
>
> **What stays on your phone.** Your saved games, settings, player name and, if we ask, your birth year are kept on your phone. We don't receive them. Your own iPhone backup may include them.
>
> **What we don't do.** We don't ask for your email or real name to play, and there is no chat. We don't sell your information for money.
>
> **[Ads.** The game shows ads from Google AdMob. To show ads, limit repeats, measure them and fix problems, Google may collect your device's identifiers, your rough location worked out from your internet address, the ads you see and tap, and performance and crash information. Google explains how it uses and protects this at policies.google.com/technologies/partner-sites. We only work with ad partners who must protect your information at least as well as this policy does.**]**
>
> **[Personalized ads are your choice.** Your iPhone asks before any tracking. If you say no, you still get the whole game. You can change your mind in Settings, Privacy & Security, Tracking.**]**
>
> **[Purchases.** Apple handles all payments. We never see your card.**]**
>
> **[Game Center.** If you sign in, Apple runs the leaderboards, and other players can see your Game Center name and scores. Apple's privacy policy covers this.**]**
>
> **[Reminders.** If you allow them, reminders are set on your phone. You can turn them off in Settings.**]**
>
> **Children.** The game is rated 13+ and isn't made for children under 13. [If a player tells us they are under 13, we turn off personalized ads, don't ask to track, and only offer names from a safe list.] If you think a child has given us information, write to us and we will delete it.
>
> **Keeping and deleting.** We don't keep information about you on our own servers. Deleting the game removes what it saved on your phone. [For information held by Google, use your ad settings or write to us and we will help.] If you email us, we keep the message only as long as we need to answer it, and delete it if you ask.
>
> **Your rights.** Depending on where you live, you may have the right to see, fix or delete information about you, or to object to how it is used. Write to us.
>
> **Changes.** If this policy changes, we will post the new one here with a new date.
>
> **Contact.** [SUPPORT EMAIL: a new address for the game, not a personal one]

Have the lawyer read this in the same pass as the trademark question, above all the children and ads parts.

## Questions for the master or the Foreman

1. Is an ad kit in the build that goes to Apple on 5 January? Which one, and is the tracking prompt in?
2. Is the MVP Pass real Apple purchase code yet? It was a test store on 10 December. Any other store items?
3. Is Game Center in, with real boards?
4. Does a release build send anything over the internet: Unity analytics, crash reports, a settings file?
5. Are the name entry, birth-year question, share card and reminders built and in?
6. Any blood, alcohol, tobacco or real brands anywhere?
7. iPhone only, or iPad too? Upright only? Oldest iOS?

## Sources

[Apple's age ratings](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/), [setting a rating](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating/), [the two new questions](https://developer.apple.com/news/?id=yxkh08us), [App Privacy details](https://developer.apple.com/app-store/app-privacy-details/), [tracking](https://developer.apple.com/support/user-privacy-and-data-use/), [AdMob's data list](https://developers.google.com/admob/ios/privacy/data-disclosure), [AdMob's age setting](https://developers.google.com/admob/ios/targeting)
