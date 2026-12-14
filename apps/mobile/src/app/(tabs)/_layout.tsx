import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { useI18n } from '@/i18n';

function TabBadge({ label, focused }: { label: string; focused: boolean }) {
  return (
    <Text className={`text-base ${focused ? 'font-bold text-primary' : 'text-muted'}`}>
      {label}
    </Text>
  );
}

export default function TabsLayout() {
  const { t } = useI18n();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#4F46E5',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E2E8F0',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('tabs.home'),
          tabBarIcon: ({ focused }) => <TabBadge label="●" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="items"
        options={{
          title: t('tabs.items'),
          tabBarIcon: ({ focused }) => <TabBadge label="☰" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: t('tabs.settings'),
          tabBarIcon: ({ focused }) => <TabBadge label="⚙" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
