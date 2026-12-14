---
version: "alpha"
name: Template App
description: "モバイルアプリ量産用テンプレートのデフォルトデザインシステム。クリーンで視認性の高いインディゴ基調のパレットと、iOS/Android/Web で一貫した余白・角丸基準を定義します。"
colors:
  primary: "#4F46E5"
  primary-deep: "#4338CA"
  primary-soft: "#EEF2FF"
  accent: "#0EA5E9"
  accent-soft: "#E0F2FE"
  success: "#10B981"
  warning: "#F59E0B"
  danger: "#EF4444"
  background: "#F8FAFC"
  surface: "#FFFFFF"
  ink: "#0F172A"
  ink-soft: "#475569"
  muted: "#94A3B8"
  line: "#E2E8F0"
  on-primary: "#FFFFFF"
typography:
  h1:
    fontFamily: System
    fontSize: 2.25rem
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  h2:
    fontFamily: System
    fontSize: 1.5rem
    fontWeight: 700
    letterSpacing: "-0.02em"
  h3:
    fontFamily: System
    fontSize: 1.125rem
    fontWeight: 700
  body-md:
    fontFamily: System
    fontSize: 1rem
    fontWeight: 500
    lineHeight: 1.6
  body-sm:
    fontFamily: System
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.5
  label-sm:
    fontFamily: System
    fontSize: 0.75rem
    fontWeight: 700
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    height: 48px
    width: 48px
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    height: 48px
    width: 48px
    padding: "0 20px"
  card-section:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: 20px
---

## Overview

Template App のデザインシステムは、アプリ量産時の初期プロトタイピングを高速化しつつ、各アプリへのリブランディング（`colors.primary` やフォントの差し替え）を容易にするためのニュートラルな基準です。

## Tokens & Usage

- **Web (`apps/web`)**: `src/styles/global.css` の `@theme` ブロックに反映。
- **Mobile (`apps/mobile`)**: `tailwind.config.js` の `theme.extend.colors` に反映。
- **検証**: トークンを変更した際は `pnpm lint:design` を実行してください。
