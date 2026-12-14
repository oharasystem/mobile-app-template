export const ja = {
  common: {
    appName: 'テンプレートアプリ',
    loading: '読み込み中...',
    close: '閉じる',
    delete: '削除',
    add: '追加',
    retry: '再試行',
    offlineNotice: 'API未接続のためローカル状態で動作中',
  },
  tabs: {
    home: 'ホーム',
    items: 'アイテム',
    settings: '設定',
  },
  home: {
    badge: 'Expo + NativeWind テンプレート',
    title: 'ようこそ！',
    subtitle: 'この画面を出発点に、iOS / Android アプリを素早く構築できます。',
    apiSectionTitle: 'API 接続チェック',
    apiCheckButton: 'ヘルスチェックを実行',
    apiStatusIdle: '未確認',
    apiStatusOk: '接続成功',
    apiStatusError: '接続エラー（ローカル API が起動しているか確認してください）',
    openModalButton: 'サンプルモーダルを開く',
  },
  items: {
    title: 'サンプルアイテム',
    subtitle: 'packages/shared の Zod スキーマと Hono RPC を利用したサンプル画面です。',
    placeholder: '新しいアイテム名を入力...',
    empty: 'まだアイテムがありません。上のフォームから追加してください。',
    validationError: '1〜120文字で入力してください。',
  },
  settings: {
    title: '設定',
    languageTitle: '表示言語',
    languageJa: '日本語',
    languageEn: 'English',
    linksTitle: 'サポート・法的情報',
    guide: '使い方・FAQ',
    privacy: 'プライバシーポリシー',
    terms: '利用規約',
    support: 'サポート・お問い合わせ',
    accountDeletion: 'アカウント・データ削除案内',
    versionLabel: 'アプリバージョン',
  },
  modal: {
    title: 'サンプルモーダル',
    description:
      'Expo Router の presentation: "modal" と SafeScreen を使った標準的なモーダル画面のサンプルです。',
  },
} as const;

export type MobileDictionary = {
  common: {
    appName: string;
    loading: string;
    close: string;
    delete: string;
    add: string;
    retry: string;
    offlineNotice: string;
  };
  tabs: {
    home: string;
    items: string;
    settings: string;
  };
  home: {
    badge: string;
    title: string;
    subtitle: string;
    apiSectionTitle: string;
    apiCheckButton: string;
    apiStatusIdle: string;
    apiStatusOk: string;
    apiStatusError: string;
    openModalButton: string;
  };
  items: {
    title: string;
    subtitle: string;
    placeholder: string;
    empty: string;
    validationError: string;
  };
  settings: {
    title: string;
    languageTitle: string;
    languageJa: string;
    languageEn: string;
    linksTitle: string;
    guide: string;
    privacy: string;
    terms: string;
    support: string;
    accountDeletion: string;
    versionLabel: string;
  };
  modal: {
    title: string;
    description: string;
  };
};
