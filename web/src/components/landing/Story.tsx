import Image from 'next/image';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { DigestSchedule } from './DigestSchedule';
import { InviteForm } from './InviteForm';
import { CONTACT_LINK } from './contact';

export function LandingNav() {
  return (
    <header className="ls-nav">
      <div className="ls-page ls-nav-inner">
        <Link href="/" aria-label="Resurface home" className="ls-nav-logo">
          <Logo size={20} wordSize={15} />
        </Link>
        <nav aria-label="Main">
          <a href="#how">How it works</a>
          <Link href="/login">Sign in</Link>
          <a href="#invite" className="ls-nav-invite">
            Request invite
          </a>
        </nav>
      </div>
    </header>
  );
}

export function Why() {
  return (
    <section className="ls-section ls-why" aria-labelledby="ls-why-title">
      <div className="ls-page ls-why-inner">
        <p className="ls-label">why this exists</p>
        <h2 id="ls-why-title" className="ls-why-quote">
          Saving feels like doing something. That&rsquo;s the&nbsp;trap.
        </h2>
        <div className="ls-why-body">
          <p>
            Every bookmark is a small promise to come back. X makes saving one tap and coming back nearly impossible:
            bookmarks are a flat list you can&rsquo;t search. YouTube&rsquo;s Watch Later just grows. Read-later apps
            are built for articles, not tweets and videos.
          </p>
          <p>
            So I built the loop I wanted: catch the save where it happens, bring a few back when I have a minute, and
            make dealing with each one a single click.
          </p>
          <p className="ls-why-sign">Adarsh, building Resurface</p>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    n: '01',
    title: 'Save like you always do',
    body: 'Bookmark a post on X or save a video on YouTube. The Chrome extension catches it quietly, and offers a topic or a reminder if you want one. Failed saves retry on their own.',
    art: 'capture',
  },
  {
    n: '02',
    title: 'It sorts itself',
    body: 'Every save lands in one dashboard, tagged into topics. Filter by platform, status or topic. Review, snooze, remind or trash.',
    art: 'sort',
  },
  {
    n: '03',
    title: 'Five come back',
    body: 'Daily or weekly, on your days, at your time. Each save in the email has Open, Mark reviewed and Snooze 1 day, and they work straight from your inbox.',
    art: 'resurface',
  },
] as const;

