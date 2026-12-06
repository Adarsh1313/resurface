'use client';

import { useId } from 'react';
import { useWaitlist } from '@/components/WaitlistForm';

/** The waitlist, set on paper. Used in the hero digest and the closing note. */
export function InviteForm({ source, tabbable = true }: { source: string; tabbable?: boolean }) {
  const { email, setEmail, state, message, submit } = useWaitlist(source);
  const inputId = useId();
  const msgId = useId();
  const tab = tabbable ? undefined : -1;

  if (state === 'done') {
    return (
      <p className="ls-invite-done" role="status">
        <span aria-hidden className="ls-invite-tick">✓</span>
        You&rsquo;re on the list. Your invite arrives by email, probably at 8:00 am.
      </p>
    );
  }

  return (
    <form className="ls-invite-form" onSubmit={submit} noValidate={false}>
      <label htmlFor={inputId} className="ls-sr-only">
        Email address
      </label>
      <input
        id={inputId}
        type="email"
        required
        autoComplete="email"
        inputMode="email"
        placeholder="you@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-describedby={state === 'error' ? msgId : undefined}
        aria-invalid={state === 'error' || undefined}
        tabIndex={tab}
      />
      <button type="submit" disabled={state === 'loading'} tabIndex={tab}>
        {state === 'loading' ? 'Sending…' : 'Request invite'}
      </button>
      {state === 'error' && (
        <p id={msgId} className="ls-invite-error" role="alert">
          <span aria-hidden>!</span> {message}
        </p>
      )}
    </form>
  );
}
