# GRIZZLY 0.33 beta review

The review covers the cumulative changes since 0.28. Tests ran against isolated browser profiles and synthetic journals. No live account or paid coaching request was used.

| Area | Evidence | Result |
| --- | --- | --- |
| Appearance and updates | theme27.cjs and mobile-test.cjs | Theme switching, persistence, offline reload and a legacy cache upgrade passed in Chrome. |
| Daily timeline | timeline30.cjs, gym23.cjs and audit33.cjs | Starting loads, edits, skipped exercises, rest days and undo passed. |
| Progression and stock | daily31.cjs and daily-ui31.cjs | Draft protection, out-of-order history, stock allocation and substitutions passed. |
| Backups | cloud24.cjs, sync32.cjs and sync-ui32.cjs | Simulated disconnection, retry limits, account changes, conflict and cancelled restore passed. |
| Scanner | features10.cjs and audit-ui33.cjs | Generated EAN image, invalid checksum, mocked product lookup, offline label reuse and millilitres passed. |
| Shopping and cooking | week21.cjs and audit33.cjs | Expiring lots, package rounding, repeated recipes and the three-day calendar window passed. |

## Reproduced defects

- Repeating a half portion logged a full recipe. The repeated entry now uses the previous ingredient quantities. A regression test compares the ingredient weights before and after repeat.
- Undoing the last working set while keeping an older one left its rest timer running. Undo now clears that timer. Removing an earlier set preserves the latest timer.

## Reproduction

Run `npm test` with Node 24 for the 27 non-browser suites. With Playwright and Google Chrome installed, run `npm run test:chrome` for the seven browser scripts. For the mobile suite install the Playwright browser engines and run `node mobile-test.cjs`. The local mobile run used installed Chrome only. The optional live test targets the deployed version, which can differ from the branch. Set `GRIZZLY_LIVE_VERSION` when the deployment changes.

## Limits

WebKit and physical iPhone operation, real package photos, external product availability and two live Supabase accounts still need individual checks. The three-day list includes only uneaten calendar portions. It excludes unscheduled extras. Missing prices are identified separately. Stored labels belong to the current journal and travel with its backups.
