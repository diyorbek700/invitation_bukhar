'use client';

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { audiences, copy, event, type Audience } from '@/content/event';
import { useAudience } from './audience';
import { Logo } from './logo';

/** Первый экран «Кого вы представляете?». Скрывается CSS-правилом, если тип уже известен. */
export function AudienceGate() {
  const { setAudience } = useAudience();
  const [closing, setClosing] = useState(false);

  // Пока экран открыт, остальная страница недоступна для клавиатуры и скринридеров
  useEffect(() => {
    const content = document.getElementById('content');
    if (!content) return;
    const open = !document.documentElement.hasAttribute('data-audience');
    if (open) content.setAttribute('inert', '');
    return () => content.removeAttribute('inert');
  }, []);

  function choose(a: Audience, e: React.MouseEvent) {
    e.preventDefault();
    setClosing(true);
    document.getElementById('content')?.removeAttribute('inert');
    window.setTimeout(() => {
      setAudience(a);
      window.scrollTo({ top: 0 });
      document.getElementById('main-title')?.focus({ preventScroll: true });
    }, 450);
  }

  return (
    <div
      className="audience-gate fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink-950"
      data-closing={closing}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gate-title"
    >
      <div className="horizon" aria-hidden="true">
        <div className="stars" />
        <div className="planet" />
      </div>

      <div className="container-x relative flex flex-1 flex-col py-6 md:py-10">
        <div className="fade-up">
          <Logo />
        </div>

        <div className="my-auto max-w-3xl py-14">
          <p className="eyebrow fade-up" style={{ animationDelay: '80ms' }}>
            {copy.gate.eyebrow}
          </p>
          <h1
            id="gate-title"
            className="fade-up mt-6 font-display text-[2.5rem] leading-[1.04] font-semibold tracking-[-0.035em] text-balance sm:text-6xl md:text-7xl"
            style={{ animationDelay: '140ms' }}
          >
            {copy.gate.title}
          </h1>
          <p className="fade-up mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg" style={{ animationDelay: '200ms' }}>
            {copy.gate.lead}
          </p>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4">
            {(Object.keys(audiences) as Audience[]).map((a, i) => (
              <a
                key={a}
                href={`?type=${a}`}
                onClick={(e) => choose(a, e)}
                className="glass fade-up group flex items-center justify-between gap-4 !rounded-2xl p-5 transition-colors hover:border-gold/50 md:p-7"
                style={{ animationDelay: `${280 + i * 70}ms` }}
              >
                <span>
                  <span className="block font-display text-2xl font-semibold tracking-tight md:text-3xl">
                    {audiences[a].label}
                  </span>
                  <span className="mt-1 block text-sm text-muted">{audiences[a].hint}</span>
                </span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 text-gold transition-all duration-500 group-hover:translate-x-1 group-hover:border-gold/60">
                  <ArrowRight className="size-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>

        <p className="fade-up text-sm text-faint" style={{ animationDelay: '420ms' }}>
          Деловой завтрак · {event.dateLabel}, {event.startTime} · {event.venue.city}
        </p>
      </div>
    </div>
  );
}
