import { Language } from '../types';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBnDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => BN_DIGITS[Number(digit)] ?? digit);
}

export function formatNumber(value: number, lang: Language): string {
  const formatted = new Intl.NumberFormat('en-US').format(Math.round(value));
  return lang === 'bn' ? toBnDigits(formatted) : formatted;
}

export function formatPrice(amount: number, _lang?: Language): string {
  const formatted = new Intl.NumberFormat('en-US').format(Math.round(amount));
  return `৳ ${formatted}`;
}

export function formatOrderTime(iso: string, lang: Language): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}
