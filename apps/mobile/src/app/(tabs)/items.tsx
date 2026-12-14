import { createItemSchema, type Item } from '@template/shared';
import { useCallback, useEffect, useState } from 'react';
import { FlatList, Pressable, Text, TextInput, View } from 'react-native';
import { SafeScreen } from '@/components/SafeScreen';
import { useI18n } from '@/i18n';
import { apiClient } from '@/lib/api';

export default function ItemsScreen() {
  const { t } = useI18n();
  const [items, setItems] = useState<Item[]>([]);
  const [title, setTitle] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [offlineMode, setOfflineMode] = useState(false);

  const loadItems = useCallback(async () => {
    try {
      const res = await apiClient.api.items.$get();
      if (!res.ok) {
        throw new Error('Failed to load');
      }
      const data = await res.json();
      setItems(data.items);
      setOfflineMode(false);
    } catch {
      setOfflineMode(true);
    }
  }, []);

  useEffect(() => {
    void loadItems();
  }, [loadItems]);

  const handleAdd = async () => {
    const parsed = createItemSchema.safeParse({ title });
    if (!parsed.success) {
      setError(t('items.validationError'));
      return;
    }
    setError(null);

    if (offlineMode) {
      const localItem: Item = {
        id: `${Date.now()}`,
        title: parsed.data.title,
        done: false,
        createdAt: new Date().toISOString(),
      };
      setItems((prev) => [localItem, ...prev]);
      setTitle('');
      return;
    }

    try {
      const res = await apiClient.api.items.$post({
        json: { title: parsed.data.title },
      });
      if (!res.ok) {
        throw new Error('Request failed');
      }
      const data = await res.json();
      setItems((prev) => [data.item, ...prev]);
      setTitle('');
    } catch {
      setOfflineMode(true);
    }
  };

  const handleDelete = async (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    if (offlineMode) {
      return;
    }
    try {
      await apiClient.api.items[':id'].$delete({ param: { id } });
    } catch {
      setOfflineMode(true);
    }
  };

  return (
    <SafeScreen>
      <View className="flex-1 px-5 pt-4">
        <Text className="text-2xl font-extrabold text-ink">{t('items.title')}</Text>
        <Text className="mt-1 text-xs leading-4 text-ink-soft">{t('items.subtitle')}</Text>

        {offlineMode && (
          <View className="mt-3 rounded-xl bg-accent-soft px-3 py-2">
            <Text className="text-xs font-semibold text-ink-soft">{t('common.offlineNotice')}</Text>
          </View>
        )}

        <View className="mt-4 flex-row gap-2">
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder={t('items.placeholder')}
            placeholderTextColor="#94A3B8"
            className="h-12 flex-1 rounded-xl border border-line bg-surface px-4 text-sm text-ink"
          />
          <Pressable
            onPress={handleAdd}
            className="h-12 items-center justify-center rounded-xl bg-primary px-5 active:bg-primary-deep"
          >
            <Text className="text-sm font-bold text-white">{t('common.add')}</Text>
          </Pressable>
        </View>

        {error && <Text className="mt-2 text-xs font-semibold text-red-600">{error}</Text>}

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          className="mt-4 flex-1"
          contentContainerClassName="gap-3 pb-8"
          ListEmptyComponent={
            <View className="mt-8 rounded-2xl border border-dashed border-line bg-surface p-6">
              <Text className="text-center text-sm text-ink-soft">{t('items.empty')}</Text>
            </View>
          }
          renderItem={({ item }) => (
            <View className="flex-row items-center justify-between rounded-2xl border border-line bg-surface px-4 py-3.5">
              <Text className="flex-1 pr-3 text-sm font-semibold text-ink">{item.title}</Text>
              <Pressable
                onPress={() => handleDelete(item.id)}
                hitSlop={8}
                className="rounded-lg bg-background px-3 py-1.5 active:bg-line"
              >
                <Text className="text-xs font-bold text-ink-soft">{t('common.delete')}</Text>
              </Pressable>
            </View>
          )}
        />
      </View>
    </SafeScreen>
  );
}
