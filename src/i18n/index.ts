import en from './en.json';
import vi from './vi.json';
import ja from './ja.json';

export const locales = ['en', 'vi', 'ja'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeInfo = {
  en: { label: 'English', code: 'EN', dateLocale: 'en-US', ogLocale: 'en_US' },
  vi: { label: 'Tiếng Việt', code: 'VI', dateLocale: 'vi-VN', ogLocale: 'vi_VN' },
  ja: { label: '日本語', code: 'JA', dateLocale: 'ja-JP', ogLocale: 'ja_JP' },
} as const satisfies Record<Locale, { label: string; code: string; dateLocale: string; ogLocale: string }>;

export type UIKey = keyof typeof en;
const ui: Record<Locale, Record<UIKey, string>> = { en, vi, ja };

export type Localized<T> = Record<Locale, T>;

export function getLocale(value: string | undefined): Locale {
  return locales.includes(value as Locale) ? (value as Locale) : defaultLocale;
}

export function nextLocale(lang: Locale): Locale {
  return locales[(locales.indexOf(lang) + 1) % locales.length]!;
}

export function localizedPath(path: string, lang: Locale): string {
  const base = path.replace(/^\/(?:vi|ja)(?=\/|$)/, '') || '/';
  const clean = base.startsWith('/') ? base : `/${base}`;
  if (lang === defaultLocale) return clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

export function getT(lang: Locale) {
  return (key: UIKey, vars: Record<string, string> = {}): string =>
    Object.entries(vars).reduce(
      (text, [name, value]) => text.replace(`{${name}}`, value),
      ui[lang][key],
    );
}
