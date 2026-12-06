'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, useMotionValue, useSpring, type AnimationPlaybackControls } from 'framer-motion';
import { DIGEST, SUNK, type Save } from './saves';
import { InviteForm } from './InviteForm';
import { CONTACT_LINK } from './contact';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

/* ─────────────────────────────────────────────────────────────
 * The save sea. Hold the clock: night fast-forwards, five sunk saves
 * rise and become the 8:00 am digest. Everything is scripted.
 *
 * One number drives the scene: `p` (0 = 23:47, 1 = 08:00). It moves
 * only while the dial is held (linear, no easing on input). Cards read
 * a spring of `p`, so they lag a little, like buoyancy. All per-frame
 * writes go straight to DOM styles: transform, opacity, filter and one
 * custom property (--t) the card uses to mix sea → paper colours.
 * ───────────────────────────────────────────────────────────── */

const HOLD_SECONDS = 2.4; // full night, held
const SINK_SECONDS = 1.6; // released early: back down (water resists)
const AUTO_FINISH_AT = 0.85; // released after this: finish on its own
const NIGHT_START_MIN = 23 * 60 + 47;
const NIGHT_MINUTES = 8 * 60 + 13; // 23:47 → 08:00

type RowState = 'idle' | 'opened' | 'reviewed' | 'snoozed';

type Layout = {
  w: number;
  mobile: boolean;
  water: number; // y of the waterline
  height: number; // scene height
  left: number; // content column left
  right: number; // content column right
  paper: { x: number; y: number; w: number; h: number; header: number; row: number; pad: number };
  dial: { cx: number; size: number };
  depthTop: number;
  depthRange: number;
  sun: { x: number; size: number };
  starts: Record<string, { x: number; y: number; r: number; s: number; d: number }>;
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const span = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));

// Deterministic scatter (no Math.random: SSR and replays stay identical).
const X_DESK = { d1: 0.02, d2: 0.33, d3: 0.17, d4: 0.47, d5: 0.6, s1: 0.06, s2: 0.7, s3: 0.38, s4: 0.82, s5: 0.9, s6: 0.24, s7: 0.55 } as const;
const X_MOB = { d1: 0.0, d2: 0.9, d3: 0.55, d4: 0.2, d5: 1.0, s2: 0.35, s5: 0.8, s6: 0.05 } as const;
const TILT: Record<string, number> = { d1: -4, d2: 3, d3: -2, d4: 5, d5: -6, s1: 4, s2: -3, s3: 6, s4: -5, s5: 2, s6: -4, s7: 3 };

function computeLayout(w: number, vh: number, copyBottom: number): Layout {
  const mobile = w < 760;
  const gutter = mobile ? 16 : Math.max(40, Math.min(48, w * 0.04));
  const contentW = Math.min(1216, w - gutter * 2);
  const left = (w - contentW) / 2;
  const right = left + contentW;

  if (mobile) {
    const water = copyBottom + 92;
    const paperW = w - 24;
    const header = 104;
    const row = 104;
    const pad = 12;
    const paper = { x: 12, y: water + 76, w: paperW, h: header + row * 5 + 236, header, row, pad };
    const depthTop = water + 70;
    const depthRange = 640;
    const cardW = paperW - pad * 2;
    const starts: Layout['starts'] = {};
    // A narrow column can't spread cards sideways, so space them by depth order
    // (one card per step) instead of raw depth; otherwise the shallow ones pile up.
    const pile = [...DIGEST, ...SUNK].filter((s) => s.id in X_MOB).sort((a, b) => a.depth - b.depth);
    pile.forEach((s, rank) => {
      const fx = X_MOB[s.id as keyof typeof X_MOB];
      const scale = 0.84 - s.depth * 0.1;
      starts[s.id] = {
        x: 12 + fx * (w - 24 - cardW * scale) - (cardW * (1 - scale)) / 2,
        y: depthTop + (rank / (pile.length - 1)) * depthRange,
        r: TILT[s.id] ?? 0,
        s: scale,
        d: s.depth,
      };
    });
    return {
      w, mobile, water, left: 16, right: w - 16,
      height: Math.max(paper.y + paper.h + 72, depthTop + depthRange + 160),
      paper, dial: { cx: w - 16 - 56, size: 112 }, depthTop, depthRange,
      sun: { x: w - 16 - 56, size: 170 }, starts, // rises behind the dial
    };
  }

  const water = Math.max(copyBottom + 150, Math.min(vh * 0.68, 660));
  const paperW = Math.min(540, contentW * 0.46);
  const header = 104;
  const row = 92;
  const pad = 16;
  const paper = { x: right - paperW, y: 92, w: paperW, h: header + row * 5 + 176, header, row, pad };
  const depthTop = water + 60;
  const depthRange = 560;
  const cardW = paperW - pad * 2;
  const starts: Layout['starts'] = {};
  for (const s of [...DIGEST, ...SUNK]) {
    const fx = (X_DESK as Record<string, number>)[s.id] ?? 0.5;
    const scale = 0.86 - s.depth * 0.16;
    starts[s.id] = {
      x: left + fx * (contentW - cardW * scale) - (cardW * (1 - scale)) / 2,
      y: depthTop + s.depth * depthRange,
      r: TILT[s.id] ?? 0,
      s: scale,
      d: s.depth,
    };
  }
  return {
    w, mobile, water, left, right,
    height: depthTop + depthRange + 180,
    paper, dial: { cx: left + 66, size: 132 }, depthTop, depthRange,
    sun: { x: paper.x - 30, size: 240 }, starts,
  };
}

