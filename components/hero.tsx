import { ArrowRight } from 'lucide-react';
import { copy, event } from '@/content/event';
import { T } from './text';

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-16" aria-labelledby="main-title">
      <div className="horizon -z-10" aria-hidden="true">
        <div className="stars" />
        <div className="planet" />
      </div>

      <div className="container-x grid flex-1 content-center gap-10 py-10 md:py-16 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-28">
        <div className="lg:col-span-7">
          <p className="eyebrow fade-up">
            <T v={copy.hero.eyebrow} />
          </p>
          <h1
            id="main-title"
            tabIndex={-1}
            className="fade-up mt-6 font-display text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.04em] outline-none sm:text-6xl md:text-7xl xl:text-[5.5rem]"
            style={{ animationDelay: '80ms' }}
          >
            {copy.hero.titleTop}
            <span className="block bg-gradient-to-b from-white via-[#dfe5f3] to-[#8f9cbd] bg-clip-text text-transparent">
              {copy.hero.titleBottom}
            </span>
          </h1>
          <p
            className="fade-up mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg"
            style={{ animationDelay: '160ms' }}
          >
            <T v={copy.hero.lead} />
          </p>
          <div className="fade-up mt-9 hidden flex-wrap gap-3 lg:flex" style={{ animationDelay: '240ms' }}>
            <a href="#rsvp" className="btn btn-gold">
              {copy.hero.ctaPrimary}
              <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a href="#program" className="btn btn-ghost">
              {copy.hero.ctaSecondary}
            </a>
          </div>
        </div>

        {/* Билет: дата, время и место видны на первом экране */}
        <div className="fade-up lg:col-span-5" style={{ animationDelay: '220ms' }}>
          <div className="glass overflow-hidden">
            <div className="flex items-end justify-between gap-4 p-6 md:p-8">
              <div>
                <p className="text-xs tracking-[0.16em] text-faint uppercase">Дата</p>
                <p className="mt-2 font-display text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
                  {event.dateLabel}
                </p>
                <p className="mt-1 text-muted first-letter:uppercase">{event.weekday}</p>
              </div>
              <div className="text-right">
                <p className="text-xs tracking-[0.16em] text-faint uppercase">Время</p>
                <p className="tabular mt-2 font-display text-2xl font-medium tracking-tight text-gold md:text-3xl">
                  {event.startTime}
                </p>
                <p className="tabular mt-1 text-muted">до {event.endTime}</p>
              </div>
            </div>
            <div className="relative mx-6 md:mx-8" aria-hidden="true">
              <div className="border-t border-dashed border-white/15" />
            </div>
            <div className="p-6 md:p-8">
              <p className="text-xs tracking-[0.16em] text-faint uppercase">Место</p>
              <p className="mt-2 text-lg font-medium">{event.venue.name}</p>
              <p className="text-muted">
                {event.venue.address}, {event.venue.city}
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-[1fr_auto] gap-3 lg:hidden">
            <a href="#rsvp" className="btn btn-gold !px-4">
              {copy.hero.ctaPrimary}
            </a>
            <a href="#program" className="btn btn-ghost !px-4">
              {copy.hero.ctaSecondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
