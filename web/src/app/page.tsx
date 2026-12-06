import type { Metadata } from 'next';
import { Fraunces } from 'next/font/google';
import { Hero } from '@/components/landing/Hero';
import {
  Closing,
  Dashboard,
  Digest,
  HowItWorks,
  LandingFooter,
  LandingNav,
  SmallPrint,
  Why,
} from '@/components/landing/Story';
import './landing.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['SOFT', 'opsz'],
  variable: '--font-fraunces',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Resurface: your saves, actually acted on',
  description:
    'Resurface catches what you bookmark on X and save to YouTube Watch Later, and brings five of them back every morning in one email you can act on.',
};

export default function Home() {
  return (
    <div className={`ls-root ${fraunces.variable}`}>
      <a href="#main" className="ls-skip">
        Skip to content
      </a>
      <LandingNav />
      <main id="main">
        <Hero />
        <Why />
        <HowItWorks />
        <Digest />
        <Dashboard />
        <SmallPrint />
        <Closing />
      </main>
      <LandingFooter />
    </div>
  );
}