function clockText(p: number) {
  const m = Math.round(NIGHT_START_MIN + p * NIGHT_MINUTES) % (24 * 60);
  const hh = String(Math.floor(m / 60)).padStart(2, '0');
  const mm = String(m % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

const DEPTH_MARKS = [
  { d: 0.02, label: '1 day' },
  { d: 0.1, label: '1 week' },
  { d: 0.25, label: '1 month' },
  { d: 0.45, label: '3 months' },
  { d: 0.7, label: '6 months' },
  { d: 1, label: '1 year' },
];

export function SaveSea({ copyRef }: { copyRef: React.RefObject<HTMLDivElement | null> }) {
  const reduced = usePrefersReducedMotion();
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const layoutRef = useRef<Layout | null>(null);

  const p = useMotionValue(0);
  const sp = useSpring(p, { stiffness: 120, damping: 20, mass: 1 });

  const [morning, setMorning] = useState(false);
  const morningRef = useRef(false);
  const [rows, setRows] = useState<Record<string, RowState>>({});
  const [hint, setHint] = useState<'idle' | 'holding' | 'nudge'>('idle');
  const [announce, setAnnounce] = useState('');

  const holding = useRef(false);
  const pressed = useRef(false); // pointer is down on the dial
  const swallowClick = useRef(false); // the press that reached 08:00 shouldn't also rewind
  const interacted = useRef(false);
  const raf = useRef<number | null>(null);
  const last = useRef(0);
  const nudge = useRef<AnimationPlaybackControls | null>(null);

  // DOM handles written to every frame
  const cardEls = useRef<Record<string, HTMLDivElement | null>>({});
  const skyDawn = useRef<HTMLDivElement | null>(null);
  const sun = useRef<HTMLDivElement | null>(null);
  const glint = useRef<HTMLDivElement | null>(null);
  const shallows = useRef<HTMLDivElement | null>(null);
  const paperEl = useRef<HTMLDivElement | null>(null);
  const ghost = useRef<HTMLDivElement | null>(null);
  const inviteEl = useRef<HTMLDivElement | null>(null);
  const arc = useRef<SVGCircleElement | null>(null);
  const clock = useRef<HTMLSpanElement | null>(null);

  /* ── measure ─────────────────────────────────────────────── */
  useLayoutEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const measure = () => {
      const copy = copyRef.current;
      const sceneTop = scene.getBoundingClientRect().top;
      const copyBottom = copy ? copy.getBoundingClientRect().bottom - sceneTop : 360;
      const next = computeLayout(scene.clientWidth, window.innerHeight, copyBottom);
      layoutRef.current = next;
      setLayout(next);
    };
    measure();
    let lastW = scene.clientWidth;
    const ro = new ResizeObserver(() => {
      // ignore height-only changes (mobile URL bar) to keep the scene still
      if (scene.clientWidth === lastW) return;
      lastW = scene.clientWidth;
      measure();
    });
    ro.observe(scene);
    return () => ro.disconnect();
  }, [copyRef]);

  /* ── paint: p (raw) drives sky + dial, sp (spring) drives cards ─ */
  const paintRaw = useCallback((v: number) => {
    const L = layoutRef.current;
    if (arc.current) arc.current.style.strokeDashoffset = String(1 - v);
    if (clock.current) clock.current.textContent = clockText(v);
    if (!L) return;
    const dawn = easeOut(span(v, 0.05, 1));
    if (skyDawn.current) skyDawn.current.style.opacity = String(dawn);
    if (shallows.current) shallows.current.style.opacity = String(dawn * 0.9);
    if (ghost.current) ghost.current.style.opacity = String(1 - span(v, 0.02, 0.35));
    if (glint.current) glint.current.style.opacity = String(span(v, 0.45, 1) * 0.9);
    if (sun.current) {
      const rise = easeOut(span(v, 0.1, 1));
      const y = L.water + L.sun.size * 0.2 - rise * L.sun.size * 0.85;
      sun.current.style.transform = `translate3d(${L.sun.x - L.sun.size / 2}px, ${y}px, 0)`;
    }
  }, []);

  const paintCards = useCallback((v: number) => {
    const L = layoutRef.current;
    if (!L) return;
    DIGEST.forEach((s, i) => {
      const el = cardEls.current[s.id];
      const st = L.starts[s.id];
      if (!el || !st) return;
      const t = easeOut(span(v, i * 0.07, 0.62 + i * 0.07));
      const tx = L.paper.x + L.paper.pad;
      const ty = L.paper.y + L.paper.header + i * L.paper.row;
      const x = lerp(st.x, tx, t);
      const y = lerp(st.y, ty, t);
      const r = lerp(st.r, 0, t);
      const sc = lerp(st.s, 1, t);
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${r}deg) scale(${sc})`;
      el.style.opacity = String(lerp(0.78 - st.d * 0.4, 1, t));
      el.style.filter = t > 0.995 ? 'none' : `blur(${((1 - t) * (1 + st.d * 4)).toFixed(2)}px) saturate(${lerp(0.35, 1, t)}) brightness(${lerp(0.72, 1, t)})`;
      el.style.setProperty('--t', t.toFixed(3));
    });
    if (paperEl.current) {
      const a = easeOut(span(v, 0.45, 0.95));
      paperEl.current.style.opacity = String(a);
      paperEl.current.style.transform = `translate3d(0, ${(1 - a) * 48}px, 0)`;
      if (inviteEl.current) {
        inviteEl.current.style.opacity = paperEl.current.style.opacity;
        inviteEl.current.style.transform = paperEl.current.style.transform;
      }
    }
  }, []);

  useEffect(() => {
    const u1 = p.on('change', paintRaw);
    const u2 = (reduced ? p : sp).on('change', paintCards);
    return () => {
      u1();
      u2();
    };
  }, [p, sp, reduced, paintRaw, paintCards]);

  // repaint after layout settles
  useLayoutEffect(() => {
    if (!layout) return;
    paintRaw(p.get());
    paintCards(reduced ? p.get() : sp.get());
  }, [layout, p, sp, reduced, paintRaw, paintCards]);

  /* ── state transitions ───────────────────────────────────── */
  const arrive = useCallback(() => {
    morningRef.current = true;
    holding.current = false;
    swallowClick.current = pressed.current;
    setMorning(true);
    setHint('idle');
    setAnnounce('8:00 am. Your digest arrived with 5 saves. 7 are still sunk.');
  }, []);

  // reduced motion: start at 08:00 with the digest up
  useEffect(() => {
    if (!reduced) return;
    p.jump(1);
    sp.jump(1);
    morningRef.current = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing to a media query
    setMorning(true);
  }, [reduced, p, sp]);

  // the frame loop lives in a ref so it can reschedule itself
  const tickRef = useRef<(now: number) => void>(() => {});
  const tick = useCallback(
    (now: number) => {
      const dt = Math.min(0.5, (now - last.current) / 1000); // wall time, so slow frames don't slow the night
      last.current = now;
      let v = p.get();
      if (morningRef.current) {
        raf.current = null;
        return;
      }
      if (holding.current) v += dt / HOLD_SECONDS;
      else if (v >= AUTO_FINISH_AT) v += dt / 0.5;
      else v -= dt / SINK_SECONDS;
      v = clamp01(v);
      p.set(v);
      if (v >= 1) {
        arrive();
        raf.current = null;
        return;
      }
      if (v <= 0 && !holding.current) {
        raf.current = null;
        setHint('idle');
        return;
      }
      raf.current = requestAnimationFrame(tickRef.current);
    },
    [p, arrive],
  );
  useEffect(() => {
    tickRef.current = tick;
  }, [tick]);

  const kick = useCallback(() => {
    if (raf.current != null) return;
    last.current = performance.now();
    raf.current = requestAnimationFrame(tickRef.current);
  }, []);

  useEffect(() => () => {
    if (raf.current != null) cancelAnimationFrame(raf.current);
  }, []);

  const startHold = useCallback(() => {
    if (morningRef.current) return;
    interacted.current = true;
    nudge.current?.stop();
    if (reduced) {
      p.jump(1);
      sp.jump(1);
      arrive();
      return;
    }
    holding.current = true;
    setHint('holding');
    kick();
  }, [reduced, p, sp, arrive, kick]);

  const endHold = useCallback(() => {
    if (!holding.current) return;
    holding.current = false;
    if (p.get() < AUTO_FINISH_AT) setHint('nudge');
    kick();
  }, [p, kick]);

  const rewind = useCallback(() => {
    morningRef.current = false;
    setMorning(false);
    setRows({});
    setAnnounce('Back to 23:47.');
    if (reduced) {
      p.jump(0);
      sp.jump(0);
      return;
    }
    animate(p, 0, { duration: 1.1, ease: [0.65, 0, 0.35, 1] });
  }, [reduced, p, sp]);

  // keyboard: one press runs the night (no hold needed); press again to rewind
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== ' ' && e.key !== 'Enter') return;
    e.preventDefault();
    if (e.repeat) return;
    if (morningRef.current) rewind();
    else startHold();
  };
  const onKeyUp = (e: React.KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Enter') e.preventDefault();
  };

  // idle nudge: if nobody touches the clock, it ticks forward and back once
  useEffect(() => {
    if (reduced) return;
    let count = 0;
    const id = window.setInterval(() => {
      if (interacted.current || morningRef.current || holding.current || count >= 2) return;
      count += 1;
      nudge.current = animate(p, [0, 0.09, 0], { duration: 1.6, times: [0, 0.35, 1], ease: 'easeInOut' });
    }, 4200);
    return () => window.clearInterval(id);
  }, [reduced, p]);

  const setRow = (id: string, state: RowState) => setRows((r) => ({ ...r, [id]: r[id] === state ? 'idle' : state }));
  const cleared = DIGEST.filter((s) => rows[s.id] === 'reviewed' || rows[s.id] === 'snoozed').length;
  const allClear = cleared === DIGEST.length;

  const L = layout;
  const caption = morning
    ? allClear
      ? 'All clear. See you tomorrow at 8:00.'
      : '08:00. Five saves back. Seven still down there, for another morning.'
    : hint === 'holding'
      ? 'Keep holding. Morning is coming.'
      : hint === 'nudge'
        ? 'Not yet. Hold until 08:00.'
        : 'Hold the clock to skip to 8:00 am.';

  return (
    <div
      ref={sceneRef}
      className="ls-sea"
      data-ready={L ? '' : undefined}
      data-morning={morning ? '' : undefined}
      style={
        L
          ? ({ height: L.height, '--water': `${L.water}px` } as React.CSSProperties)
          : undefined
      }
    >
      {/* sky */}
      <div className="ls-sky" aria-hidden>
        <div className="ls-sky-dawn" ref={skyDawn} />
        <div className="ls-sun" ref={sun} style={L ? { width: L.sun.size, height: L.sun.size } : undefined} />
      </div>

      {/* water */}
      <div className="ls-water" aria-hidden>
        <svg className="ls-wave" viewBox="0 0 1200 16" preserveAspectRatio="none">
          <path d="M0 8 Q 75 0 150 8 T 300 8 T 450 8 T 600 8 T 750 8 T 900 8 T 1050 8 T 1200 8 V16 H0Z" />
        </svg>
        <div className="ls-shallows" ref={shallows} />
        {L && <div className="ls-glint" ref={glint} style={{ left: L.sun.x - L.sun.size * 0.35, width: L.sun.size * 0.7 }} />}
      </div>

      {/* depth ruler: depth = age */}
      {L && !L.mobile && (
        <ol className="ls-ruler" aria-hidden style={{ left: Math.max(8, L.left - 40) }}>
          {DEPTH_MARKS.map((m) => (
            <li key={m.label} style={{ top: L.depthTop + m.d * L.depthRange + 18 }}>
              {m.label}
            </li>
          ))}
        </ol>
      )}

      {/* the ones that stay down */}
      {L &&
        SUNK.filter((s) => L.starts[s.id]).map((s) => {
          const st = L.starts[s.id];
          return (
            <div
              key={s.id}
              className="ls-card"
              aria-hidden
              style={{
                width: L.paper.w - L.paper.pad * 2,
                transform: `translate3d(${st.x}px, ${st.y}px, 0) rotate(${st.r}deg) scale(${st.s})`,
                opacity: 0.7 - st.d * 0.42,
                filter: `blur(${1 + st.d * 4}px) saturate(0.35) brightness(0.72)`,
              }}
            >
              <div className="ls-bob" style={{ animationDelay: `${-st.d * 7}s` }}>
                <SaveBody save={s} mobile={L.mobile} />
              </div>
            </div>
          );
        })}

      {/* where the digest will surface (desktop: it surfaces in the sky) */}
      {L && !L.mobile && (
        <div
          ref={ghost}
          className="ls-paper-ghost"
          aria-hidden
          style={{ left: L.paper.x, top: L.paper.y, width: L.paper.w, height: L.mobile ? L.paper.header + L.paper.row * 2 : L.paper.header + L.paper.row * 5 }}
        >
          <span className="ls-paper-ghost-time">08:00</span>
          <span>your digest surfaces here</span>
        </div>
      )}

      {/* the one control */}
      {L && (
        <div
          className="ls-dial-wrap"
          style={{ left: L.dial.cx - L.dial.size / 2, top: L.water - L.dial.size / 2, '--dial': `${L.dial.size}px` } as React.CSSProperties}
        >
          <button
            type="button"
            className="ls-dial"
            data-holding={hint === 'holding' ? '' : undefined}
            aria-describedby="ls-dial-caption"
            aria-label={morning ? 'It is 8:00 am. Press to go back to 23:47' : 'Skip to 8:00 am. Press and hold, or press Enter'}
            onPointerDown={(e) => {
              if (e.button !== 0) return;
              try {
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              } catch {
                /* synthetic or already-released pointer */
              }
              pressed.current = true;
              startHold();
            }}
            onPointerUp={() => {
              pressed.current = false;
              endHold();
            }}
            onPointerCancel={() => {
              pressed.current = false;
              endHold();
            }}
            onLostPointerCapture={endHold}
            onClick={(e) => {
              // pointer clicks after a hold land here; only the 08:00 state reacts
              if (e.detail === 0) return; // keyboard handled in onKeyDown
              if (swallowClick.current) {
                swallowClick.current = false;
                return;
              }
              if (morningRef.current) rewind();
            }}
            onKeyDown={onKeyDown}
            onKeyUp={onKeyUp}
            onContextMenu={(e) => e.preventDefault()}
          >
            <svg viewBox="0 0 100 100" aria-hidden className="ls-dial-ring">
              <circle cx="50" cy="50" r="46" pathLength={1} className="ls-dial-track" />
              <circle ref={arc} cx="50" cy="50" r="46" pathLength={1} className="ls-dial-arc" />
            </svg>
            <span className="ls-dial-face" aria-hidden>
              <span className="ls-dial-time" ref={clock}>
                {reduced ? '08:00' : '23:47'}
              </span>
              <span className="ls-dial-label">{morning ? 'again' : 'hold'}</span>
            </span>
          </button>
          <p id="ls-dial-caption" className="ls-dial-caption">
            {caption}
          </p>
        </div>
      )}

      {/* the digest sheet */}
      {L && (
        <section
          ref={paperEl}
          className="ls-paper"
          aria-label="Your 8:00 am digest (demo)"
          aria-hidden={!morning}
          inert={!morning}
          style={{ left: L.paper.x, top: L.paper.y, width: L.paper.w, minHeight: L.paper.h, '--row': `${L.paper.row}px`, '--paper-header': `${L.paper.header}px` } as React.CSSProperties}
        >
          <header className="ls-paper-head">
            <p className="ls-paper-from">
              <span>Resurface</span> <span aria-hidden>·</span> to you <span aria-hidden>·</span> 8:00 am
            </p>
            <h2 className="ls-paper-subject">
              {allClear ? 'All clear. See you tomorrow.' : 'Five saves worth your morning'}
            </h2>
            <p className="ls-paper-count" aria-label={`${cleared} of 5 cleared`}>
              {cleared}/5
            </p>
          </header>

          {/* row slots: snoozed notices sit here under the (sunk) row */}
          <ol className="ls-paper-slots" aria-hidden>
            {DIGEST.map((s) => (
              <li key={s.id} data-snoozed={rows[s.id] === 'snoozed' ? '' : undefined}>
                <span>Snoozed until tomorrow, 8:00</span>
              </li>
            ))}
          </ol>

        </section>
      )}

      {/* the ones that come back */}
      {L &&
        DIGEST.map((s) => {
          const state = rows[s.id] ?? 'idle';
          return (
            <div
              key={s.id}
              ref={(el) => {
                cardEls.current[s.id] = el;
              }}
              className="ls-card ls-card-rise"
              data-state={state}
              aria-hidden={!morning}
              style={{ width: L.paper.w - L.paper.pad * 2, height: L.paper.row }}
            >
              <div className="ls-bob" style={{ animationDelay: `${-L.starts[s.id].d * 7}s` }}>
                <div className="ls-row-sink">
                  <SaveBody save={s} mobile={L.mobile}>
                    <div className="ls-row-actions" inert={!morning}>
                      <button type="button" onClick={() => setRow(s.id, 'opened')} aria-pressed={state === 'opened'}>
                        {state === 'opened' ? 'Opened' : 'Open'}
                      </button>
                      <button type="button" onClick={() => setRow(s.id, 'reviewed')} aria-pressed={state === 'reviewed'}>
                        {state === 'reviewed' ? 'Reviewed ✓' : 'Reviewed'}
                      </button>
                      <button type="button" onClick={() => setRow(s.id, 'snoozed')} aria-pressed={state === 'snoozed'}>
                        {state === 'snoozed' ? 'Undo' : 'Snooze 1 day'}
                      </button>
                    </div>
                  </SaveBody>
                </div>
              </div>
            </div>
          );
        })}

      {/* the P.S.: the invite, after the rows in reading order */}
      {L && (
        <div
          ref={inviteEl}
          className="ls-paper-invite"
          aria-hidden={!morning}
          inert={!morning}
          style={{ left: L.paper.x, top: L.paper.y + L.paper.header + L.paper.row * 5, width: L.paper.w }}
        >
          <p className="ls-paper-invite-label">
            <span className="ls-paper-invite-mark" aria-hidden>P.S.</span>
            <span>
              <strong>Your invite.</strong> Resurface is invite-only while I let people in, a few at a time.
            </span>
          </p>
          <InviteForm source="landing-hero" />
          <p className="ls-paper-contact">
            Questions first? <a {...CONTACT_LINK}>Contact me</a>
          </p>
        </div>
      )}

      <p className="ls-sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}

function SaveBody({ save, mobile, children }: { save: Save; mobile: boolean; children?: React.ReactNode }) {
  return (
    <div className="ls-save" data-kind={save.kind} data-mobile={mobile ? '' : undefined} data-stacked={children ? '' : undefined}>
      {save.kind === 'yt' ? (
        <span className="ls-thumb" style={{ background: `var(--thumb-${save.tone})` }} aria-hidden>
          <span className="ls-thumb-play" />
          <span className="ls-thumb-len">{save.length}</span>
        </span>
      ) : (
        <span className="ls-avatar" style={{ background: `var(--thumb-${save.tone})` }} aria-hidden>
          {save.source.slice(1, 2).toUpperCase()}
        </span>
      )}
      <span className="ls-save-text">
        <span className="ls-save-meta">
          {save.kind === 'x' ? <XGlyph /> : <span className="ls-yt-dot" aria-hidden />}
          {save.source}
        </span>
        <span className="ls-save-title">{save.title}</span>
      </span>
      <span className="ls-save-age">{save.age}</span>
      {children}
    </div>
  );
}

function XGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-label="X" role="img" className="ls-x">
      <path
        fill="currentColor"
        d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58L16.67 19.2Z"
      />
    </svg>
  );
}
