import { MOBILE_DICTIONARIES, translate } from '@/i18n';

function flattenKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const next = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      return flattenKeys(value as Record<string, unknown>, next);
    }
    return [next];
  });
}

describe('mobile i18n', () => {
  it('keeps identical translation keys between ja and en', () => {
    const jaKeys = flattenKeys(MOBILE_DICTIONARIES.ja).sort();
    const enKeys = flattenKeys(MOBILE_DICTIONARIES.en).sort();
    expect(enKeys).toEqual(jaKeys);
  });

  it('resolves localized strings for ja and en', () => {
    expect(translate('ja', 'tabs.home')).toBe('ホーム');
    expect(translate('en', 'tabs.home')).toBe('Home');
    expect(translate('ja', 'settings.privacy')).toBe('プライバシーポリシー');
    expect(translate('en', 'settings.privacy')).toBe('Privacy Policy');
  });
});
