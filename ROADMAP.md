# GRIZZLY roadmap

I want to open the app on Saturday, plan groceries, cook on Sunday and get through a busy week without rebuilding my routine every time something changes. These are the checks I'll use to decide when each part is ready.

## 0.18 · What changes if I swap an exercise?

- Compare logged sets over two consecutive seven-day windows. Count a set once under its primary muscle. Show assisting muscles separately.
- Forecast the remaining sets from today through day seven. Respect busy days, shortened sessions and return mode. Include the current session when I compare a replacement, even on a rest day.
- Let me classify unfamiliar exercises. A shared muscle alone doesn't make two movements interchangeable.
- Keep a substitute visible when I shorten a workout after logging a set. Give me a retry and JSON export when the device can't save.

**Check** · Log a set for the last exercise after swapping it. Shorten the session, reload, finish and compare the totals. That set should appear exactly once throughout.

## 0.19 · Make the gym flow faster

- Add warm-up and working set labels. Keep older entries marked as unspecified until I classify them.
- Save the reason for a change only when I choose to. Distinguish a busy machine, a time limit and an exercise I dislike.
- Compare estimated and actual session duration. Show how many sessions the estimate uses.
- Show a compact review of sleep, energy, reported discomfort and time since the last session. Leave missing observations blank.

**Check** · With one hand, move a busy exercise to the end and log the next set without scrolling through the full plan. A temporary swap must leave the saved routine and the original exercise history intact.

## 0.20 · Fit sessions around my calendar

- Accept available time windows from iOS Shortcuts, using dates and times without event names or locations.
- Preview a week with an unavailable day, a short window and a missed session. Explain what moved and keep completed sessions fixed.
- Export timed events with stable IDs. Test duplicate imports, daylight saving changes and rescheduling in Apple Calendar.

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
