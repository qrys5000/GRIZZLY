# GRIZZLY

I started GRIZZLY because I wanted to check my last set, log the next one and get back to training without opening a spreadsheet. It grew into a mobile workout and food journal that works offline. The interface is in Polish.

## Which version should I use?

| Version | What's in it |
| --- | --- |
| [0.7.1 on main](https://github.com/qrys5000/GRIZZLY/tree/main) | Workout and meal logging, manual Supabase backups and an optional AI coach |
| [0.18 beta](https://github.com/qrys5000/GRIZZLY/pull/1) | Weekly sets by muscle group, workout substitutions, shorter sessions, personal preferences, meal planning by expiry date and calendar exports |

The [beta guide](https://github.com/qrys5000/GRIZZLY/blob/feature/private-beta-profiles/BETA.md) covers the weekly routine, backup recovery and browser tests. The [roadmap](ROADMAP.md) lists what I want to try next.

## Run locally

From the repository root, start a local server with Python 3.

```sh
python -m http.server 8080 --bind 127.0.0.1 --directory GRIZZLY-07
```

Open [localhost](http://127.0.0.1:8080). The hosted coach only accepts requests from approved sites, so I use the local journal for development.

Run `npm test` with Node.js 24. The tests use mock services and don't need API keys or a Supabase account.

## Backups and deployment

The journal lives in the browser. Each site address has its own storage. Export a JSON backup before changing addresses or clearing site data. Keep the file private. Cloud backups are manual and replace the whole journal.

I publish only `GRIZZLY-07` to Netlify. When changing the offline cache, update `GRIZZLY-07/sw.js` and its test copy `sw07.js` together.

The Supabase schema is in `setup07.sql`. The client configuration in `app.js` points to the existing project. Deploy `grizzly-coach.ts` separately and keep `GRIZZLY_USER_ID` and `OPENAI_API_KEY` in Supabase secrets. Asking the coach sends the question and a journal summary to OpenAI through Supabase and can incur charges.
