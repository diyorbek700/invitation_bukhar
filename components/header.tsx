'use client';

import { useEffect, useState } from 'react';
import { audiences, copy, type Audience } from '@/content/event';
import { useAudience } from './audience';
import { Logo } from './logo';

export function Header() {
  const { audience, setAudience } = useAudience();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? 'border-b border-white/[0.07] bg-ink-950/70 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <a href="#top" aria-label="FlexSoft, наверх" className="shrink-0">
          <Logo />
        </a>

        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label="Тип организации"
            className="flex rounded-full border border-white/10 bg-white/[0.03] p-1 text-sm"
          >
            {(Object.keys(audiences) as Audience[]).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAudience(a)}
                aria-pressed={audience === a}
                className={`seg-${a} rounded-full px-3.5 py-1.5 text-faint transition-colors hover:text-fg`}
              >
                {audiences[a].label}
              </button>
            ))}
          </div>
          <a href="#rsvp" className="btn btn-gold hidden !min-h-10 !px-5 !text-sm md:inline-flex">
            {copy.hero.ctaPrimary}
          </a>
        </div>
      </div>
    </header>
  );
}
