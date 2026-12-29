# GRIZZLY

I built GRIZZLY to keep my workouts and meals in one place on my phone. I can log sets in the gym without a connection, track what I ate and compare two months without moving everything into a spreadsheet. The interface is in Polish.

## Getting started

Open **Dziś** and expand the plan above the progress rings. Set your own targets, edit workouts A and B and pick a rest time. The starting values are examples. Finish a session to switch to the next workout.

**Dieta** has a meal planner, a shopping list and a barcode lookup. Photos are processed on the device. Looking up a barcode sends the number to [Open Food Facts](https://world.openfoodfacts.org/) (ODbL). Check the result against the label before saving.

**Postępy** shows your history and lets you export a JSON backup or prepare a report to paste into ChatGPT. Review the report before sharing it.

If a workout runs past midnight, the unfinished sets appear on the home screen. Save them to history under the original date.

## How I use the coach

The next set is calculated locally from the last two sessions. I can copy a target into the form, but I still enter the actual reps in reserve before saving. Weight increases are off by default. I set the smallest available increment for an exercise under **Historia i progresja**. The app only suggests it after two comparable sessions and caps the step at 5%. These are app settings, not a medical assessment.

The meal picker ranks whole recipes using the remaining calories and protein, planned portions and missing ingredients. I can hide recipes and enter my own prices per kg. The weekly estimate covers missing quantities, not whole packs. Missing prices are flagged.

## Planning a week

I usually plan next week on Sunday. In **Dieta** I pin the meals I want to keep, fill the remaining days and check the shopping list against what I already have. Logging a planned meal lets me choose whether to deduct the ingredients. If I change my mind, undo restores the portion and any stock I used.

The calendar alternates A and B with a day off between workouts. The ICS file is a snapshot of the remaining workouts for the selected week. It won't update if I change the plan. **Postępy → Pliki** exports daily measurements and sets as separate CSV files. I use JSON to move the complete journal.

## Where the data lives

The device journal is visible to anyone using that browser profile. Signing in opens a separate local journal for that Supabase account. Reloading returns to the device journal. Always check the name at the top before entering data.

- Export a backup before updating or switching addresses. A preview URL has its own storage.
- If you already have a cloud backup, sign in and choose **Pobierz** before editing on another device. Use **Wyślij** to upload changes. Sync is manual and replaces a whole journal.
- To move local entries to an account, export them first, sign in and restore the file. Back up the destination journal first. Imports replace existing entries. Check the counts before confirming. To undo the last import or cloud download, open **Postępy** and choose **Odzyskaj poprzedni dziennik**. Each profile keeps one previous copy on this device.
- Local data and JSON exports are unencrypted. Keep backups private and use separate browser profiles on shared devices.

## Running locally

From the repository root, run `python -m http.server 8080 --bind 127.0.0.1 --directory GRIZZLY-07` and open http://127.0.0.1:8080. The optional coach does not accept requests from localhost.

Run `npm test` with Node 24. The tests use mock cloud services and need no extra dependencies. For the mobile tests, install Playwright 1.56.1, run `npx playwright install chromium webkit` and then `node mobile-test.cjs`. The tests use an isolated browser context with sample data.

## Deployment

Deploy only the contents of `GRIZZLY-07` to Netlify. Keep the main URL stable. When changing the offline cache, update `sw.js`, the test copy in `sw07.js` and the version check in `aktualizacja.html`. On recent versions, open that page on the same origin to check for updates. Version 0.4 may intercept the Netlify login callback. Export your journal before moving to a fresh browser profile or deployment URL. Clearing site data can erase local entries.

The Supabase schema lives in `setup07.sql`. The public configuration in `app.js` points to the existing project. Deploy `grizzly-coach.ts` separately. Keep `GRIZZLY_USER_ID` and `OPENAI_API_KEY` in Supabase secrets. The optional owner-only coach sends a question and a training summary to OpenAI through Supabase and can incur API charges.

## Still on my test list

- Check backup isolation with two real test accounts and verify that the second account cannot use the paid coach.
- Check offline launch, updates and the active journal on a physical iPhone.
- Compare three barcode scans against the packaging and try an unknown product.
