'use client';

import { useRef } from 'react';
import { m, useScroll, useSpring } from 'framer-motion';
import { copy, event, program } from '@/content/event';
import { Reveal } from './motion';

export function Program() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="program" className="relative py-20 md:py-32" aria-labelledby="program-title">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-28">
            <p className="eyebrow">{copy.program.eyebrow}</p>
            <h2
              id="program-title"
              className="mt-5 font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.035em] sm:text-5xl md:text-[3.5rem]"
            >
              {copy.program.title}
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-muted">{copy.program.lead}</p>
            <p className="tabular mt-8 text-sm text-faint">
              {event.startTime} — {event.endTime} · {event.duration}
            </p>
          </Reveal>
        </div>

        <ol ref={listRef} className="relative lg:col-span-8">
          {/* линия таймлайна и её «заполнение» при прокрутке */}
          <span className="absolute top-2 bottom-2 left-[5px] w-px bg-white/10 md:left-[9rem]" aria-hidden="true" />
          <m.span
            className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-gradient-to-b from-gold via-gold/70 to-gold/0 md:left-[9rem]"
            style={{ scaleY: progress }}
            aria-hidden="true"
          />
          {program.map((item, i) => (
            <Reveal
              as="li"
              key={item.start}
              delay={i * 0.04}
              className="relative grid gap-2 pb-10 pl-8 last:pb-0 md:grid-cols-[9rem_1fr] md:gap-0 md:pl-0"
            >
              <span
                className="absolute top-[0.45rem] left-0 size-[11px] rounded-full border border-gold/70 bg-ink-950 md:left-[calc(9rem-5px)]"
                aria-hidden="true"
              />
              <p className="tabular pt-0.5 text-sm font-medium whitespace-nowrap text-muted md:pr-8 md:text-right">
                <time>{item.start}</time>
                <span aria-hidden="true">–</span>
                <span className="sr-only"> до </span>
                <time>{item.end}</time>
              </p>
              <div className="md:pl-10">
                <div className="glass !rounded-2xl p-5 md:p-7">
                  <h3 className="font-display text-lg leading-snug font-semibold tracking-[-0.015em] text-balance md:text-xl">
                    {item.title}
                  </h3>
                  {item.speaker && (
                    <p className="mt-3 text-sm text-fg/90">
                      {item.speaker}
                      {item.role && <span className="block text-faint">{item.role}</span>}
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
