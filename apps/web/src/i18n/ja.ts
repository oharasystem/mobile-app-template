import { APP_CONFIG } from '@template/shared';

export const ja = {
  langLabel: '日本語',
  switchLangLabel: 'English',
  nav: {
    home: 'ホーム',
    guide: '使い方',
    support: 'サポート',
    privacy: 'プライバシーポリシー',
    terms: '利用規約',
    accountDeletion: 'データ削除案内',
  },
  meta: {
    siteDescription: `${APP_CONFIG.name.ja} — ${APP_CONFIG.tagline.ja}`,
  },
  lp: {
    badge: 'iOS & Android 対応',
    heroTitle: APP_CONFIG.name.ja,
    heroSubtitle: APP_CONFIG.tagline.ja,
    ctaAppStore: 'App Store でダウンロード',
    ctaGooglePlay: 'Google Play で入手',
    ctaGuide: '使い方を見る',
    previewLabel: 'アプリ画面サンプル（スクリーンショットに差し替えてください）',
    featuresTitle: '主な特徴',
    features: [
      {
        title: 'シンプルな操作性',
        description: '迷わず使える直感的な画面構成で、毎日の記録や作業をすばやく完了できます。',
      },
      {
        title: 'iOS / Android 両対応',
        description: 'どちらの端末でも同じ操作感とデザインで快適に利用できます。',
      },
      {
        title: '日英 2 言語対応',
        description: '端末の言語設定に合わせて自動で切り替わり、設定画面からも変更できます。',
      },
    ],
    bottomCtaTitle: 'さっそく始めてみましょう',
    bottomCtaBody: 'アプリの導入手順やよくある質問は使い方ページで確認できます。',
  },
  guide: {
    title: '使い方・よくある質問',
    description: `${APP_CONFIG.name.ja} の基本的な使い方と FAQ をまとめています。`,
    stepsTitle: '基本の 3 ステップ',
    steps: [
      {
        title: '1. アプリをインストールして起動',
        body: 'App Store または Google Play からアプリをインストールし、初期画面を開きます。',
      },
      {
        title: '2. アイテムやデータを追加',
        body: '画面の入力欄から新しい項目を追加して、日々の管理を始めましょう。',
      },
      {
        title: '3. 設定画面で言語や各種案内を確認',
        body: '言語の切り替えや、利用規約・サポートページへのアクセスがいつでも行えます。',
      },
    ],
    faqTitle: 'よくある質問 (FAQ)',
    faqs: [
      {
        q: '無料で使えますか？',
        a: '基本機能は無料でご利用いただけます。（課金プランを追加する場合はここに記載してください）',
      },
      {
        q: '英語表示に切り替えられますか？',
        a: 'はい。アプリ内の「設定」タブからいつでも日本語・英語を切り替えられます。',
      },
      {
        q: '問い合わせはどこから行えますか？',
        a: 'サポートページに記載のメールアドレスまでご連絡ください。',
      },
    ],
  },
  privacy: {
    title: 'プライバシーポリシー',
    description: `${APP_CONFIG.name.ja} における利用者情報の取り扱いについて定めています。`,
    sections: [
      {
        heading: '1. はじめに',
        body: [
          `${APP_CONFIG.author.ja}（以下「当方」）は、モバイルアプリ「${APP_CONFIG.name.ja}」および関連ウェブサイト（以下「本サービス」）におけるユーザーの個人情報の取扱いについて、以下のとおりプライバシーポリシーを定めます。`,
        ],
      },
      {
        heading: '2. 取得する情報',
        body: [
          '本サービスでは、以下の情報を取得する場合があります。',
          '・アプリ内でユーザーが入力したデータ（例：登録アイテム、設定情報）',
          '・お問い合わせ時にご提供いただくメールアドレス等の連絡先情報',
          '・不具合調査や品質改善のための最小限の技術情報（OSバージョン、端末種別等）',
        ],
      },
      {
        heading: '3. 利用目的',
        body: [
          '取得した情報は、本サービスの提供・維持・改善、およびお問い合わせへの対応のためにのみ利用します。',
        ],
      },
      {
        heading: '4. 第三者提供および外部サービス',
        body: [
          '法令に基づく場合を除き、本人の同意なく個人情報を第三者に提供することはありません。解析ツールや広告 SDK を導入する場合は、本ポリシーを更新のうえ明記します。',
        ],
      },
      {
        heading: '5. データの保管と削除',
        body: [
          'ユーザーは所定の手続きによりデータの削除を要請できます。詳細は「アカウント・データ削除案内」ページをご確認ください。',
        ],
      },
      {
        heading: '6. お問い合わせ窓口',
        body: [`本ポリシーに関するお問い合わせは、${APP_CONFIG.supportEmail} までご連絡ください。`],
      },
    ],
  },
  terms: {
    title: '利用規約',
    description: `${APP_CONFIG.name.ja} の利用条件を定めた規約です。`,
    sections: [
      {
        heading: '第1条（適用）',
        body: [
          `本規約は、${APP_CONFIG.author.ja}が提供する「${APP_CONFIG.name.ja}」（以下「本サービス」）の利用条件を定めるものです。ユーザーは本規約に同意のうえ本サービスを利用するものとします。`,
        ],
      },
      {
        heading: '第2条（禁止事項）',
        body: [
          'ユーザーは、本サービスの利用にあたり、法令または公序良俗に違反する行為、本サービスの運営を妨害する行為、不正アクセス等の行為を行ってはなりません。',
        ],
      },
      {
        heading: '第3条（サービスの変更・停止）',
        body: [
          '当方は、事前の通知なく本サービスの内容を変更、または提供を中断・終了することができるものとします。',
        ],
      },
      {
        heading: '第4条（免責事項）',
        body: [
          '当方は、本サービスに事実上または法律上の瑕疵がないことを明示的にも黙示的にも保証しません。本サービスの利用により生じた損害について、当方に故意または重過失がある場合を除き責任を負いません。',
        ],
      },
      {
        heading: '第5条（準拠法）',
        body: ['本規約の解釈にあたっては、日本法を準拠法とします。'],
      },
    ],
  },
  support: {
    title: 'サポート・お問い合わせ',
    description: `${APP_CONFIG.name.ja} に関するお問い合わせ窓口とサポート情報です。`,
    lead: '不具合のご報告、ご要望、その他のお問い合わせは以下のメールアドレスまでご連絡ください。',
    emailLabel: 'サポートメールアドレス',
    checklistTitle: 'お問い合わせ時にご記載いただくとスムーズな項目',
    checklist: [
      'ご利用の端末（例：iPhone 16 / Pixel 9）および OS バージョン',
      'アプリのバージョン（アプリ内「設定」画面で確認できます）',
      '発生している事象と再現手順',
    ],
    faqLinkLabel: 'よくある質問（使い方ページ）もあわせてご覧ください',
  },
  accountDeletion: {
    title: 'アカウント・データ削除案内',
    description: `${APP_CONFIG.name.ja} のアカウントおよび保存データの削除手順を案内します。`,
    intro:
      '本サービスで保存されたデータの削除をご希望の場合は、以下の方法により削除を行うことができます。',
    inAppTitle: '方法1：アプリ内から削除する',
    inAppBody:
      'アプリ内の「アイテム」画面から登録済みデータを個別に削除できます。アプリをアンインストールすることで端末内に保存された設定情報も削除されます。',
    emailTitle: '方法2：メールで削除を依頼する',
    emailBody: `サーバー上のデータまたはアカウント関連情報の完全削除をご希望の場合は、件名に「データ削除依頼」とご記載のうえ ${APP_CONFIG.supportEmail} までご連絡ください。確認後、通常7営業日以内に削除を実施します。`,
  },
  legal: {
    lastUpdatedLabel: '最終更新日',
    backToHome: 'トップページへ戻る',
  },
  footer: {
    copyright: `© ${new Date().getFullYear()} ${APP_CONFIG.author.ja}`,
  },
  notFound: {
    title: 'ページが見つかりません',
    body: 'お探しのページは移動または削除された可能性があります。',
    backHome: 'ホームへ戻る',
  },
} as const;

