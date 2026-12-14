import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeScreen } from '@/components/SafeScreen';
import { useI18n } from '@/i18n';
import { API_BASE_URL, apiClient } from '@/lib/api';

type HealthState = 'idle' | 'loading' | 'ok' | 'error';

export default function HomeScreen() {
  const router = useRouter();
  const { locale, t } = useI18n();
  const [healthState, setHealthState] = useState<HealthState>('idle');
  const [timestamp, setTimestamp] = useState<string | null>(null);

  const checkHealth = async () => {
    setHealthState('loading');
    try {
      const res = await apiClient.health.$get();
      if (!res.ok) {
        setHealthState('error');
        return;
      }
      const data = await res.json();
      setTimestamp(data.timestamp);
      setHealthState('ok');
    } catch {
      setHealthState('error');
    }
  };

  const statusText = (() => {
    switch (healthState) {
      case 'loading':
        return t('common.loading');
      case 'ok':
        return `${t('home.apiStatusOk')} (${timestamp ?? ''})`;
      case 'error':
        return t('home.apiStatusError');
      default:
        return t('home.apiStatusIdle');
    }
  })();

  return (
    <SafeScreen>
      <ScrollView className="flex-1 px-5 pt-4" contentContainerClassName="pb-10 gap-5">
        <View className="rounded-3xl bg-primary p-6">
          <View className="self-start rounded-full bg-white/20 px-3 py-1">
            <Text className="text-xs font-bold text-white">
              {t('home.badge')} · {locale.toUpperCase()}
            </Text>
          </View>
          <Text className="mt-4 text-3xl font-extrabold text-white">{t('home.title')}</Text>
          <Text className="mt-2 text-sm leading-5 text-white/90">{t('home.subtitle')}</Text>
        </View>

        <View className="rounded-2xl border border-line bg-surface p-5">
          <Text className="text-base font-bold text-ink">{t('home.apiSectionTitle')}</Text>
          <Text className="mt-1 text-xs text-muted">{API_BASE_URL}</Text>
          <Text className="mt-3 text-sm text-ink-soft">{statusText}</Text>

          <Pressable
            onPress={checkHealth}
            className="mt-4 h-12 items-center justify-center rounded-xl bg-primary active:bg-primary-deep"
          >
            <Text className="text-sm font-bold text-white">{t('home.apiCheckButton')}</Text>
          </Pressable>
        </View>

        <Pressable
          onPress={() => router.push('/modal')}
          className="h-12 items-center justify-center rounded-xl border border-line bg-surface active:bg-primary-soft"
        >
          <Text className="text-sm font-bold text-ink">{t('home.openModalButton')}</Text>
        </Pressable>
      </ScrollView>
    </SafeScreen>
  );
}
