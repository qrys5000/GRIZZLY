# Grizzly 0.28

Open the calendar, select this week or next week, and expand **Zaplanuj treningi i posiłki**. Mark busy days and fill both ends of any training window. Empty pairs allow untimed sessions. The preview skips expired or too-short slots and lists shopping and time estimates. Keep meals or select a planning mode. Review changes and use **Zastosuj propozycję** to save. Pinned dishes, logged meals and workouts are preserved. Re-exporting the calendar does not remove older events.

# Grizzly 0.27 preview

Sport is the default when no theme is saved. Under Profil i wygląd choose Jasny, Nocny or System independently. Dieta → Szczegóły makro i etykiety provides per-product labels and optional daily goals. The planner uses carbohydrate, fat and fibre goals. Sugar and salt are informational. Generic values are rough estimates. Missing values are not zero. Existing food logs keep their original values. Daily CSV omits incomplete nutrient totals. The local water log is independent of meals. Choose a menu mode before generating the week.

Run npm test and node theme27.cjs for the latest tests.

# Grizzly 0.26 local preview

The four primary pages stay available in the navigation. The central plus opens quick actions. The profile button opens appearance, account, import and recovery. Forest is the default. Start from the home banner for a focused workout. The training tab still includes the whole routine. Repeating a completed set copies its RIR too. Check it before saving. Exercise notes are in the journal and its backups, excluded from AI payloads.

Cloud upload is opt-in per local account. It sends full snapshots with revision checks while signed in and open. Local writes coalesce. A connection event, tab return or sign-in retries pending uploads. Review cloud status and use the manual comparison before switching devices. Downloads are manual. Restoring a journal disables automatic upload. There is no automatic conflict merge. A local restore point captures the previous journal before the first changed save each day, up to three days if storage allows. Keep private JSON exports separately.

Shortcuts files are semicolon-separated date, sleep HH:mm, steps, kg, resting pulse and km. Use ISO dates for the last 31 days. Missing values are skipped. Existing measurements stay intact. Exports warn about repeated calendar downloads. This is not a direct HealthKit integration.

Run npm test and use the installed Chrome with Playwright for node gym23.cjs and node ux.cjs. Run node mobile-test.cjs with Playwright browsers installed. The release was tested on Chrome with a simulated backend. Real accounts, physical iPhone, Apple Calendar and Watch still need verification.

# Grizzly 0.22 beta

Choose **Wolę ten wariant** during a swap and log a working set on two different days within 28 days. In **Postępy → Tydzień**, accept the suggested ordering or hide the prompt for 28 days. Edit, pause or delete the saved choice under **Pamięć trenera**. Removing a preference keeps the session history and snoozes the suggestion. Older swaps have no session reference. The weekly check-in uses the selected obstacle locally, without sending the written response to the API.

# Grizzly 0.21 beta

Use **Dieta → Lodówka** for individual packs. Zero removes a pack. Unspecified dates are used last. The next shopping week reserves current demand first. Enter package sizes in grams and prices per kilogram in the budget panel. The shopping list rounds up only products with a saved pack size.

**Postępy → Tydzień** shows seven days of entries, a local weekly check-in and an optional paste from Shortcuts (YYYY-MM-DD;HH:mm;steps). Existing values are preserved. The check-in is stored in the diary and backups. It is not sent to the coach API. Use **Pamięć trenera** for recipe preferences.

Before changing availability, save a schedule snapshot to compare it later. The calendar export remains a one-time ICS. Test on a real iPhone before relying on repeat imports.

Run npm test for local regressions, node ux.cjs with Playwright and installed Chrome for expanded forms, and node mobile-test.cjs with Chromium and WebKit for the offline suite.

# GRIZZLY

I built GRIZZLY to keep my workouts and meals in one place on my phone. I can log sets in the gym without a connection, track what I ate and compare two months without moving everything into a spreadsheet. The interface is in Polish.

## Faster logging in 0.20

