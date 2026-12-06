# Architecture

Three parts: a Chrome extension captures, an Express API stores and schedules, a Next.js app shows it all.

## Code map

| Path | What lives there |
|---|---|
| `extension/src/content.ts`, `prompt.ts` | Spots a save on X or YouTube and shows the quick topic/reminder prompt |
| `extension/src/background.ts` | Sends saves to the API, keeps the retry queue, flushes it on an alarm |
| `extension/src/popup.ts` | Pairing token, last-capture time per platform |
| `backend/src/routes/` | `bookmarks`, `topics`, `stats`, `digest`, `reminders`, `actions` (email links), `cron`, `auth`, `waitlist`, `admin` |
| `backend/src/lib/digest-selection.ts` | Picks the five saves for a digest |
| `backend/src/lib/action-tokens.ts` | Signs and verifies email action links |
| `backend/src/lib/insights.ts` | The numbers behind the dashboard cards |
| `backend/src/workers/` | `tick` runs `digest`, `reminders` and `maintenance` (trash purge) |
| `backend/prisma/` | Schema, migrations, demo seed |
| `web/src/app/` | Landing page, auth, onboarding, dashboard, settings, privacy |

## Key flows

**Capture.** You bookmark on X. The content script reads the post and the background worker posts it to the API with your token. If that fails, it joins a queue and is retried.

**Digest.** A tick finds users whose send time has arrived in their own timezone. Saves with reminders due within 7 days come first, soonest first, then the oldest saves. The top five become the email.

**One-click actions.** Each button in the email is a signed token holding the bookmark, the user and the action. The API verifies it, applies it, and shows a confirmation page.

## Safety nets

- A failed capture is queued and retried, not dropped.
- Expired or tampered email links show a clear page instead of acting.
- Snoozed saves return on their own when the snooze ends.
- Trash is purged only after 15 days.
