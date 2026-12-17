import { MessageCircle, Phone, Send } from 'lucide-react';
import { copy, event } from '@/content/event';
import { Countdown } from './countdown';
import { Logo } from './logo';
import { Reveal } from './motion';

export function Finale() {
  return (
    <section className="relative isolate overflow-hidden pt-8 md:pt-12" aria-labelledby="finale-title">
      <div className="horizon -z-10 opacity-70" aria-hidden="true">
        <div className="planet" style={{ animation: 'none' }} />
      </div>

      <div className="container-x">
        <div className="divider mb-20 md:mb-32" />
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <p className="tabular eyebrow">
              {event.dateLabel} · {event.startTime}
            </p>
            <h2
              id="finale-title"
              className="mt-6 font-display text-[2.4rem] leading-[1.04] font-semibold tracking-[-0.04em] text-balance sm:text-6xl md:text-7xl"
            >
              {copy.finale.title}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">{copy.finale.lead}</p>
            <Countdown />
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <div className="glass p-6 md:p-8">
              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">{copy.contacts.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{copy.contacts.lead}</p>
              <a
                href={event.contacts.phoneHref}
                className="tabular mt-6 flex items-center gap-3 font-display text-2xl font-medium tracking-tight transition-colors hover:text-gold"
              >
                <Phone className="size-5 text-gold" strokeWidth={1.5} aria-hidden="true" />
                {event.contacts.phone}
              </a>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <a href={event.contacts.telegramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-3">
                  <Send className="size-4" strokeWidth={1.5} aria-hidden="true" />
                  {copy.contacts.telegram}
                </a>
                <a href={event.contacts.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-3">
                  <MessageCircle className="size-4" strokeWidth={1.5} aria-hidden="true" />
                  {copy.contacts.whatsapp}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <footer className="container-x mt-24 flex flex-col gap-6 border-t border-white/[0.07] py-10 text-sm text-faint md:mt-36 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <Logo className="h-5 w-auto opacity-80" />
          <span>{event.tagline}</span>
        </div>
        <nav aria-label="FlexSoft в сети" className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={event.contacts.website} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
            flexsoft.uz
          </a>
          {event.contacts.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
              {s.label}
            </a>
          ))}
        </nav>
      </footer>
    </section>
  );
}
