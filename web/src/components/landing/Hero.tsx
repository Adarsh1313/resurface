'use client';

import { useRef } from 'react';
import { SaveSea } from './SaveSea';

export function Hero() {
  const copyRef = useRef<HTMLDivElement | null>(null);
  return (
    <section className="ls-hero" aria-labelledby="ls-hero-title">
      <div className="ls-page ls-hero-copy" ref={copyRef}>
        <p className="ls-kicker">for X bookmarks and YouTube Watch Later</p>
        <h1 id="ls-hero-title" className="ls-hero-title">
          Your saves, <em>actually</em> acted&nbsp;on.
        </h1>
        <p className="ls-hero-lede">
          Everything you save sinks. Resurface brings five of those saves back every morning in one email, with
          buttons that let you deal with each one in a click.
        </p>
      </div>
      <SaveSea copyRef={copyRef} />
    </section>
  );
}
