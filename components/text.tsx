import type { Text } from '@/content/event';

/**
 * Выводит текст. Если у текста два варианта (МФО / ломбард), в разметку попадают оба,
 * а лишний скрывает CSS по html[data-audience]: так нет мигания при загрузке.
 */
export function T({ v }: { v: Text }) {
  if (typeof v === 'string') return <>{v}</>;
  return (
    <>
      <span data-aud="mfo">{v.mfo}</span>
      <span data-aud="lombard">{v.lombard}</span>
    </>
  );
}
