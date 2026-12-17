/** Локальная часть узбекского номера после +998: 9 цифр */
export const PHONE_DIGITS = 9;

/** Достаёт до 9 цифр номера из ввода, отбрасывая код страны 998 */
export function phoneDigits(input: string): string {
  const s = input.trim();
  let digits: string;
  if (s.startsWith('+998')) {
    digits = s.slice(4).replace(/\D/g, '');
  } else {
    digits = s.replace(/\D/g, '');
    // 998901234567 → 901234567; короткие номера не трогаем: «99 8…» — валидный код оператора
    if (digits.length > PHONE_DIGITS && digits.startsWith('998')) digits = digits.slice(3);
  }
  return digits.slice(0, PHONE_DIGITS);
}

/** 901234567 → +998 (90) 123-45-67; неполный номер форматируется частично */
export function formatPhone(digits: string): string {
  if (!digits) return '';
  const d = digits;
  let out = '+998 (' + d.slice(0, 2);
  if (d.length >= 2) out += ') ';
  if (d.length > 2) out += d.slice(2, 5);
  if (d.length > 5) out += '-' + d.slice(5, 7);
  if (d.length > 7) out += '-' + d.slice(7, 9);
  return out;
}
