export const SUPPORTED_LOCALES = ['ja', 'en'] as const;

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: SupportedLocale = 'ja';

/**
 * Normalize an arbitrary locale or BCP-47 language tag into a supported locale.
 */
export function normalizeLocale(input?: string | null): SupportedLocale {
  if (!input) {
    return DEFAULT_LOCALE;
  }
  const normalized = input.trim().toLowerCase();
  if (normalized.startsWith('en')) {
    return 'en';
  }
  if (normalized.startsWith('ja')) {
    return 'ja';
  }
  return DEFAULT_LOCALE;
}
