import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { SafeScreen } from '@/components/SafeScreen';
import { useI18n } from '@/i18n';

export default function ModalScreen() {
  const router = useRouter();
  const { t } = useI18n();

  return (
    <SafeScreen includeBottom>
      <View className="flex-1 justify-between px-6 py-6">
        <View>
          <View className="flex-row items-center justify-between">
            <Text className="text-2xl font-extrabold text-ink">{t('modal.title')}</Text>
            <Pressable
              onPress={() => router.back()}
              hitSlop={10}
              className="rounded-full bg-surface px-3.5 py-1.5"
            >
              <Text className="text-xs font-bold text-ink-soft">{t('common.close')}</Text>
            </Pressable>
          </View>
          <Text className="mt-4 text-sm leading-6 text-ink-soft">{t('modal.description')}</Text>
        </View>

        <Pressable
          onPress={() => router.back()}
          className="h-12 items-center justify-center rounded-xl bg-primary active:bg-primary-deep"
        >
          <Text className="text-sm font-bold text-white">{t('common.close')}</Text>
        </Pressable>
      </View>
    </SafeScreen>
  );
}
