# Resurface — design system (landing)

The marketing page's system. Tokens: `design/tokens.css` (imported by `web/src/app/landing.css`). The signed-in app keeps its own `--rs-*` tokens in `web/src/app/globals.css`; the two share only Geist and the brand teal.

Hero decision and alternatives: `docs/landing/hero-directions.md`.

## Idea: the save sea

Saves sink. Resurface brings them back up at 8:00 am. Every surface on the page is either **water** (night, the backlog, where things sink) or **paper** (the morning digest, where things get acted on). Dawn is the transition between them and is the only warm colour.

| World | Means | Tokens |
| --- | --- | --- |
| Sea | the backlog, the night, "save for later" | `--sea-*`, `--foam-*` |
| Dawn | the moment of resurfacing | `--dawn*` |
| Paper | the digest, things you act on | `--paper*` |

Rules:
- **One interactive colour per world.** Teal on sea, `--teal-deep` on paper. Dawn is never a button colour; it is light.
- **Paper only for the digest and things that are "back".** Don't put marketing copy on paper cards.
- **Depth = age.** Anything sunk is dimmer, blurrier and smaller the older it is. Never use blur for decoration elsewhere.
- No gradients except the sky and water column, which are the metaphor. No glows on UI controls. No glassmorphism.

## Type

| Role | Face | Token | Notes |
| --- | --- | --- | --- |
| Display | Fraunces (variable, opsz + SOFT) | `--font-display` | Headlines only. `font-variation-settings: "SOFT" 100, "WONK" 0`; italic for the one emphasised word per headline |
| Body / UI | Geist | `--font-body` | Shared with the app |
| Data | Geist Mono | `--font-mono` | Clock, depth ruler, counts, timestamps. Tabular numerals |

Scale: `--text-hero` → `--text-h2` → `--text-h3` → `--text-lede` → `--text-body` → `--text-small` → `--text-micro`. Sentence case everywhere. No uppercase-tracked eyebrow labels; section labels are mono, lowercase.

## Layout

- Page max `--page-max`, side `--gutter`, copy `--measure`.
- Sections are full-bleed water with content in the page column. Vertical rhythm `--space-9`/`--space-10` between sections.
- Mobile (≤ 640 px): one column, hero scene below the headline, 6 sunk cards instead of 12.

## Components

- **Save card (sunk)**: an X post or a YouTube video, `--radius-card`, styled after the real thing in miniature, never with real logos beyond the X glyph and a red play badge. Carries its age in mono ("saved 3 mo ago").
- **Clock dial**: the hero's one control. 132 px circle, mono time, a dawn arc that fills while held. `button` with `aria-describedby` hint; Space/Enter hold works.
- **Digest email**: paper sheet, `--radius-paper`, `--shadow-paper`. Header (from, subject, 8:00 am), five rows, each with Open / Reviewed / Snooze 1 day, then the invite row (waitlist).
- **Invite row**: email input + "Request invite" on paper. Error text in `--paper-ink` with a leading mark, never red-only.

## Motion

Owned by my-motion + emil-design-eng rules:
- Only `transform`, `opacity`, `filter`. Nothing animates layout.
- UI feedback ≤ 260 ms with `--ease-out`. Presses scale to 0.97 in `--dur-press`.
- The hero rise is the only long motion: driven directly by hold progress (no easing on input), cards follow with a spring (stiffness 120, damping 20) so the motion feels like buoyancy.
- Morph from sunk card to digest row uses shared layout (`layoutId`) — the same object moves; nothing cross-fades.
- Release before 85% → cards sink back over ~1.2 s (slower than rising: water resists).
- Reduced motion: render the end state (08:00, digest up). No spin, drift, idle hint or scroll reveals.
- No custom cursor, no smooth-scroll hijack, no scroll-jacking.

## Accessibility

- AA minimum on every text pair (ratios noted in tokens.css).
- Focus: `--focus-ring` on sea, `--focus-ring-paper` on paper. Visible on every control.
- The hero has a live region that announces "8:00 am. Your digest arrived with 5 saves."
- Touch: hold works with pointer events; long-press selection and the context menu are suppressed on the dial only.
