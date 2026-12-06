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
- [ ] Hero scene (sea, dial, rise, digest, invite row)
- [ ] Story sections + footer, remove old landing
- [ ] Reviews: unslop, impeccable critique, checklist-design — fixes applied
- [ ] Self-checks: squint/mute/screenshot, keyboard, reduced motion, 390 px, AA, LCP
- [ ] Screenshots (desktop + mobile) in `docs/landing/screenshots/`
