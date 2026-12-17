import { copy } from '@/content/event';
import { Counter } from './counter';
import { Reveal } from './motion';
import { T } from './text';

export function About() {
  return (
    <section className="relative py-20 md:py-32" aria-labelledby="about-title">
      <div className="container-x">
        <div className="divider mb-20 md:mb-32" />
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">{copy.about.eyebrow}</p>
            <h2
              id="about-title"
              className="mt-5 font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-5xl md:text-[3.5rem]"
            >
              {copy.about.title}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8 lg:pt-12">
            <p className="text-lg leading-relaxed text-fg md:text-xl">{copy.about.lead}</p>
            <p className="mt-5 leading-relaxed text-muted">
              <T v={copy.about.body} />
            </p>
          </Reveal>
        </div>

        <h3 className="sr-only">{copy.about.statsTitle}</h3>
        <ul className="mt-16 grid grid-cols-2 border-t border-white/[0.08] md:mt-24 lg:grid-cols-5">
          {copy.stats.map((s, i) => (
            <Reveal
              as="li"
              key={s.label}
              delay={i * 0.06}
              className={[
                'border-b border-white/[0.08] py-8 pr-4 lg:border-b-0 lg:py-10',
                i % 2 === 1 ? 'border-l pl-5' : '',
                i > 0 ? 'lg:border-l lg:pl-6' : '',
                i === copy.stats.length - 1 ? 'col-span-2 border-b-0 lg:col-span-1' : '',
              ].join(' ')}
            >
              <p className="font-display text-[2.75rem] leading-none font-semibold tracking-[-0.04em] text-gold md:text-6xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-sm text-muted md:text-base">{s.label}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
