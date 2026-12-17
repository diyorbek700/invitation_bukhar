'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { m } from 'framer-motion';
import { ArrowRight, CalendarPlus, Check, LoaderCircle } from 'lucide-react';
import { copy, event } from '@/content/event';
import { googleCalendarUrl } from '@/lib/calendar';
import { formatPhone, phoneDigits, PHONE_DIGITS } from '@/lib/phone';
import { useAudience } from './audience';
import { Reveal } from './motion';
import { T } from './text';

type Field = 'name' | 'org' | 'position' | 'phone' | 'attending';
type Values = { name: string; org: string; position: string; phone: string; attending: '' | 'yes' | 'no' };
type Done = { attending: 'yes' | 'no'; name: string };

const STORAGE_KEY = 'fs-rsvp';
const t = copy.rsvp;

function validate(v: Values): Partial<Record<Field, string>> {
  const e: Partial<Record<Field, string>> = {};
  if (v.name.trim().split(/\s+/).filter(Boolean).length < 2) e.name = t.errors.name;
  if (v.org.trim().length < 2) e.org = t.errors.org;
  if (v.position.trim().length < 2) e.position = t.errors.position;
  if (v.phone.length !== PHONE_DIGITS) e.phone = t.errors.phone;
  if (!v.attending) e.attending = t.errors.attending;
  return e;
}