export function HowItWorks() {
  return (
    <section id="how" className="ls-section ls-how" aria-labelledby="ls-how-title">
      <div className="ls-page">
        <p className="ls-label">how it works</p>
        <h2 id="ls-how-title" className="ls-h2">
          Save, sink, surface.
        </h2>
        <ol className="ls-steps">
          {STEPS.map((s) => (
            <li key={s.n} className="ls-step">
              <StepArt kind={s.art} />
              <p className="ls-step-n">{s.n}</p>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function StepArt({ kind }: { kind: 'capture' | 'sort' | 'resurface' }) {
  if (kind === 'capture') {
    return (
      <div className="ls-art ls-art-capture" aria-hidden>
        <div className="ls-art-toast">
          <span className="ls-art-dot" />
          <span>Saved to Resurface</span>
        </div>
        <div className="ls-art-chips">
          <span>design</span>
          <span data-on="">pricing</span>
          <span>+ remind me</span>
        </div>
      </div>
    );
  }
  if (kind === 'sort') {
    return (
      <div className="ls-art ls-art-sort" aria-hidden>
        {[
          ['X', 'pricing', 'pending'],
          ['YT', 'cooking', 'snoozed'],
          ['X', 'design', 'reviewed'],
        ].map(([p, t, s]) => (
          <div key={t} className="ls-art-line">
            <span className="ls-art-plat">{p}</span>
            <span className="ls-art-topic">{t}</span>
            <span className="ls-art-status" data-s={s}>
              {s}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="ls-art ls-art-resurface" aria-hidden>
      <div className="ls-art-mail">
        <p>8:00 am · Your digest</p>
        <div className="ls-art-mail-row">
          <span />
          <span />
        </div>
        <div className="ls-art-mail-btns">
          <span>Open</span>
          <span>Mark reviewed</span>
          <span>Snooze 1 day</span>
        </div>
      </div>
    </div>
  );
}

export function Digest() {
  return (
    <section className="ls-section ls-digest" aria-labelledby="ls-digest-title">
      <div className="ls-page ls-split">
        <div>
          <p className="ls-label">the digest</p>
          <h2 id="ls-digest-title" className="ls-h2">
            Five saves. One email. Three buttons.
          </h2>
          <ul className="ls-facts">
            <li>
              <strong>Oldest first.</strong> Anything with a reminder this week comes first, then the saves that have waited longest. The deep ones get their turn.
            </li>
            <li>
              <strong>Acted on in place.</strong> Open, mark reviewed or snooze without signing in. Each button is a
              signed one-click link.
            </li>
            <li>
              <strong>Reminders too.</strong> Want one back on Friday at 6? It arrives by email at the minute you
              picked.
            </li>
          </ul>
        </div>
        <DigestSchedule />
      </div>
    </section>
  );
}

const CARDS = [
  ['Rescue rate', 'How many saves you actually came back to, and how long it took.'],
  ['Backlog debt', 'Hours of video and reading still in the queue.'],
  ['Graveyard', 'Saves untouched for 30+ days, one click from a reminder.'],
  ['Save clock', 'When in the week you hit bookmark.'],
  ['Topic drift', 'What you’ve been into, week by week.'],
  ['Who you save', 'The people you save most, and how many you read.'],
] as const;

export function Dashboard() {
  return (
    <section className="ls-section ls-dash" aria-labelledby="ls-dash-title">
      <div className="ls-page">
        <p className="ls-label">the dashboard</p>
        <h2 id="ls-dash-title" className="ls-h2">
          Your habits, not a list.
        </h2>
        <div className="ls-dash-grid">
          <figure className="ls-dash-shot">
            <Image
              src="/landing/dashboard-cards.webp"
              alt="Resurface dashboard cards: a 39% rescue rate ring, a weekly rhythm chart of saved versus reviewed, 22 hours 47 minutes of backlog debt, a save clock heatmap and a platform split of 93 saves."
              width={816}
              height={499}
              sizes="(max-width: 760px) 100vw, 640px"
            />
          </figure>
          <dl className="ls-dash-cards">
            {CARDS.map(([t, d]) => (
              <div key={t}>
                <dt>{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

const SMALL_PRINT = [
  ['Free', 'Runs on free tiers. No card, no trial clock.'],
  ['Private', 'The extension only sees what you save on X and YouTube. No third-party analytics.'],
  ['Chrome', 'A Manifest V3 extension. X and YouTube today.'],
  ['Yours', 'Export everything, or delete your account and every save with it.'],
] as const;

export function SmallPrint() {
  return (
    <section className="ls-section ls-small" aria-label="The small print">
      <div className="ls-page">
        <dl className="ls-small-grid">
          {SMALL_PRINT.map(([t, d]) => (
            <div key={t}>
              <dt>{t}</dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section id="invite" className="ls-section ls-closing" aria-labelledby="ls-closing-title">
      <div className="ls-page ls-closing-inner">
        <h2 id="ls-closing-title" className="ls-closing-title">
          See you at <span className="ls-mono-num">8:00</span>.
        </h2>
        <div className="ls-closing-paper">
          <p>
            Resurface is invite-only for now. Leave your email and I&rsquo;ll send an invite as soon as there&rsquo;s
            room.
          </p>
          <InviteForm source="landing-footer" />
          <p className="ls-paper-contact">
            Something to ask first? <a {...CONTACT_LINK}>Contact me</a>
          </p>
        </div>
      </div>
    </section>
  );
}

export function LandingFooter() {
  return (
    <footer className="ls-footer">
      <div className="ls-page ls-footer-inner">
        <Logo size={16} wordSize={13} />
        <nav aria-label="Footer">
          <Link href="/login">Sign in</Link>
          <Link href="/privacy">Privacy</Link>
          <a {...CONTACT_LINK}>Contact</a>
        </nav>
      </div>
    </footer>
  );
}
