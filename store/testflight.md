# From approved account to friends playing on 1 January

**The short version:** the usual public test link needs Apple's review first, and that may not come back by 1 January. Invite the 5 to 10 friends as **internal testers** instead. Apple lists no review for them.

## The latest day the account can be approved

These are my working-back estimates. Apple promises none of them.

| Date to hold | Safe | Last chance | Why |
|---|---|---|---|
| **Fri 1 Jan**, friends as internal testers | Mon 28 Dec | **Wed 30 Dec** | One day to set up and upload, one for friends to accept |
| **Fri 1 Jan**, public test link | Today | **Mon 28 Dec**, only at Apple's usual speed | First build needs Apple's review. Build in by Tue 29 Dec at 48 hours. Recent forum reports of 6 to 12 days would miss it |
| **Tue 5 Jan**, sent to Apple | Wed 30 Dec | **Sat 2 Jan** | Agreement, tax, bank, the Pass, leaderboards, privacy answers and stills all go in first |
| **Fri 15 Jan**, live | Wed 30 Dec | **Sat 2 Jan** | Follows from 5 January, and only if the review is quick (below) |

So: **enroll today or tomorrow.** Christmas is Friday, and a snag needs a person at Apple to fix it.

## Review time is a real risk to 15 January

- Apple says it reviews at least 50% of submissions within 24 hours and 90% within 48. At that speed, 5 January leaves room for one rejection and a second try.
- Developers on Apple's forum report waits of about two weeks or more this month. That is hearsay, not Apple's number. A 16-day wait from 5 January ends on 21 January, **after launch day**.
- **For the master to weigh:** send a finished, honest 1.0 by Wed 30 December with manual release, then send the testers' fixes as an update. That covers even a 16-day wait. It needs a build with nothing unfinished in it, so it may not be possible.
- I found no holiday closing dates from Apple. **[NOT CONFIRMED]** whether review slows this week.

## The steps

**Owner, day 1 (about an hour)**
1. Account approved. Sign in to App Store Connect and do the agreement, tax and bank steps in `apple_account.md`.
2. Under Users and Access, let the Foreman's Mac sign builds. The master says exactly what to click.

**Foreman, day 1**
3. Switch the project from the free team to the paid one. Settle the bundle ID first: **it can never change after the first upload.**
4. Create the app record. This also shows whether the name "Moonshot Mayhem" is free on the store.
5. Turn on Game Center for the app if leaderboards are in.
6. Build with Xcode 26 or later (Apple has required it since April), upload, answer the encryption question.

**Owner and Foreman, day 2**
7. TestFlight tab: fill in the test notes and a feedback email.
8. Users and Access: add each friend by name and email, role **Marketing**, access to this app only. A personal account can add up to 50. The invitation dies after 3 days.
9. TestFlight, Internal Testing: make a group, add the friends, add the build.
10. Each friend accepts the email, installs the free TestFlight app and plays. A build lasts 90 days.

**Same day, in the background**
11. Make an external group and send the same build to Apple's review. When it clears, everyone else gets a public link (up to 10,000 people).

## Know before you invite

- Internal testers get a sign-in to your App Store Connect. The Marketing role can see and edit parts of the store page. Friends you trust only; remove them once the public link works.
- Moving off free signing may install as a new app and lose the save on your phone. **UNKNOWN: the Foreman should test it first.**
- If the account isn't approved by 30 December: friends play on your phone, or on the web build, and 1 January slips by the days we lost.

## Apple's pages

[TestFlight overview](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview/), [internal testers](https://developer.apple.com/help/app-store-connect/test-a-beta-version/add-internal-testers/), [external testers](https://developer.apple.com/help/app-store-connect/test-a-beta-version/invite-external-testers/), [adding users](https://developer.apple.com/help/app-store-connect/manage-your-team/add-and-edit-users/), [review times](https://developer.apple.com/distribute/app-review/), [current build requirements](https://developer.apple.com/support/upcoming-requirements/)
