export type Lang = 'bn' | 'en';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBnDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

export function formatNum(input: string | number, lang: Lang): string {
  const s = typeof input === 'number' ? input.toLocaleString('en-US') : input;
  return lang === 'bn' ? toBnDigits(s) : s;
}

export function pick(lang: Lang, bn: string, en: string): string {
  return lang === 'bn' ? bn : en;
}

const BN_MONTHS = [
  'জানুয়ারি',
  'ফেব্রুয়ারি',
  'মার্চ',
  'এপ্রিল',
  'মে',
  'জুন',
  'জুলাই',
  'আগস্ট',
  'সেপ্টেম্বর',
  'অক্টোবর',
  'নভেম্বর',
  'ডিসেম্বর',
];

const BN_DAYS = [
  'রবিবার',
  'সোমবার',
  'মঙ্গলবার',
  'বুধবার',
  'বৃহস্পতিবার',
  'শুক্রবার',
  'শনিবার',
];

export function formatHeaderDate(lang: Lang, date = new Date()): string {
  if (lang === 'bn') {
    const dayName = BN_DAYS[date.getDay()];
    const day = toBnDigits(date.getDate());
    const month = BN_MONTHS[date.getMonth()];
    const year = toBnDigits(date.getFullYear());
    return `${dayName}, ${day} ${month} ${year}`;
  }
  return date.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function normalizeUnicodeBn(text: string): string {
  // Enforce canonical স্থ (U+09B8 U+09CD U+09A5) instead of broken স্হ (U+09B8 U+09CD U+09B9)
  return text.replace(/\u09B8\u09CD\u09B9/g, '\u09B8\u09CD\u09A5');
}

export function downloadTextFile(filename: string, content: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
