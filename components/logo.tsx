/** Логотип берётся из public/logo.svg: замените файл, и он обновится везде */
export function Logo({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/logo.svg" alt="FlexSoft" width={132} height={24} className={className} />
  );
}
