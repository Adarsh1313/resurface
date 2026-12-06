# Spec: landing revamp ("hold until morning")

Branch: `claude/landing-revamp-7e96b0`. Out of scope: push, deploy, PR.

## Goal

Replace the landing at `web/src/app/page.tsx` with a page whose hero acts out the product: the visitor holds a clock, night fast-forwards, five sunk X/YouTube saves rise and become the 8:00 am digest, and the waitlist is the last row of that email. The rest of the page tells the product story. Resume-grade craft.

## Decisions

- Concept and alternatives: `docs/landing/hero-directions.md`.
- Design system: `design/DESIGN.md`, `design/tokens.css` (new; landing-only, app tokens untouched).
- Removed: custom cursor, Lenis smooth scroll, old landing sections.
- Waitlist: same `POST {API}/waitlist` contract via `useWaitlist` in `web/src/components/WaitlistForm.tsx`; `source` is `landing-hero` / `landing-footer`.
- "Contact me" links to `mailto:hello@resurface.app` (address already in the old footer).

## Page outline

1. Hero — headline, lede, the save sea, clock dial, digest with invite row.
2. Why — founder note (human signal).
3. How it works — capture, organise, resurface.
4. The digest — anatomy of the email + schedule options.
5. The dashboard — real screenshot + what the cards tell you.
6. Small print — free, private, Chrome, invite-only.
7. Closing CTA — "see you at 8:00" + waitlist + contact link. Footer.

## Progress

- [x] Read playbook, repo docs, current landing
- [x] Research + hero directions doc, pick
- [x] Design system (DESIGN.md + tokens.css)
- [x] Hero scene (sea, dial, rise, digest, invite row)
- [x] Story sections + footer, remove old landing
- [x] Reviews: unslop, impeccable critique, checklist-design — fixes applied
- [x] Self-checks: squint/mute/screenshot, keyboard, reduced motion, 390 px, AA, LCP
- [x] Screenshots (desktop + mobile) in `docs/landing/screenshots/`

## Review log

- **unslop**: light slop only. Italic emphasis spread across section headings; now only the hero and closing line use it.
- **impeccable critique** (single context; the detector found nothing): the invite row's "6" read as a mistake, so it's now a "P.S." in the email's voice. Keyboard focus skipped the digest because of DOM order; it's now dial, then rows, then invite.
- **checklist-design** (Landing Page + Waitlist): passes on headline, subhead, hero visual, one CTA (repeated at the end), benefits and objection handling (small print). Missing: social proof, waitlist count, queue position and referral. There is no real data or backend support for them, so none were invented.
- **Contrast**: at 08:00 the caption sat on the orange horizon. It now sits under the waterline, and the warm band is pinned to the bottom 5.5rem of sky, so the copy never sits on orange.
- **LCP**: 0.7 s on a local production build (the LCP element is the hero headline).
- **Reduced motion**: the code path starts at 08:00 with the digest up, and no bob, wave or idle nudge runs. Not checked in a browser, because the preview pane can't emulate the media query.

## Open caveats

- "Contact me" points to `hello@resurface.app` (from the old footer). Check that the mailbox exists.
- The founder note ("Why") is written in the owner's voice from README facts. The owner should read it and adjust it.
- The dashboard image is a crop of `docs/images/dashboard.jpg`, cut so the real X handles in its digest column are out of frame.
- `.claude/launch.json` (configs `web` on 3107 and `web-prod` on 3108) is git-ignored, so it isn't committed.
