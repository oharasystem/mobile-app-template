import type { MobileDictionary } from './ja';

export const en: MobileDictionary = {
  common: {
    appName: 'Template App',
    loading: 'Loading...',
    close: 'Close',
    delete: 'Delete',
    add: 'Add',
    retry: 'Retry',
    offlineNotice: 'API unreachable — running in local fallback mode',
  },
  tabs: {
    home: 'Home',
    items: 'Items',
    settings: 'Settings',
  },
  home: {
    badge: 'Expo + NativeWind Template',
    title: 'Welcome!',
    subtitle: 'Use this starter screen to rapidly build iOS and Android apps.',
    apiSectionTitle: 'API Connectivity',
    apiCheckButton: 'Run Health Check',
    apiStatusIdle: 'Not checked yet',
    apiStatusOk: 'Connected',
    apiStatusError: 'Connection failed (check if local API server is running)',
    openModalButton: 'Open Sample Modal',
  },
  items: {
    title: 'Sample Items',
    subtitle: 'Powered by shared Zod schemas and typed Hono RPC.',
    placeholder: 'Enter a new item title...',
    empty: 'No items yet. Add one using the field above.',
    validationError: 'Please enter between 1 and 120 characters.',
  },
  settings: {
    title: 'Settings',
    languageTitle: 'Language',
    languageJa: '日本語',
    languageEn: 'English',
    linksTitle: 'Support & Legal',
    guide: 'User Guide & FAQ',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    support: 'Support & Contact',
    accountDeletion: 'Account & Data Deletion',
    versionLabel: 'App Version',
  },
  modal: {
    title: 'Sample Modal',
    description:
      'A standard modal screen configured with Expo Router presentation: "modal" and SafeScreen.',
  },
};
