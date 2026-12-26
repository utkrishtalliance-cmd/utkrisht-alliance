# Merge notes for `feat/ssg-framework-mode`

Heads-up for whoever merges or rebases this SSG / framework-mode migration
branch onto `main`.

## Events page changed on `main` after this branch diverged (2026-12-26)

Two commits landed on `main` that this branch does **not** have yet. Both touch
**`src/app/pages/Events.tsx`**, so when this branch merges/rebases onto `main`,
confirm these changes survive the merge (they are app content, not framework
plumbing, so they should reconcile cleanly, but verify the Events page renders
both sections after the merge):

1. **`3344904` — "Events: wire 'Our Flagship Events' to the full founding-season slate"**
   - Added an optional `flagship?: string` field to the `UpcomingEvent` type.
   - Added a short `flagship:` blurb to each of the 7 events in `ALL_UPCOMING`.
   - Added a `flagshipProperties` derived list (all events with a `flagship`
     blurb, date-sorted).
   - The "Our Flagship Events" grid now maps `flagshipProperties` (shows all 7)
     instead of a hardcoded 2-item array.

2. **`e7d7c1a` — "Events: add 2028 season preview below Our Flagship Events"**
   - Added a `SeasonPreviewEvent` type and a `SEASON_2028` array (9 planned
     properties, target months only, 2 tagged `isNew`).
   - Added a **"The 2028 Season"** preview `<section>` between the "Our Flagship
     Events" section and the CTA section, with a provisional-dates disclaimer.

### After merge, sanity-check
- `/events` renders **7** cards under "Our Flagship Events".
- `/events` renders the **"The 2028 Season"** section with **9** cards (Feb–Dec)
  and the "subject to change until venue contracts are confirmed" note.

_This file is a transient note; delete it once the branch has merged and the
above is verified._
