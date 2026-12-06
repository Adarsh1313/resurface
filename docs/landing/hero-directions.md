# Landing hero — directions and decision

Date: 2026-12-06. Decided by Claude on the owner's behalf (no check-ins requested).

## Research notes

- **Playbook** ("Unforgettable hero sections"): stage the product, don't explain it; one metaphor in every pixel; one bold moment the visitor *does* within 5 s; CTA as an object in the scene; "Contact me" as a quiet text link. Its own Resurface idea is "the bookmark graveyard" (drag dusty cards into a digest, bookmark-icon CTA). We were asked not to copy it.
- **Pinterest** (tactile paper / interactive poster / printing-press boards): the pieces that feel crafted use *physical* controls — a dial, a lever, a sleeve you pull — and real paper surfaces against dark backgrounds. A rotary "interactive poster" with a clock-like dial stood out.
- **Galleries** (godly → recent.design): dark, glossy, 3D, WebGL heavy. Almost nothing uses *time* as the interaction. Drag-to-reveal and scroll-scrubbing are everywhere; press-and-hold almost nowhere outside voice apps.
- Gap: nobody lets the visitor *fast-forward the clock*. And the product's own name is a verb about water — things that sank come back up — which no landing (including the previous one) uses literally.

## Hero formula, answered

| Question | Answer |
| --- | --- |
| Home | Your saves list at night — the place things sink to — and your inbox at 8:00 am |
| Body | The morning digest: a paper email that surfaces at sunrise |
| Moment (0–5 s) | Hold the clock. Night fast-forwards, the water lightens, five of your sunk saves rise and become the 8:00 am digest |
| Twist | Watch Later and X bookmarks behave like things lost at sea; holding a clock button is the "skip the night" button everyone wishes they had |
| Ask | The digest's last row is your invite. The waitlist lives inside the email |

## Directions

### A. "Hold until morning" — the save sea (chosen)
A cross-section of dark water. Your X posts and YouTube videos are sunk at depths that match their age (a depth ruler reads *1 day, 1 week, 1 month, 6 months*). One control: a round clock reading **23:47**. Press and hold it (mouse, touch, Space/Enter) and the night fast-forwards: the clock spins, the horizon warms, five saves drift up, regain colour and sharpness, and at **08:00** they lock into a paper email: "Your digest · 8:00 am". Release early and they sink back — a little tension, very human. Each row has the product's real buttons (Open · Reviewed · Snooze 1 day) and they work. The last row is the waitlist invite.

- Shows exactly what the product does: catch saves → bring 5 back each morning → act in one click.
- Novel interaction (hold-to-fast-forward time) that works identically on touch, so mobile is not a downgrade.
- Pure transforms/opacity/filter on ~14 DOM cards. No WebGL, LCP is the headline text.

### B. "The morning press"
A letterpress. The visitor pulls a lever (drag down) and your pile of saves is inked and printed into a broadsheet, "The Morning Resurface", five stories long. Charming and crafty, but newspaper styling says *reading*, not *acting*; the lever drag is awkward on mobile; and print nostalgia pushes the product toward "newsletter" rather than "your own saves".

### C. "Sediment"
Saves settle into dated strata like rock layers; the visitor drags a core-sample tool down to dig out forgotten saves. Beautiful geology metaphor and a striking still, but digging is effort — the opposite of the product's promise (we bring it back *to* you). The digest would arrive as an afterthought.

## Why A

1. It is the product's name, acted out. "Resurface" stops being a word and becomes the thing you just did.
2. The interaction carries the core value in under 5 s with no reading: hold → morning → your saves, back, with buttons.
3. Press-and-hold is the same gesture on desktop, phone and keyboard, so the mobile and accessible versions are the real thing, not fallbacks.
4. It has a screenshot state (the paper email rising out of dark water at dawn) and a 10-second recordable arc for X.
5. The CTA is a row in the email — the scene's own object — not a button floating over it.

## Guard rails

- Reduced motion: the scene renders at 08:00 with the digest already up. No spin, no drift.
- The hold also auto-completes if released after 85% (no frustrating near-misses).
- Idle hint: after 2.5 s without input, the clock nudges (the hand ticks forward and back once). Nothing auto-plays the whole story; the visitor earns it.
- Everything is scripted. No API calls in the hero except the real waitlist submit.