export type WebDictionary = {
  langLabel: string;
  switchLangLabel: string;
  nav: {
    home: string;
    guide: string;
    support: string;
    privacy: string;
    terms: string;
    accountDeletion: string;
  };
  meta: { siteDescription: string };
  lp: {
    badge: string;
    heroTitle: string;
    heroSubtitle: string;
    ctaAppStore: string;
    ctaGooglePlay: string;
    ctaGuide: string;
    previewLabel: string;
    featuresTitle: string;
    features: ReadonlyArray<{ title: string; description: string }>;
    bottomCtaTitle: string;
    bottomCtaBody: string;
  };
  guide: {
    title: string;
    description: string;
    stepsTitle: string;
    steps: ReadonlyArray<{ title: string; body: string }>;
    faqTitle: string;
    faqs: ReadonlyArray<{ q: string; a: string }>;
  };
  privacy: {
    title: string;
    description: string;
    sections: ReadonlyArray<{ heading: string; body: ReadonlyArray<string> }>;
  };
  terms: {
    title: string;
    description: string;
    sections: ReadonlyArray<{ heading: string; body: ReadonlyArray<string> }>;
  };
  support: {
    title: string;
    description: string;
    lead: string;
    emailLabel: string;
    checklistTitle: string;
    checklist: ReadonlyArray<string>;
    faqLinkLabel: string;
  };
  accountDeletion: {
    title: string;
    description: string;
    intro: string;
    inAppTitle: string;
    inAppBody: string;
    emailTitle: string;
    emailBody: string;
  };
  legal: {
    lastUpdatedLabel: string;
    backToHome: string;
  };
  footer: {
    copyright: string;
  };
  notFound: {
    title: string;
    body: string;
    backHome: string;
  };
};
