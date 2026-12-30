# GRIZZLY roadmap

I want to open the app on Saturday, plan groceries, cook on Sunday and get through a busy week without rebuilding my routine every time something changes. These are the checks I'll use to decide when each part is ready.

## 0.18 · What changes if I swap an exercise?

- Compare logged sets over two consecutive seven-day windows. Count a set once under its primary muscle. Show assisting muscles separately.
- Forecast the remaining sets from today through day seven. Respect busy days, shortened sessions and return mode. Include the current session when I compare a replacement, even on a rest day.
- Let me classify unfamiliar exercises. A shared muscle alone doesn't make two movements interchangeable.
- Keep a substitute visible when I shorten a workout after logging a set. Give me a retry and JSON export when the device can't save.

**Check** · Log a set for the last exercise after swapping it. Shorten the session, reload, finish and compare the totals. That set should appear exactly once throughout.

## 0.19 · Make the gym flow faster

- I can log warm-ups separately. Older entries stay unclassified and still count toward the same totals.
- I can record why I switched exercises without changing my favorites.
- The timer compares elapsed time with the estimate I had when I logged the first working set.
- The pre-workout review shows my current check-in, time since the last session and how many nights I actually logged.

**Check** · With one hand, move a busy exercise to the end and log the next set without scrolling through the full plan. A temporary swap must leave the saved routine and the original exercise history intact.

## 0.20 · Fit sessions around my calendar

- I can paste free windows from Shortcuts and preview the start and estimated end of each session. I only need dates and times.
- I can jump to the next workout from Home. Short windows and times that have already passed get flagged before saving.
- Next I want to compare the original and revised week side by side after a missed session, then check duplicate imports and rescheduling in Apple Calendar on my phone.

**Check** · A 45-minute slot must never silently become a 60-minute workout. If the week doesn't fit, show the conflict and let me decide what to move. The existing ICS export is a snapshot.

## 0.21 · Saturday shopping and Sunday cooking

- Track multiple packs separately, each with a quantity and expiry date. Use the earliest suitable pack first.
- Reserve stock across week boundaries. Show pack costs, leftover quantities and missing prices separately.
- Group Sunday prep by recipe and servings. Compare planned meals with logged portions before reusing a menu.

**Check** · Two packs with different dates must never cover the same serving twice. Undo should restore the correct pack. Compare the basket estimate with a real receipt.

## 0.22 · Give the coach a better memory

- Show evidence behind a preference and let me edit, ignore or delete it. Keep an occasional substitution separate from a lasting preference.
- Compare planned and completed sets after a swap. Explain uncertainty when an exercise has no history.
- Preview what leaves the device before I ask for a paid review and keep the local comparison available if the request fails.

**Check** · Make a one-off swap, switch accounts and return. The second account must have no access to the first journal or its notes. Turning off note sharing must remove the note from the request.

## Before a wider release

- Install on a physical iPhone, log a set offline, close and reopen the app, then update it without losing the set.
- Check backup isolation and coach access with two live test accounts. Edit one backup from two devices and verify the conflict warning.
- Scan three real products and an unknown barcode. Compare serving units, calories and protein to their labels.
- Rehearse JSON recovery, a failed local write and a failed network request. Check the mobile layout at 320, 393 and 430 pixels.

After a week of use I'll review when I left the app, what I entered twice and which suggestions I ignored. Those results can change the order of the next releases.

## iOS release plan

1. Keep the web app for personal use on the iPhone 15. Use a stable origin, test offline workouts and verify a JSON round trip before moving devices. Check access from a signed-out browser before storing private data.
2. Prototype an iOS build with Capacitor on a Mac with Xcode. Bundle the interface locally. Keep workout and nutrition logic shared. Separate web cache updates from native releases. Test safe areas, dark appearance, background timers, camera permissions and local reminders.
3. Rehearse migration from Safari into a fresh app sandbox with a test journal. Compare dates, sets, portions and totals. Keep the original until the restored journal survives a restart and an upgrade. Never assume shared storage.
4. Before external testing, remove personal defaults, isolate accounts, test deletion and recovery, document data use and cap per-user AI costs. Keep HealthKit optional and request only the permissions needed for a chosen feature.
5. Budget Apple Developer Program membership for TestFlight and App Store distribution once the prototype works on hardware. Check current Apple pricing, privacy requirements and review guidelines again before submission.
