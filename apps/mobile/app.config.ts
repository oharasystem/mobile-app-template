import type { ConfigContext, ExpoConfig } from 'expo/config';

type AppEnv = 'development' | 'preview' | 'production';

const APP_ENV = (process.env.APP_ENV as AppEnv | undefined) ?? 'development';

const ENV_META: Record<AppEnv, { nameSuffix: string; idSuffix: string }> = {
  development: { nameSuffix: ' (Dev)', idSuffix: '.dev' },
  preview: { nameSuffix: ' (Preview)', idSuffix: '.preview' },
  production: { nameSuffix: '', idSuffix: '' },
};

const { nameSuffix, idSuffix } = ENV_META[APP_ENV] ?? ENV_META.development;
const BASE_BUNDLE_ID = 'dev.solooo.example.templateapp';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: `Template App${nameSuffix}`,
  slug: 'template-app',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'light',
  scheme: 'templateapp',
  ios: {
    supportsTablet: false,
    bundleIdentifier: `${BASE_BUNDLE_ID}${idSuffix}`,
    buildNumber: '1',
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
    },
    privacyManifests: {
      NSPrivacyAccessedAPITypes: [
        {
          NSPrivacyAccessedAPIType: 'NSPrivacyAccessedAPICategoryUserDefaults',
          NSPrivacyAccessedAPITypeReasons: ['CA92.1'],
        },
      ],
    },
  },
  android: {
    package: `${BASE_BUNDLE_ID}${idSuffix}`,
    versionCode: 1,
    adaptiveIcon: {
      backgroundColor: '#4F46E5',
      foregroundImage: './assets/adaptive-icon.png',
    },
  },
  plugins: [
    'expo-router',
    'expo-localization',
    'expo-web-browser',
    [
      'expo-splash-screen',
      {
        image: './assets/splash-icon.png',
        imageWidth: 200,
        resizeMode: 'contain',
        backgroundColor: '#F8FAFC',
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
  },
});
