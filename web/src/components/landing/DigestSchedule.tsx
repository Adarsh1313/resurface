'use client';

import { useState } from 'react';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
const TIMES = ['7:00', '8:00', '12:30', '18:00', '21:00'] as const;

function listDays(on: boolean[]) {
  const picked = DAYS.filter((_, i) => on[i]);
  if (picked.length === 7) return 'every day';
  if (picked.length === 5 && on.slice(0, 5).every(Boolean)) return 'on weekdays';
  if (picked.length === 2 && on[5] && on[6]) return 'on weekends';
  if (picked.length === 1) return `every ${picked[0]}`;
  return `on ${picked.slice(0, -1).join(', ')} and ${picked.at(-1)}`;
}

/** A small, real-feeling piece of the settings page: pick days and a time. */
export function DigestSchedule() {
  const [on, setOn] = useState([true, false, true, false, true, false, false]);
  const [time, setTime] = useState<(typeof TIMES)[number]>('8:00');
  const count = on.filter(Boolean).length;

  return (
    <div className="ls-schedule">
      <fieldset>
        <legend>Days</legend>
        <div className="ls-schedule-days">
          {DAYS.map((d, i) => (
            <button
              key={d}
              type="button"
              aria-pressed={on[i]}
              onClick={() => {
                if (on[i] && count === 1) return; // keep at least one day
                setOn((prev) => prev.map((v, j) => (j === i ? !v : v)));
              }}
            >
              {d}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Time</legend>
        <div className="ls-schedule-times">
          {TIMES.map((t) => (
            <button key={t} type="button" aria-pressed={time === t} onClick={() => setTime(t)}>
              {t}
            </button>
          ))}
        </div>
      </fieldset>
      <p className="ls-schedule-out" aria-live="polite">
        Your digest arrives <strong>{listDays(on)}</strong> at <strong>{time}</strong>, in your timezone.
      </p>
    </div>
  );
}
