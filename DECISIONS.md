# Decisions

The choices behind Resurface, one line each.

## Product

- **A digest of five, not a full inbox**, because a short list gets done and a long one gets ignored. Reminders due within a week go first, then the oldest saves.
- **Email as the return path, not another app**, because people already open email, and every item carries Open, Mark reviewed and Snooze 1 day buttons.
- **Only X and YouTube**, because those are where most people save things and then lose them.
- **Rule-based topic suggestions, with no AI key needed**, because it works out of the box and costs nothing.
- **Trash keeps items 15 days before purge**, because a mistaken delete should be undoable.
- **Optional invite-only signup (`REQUIRE_INVITE`)**, so a private beta can be gated with a waitlist.

## Capture

- **Chrome MV3 extension that captures silently**, because the save should cost nothing extra.
- **Saves that fail are queued and retried**, and the popup shows when each platform last captured, so a broken capture gets noticed.
- **180-day extension token**, because the 7-day session would break capture every week.

## Email and scheduling

- **Signed one-click action links (14-day expiry)**, because clicking from an inbox shouldn't need a login.
- **Scheduler is one `/v1/cron/tick` endpoint behind a secret**, called by cron-job.org, because free hosts sleep. The API also ticks every minute locally.
- **Send time is stored as local time plus the user's timezone**, so "8:00 am" stays 8:00 am.
- **Emails print to the console without a mail key**, so development needs no account.

## Stack

- **Free tiers end to end (Vercel, Render, Supabase, Resend)**, because it should cost one person nothing to run.
- **Embedded Postgres for local dev (`npm run db:local`)**, because there is no Docker or install step.
- **Supabase session-mode connection for migrations**, because pooled mode blocks the schema changes `prisma migrate deploy` runs.
