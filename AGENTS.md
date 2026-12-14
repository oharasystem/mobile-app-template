# AI 開発ガイドライン (`mobile-app-template`)

このリポジトリは **Expo (React Native + Expo Router + NativeWind v4)**、**Astro (Cloudflare Workers Static Assets)**、**Hono + Drizzle ORM (Cloudflare Workers + D1)** による **日英バイリンガル対応モバイルアプリ量産テンプレート** です。

## モノレポ構成

```text
├── apps/
│   ├── mobile/   # @template/mobile — Expo SDK 58 + Expo Router + NativeWind v4 (iOS / Android)
│   ├── web/      # @template/web    — Astro + Tailwind CSS v4 (LP・使い方・法務ページ / Cloudflare Workers)
│   └── api/      # @template/api    — Hono + Zod Validator + Cloudflare Workers + D1
├── packages/
│   ├── shared/   # @template/shared — Single Source of Truth (APP_CONFIG, Zod スキーマ, i18n 型)
│   └── db/       # @template/db     — Drizzle ORM スキーマ・マイグレーション・シード
├── scripts/      # init-app.mjs (新規アプリ初期化 CLI)
└── tests/e2e/    # Playwright Web スモークテスト
```

## 必須ルール

1. **アプリ基本情報の一元管理**:
   - アプリ名（日英）・ドメイン・サポートメール・ストア URL は `packages/shared/src/config.ts` (`APP_CONFIG`) に集約し、`apps/web` と `apps/mobile` から直接参照する。
2. **日英 2 言語対応の維持**:
   - Mobile (`apps/mobile/src/i18n/{ja,en}.ts`) と Web (`apps/web/src/i18n/{ja,en}.ts`) の辞書キーは常に `ja` / `en` で一致させる。UI に日本語や英語をハードコードしない。
3. **Expo (NativeWind v4 + Metro)**:
   - `apps/mobile` は Expo Go 互換のため **NativeWind v4 (`tailwindcss@^3.4.17`)** を維持する（Tailwind v4 を入れない）。
   - `apps/mobile/metro.config.js` の React 重複回避と `@template/api` 除外設定を壊さないこと。API からは型 (`import type { AppType } from '@template/api'`) のみを import する。
   - 画面ラッパーには `SafeScreen` を使い、iOS モーダルや Android Edge-to-Edge でステータスバー被りを防ぐ。
4. **Astro + Cloudflare Workers**:
   - `apps/web` は `output: 'static'` でビルドし、`wrangler.toml` の `[assets] directory = "./dist"` で Cloudflare Workers Static Assets として配信する。
   - `/privacy`, `/terms`, `/support`, `/guide`, `/account-deletion` および `/en/*` の全ルートを維持する。
5. **デザインシステム (`DESIGN.md`)**:
   - カラーや角丸を変更する場合は `DESIGN.md`、`apps/web/src/styles/global.css`、`apps/mobile/tailwind.config.js` を同期し、`pnpm lint:design` を通す。
6. **品質チェック**:
   - 変更後は `pnpm lint`、`pnpm typecheck`、`pnpm test`、`pnpm build`、`pnpm test:e2e` をすべて通す。

## よく使うカスタマイズ手順

### A. バックエンド不要（完全ローカル完結）アプリにする場合
1. `apps/api/` と `packages/db/` を削除する。
2. `apps/mobile/package.json` から `@template/api` を削除し、`apps/mobile/src/lib/api.ts` と `metro.config.js` 内の `@template/api` 参照を削除する。
3. `apps/mobile/src/app/(tabs)/` から API 呼び出しを `AsyncStorage` や `expo-sqlite` に差し替える。
4. `.github/workflows/deploy-api.yml` を削除する。

### B. 認証や課金・広告を後から追加する場合
- **認証 (Better Auth)**: `apps/api` に `better-auth` + `@better-auth/drizzle-adapter` + `@better-auth/expo`、`apps/mobile` に `@better-auth/expo` + `expo-secure-store` を追加する。
- **課金 (RevenueCat)** / **広告 (AdMob)**: Expo Config Plugin 追加後は Expo Go から Expo Development Build (`eas build --profile development`) へ切り替える。広告導入時は `apps/web/public/app-ads.txt` を更新する。
