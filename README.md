# Resurface

*Your saves, actually acted on.*

> You bookmarked that thread on a Tuesday night and swore you'd read it.
> That was four months ago. You haven't seen it since.

Resurface catches what you save on X and YouTube, then emails you the five worth your time each week, with one-click buttons to act on them.

![The Resurface dashboard, then the saves list](docs/assets/tour.gif)

## Why I built it

Every bookmark is a small promise to come back. Saving feels like doing something, so the urgency is gone the moment you tap it.

X bookmarks are one flat list you can't search. YouTube's Watch Later quietly grows forever. Mine had become a graveyard.

So I built the nudge that was missing. A short email at the time I pick, with five saves and three buttons: open, mark reviewed, snooze a day.

## What it does

- **Catches saves for you.** A Chrome extension notices when you bookmark on X or save on YouTube, and offers a topic or a reminder.
- **Brings five back by email.** Daily or weekly, on your days, at your time, in your timezone. Reminders you set go first.
- **Acts in one click.** Open, mark reviewed or snooze straight from the email. No login needed, the links are signed.
- **Shows your habits, not just a list.** Rescue rate, backlog debt (hours of video waiting), a graveyard of saves untouched for 30+ days.

## How it's built

Next.js, Express, Prisma and Postgres, plus a Chrome Manifest V3 extension. It runs on free tiers.

- **Plain rules for topics**, so no AI key is needed to get started.
- **Failed saves are queued** in the extension and retried, and the popup shows when each platform last captured.
- **Email links are signed tokens**, so a click works without a session and expires after 14 days.

The reasoning behind each choice: [DECISIONS.md](DECISIONS.md). The code, in more depth: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Run it yourself

Needs Node.js 20+. No Docker: a real Postgres runs from an npm package. Use three terminals.

```bash
cd backend && npm install && cp .env.example .env && npm run db:local
```

```bash
cd backend && npx prisma migrate deploy && npx prisma db seed && npm run dev
```

```bash
cd web && npm install && echo NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/v1 > .env.local && npm run dev
```

Open http://localhost:3000 and sign in with `demo@resurface.app` / `password123`. Without an email key, emails print in the API terminal.

<details>
<summary><b>Extension, tests and going live</b></summary>

### Load the extension

```bash
cd extension && npm install && npm run build:local
```

In `chrome://extensions` turn on Developer mode, choose **Load unpacked**, and pick the `extension/` folder. Create a token in Settings, Extension, and paste it into the popup. `npm run build` targets production instead of localhost.

### Commands

| | |
|---|---|
| `npm test` (in `backend/`) | unit tests |
| `npm test` (in `extension/`) | build and shared-code tests |
| `POST /v1/cron/tick` | production scheduler, called every 10 minutes with `CRON_SECRET`; locally the API ticks every minute |

### Put it online

Vercel for the web app, Render for the API, Supabase for Postgres, Resend for email, cron-job.org for the scheduler. Step by step: [go-live](docs/go-live.md), [cron](docs/cron-setup.md), [email](docs/resend-email-setup.md), [Chrome Web Store](docs/chrome-web-store.md).

Set `REQUIRE_INVITE=true` for invite-only signup, with a waitlist page for the admin.

</details>

## Where it's going

- Digest summaries and smarter topic tagging.
- Full-text search across everything you've saved.
- Sign in with Google.

---

Saving was never the hard part. Coming back is.
