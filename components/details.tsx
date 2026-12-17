import { ArrowUpRight, CalendarPlus, MapPin } from 'lucide-react';
import { copy, event } from '@/content/event';
import { googleCalendarUrl } from '@/lib/calendar';
import { Reveal } from './motion';
import { SectionHead } from './section-head';

const WEEK = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];

/** Сетка месяца события (неделя с понедельника), считается из event.startsAt */
function monthGrid() {
  const [y, mo, d] = event.startsAt.slice(0, 10).split('-').map(Number);
  const first = new Date(Date.UTC(y, mo - 1, 1));
  const offset = (first.getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(y, mo, 0)).getUTCDate();
  const cells: (number | null)[] = Array(offset).fill(null);
  for (let i = 1; i <= days; i++) cells.push(i);
  while (cells.length % 7) cells.push(null);
  return { cells, day: d, title: `${MONTHS[mo - 1]} ${y}` };
}

export function Details() {
  const { cells, day, title } = monthGrid();

  return (
    <section className="relative py-20 md:py-32" aria-labelledby="details-title">
      <div className="container-x">
        <SectionHead id="details-title" eyebrow={copy.details.eyebrow} title={copy.details.title} />

        <div className="mt-12 grid gap-4 md:mt-16 md:gap-6 lg:grid-cols-2">
          {/* Дата */}
          <Reveal className="glass flex flex-col p-6 md:p-10">
            <div className="flex flex-wrap items-start justify-between gap-8">
              <div>
                <p className="font-display text-4xl font-semibold tracking-[-0.03em] md:text-5xl">{event.dateLabel}</p>
                <p className="mt-1 text-muted first-letter:uppercase">{event.weekday}</p>
                <dl className="mt-8 grid grid-cols-3 gap-6 text-sm">
                  <div>
                    <dt className="text-faint">{copy.details.start}</dt>
                    <dd className="tabular mt-1 font-display text-xl font-medium text-gold">{event.startTime}</dd>
                  </div>
                  <div>
                    <dt className="text-faint">{copy.details.end}</dt>
                    <dd className="tabular mt-1 font-display text-xl font-medium">{event.endTime}</dd>
                  </div>
                  <div>
                    <dt className="text-faint">Формат</dt>
                    <dd className="mt-1 font-display text-xl font-medium">{event.duration}</dd>
                  </div>
                </dl>
              </div>

              <figure className="hidden w-[15.5rem] sm:block" aria-label={`Календарь: ${title}`}>
                <figcaption className="mb-3 text-xs tracking-[0.16em] text-faint uppercase">{title}</figcaption>
                <div className="tabular grid grid-cols-7 gap-1 text-center text-xs" aria-hidden="true">
                  {WEEK.map((w) => (
                    <span key={w} className="pb-1 text-faint">
                      {w}
                    </span>
                  ))}
                  {cells.map((c, i) => (
                    <span
                      key={i}
                      className={`grid aspect-square place-items-center rounded-lg ${
                        c === day
                          ? 'bg-gold font-semibold text-[#1b1406] shadow-[0_0_24px_rgb(232_184_109/0.45)]'
                          : c
                            ? 'text-muted'
                            : ''
                      }`}
                    >
                      {c ?? ''}
                    </span>
                  ))}
                </div>
              </figure>
            </div>

            <div className="mt-auto pt-10">
              <p className="mb-3 text-sm text-faint">{copy.details.addToCalendar}</p>
              <div className="flex flex-wrap gap-3">
                <a href="/event.ics" download className="btn btn-ghost">
                  <CalendarPlus className="size-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
                  {copy.details.icsLabel}
                </a>
                <a href={googleCalendarUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  {copy.details.googleCalendarLabel}
                  <ArrowUpRight className="size-4 text-faint" strokeWidth={1.5} aria-hidden="true" />
                  <span className="sr-only">(откроется в новой вкладке)</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Место */}
          <Reveal delay={0.08} className="glass flex flex-col overflow-hidden">
            <div className="relative h-44 overflow-hidden border-b border-white/[0.07] md:h-56" aria-hidden="true">
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    'linear-gradient(rgb(255 255 255 / 0.05) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.05) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                  maskImage: 'radial-gradient(70% 90% at 50% 55%, #000, transparent)',
                }}
              />
              <div className="absolute top-[38%] -left-10 h-px w-[130%] rotate-[-8deg] bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              <div className="absolute top-0 left-[58%] h-full w-px rotate-[14deg] bg-gradient-to-b from-transparent via-white/20 to-transparent" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="absolute inset-0 -m-6 rounded-full bg-gold/20 blur-xl" />
                <span className="relative grid size-12 place-items-center rounded-full border border-gold/50 bg-ink-950/80 text-gold">
                  <MapPin className="size-5" strokeWidth={1.5} />
                </span>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6 md:p-10">
              <p className="text-sm text-faint">{copy.details.venueLabel}</p>
              <p className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] md:text-4xl">{event.venue.name}</p>
              <p className="mt-2 text-muted">
                {event.venue.address}, {event.venue.city}
              </p>
              <p className="mt-1 text-sm text-faint">{event.venue.landmark}</p>
              <div className="mt-auto flex flex-wrap gap-3 pt-10">
                <a href={event.venue.yandexMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  {copy.details.yandexLabel}
                  <ArrowUpRight className="size-4 text-faint" strokeWidth={1.5} aria-hidden="true" />
                  <span className="sr-only">(откроется в новой вкладке)</span>
                </a>
                <a href={event.venue.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  {copy.details.googleMapsLabel}
                  <ArrowUpRight className="size-4 text-faint" strokeWidth={1.5} aria-hidden="true" />
                  <span className="sr-only">(откроется в новой вкладке)</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
