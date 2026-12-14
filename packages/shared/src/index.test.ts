import { describe, expect, it } from 'vitest';
import { APP_CONFIG, createItemSchema, getWebPageUrl, normalizeLocale } from './index';

describe('@template/shared', () => {
  it('normalizes supported and fallback locales', () => {
    expect(normalizeLocale('ja-JP')).toBe('ja');
    expect(normalizeLocale('en-US')).toBe('en');
    expect(normalizeLocale('EN')).toBe('en');
    expect(normalizeLocale('fr-FR')).toBe('ja');
    expect(normalizeLocale(undefined)).toBe('ja');
  });

  it('builds localized web URLs for ja and en', () => {
    expect(getWebPageUrl('/', 'ja')).toBe(`${APP_CONFIG.webUrl}/`);
    expect(getWebPageUrl('/', 'en')).toBe(`${APP_CONFIG.webUrl}/en/`);
    expect(getWebPageUrl('/privacy', 'ja')).toBe(`${APP_CONFIG.webUrl}/privacy`);
    expect(getWebPageUrl('/privacy', 'en')).toBe(`${APP_CONFIG.webUrl}/en/privacy`);
  });

  it('validates createItemSchema payloads', () => {
    expect(createItemSchema.parse({ title: '  Buy milk  ' })).toEqual({ title: 'Buy milk' });
    expect(() => createItemSchema.parse({ title: '   ' })).toThrow();
    expect(() => createItemSchema.parse({ title: 'a'.repeat(121) })).toThrow();
  });
});
