'use client';

import { useEffect, useState } from 'react';
import { copy, event } from '@/content/event';

const target = new Date(event.startsAt).getTime();

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
}

export function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (now !== null && now >= target) {
    return <p className="mt-10 text-lg text-muted">{copy.finale.past}</p>;
  }

  const values = now === null ? null : parts(target - now);
  const label = values
    ? `${copy.finale.countdownLabel}: ${values[0]} ${copy.finale.units[0]}, ${values[1]} ${copy.finale.units[1]}, ${values[2]} ${copy.finale.units[2]}`
    : copy.finale.countdownLabel;

  return (
    <div className="mt-12" role="timer" aria-label={label}>
      <p className="text-xs tracking-[0.16em] text-faint uppercase" aria-hidden="true">
        {copy.finale.countdownLabel}
      </p>
      <div className="mt-4 grid max-w-xl grid-cols-4 gap-2 sm:gap-3" aria-hidden="true">
        {copy.finale.units.map((unit, i) => (
          <div key={unit} className="glass !rounded-2xl px-2 py-4 text-center sm:py-5">
            <p className="tabular font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              {values ? String(values[i]).padStart(2, '0') : '--'}
            </p>
            <p className="mt-1 text-xs text-faint sm:text-sm">{unit}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