On **Dziś**, I can jump straight to a meal, measurements, my daily check-in or cardio. Switching tabs keeps the unfinished fields in memory for the current day and profile. Reloading the page clears drafts. I still need to save each entry.

I type `ryz` to find rice, pick a portion and check calories and protein before saving. The star pins a product. **Porcja** corrects a single product in today's log and adjusts the pantry by the difference if I used stock. For a recipe I undo the whole serving. The home screen skips excluded recipes and shows up to three alternatives with missing quantities. Opening a suggestion leaves my plan alone.

At the gym I can copy weight and reps, adjust them with the buttons and choose RIR for this set. **Popraw** lets me correct a working set while the workout is open.

In **Dieta → Godziny treningów** I enter one free window per planned training day. I can also paste lines like `2027-01-05 17:30 18:30` from Shortcuts for the selected week. Times use the device's time zone. I review the estimated end time before saving. If a workout won't fit, I can change the window or mark that day busy. Empty times keep an all-day event. Calendar export is a one-time ICS file. I haven't verified repeat imports on an iPhone yet.

## Workout changes in 0.19

I check **Seria rozgrzewkowa** before saving a warm-up. It only needs weight and reps. The next entry defaults to a working set. Warm-ups stay in the daily journal and the CSV export, outside the records, progression suggestions, rest timer and working set totals. Saving a warm-up alone won't advance the A/B rotation.

The session clock starts with the first working set. I keep an estimate from that point and compare it with the elapsed time at the end. The five-minute warm-up allowance is excluded from that comparison. I can also record a reason for a swap. Leaving it blank stores no reason.

I can switch themes on **Dziś**. Each journal keeps its own choice. The workout check-in shows the number of nights behind the sleep average.

## Checking my weekly sets

I open **Postępy → Serie według partii** to compare the last seven days with the seven before them. The third column shows what I have left today and over the next six days. An unfinished set entry counts as soon as I save it. Finishing the session moves it into history without counting it again.

Older entries have no set type. I keep them in the totals and label them as unclassified in the day view and CSV. Each exercise has one primary group. Assisting groups have their own breakdown. **Przypisz partie do ćwiczeń** lets me correct a tag for that exercise across the journal. Unknown exercises stay in the total.

When I compare a replacement, I assume I'm training today. The preview shows the change in planned sets for the affected primary groups. A paid review also receives recorded and projected counts. The model doesn't edit the routine.

If a local write fails, keep the page open. Use **Pobierz JSON** to save a copy and **Ponów zapis** to retry. Don't reload until the entries are safe.

## What I added in 0.17

When a machine is taken, I tap **Zajęte → na koniec** and move on. **Mam mniej czasu** keeps exercises I've already started and gives starred ones priority. The estimate includes a five-minute warm-up. It uses up to six past sessions when available. It can go over the selected time if I've already started several exercises.

**Oceń zamianę** compares today's session and the next six days. The local check counts movement patterns in a small set of known exercises. It doesn't infer equivalence from similar names or convert loads between machines. I can enter a custom alternative for review. Only a recognized alternative in the same group can replace an exercise in the app, and the change lasts for one session.

**Postępy → Pamięć trenera** stores my training preferences with the journal. I can opt into sending my note and tone with coach requests. A paid swap review always includes the alternatives, starred exercises in context, current sets, upcoming workouts and pain flag. It runs only when requested. Food ranking uses 28 days of logged portions and explicit skips locally.

I shop on Saturday and prep on Sunday. I enter one expiry date per product in **Moja lodówka**. The planner favors ingredients close to their date and treats expired stock as unavailable. The preview estimates the cost of missing quantities, cooking time and gym time. Each week uses the stock currently on hand, so I check the fridge again before shopping.

In **Dieta → Kiedy masz czas?** I mark busy days or paste dates from iOS Shortcuts, one per line in YYYY-MM-DD format. I export the revised plan as ICS. There is no background calendar sync.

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
