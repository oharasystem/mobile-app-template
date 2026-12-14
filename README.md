# mobile-app-template

Expo (iOS / Android) + Astro (LP・法務ページ / Cloudflare Workers) + Hono + Drizzle D1 の、モバイルアプリ量産向けモノレポテンプレートです。日英 2 言語対応・静的解析・自動テスト・CI/CD が最初から組み込まれています。

## クイックスタート（新規アプリ作成時）

1. GitHub の **Use this template** から新規リポジトリを作成してクローン
2. 依存関係をインストール：
   ```bash
   pnpm install
   ```
3. アプリ固有情報（スコープ名・Bundle ID・ドメイン・アプリ名等）を一括置換：
   ```bash
   pnpm init:app
   pnpm install
   ```
   ※ `--dry-run` や `--slug my-app ...` の CLI フラグでも実行できます。
4. D1 データベース作成（API を使う場合）：
   ```bash
   npx wrangler d1 create <slug>-db
   # 出力された database_id を apps/api/wrangler.toml に設定
   pnpm db:migrate
   ```
5. 品質チェック：
   ```bash
   pnpm lint
   pnpm typecheck
   pnpm test
   pnpm build
   pnpm test:e2e
   ```

## 主なコマンド

| コマンド | 内容 |
| :--- | :--- |
| `pnpm dev` | `web` / `api` / `mobile` を開発起動 |
| `pnpm mobile:dev` | Expo 開発サーバー起動 |
| `pnpm mobile:tunnel` | トンネル接続で Expo 起動（実機 Expo Go 用） |
| `pnpm mobile:doctor` | `expo-doctor` による依存整合性チェック |
| `pnpm web:dev` | Astro ローカル開発サーバー (`http://localhost:4321`) |
| `pnpm web:deploy` | Astro ビルド & Cloudflare Workers デプロイ |
| `pnpm api:dev` | Hono API ローカル起動 (`http://localhost:8787`) |
| `pnpm api:deploy` | Cloudflare Workers に API デプロイ |
| `pnpm db:generate` | Drizzle マイグレーション生成 |
| `pnpm db:migrate` | ローカル D1 マイグレーション適用 |
| `pnpm lint` | Biome (`biome check .`) + `DESIGN.md` 検証 |
| `pnpm typecheck` | 全ワークスペース型チェック + `astro check` |
| `pnpm test` | Vitest (`shared`/`api`/`web`/`init-app`) + Jest (`mobile`) |
| `pnpm test:e2e` | Playwright でビルド済み Web 全ページを検証 |

## ストア申請ガイド

申請前に [docs/release-checklist.md](./docs/release-checklist.md) を確認してください。
