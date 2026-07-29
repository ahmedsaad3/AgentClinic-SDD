import { Request, Response, NextFunction } from 'express';
import { t, getLocale } from '../i18n';

function parseCookies(req: Request): Record<string, string> {
  const cookieHeader = req.headers.cookie;
  if (!cookieHeader) return {};
  const cookies: Record<string, string> = {};
  cookieHeader.split(';').forEach((pair) => {
    const [key, ...rest] = pair.trim().split('=');
    cookies[key] = rest.join('=');
  });
  return cookies;
}

export function i18nMiddleware(req: Request, res: Response, next: NextFunction): void {
  const cookies = parseCookies(req);
  const langParam = typeof req.query.lang === 'string' ? req.query.lang : undefined;
  const locale = getLocale(langParam, cookies.lang);

  if (langParam && langParam !== cookies.lang) {
    res.cookie('lang', langParam, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true });
  }

  const toggleLocale = locale === 'ar' ? 'en' : 'ar';
  const parsed = new URL(req.originalUrl, 'http://localhost');
  parsed.searchParams.set('lang', toggleLocale);
  const langToggleUrl = parsed.pathname + parsed.search;

  res.locals.locale = locale;
  res.locals.langToggleUrl = langToggleUrl;
  res.locals.t = (key: string) => t(key, locale);

  next();
}
