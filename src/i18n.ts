import fs from 'fs';
import path from 'path';

type LocaleData = Record<string, string>;

const localeCache: Record<string, LocaleData> = {};

function loadLocale(locale: string): LocaleData {
  if (localeCache[locale]) return localeCache[locale];
  const filePath = path.join(__dirname, 'locales', `${locale}.json`);
  if (!fs.existsSync(filePath)) {
    if (locale !== 'en') return loadLocale('en');
    return {};
  }
  const raw = fs.readFileSync(filePath, 'utf-8');
  localeCache[locale] = JSON.parse(raw);
  return localeCache[locale];
}

export function t(key: string, locale: string): string {
  const data = loadLocale(locale);
  if (data[key] !== undefined) return data[key];
  if (locale !== 'en') {
    const enData = loadLocale('en');
    if (enData[key] !== undefined) return enData[key];
  }
  return key;
}

export function getLocale(langParam?: string, cookieLang?: string): string {
  if (langParam === 'ar' || langParam === 'en') return langParam;
  if (cookieLang === 'ar' || cookieLang === 'en') return cookieLang;
  return 'en';
}
