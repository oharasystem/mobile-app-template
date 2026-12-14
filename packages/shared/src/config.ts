import type { SupportedLocale } from './i18n';

export type WebPagePath = '/' | '/guide' | '/privacy' | '/terms' | '/support' | '/account-deletion';

export const APP_CONFIG = {
  slug: 'template-app',
  scheme: 'templateapp',
  bundleId: 'dev.solooo.example.templateapp',
  domain: 'example.solooo.dev',
  webUrl: 'https://example.solooo.dev',
  apiUrl: 'https://api.example.solooo.dev',
  supportEmail: 'support@example.solooo.dev',
  name: {
    ja: 'テンプレートアプリ',
    en: 'Template App',
  },
  tagline: {
    ja: '毎日をもっとシンプルにするモバイルアプリ',
    en: 'A mobile app that makes your daily routine simpler',
  },
  author: {
    ja: 'Template App 開発チーム',
    en: 'Template App Team',
  },
  stores: {
    appStoreUrl: 'https://apps.apple.com/app/id0000000000',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=dev.solooo.example.templateapp',
  },
  legalUpdatedAt: '2026-12-14',
} as const;

/**
 * Build the public web URL for a given page and locale.
 */
export function getWebPageUrl(path: WebPagePath, locale: SupportedLocale): string {
  const base = APP_CONFIG.webUrl.replace(/\/$/, '');
  const cleanPath = path === '/' ? '/' : path;
  if (locale === 'en') {
    return cleanPath === '/' ? `${base}/en/` : `${base}/en${cleanPath}`;
  }
  return `${base}${cleanPath}`;
}
