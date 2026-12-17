import { Reveal } from './motion';

export function SectionHead({
  id,
  eyebrow,
  title,
  lead,
  className = '',
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: React.ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={className}>
      <p className="eyebrow">{eyebrow}</p>
      <h2
        id={id}
        className="mt-5 max-w-3xl font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-5xl md:text-[3.5rem]"
      >
        {title}
      </h2>
      {lead && <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">{lead}</p>}
    </Reveal>
  );
}
