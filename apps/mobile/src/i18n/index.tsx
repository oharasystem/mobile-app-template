import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEFAULT_LOCALE, normalizeLocale, type SupportedLocale } from '@template/shared';
import * as Localization from 'expo-localization';
import { createContext, type ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { en } from './en';
import { ja, type MobileDictionary } from './ja';

const LOCALE_STORAGE_KEY = 'app_locale';

export const MOBILE_DICTIONARIES: Record<SupportedLocale, MobileDictionary> = { ja, en };

type NestedKeys<T, Prefix extends string = ''> = {
  [K in keyof T & string]: T[K] extends Record<string, unknown>
    ? NestedKeys<T[K], `${Prefix}${K}.`>
    : `${Prefix}${K}`;
}[keyof T & string];

export type TranslationKey = NestedKeys<MobileDictionary>;

/**
 * Resolve a dotted translation key for the given locale.
 */
export function translate(locale: SupportedLocale, key: TranslationKey): string {
  const parts = key.split('.');
  let current: unknown = MOBILE_DICTIONARIES[locale];
  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return key;
    }
  }
  return typeof current === 'string' ? current : key;
}

function detectDeviceLocale(): SupportedLocale {
  const locales = Localization.getLocales();
  return normalizeLocale(locales[0]?.languageTag ?? locales[0]?.languageCode ?? DEFAULT_LOCALE);
}

type I18nContextValue = {
  locale: SupportedLocale;
  setLocale: (next: SupportedLocale) => Promise<void>;
  t: (key: TranslationKey) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<SupportedLocale>(() => detectDeviceLocale());

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(LOCALE_STORAGE_KEY)
      .then((saved) => {
        if (active && (saved === 'ja' || saved === 'en')) {
          setLocaleState(saved);
        }
      })
      .catch(() => {
        // Ignore storage read failure and keep detected device locale.
      });
    return () => {
      active = false;
    };
  }, []);

  const setLocale = useCallback(async (next: SupportedLocale) => {
    setLocaleState(next);
    try {
      await AsyncStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage write failure.
    }
  }, []);

  const t = useCallback((key: TranslationKey) => translate(locale, key), [locale]);

  return <I18nContext.Provider value={{ locale, setLocale, t }}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used inside I18nProvider');
  }
  return ctx;
}