export function Rsvp() {
  const { audience } = useAudience();
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef(0);

  const [values, setValues] = useState<Values>({ name: '', org: '', position: '', phone: '', attending: '' });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [serverError, setServerError] = useState('');
  const [done, setDone] = useState<Done | null>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setDone(JSON.parse(saved));
    } catch {}
  }, []);

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (submitted) setErrors(validate(next));
  }

  function onPhoneChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    let digits = phoneDigits(raw);
    // Стёрли символ форматирования (скобку, дефис): стираем и предыдущую цифру
    if (raw.length < formatPhone(values.phone).length && digits === values.phone) digits = digits.slice(0, -1);
    update('phone', digits);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'loading') return;
    setSubmitted(true);
    const errs = validate(values);
    setErrors(errs);
    const first = (Object.keys(errs) as Field[])[0];
    if (first) {
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`);
      el?.focus();
      return;
    }

    setStatus('loading');
    setServerError('');
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          phone: formatPhone(values.phone),
          audience,
          website: fd.get('website'),
          startedAt: startedAt.current,
        }),
      });
      if (!res.ok) {
        setServerError(res.status === 429 ? t.errors.rateLimit : t.errors.network);
        setStatus('error');
        return;
      }
      const result: Done = { attending: values.attending as 'yes' | 'no', name: values.name.trim().split(/\s+/)[0] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
      } catch {}
      setStatus('idle');
      setDone(result);
    } catch {
      setServerError(t.errors.network);
      setStatus('error');
    }
  }

  function reset() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setDone(null);
    setSubmitted(false);
    setErrors({});
    startedAt.current = Date.now();
  }

  const fieldProps = (key: Exclude<Field, 'attending'>) => ({
    id: `${uid}-${key}`,
    'data-field': key,
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `${uid}-${key}-err` : undefined,
  });

  const textField = (key: 'name' | 'org' | 'position', label: string, placeholder: string, autoComplete: string) => (
    <div>
      <label htmlFor={`${uid}-${key}`} className="mb-2 block text-sm text-muted">
        {label}
      </label>
      <input
        {...fieldProps(key)}
        name={key}
        type="text"
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="field"
        value={values[key]}
        maxLength={160}
        onChange={(e) => update(key, e.target.value)}
        onBlur={() => submitted && setErrors(validate(values))}
      />
      <FieldError id={`${uid}-${key}-err`} msg={errors[key]} />
    </div>
  );

  return (
    <section id="rsvp" className="relative py-20 md:py-32" aria-labelledby="rsvp-title">
      <div
        className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-[60%] bg-[radial-gradient(50%_50%_at_70%_50%,rgb(70_110_230/0.14),transparent)]"
        aria-hidden="true"
      />
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2
            id="rsvp-title"
            className="mt-5 font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.035em] sm:text-5xl md:text-[3.5rem]"
          >
            {t.title}
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted md:text-lg">{t.lead}</p>
          <div className="divider my-8 max-w-md" />
          <dl className="grid max-w-md grid-cols-2 gap-6 text-sm">
            <div>
              <dt className="text-faint">Когда</dt>
              <dd className="mt-1 text-fg">
                {event.dateLabel}, {event.startTime}
              </dd>
            </div>
            <div>
              <dt className="text-faint">Где</dt>
              <dd className="mt-1 text-fg">
                {event.venue.name}, {event.venue.city}
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="glass p-6 sm:p-8 md:p-10" aria-live="polite">
            {done ? (
              <m.div
                key="done"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="py-6 md:py-10"
              >
                <span className="grid size-14 place-items-center rounded-full border border-gold/50 bg-gold/10 text-gold shadow-[0_0_40px_rgb(232_184_109/0.25)]">
                  <Check className="size-6" strokeWidth={1.5} aria-hidden="true" />
                </span>
                {done.attending === 'yes' ? (
                  <>
                    <h3 className="mt-8 font-display text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
                      {t.success.yesTitle}
                      {done.name ? `, ${done.name}` : ''}
                    </h3>
                    <p className="mt-4 max-w-md leading-relaxed text-muted">{t.success.yesBody}</p>
                    <p className="mt-6 text-fg">
                      {event.dateLabel}, {event.weekday} · {event.startTime} · {event.venue.name}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <a href="/event.ics" download className="btn btn-ghost">
                        <CalendarPlus className="size-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
                        {copy.details.addToCalendar}
                      </a>
                      <a href={googleCalendarUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                        {copy.details.googleCalendarLabel}
                      </a>
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="mt-8 font-display text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
                      {t.success.noTitle}
                    </h3>
                    <p className="mt-4 max-w-md leading-relaxed text-muted">{t.success.noBody}</p>
                  </>
                )}
                <button type="button" onClick={reset} className="mt-10 text-sm text-faint underline decoration-white/20 underline-offset-4 hover:text-fg">
                  {t.success.again}
                </button>
              </m.div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  {textField('name', t.fields.name.label, t.fields.name.placeholder, 'name')}
                  {textField(
                    'org',
                    t.fields.org.label,
                    t.fields.org.placeholder[audience ?? 'mfo'],
                    'organization',
                  )}
                  {textField('position', t.fields.position.label, t.fields.position.placeholder, 'organization-title')}
                  <div>
                    <label htmlFor={`${uid}-phone`} className="mb-2 block text-sm text-muted">
                      {t.fields.phone.label}
                    </label>
                    <input
                      {...fieldProps('phone')}
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder={t.fields.phone.placeholder}
                      className="field tabular"
                      value={formatPhone(values.phone)}
                      onChange={onPhoneChange}
                      onBlur={() => submitted && setErrors(validate(values))}
                    />
                    <FieldError id={`${uid}-phone-err`} msg={errors.phone} />
                  </div>
                </div>

                <fieldset aria-describedby={errors.attending ? `${uid}-att-err` : undefined}>
                  <legend className="mb-2 text-sm text-muted">{t.fields.attending.label}</legend>
                  <div className="grid grid-cols-2 gap-3">
                    {(['yes', 'no'] as const).map((opt, i) => (
                      <label
                        key={opt}
                        className={`relative flex min-h-[3.25rem] cursor-pointer items-center justify-center gap-2 rounded-[0.875rem] border px-4 text-[0.9375rem] font-medium transition-all has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold ${
                          values.attending === opt
                            ? opt === 'yes'
                              ? 'border-gold/70 bg-gold/[0.12] text-fg'
                              : 'border-white/40 bg-white/[0.08] text-fg'
                            : errors.attending
                              ? 'border-[#f08a8a] text-muted'
                              : 'border-white/12 text-muted hover:border-white/25 hover:text-fg'
                        }`}
                      >
                        <input
                          type="radio"
                          name="attending"
                          value={opt}
                          checked={values.attending === opt}
                          onChange={() => update('attending', opt)}
                          className="sr-only"
                          data-field={i === 0 ? 'attending' : undefined}
                        />
                        {values.attending === opt && <Check className="size-4" strokeWidth={2} aria-hidden="true" />}
                        {opt === 'yes' ? t.fields.attending.yes : t.fields.attending.no}
                      </label>
                    ))}
                  </div>
                  <FieldError id={`${uid}-att-err`} msg={errors.attending} />
                  {values.attending === 'no' && (
                    <p className="mt-3 text-sm text-muted">{t.success.noTitle} {t.success.noBody}</p>
                  )}
                </fieldset>

                {/* Honeypot: скрыто от людей, боты заполняют */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label>
                    Сайт
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
                  </label>
                </div>

                {serverError && (
                  <p role="alert" className="rounded-xl border border-[#f08a8a]/40 bg-[#f08a8a]/10 px-4 py-3 text-sm text-[#ffc9c9]">
                    {serverError}
                  </p>
                )}

                <div className="mt-2 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-faint">{t.privacy}</p>
                  <button type="submit" className="btn btn-gold sm:min-w-52" disabled={status === 'loading'} aria-busy={status === 'loading'}>
                    {status === 'loading' ? (
                      <>
                        <LoaderCircle className="size-4 animate-spin" strokeWidth={2} aria-hidden="true" />
                        {t.submitting}
                      </>
                    ) : (
                      <>
                        {t.submit}
                        <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
                <p className="sr-only">
                  Тип организации: <T v={{ mfo: 'МФО', lombard: 'Ломбард' }} />
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} className="mt-2 text-sm text-[#ffb4b4]">
      {msg}
    </p>
  );
}
