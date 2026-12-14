import { APP_CONFIG, type SupportedLocale, type WebPagePath } from '@template/shared';
import { en } from './en';
import { ja, type WebDictionary } from './ja';

const DICTIONARIES: Record<SupportedLocale, WebDictionary> = { ja, en };

/**
 * Return the localized dictionary for the Astro web site.
 */
export function getDictionary(locale: SupportedLocale): WebDictionary {
  return DICTIONARIES[locale];
}

/**
 * Determine the locale from an Astro pathname.
 */
export function getLocaleFromPath(pathname: string): SupportedLocale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ja';
}

/**
 * Build a localized path (prefixDefaultLocale: false -> ja has no prefix, en has /en prefix).
 */
export function getLocalizedPath(pagePath: WebPagePath, locale: SupportedLocale): string {
  if (locale === 'en') {
    return pagePath === '/' ? '/en/' : `/en${pagePath}`;
  }
  return pagePath;
}

/**
 * Extract the canonical WebPagePath from any localized pathname.
 */
export function stripLocaleFromPath(pathname: string): WebPagePath {
  const withoutEn =
    pathname === '/en' || pathname === '/en/'
      ? '/'
      : pathname.startsWith('/en/')
        ? pathname.slice(3)
        : pathname;

  const normalized =
    withoutEn.length > 1 && withoutEn.endsWith('/') ? withoutEn.slice(0, -1) : withoutEn;

  switch (normalized) {
    case '/guide':
    case '/privacy':
    case '/terms':
    case '/support':
    case '/account-deletion':
      return normalized;
    default:
      return '/';
  }
}

/**
 * Build canonical and alternate hreflang URLs for a given canonical page path.
 */
export function getAlternateUrls(pagePath: WebPagePath, locale: SupportedLocale) {
  const base = APP_CONFIG.webUrl.replace(/\/$/, '');
  const jaUrl = `${base}${getLocalizedPath(pagePath, 'ja')}`;
  const enUrl = `${base}${getLocalizedPath(pagePath, 'en')}`;
  return {
    canonical: locale === 'en' ? enUrl : jaUrl,
    ja: jaUrl,
    en: enUrl,
    xDefault: jaUrl,
  };
}
