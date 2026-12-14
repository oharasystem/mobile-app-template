import { describe, expect, it } from 'vitest';
import {
  getAlternateUrls,
  getLocaleFromPath,
  getLocalizedPath,
  stripLocaleFromPath,
} from './utils';

describe('@template/web i18n utils', () => {
  it('resolves locale and localized paths', () => {
    expect(getLocaleFromPath('/')).toBe('ja');
    expect(getLocaleFromPath('/privacy')).toBe('ja');
    expect(getLocaleFromPath('/en/')).toBe('en');
    expect(getLocaleFromPath('/en/privacy')).toBe('en');

    expect(getLocalizedPath('/', 'ja')).toBe('/');
    expect(getLocalizedPath('/', 'en')).toBe('/en/');
    expect(getLocalizedPath('/support', 'ja')).toBe('/support');
    expect(getLocalizedPath('/support', 'en')).toBe('/en/support');
  });

  it('strips locale prefix and builds alternate URLs', () => {
    expect(stripLocaleFromPath('/en/terms/')).toBe('/terms');
    expect(stripLocaleFromPath('/en/')).toBe('/');
    const alternates = getAlternateUrls('/privacy', 'en');
    expect(alternates).toEqual({
      canonical: 'https://example.solooo.dev/en/privacy',
      ja: 'https://example.solooo.dev/privacy',
      en: 'https://example.solooo.dev/en/privacy',
      xDefault: 'https://example.solooo.dev/privacy',
    });
  });
});
