import { getWebPageUrl, type SupportedLocale, type WebPagePath } from '@template/shared';
import Constants from 'expo-constants';
import * as WebBrowser from 'expo-web-browser';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeScreen } from '@/components/SafeScreen';
import { useI18n } from '@/i18n';

const LEGAL_LINKS: ReadonlyArray<{
  path: Exclude<WebPagePath, '/'>;
  labelKey:
    | 'settings.guide'
    | 'settings.privacy'
    | 'settings.terms'
    | 'settings.support'
    | 'settings.accountDeletion';
}> = [
  { path: '/guide', labelKey: 'settings.guide' },
  { path: '/privacy', labelKey: 'settings.privacy' },
  { path: '/terms', labelKey: 'settings.terms' },
  { path: '/support', labelKey: 'settings.support' },
  { path: '/account-deletion', labelKey: 'settings.accountDeletion' },
];

export default function SettingsScreen() {
  const { locale, setLocale, t } = useI18n();
  const appVersion = Constants.expoConfig?.version ?? '1.0.0';

  const openWebPage = async (path: Exclude<WebPagePath, '/'>) => {
    await WebBrowser.openBrowserAsync(getWebPageUrl(path, locale));
  };

  const renderLangButton = (target: SupportedLocale, label: string) => {
    const active = locale === target;
    return (
      <Pressable
        onPress={() => void setLocale(target)}
        className={`h-11 flex-1 items-center justify-center rounded-xl border ${
          active ? 'border-primary bg-primary-soft' : 'border-line bg-surface'
        }`}
      >
        <Text className={`text-sm font-bold ${active ? 'text-primary' : 'text-ink-soft'}`}>
          {label}
        </Text>
      </Pressable>
    );
  };

  return (
    <SafeScreen>
      <ScrollView className="flex-1 px-5 pt-4" contentContainerClassName="pb-10 gap-6">
        <Text className="text-2xl font-extrabold text-ink">{t('settings.title')}</Text>

        <View className="rounded-2xl border border-line bg-surface p-5">
          <Text className="text-sm font-bold text-ink">{t('settings.languageTitle')}</Text>
          <View className="mt-3 flex-row gap-3">
            {renderLangButton('ja', t('settings.languageJa'))}
            {renderLangButton('en', t('settings.languageEn'))}
          </View>
        </View>

        <View className="rounded-2xl border border-line bg-surface p-2">
          <Text className="px-3 pt-2 pb-1 text-sm font-bold text-ink">
            {t('settings.linksTitle')}
          </Text>
          {LEGAL_LINKS.map((item) => (
            <Pressable
              key={item.path}
              onPress={() => void openWebPage(item.path)}
              className="flex-row items-center justify-between rounded-xl px-3 py-3.5 active:bg-background"
            >
              <Text className="text-sm font-medium text-ink">{t(item.labelKey)}</Text>
              <Text className="text-sm text-muted">→</Text>
            </Pressable>
          ))}
        </View>

        <View className="flex-row items-center justify-between rounded-2xl border border-line bg-surface px-5 py-4">
          <Text className="text-sm font-medium text-ink-soft">{t('settings.versionLabel')}</Text>
          <Text className="text-sm font-bold text-ink">v{appVersion}</Text>
        </View>
      </ScrollView>
    </SafeScreen>
  );
}
