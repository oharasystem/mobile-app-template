# ストア申請・リリース チェックリスト

## 1. Web 公開 (Cloudflare Workers)

- [ ] `pnpm init:app` でドメイン・メール・アプリ名を置換済み
- [ ] `apps/web/src/i18n/{ja,en}.ts` のプライバシーポリシー・利用規約・使い方を実アプリ内容に更新
- [ ] `apps/web/public/.well-known/apple-app-site-association` の `TEAM_ID` を更新（Universal Links を使う場合）
- [ ] `apps/web/public/.well-known/assetlinks.json` の `sha256_cert_fingerprints` を更新（App Links を使う場合）
- [ ] `pnpm --filter @template/web deploy` でデプロイし、以下が 200 OK で表示されることを確認：
  - `/` と `/en/`
  - `/guide` と `/en/guide`
  - `/privacy` と `/en/privacy`
  - `/terms` と `/en/terms`
  - `/support` と `/en/support`
  - `/account-deletion` と `/en/account-deletion`

## 2. Mobile アプリ設定 (`apps/mobile`)

- [ ] `apps/mobile/assets/` の `icon.png` (1024x1024), `adaptive-icon.png`, `splash-icon.png`, `favicon.png` を本番アイコンに差し替え
- [ ] `apps/mobile/app.config.ts` の `ios.bundleIdentifier` / `android.package` / `version` を確認
- [ ] 追加のネイティブ権限や SDK を使う場合、`ios.privacyManifests` と `ios.infoPlist`（例: カメラ・位置情報等の利用目的文言）を更新
- [ ] `eas.json` の `production.env.EXPO_PUBLIC_API_BASE_URL` を本番 API URL に設定

## 3. App Store Connect / Google Play Console 登録情報

- [ ] **サポート URL**: `https://<domain>/support`（英語ストア向け: `https://<domain>/en/support`）
- [ ] **プライバシーポリシー URL**: `https://<domain>/privacy`（英語: `https://<domain>/en/privacy`）
- [ ] **アカウント/データ削除 URL**（Google Play でアカウントやサーバー保存機能がある場合必須）: `https://<domain>/account-deletion`
- [ ] `packages/shared/src/config.ts` の `stores.appStoreUrl` / `stores.googlePlayUrl` を公開後の実 URL に更新

## 4. ビルド・提出コマンド

```bash
# 事前検証
pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e

# EAS ビルド
cd apps/mobile
npx eas build --platform ios --profile production
npx eas build --platform android --profile production

# ストア提出
npx eas submit --platform all --profile production
```
