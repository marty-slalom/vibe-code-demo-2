# 経費申請システム 実装計画書

## 📋 プロジェクト概要

**プロジェクト名**：経費申請デモアプリ  
**技術スタック**：Next.js 15 + React 19 + TanStack Query v5 + shadcn/ui + TypeScript  
**パッケージマネージャー**: pnpm 10
**Node.js**: v22 LTS
**開発手法**：AI 活用による効率的開発

## 🎯 実装方針

- **段階的実装**：機能ごとに完成させて動作確認
- **型安全性重視**：TypeScript + Zod による堅牢な実装
- **再利用性**：shadcn/ui による一貫したデザインシステム
- **パフォーマンス**：TanStack Query による効率的なデータ管理
- **最新技術**：2025 年 8 月時点での最新ベストプラクティス

---

## 📦 Phase 1: プロジェクト基盤構築

### Task 1.1: プロジェクト初期化・環境構築 ⭐

**目的**：開発環境の準備とツール設定  
**優先度**：🔴 High  
**推定時間**：2-3 時間

#### 🎯 実装内容

- Next.js 15 プロジェクト作成（App Router）
- pnpm 10 セットアップ
- TypeScript 設定
- Tailwind CSS 設定
- ESLint 9 + Prettier 設定
- Turbopack 設定

#### ✅ 受け入れ条件

- [ ] Next.js 15 + React 19 でプロジェクトが起動する
- [ ] pnpm 10 が正しく動作する
- [ ] TypeScript strict mode が有効
- [ ] ESLint 9 + Prettier でコードフォーマットが動作
- [ ] Turbopack で高速ビルドが可能

---

### Task 1.2: shadcn/ui セットアップ ⭐

**目的**：UI コンポーネントライブラリの導入  
**優先度**：🔴 High  
**推定時間**：1-2 時間

#### 🎯 実装内容

- shadcn/ui 初期化
- 基本コンポーネントの導入（Button, Input, Card 等）
- テーマ設定
- カラーパレット設定

#### ✅ 受け入れ条件

- [ ] shadcn/ui が正しく設定されている
- [ ] 基本コンポーネントが使用可能
- [ ] ダークモード対応済み
- [ ] カスタムテーマが適用されている

---

### Task 1.3: 開発ツール設定 ⭐

**目的**：開発効率向上のためのツール設定  
**優先度**：🟡 Medium  
**推定時間**：1-2 時間

#### 🎯 実装内容

- Vitest 設定（テスト環境）
- knip 設定（未使用コード検出）
- husky 設定（Git hooks）
- commitlint 設定
- VS Code 設定ファイル

#### ✅ 受け入れ条件

- [ ] テストが実行できる
- [ ] 未使用コード検出が動作
- [ ] コミット時の自動チェックが動作
- [ ] VS Code での開発環境が整備済み

---

## 📦 Phase 2: コア機能実装

### Task 2.1: プロジェクト構造・レイアウト作成 ⭐

**目的**：アプリケーションの基本構造を構築  
**優先度**：🔴 High  
**推定時間**：2-3 時間

#### 🎯 実装内容

- フォルダ構造の整備
- レイアウトコンポーネント作成
- ナビゲーション実装
- レスポンシブデザイン対応

#### ✅ 受け入れ条件

- [ ] 明確なフォルダ構造
- [ ] 共通レイアウトの実装
- [ ] ナビゲーションが動作
- [ ] モバイル・デスクトップ対応

---

### Task 2.2: 状態管理・データフェッチング設定 ⭐

**目的**：状態管理と API 通信の基盤構築  
**優先度**：🔴 High  
**推定時間**：2-3 時間

#### 🎯 実装内容

- Zustand 状態管理設定
- TanStack Query 設定
- API client 設定
- エラーハンドリング設定

#### ✅ 受け入れ条件

- [ ] Zustand での状態管理が動作
- [ ] TanStack Query でのデータフェッチが動作
- [ ] エラー処理が適切に実装されている
- [ ] ローディング状態の管理ができている

---

### Task 2.3: モック API・データ設定 ⭐

**目的**：開発・テスト用のデータ基盤構築  
**優先度**：🟡 Medium  
**推定時間**：1-2 時間

#### 🎯 実装内容

- モック API の作成
- サンプルデータの準備
- データスキーマ定義（Zod）
- API 仕様書作成

#### ✅ 受け入れ条件

- [ ] モック API が動作している
- [ ] リアルなサンプルデータが用意されている
- [ ] データ型が正しく定義されている
- [ ] API 仕様が文書化されている

---

## 📦 Phase 3: 申請機能実装

### Task 3.1: 経費申請フォーム作成 ⭐

**目的**：経費申請の入力機能を実装  
**優先度**：🔴 High  
**推定時間**：3-4 時間

#### 🎯 実装内容

- 申請フォーム UI 作成
- バリデーション実装（React Hook Form + Zod）
- ファイルアップロード機能
- 入力データの一時保存

#### ✅ 受け入れ条件

- [ ] 直感的な申請フォーム
- [ ] リアルタイムバリデーション
- [ ] ファイルアップロード機能
- [ ] 下書き保存機能

---

### Task 3.2: 申請データ管理機能 ⭐

**目的**：申請データの作成・更新・削除機能  
**優先度**：🔴 High  
**推定時間**：2-3 時間

#### 🎯 実装内容

- 申請データの CRUD 操作
- 申請状態管理
- 楽観的更新の実装
- データ同期機能

#### ✅ 受け入れ条件

- [ ] 申請の作成・編集・削除が可能
- [ ] 申請状態が正しく管理されている
- [ ] UI の反応が高速
- [ ] データの整合性が保たれている

---

## 📦 Phase 4: 一覧・詳細機能実装

### Task 4.1: 申請一覧画面作成 ⭐

**目的**：申請データの一覧表示機能  
**優先度**：🔴 High  
**推定時間**：2-3 時間

#### 🎯 実装内容

- データテーブル実装
- ソート・フィルタリング機能
- ページネーション
- 検索機能

#### ✅ 受け入れ条件

- [ ] 見やすいデータテーブル
- [ ] ソート・フィルタが動作
- [ ] ページネーションが動作
- [ ] 高速な検索が可能

---

### Task 4.2: 申請詳細画面作成 ⭐

**目的**：個別申請の詳細表示・編集機能  
**優先度**：🟡 Medium  
**推定時間**：2-3 時間

#### 🎯 実装内容

- 詳細情報の表示
- インライン編集機能
- アクション履歴表示
- 関連ファイル表示

#### ✅ 受け入れ条件

- [ ] 詳細情報が見やすく表示される
- [ ] その場で編集が可能
- [ ] 履歴が確認できる
- [ ] ファイルのプレビューが可能

---

## 📦 Phase 5: ダッシュボード機能実装

### Task 5.1: ダッシュボード画面作成 ⭐

**目的**：データの可視化と概要表示  
**優先度**：🟡 Medium  
**推定時間**：3-4 時間

#### 🎯 実装内容

- 統計情報の表示
- チャート・グラフ実装
- 最新活動の表示
- クイックアクション

#### ✅ 受け入れ条件

- [ ] 重要な指標が一目で分かる
- [ ] 視覚的に分かりやすいチャート
- [ ] 最新の活動が確認できる
- [ ] よく使う機能にすぐアクセスできる

---

### Task 5.2: レポート・分析機能 ⭐

**目的**：データ分析とレポート生成機能  
**優先度**：🟢 Low  
**推定時間**：2-3 時間

#### 🎯 実装内容

- 期間別分析
- カテゴリ別分析
- エクスポート機能
- カスタムレポート

#### ✅ 受け入れ条件

- [ ] 期間を指定した分析が可能
- [ ] カテゴリごとの内訳が確認できる
- [ ] CSV/PDF でエクスポート可能
- [ ] 柔軟なレポート作成が可能

---

## 📦 Phase 6: ユーザビリティ向上

### Task 6.1: エラーハンドリング・ローディング状態 ⭐

**目的**：ユーザーエクスペリエンスの向上  
**優先度**：🟡 Medium  
**推定時間**：2-3 時間

#### 🎯 実装内容

- グローバルエラーハンドリング
- ローディング状態の表示
- エラーメッセージの改善
- リトライ機能

#### ✅ 受け入れ条件

- [ ] エラーが適切にハンドリングされている
- [ ] ローディング状態が分かりやすい
- [ ] エラーメッセージが具体的
- [ ] ユーザーが復旧操作できる

---

### Task 6.2: レスポンシブデザイン・アクセシビリティ対応 ⭐

**目的**：多様なデバイス・ユーザーへの対応  
**優先度**：🟡 Medium  
**推定時間**：2-3 時間

#### 🎯 実装内容

- モバイル最適化
- タブレット対応
- キーボード操作対応
- スクリーンリーダー対応

#### ✅ 受け入れ条件

- [ ] 全デバイスで適切に表示される
- [ ] キーボードで全機能が操作可能
- [ ] スクリーンリーダーで内容が理解できる
- [ ] WCAG 2.1 AA レベルに準拠

---

## 📦 Phase 7: 最終調整・デプロイ準備

### Task 7.1: パフォーマンス最適化 ⭐

**目的**：アプリケーションの性能向上  
**優先度**：🟡 Medium  
**推定時間**：2-3 時間

#### 🎯 実装内容

- バンドルサイズ最適化
- 画像最適化
- lazy loading 実装
- キャッシュ戦略最適化

#### ✅ 受け入れ条件

- [ ] 初回ロード時間が 3 秒以内
- [ ] バンドルサイズが適切
- [ ] 画像が最適化されている
- [ ] 必要に応じて lazy loading が実装されている

---

### Task 7.2: テスト実装・品質保証 ⭐

**目的**：アプリケーションの品質確保  
**優先度**：🟡 Medium  
**推定時間**：3-4 時間

#### 🎯 実装内容

- ユニットテスト作成
- 統合テスト作成
- E2E テスト作成
- テストカバレッジ向上

#### ✅ 受け入れ条件

- [ ] 主要機能のテストが作成されている
- [ ] テストカバレッジが 80%以上
- [ ] CI でテストが自動実行される
- [ ] テストが継続的に実行される

---

### Task 7.3: ドキュメント整備・デプロイ設定 ⭐

**目的**：プロジェクトの完成と運用準備  
**優先度**：🟢 Low  
**推定時間**：2-3 時間

#### 🎯 実装内容

- README.md 作成
- API 仕様書整備
- デプロイ設定
- 運用ガイド作成

#### ✅ 受け入れ条件

- [ ] プロジェクトの概要が文書化されている
- [ ] セットアップ手順が明確
- [ ] API 仕様が最新の状態
- [ ] デプロイが自動化されている

---

## 📊 進捗管理

### 凡例

- ⭐ 未着手
- 🔄 進行中
- ✅ 完了
- ❌ ブロック中

### 現在の状況

**Phase 1**: ⭐⭐⭐ (0/3 完了)  
**Phase 2**: ⭐⭐⭐ (0/3 完了)  
**Phase 3**: ⭐⭐ (0/2 完了)  
**Phase 4**: ⭐⭐ (0/2 完了)  
**Phase 5**: ⭐⭐ (0/2 完了)  
**Phase 6**: ⭐⭐ (0/2 完了)  
**Phase 7**: ⭐⭐⭐ (0/3 完了)

**全体進捗**: 0/17 タスク完了 (0%)

---

## 🔄 次のアクション

1. **Task 1.1: プロジェクト初期化・環境構築** の実装準備
2. 要件・設計ドキュメントの最終確認
3. 開発環境の準備完了確認
4. 実装開始
   pnpm install

# .npmrc ファイル作成（pnpm 設定）

echo "auto-install-peers=true" > .npmrc
echo "shamefully-hoist=true" >> .npmrc

````

**Step 3: TypeScript 設定の強化**

```typescript
// tsconfig.json の更新
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noImplicitOverride": true,
    "allowUnusedLabels": false,
    "allowUnreachableCode": false,
    "verbatimModuleSyntax": true,
    // Next.js 14.2 App Router設定
    "lib": ["dom", "dom.iterable", "es6", "es2022"],
    "allowJs": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "incremental": true,
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "plugins": [
      {
        "name": "next"
      }
    ],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
````

**Step 4: ESLint 9 Flat Config 設定**

```javascript
// eslint.config.js
import { FlatCompat } from "@eslint/eslintrc";
import js from "@eslint/js";
import typescriptEslint from "@typescript-eslint/eslint-plugin";
import typescriptParser from "@typescript-eslint/parser";
import reactPlugin from "eslint-plugin-react";
import reactHooksPlugin from "eslint-plugin-react-hooks";
import nextPlugin from "@next/eslint-plugin-next";
import importPlugin from "eslint-plugin-import";

const compat = new FlatCompat();

export default [
  // JavaScript基本設定
  js.configs.recommended,

  // Next.js設定（FlatCompatで変換）
  ...compat.config({
    extends: ["next/core-web-vitals", "next/typescript"],
  }),

  // TypeScript設定
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: { jsx: true },
        project: "./tsconfig.json",
        tsconfigRootDir: import.meta.dirname,
      },
      globals: {
        React: "readonly",
        JSX: "readonly",
      },
    },
    plugins: {
      "@typescript-eslint": typescriptEslint,
      react: reactPlugin,
      "react-hooks": reactHooksPlugin,
      "@next/next": nextPlugin,
      import: importPlugin,
    },
    rules: {
      // TypeScript推奨ルール（2025年版）
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/prefer-const": "error",
      "@typescript-eslint/no-unnecessary-type-assertion": "error",
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "separate-type-imports" },
      ],
      "@typescript-eslint/consistent-type-definitions": ["error", "interface"],
      "@typescript-eslint/array-type": ["error", { default: "array-simple" }],
      "@typescript-eslint/prefer-nullish-coalescing": "error",
      "@typescript-eslint/prefer-optional-chain": "error",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/await-thenable": "error",

      // React推奨ルール（React 18.3対応）
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "react/react-in-jsx-scope": "off", // React 17+では不要
      "react/prop-types": "off", // TypeScriptを使用するため不要
      "react/jsx-uses-react": "off", // React 17+では不要
      "react/jsx-uses-vars": "error",
      "react/jsx-key": "error",
      "react/jsx-no-duplicate-props": "error",
      "react/jsx-no-undef": "error",
      "react/no-children-prop": "error",
      "react/no-unescaped-entities": "warn",

      // Next.js推奨ルール
      "@next/next/no-html-link-for-pages": "error",
      "@next/next/no-img-element": "error",
      "@next/next/no-sync-scripts": "error",
      "@next/next/no-page-custom-font": "warn",

      // Import/Export ルール
      "import/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            ["parent", "sibling"],
            "index",
          ],
          "newlines-between": "always",
          alphabetize: { order: "asc", caseInsensitive: true },
        },
      ],
      "import/no-duplicates": "error",
      "import/no-unresolved": "off", // TypeScriptが解決
      "import/named": "off", // TypeScriptが解決

      // 一般的なベストプラクティス
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "no-debugger": "error",
      "no-alert": "warn",
      "prefer-const": "error",
      "no-var": "error",
      "object-shorthand": "error",
      "prefer-template": "error",
      eqeqeq: ["error", "always", { null: "ignore" }],
      curly: ["error", "all"],
    },
    settings: {
      react: {
        version: "detect",
      },
      "import/resolver": {
        typescript: {
          alwaysTryTypes: true,
          project: "./tsconfig.json",
        },
      },
    },
  },

  // JavaScript専用設定
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: {
      react: reactPlugin,
      "react-hooks": reactHooksPlugin,
      "@next/next": nextPlugin,
    },
    rules: {
      // JavaScript用の基本ルール
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "react/react-in-jsx-scope": "off",
      "react/prop-types": "off",
    },
  },

  // 設定ファイル用の設定
  {
    files: ["*.config.{js,ts,mjs}", "tailwind.config.ts", "next.config.js"],
    languageOptions: {
      globals: {
        module: "readonly",
        require: "readonly",
        process: "readonly",
        __dirname: "readonly",
      },
    },
    rules: {
      "no-console": "off",
      "@typescript-eslint/no-var-requires": "off",
      "import/no-anonymous-default-export": "off",
    },
  },

  // テストファイル用の設定
  {
    files: ["**/*.{test,spec}.{js,ts,jsx,tsx}", "**/__tests__/**/*"],
    languageOptions: {
      globals: {
        describe: "readonly",
        it: "readonly",
        test: "readonly",
        expect: "readonly",
        beforeEach: "readonly",
        afterEach: "readonly",
        beforeAll: "readonly",
        afterAll: "readonly",
        vi: "readonly",
      },
    },
    rules: {
      // テスト用に緩和するルール
      "@typescript-eslint/no-explicit-any": "off",
      "no-console": "off",
      "@typescript-eslint/no-non-null-assertion": "off",
    },
  },

  // 無視するファイル・ディレクトリ
  {
    ignores: [
      ".next/",
      "out/",
      "dist/",
      "build/",
      "node_modules/",
      "*.config.js",
      ".env*",
      "public/",
      "coverage/",
      ".turbo/",
      "*.d.ts",
    ],
  },
];
```

**Step 5: Prettier 設定**

```javascript
// prettier.config.js
/** @type {import('prettier').Config} */
export default {
  semi: false,
  singleQuote: true,
  tabWidth: 2,
  trailingComma: "es5",
  printWidth: 100,
  useTabs: false,
  quoteProps: "as-needed",
  bracketSpacing: true,
  bracketSameLine: false,
  arrowParens: "avoid",
  endOfLine: "lf",
  plugins: ["prettier-plugin-tailwindcss"],
  tailwindConfig: "./tailwind.config.ts",
  tailwindFunctions: ["cn", "cva", "clsx"],
};
```

**Step 6: knip 設定（未使用コード検出）**

```typescript
// knip.config.ts
import type { KnipConfig } from "knip";

export default {
  entry: [
    "src/app/**/*.{js,ts,jsx,tsx}",
    "src/pages/**/*.{js,ts,jsx,tsx}",
    "src/components/**/*.{js,ts,jsx,tsx}",
    "src/lib/**/*.{js,ts}",
    "src/hooks/**/*.{js,ts}",
    "src/store/**/*.{js,ts}",
  ],
  project: ["src/**/*.{js,ts,jsx,tsx}"],
  ignore: [
    "src/**/*.stories.{js,ts,jsx,tsx}",
    "src/**/*.test.{js,ts,jsx,tsx}",
    "src/**/*.spec.{js,ts,jsx,tsx}",
    "**/*.d.ts",
  ],
  ignoreBinaries: ["sharp", "turbo"],
  ignoreDependencies: [
    "@types/node",
    "@types/react",
    "@types/react-dom",
    "eslint-config-next",
    "postcss",
    "autoprefixer",
  ],
  rules: {
    files: "warn",
    dependencies: "warn",
    unlisted: "error",
    exports: "warn",
    nsExports: "warn",
    classMembers: "warn",
    enumMembers: "warn",
    types: "warn",
    nsTypes: "warn",
    duplicates: "warn",
  },
} satisfies KnipConfig;
```

**Step 7: Vitest 設定**

```typescript
// vitest.config.ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    globals: true,
    css: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

```typescript
// src/test/setup.ts
import { expect, afterEach } from "vitest";
import { cleanup } from "@testing-library/react";
import * as matchers from "@testing-library/jest-dom/matchers";

expect.extend(matchers);

afterEach(() => {
  cleanup();
});
```

**Step 8: package.json スクリプト設定**

```json
{
  "scripts": {
    "dev": "next dev --turbo",
    "build": "next build",
    "start": "next start",
    "lint": "eslint . --max-warnings 0",
    "lint:fix": "eslint . --fix",
    "lint:strict": "eslint . --max-warnings 0 --report-unused-disable-directives",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "type-check": "tsc --noEmit --incremental false",
    "knip": "knip",
    "knip:fix": "knip --fix",
    "check-all": "pnpm run type-check && pnpm run lint:strict && pnpm run format:check && pnpm run knip",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "clean": "rm -rf .next out node_modules/.cache .turbo",
    "prepare": "husky install || true"
  },
  "engines": {
    "node": ">=20.0.0",
    "pnpm": ">=8.0.0"
  }
}
```

**Step 8: 基本パッケージインストール**

```bash
# Core dependencies
pnpm add \
  @tanstack/react-query@^5.51.0 \
  @tanstack/react-query-devtools@^5.51.0 \
  react-hook-form@^7.52.0 \
  @hookform/resolvers@^3.9.0 \
  zod@^3.23.8 \
  zustand@^5.0.0 \
  lucide-react@^0.427.0 \
  class-variance-authority@^0.7.0 \
  clsx@^2.1.1 \
  tailwind-merge@^2.5.0

# Development dependencies
pnpm add -D \
  typescript@^5.5.0 \
  prettier@^3.3.3 \
  prettier-plugin-tailwindcss@^0.6.5 \
  knip@^5.27.0 \
  vitest@^2.0.5 \
  @testing-library/react@^16.0.0 \
  @testing-library/jest-dom@^6.4.8 \
  jsdom@^24.1.1 \
  eslint@^9.9.0 \
  @eslint/eslintrc@^3.1.0 \
  @eslint/js@^9.9.0 \
  @typescript-eslint/eslint-plugin@^8.2.0 \
  @typescript-eslint/parser@^8.2.0 \
  eslint-plugin-react@^7.35.0 \
  eslint-plugin-react-hooks@^4.6.2 \
  eslint-plugin-import@^2.29.1 \
  @next/eslint-plugin-next@^14.2.5
```

#### 🧪 テスト・検証手順

**ESLint 9 設定確認**

```bash
# ESLint設定ファイルの構文チェック
node -c eslint.config.js

# ESLint バージョン確認（9.9.0以上であることを確認）
pnpm list eslint

# 基本的なlintチェック
pnpm lint

# より厳格なlintチェック
pnpm lint:strict

# 自動修正のテスト
pnpm lint:fix
```

**TypeScript 設定確認**

```bash
# TypeScript設定確認
pnpm type-check

# tsconfigの構文確認
npx tsc --showConfig
```

**Prettier 設定確認**

```bash
# Prettier設定確認
pnpm format:check

# 自動フォーマット
pnpm format
```

**knip 設定確認**

```bash
# 未使用コード検出
pnpm knip

# 未使用依存関係検出
pnpm knip --dependencies
```

**統合テスト**

```bash
# 全チェック実行
pnpm check-all

# ビルドテスト
pnpm build
```

**テスト用ファイル作成**

```typescript
// src/test-eslint.tsx
import React from "react";
import type { FC } from "react";

// ESLint ルールのテスト用コンポーネント
interface Props {
  name: string;
  age?: number;
}

const TestComponent: FC<Props> = ({ name, age }) => {
  const [count, setCount] = React.useState(0);

  // unused variable (should trigger warning)
  const unusedVar = "test";

  // prefer optional chaining
  const displayAge = age && age > 0 ? age : "N/A";

  // prefer nullish coalescing
  const safeName = name || "Anonymous";

  return (
    <div>
      <h1>{safeName}</h1>
      <p>Age: {displayAge}</p>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
    </div>
  );
};

export default TestComponent;
```

```bash
# テストファイルでのlint実行
pnpm lint src/test-eslint.tsx

# 期待される警告/エラー:
# - @typescript-eslint/no-unused-vars (unusedVar)
# - @typescript-eslint/prefer-optional-chain (age && age > 0)
# - @typescript-eslint/prefer-nullish-coalescing (name || 'Anonymous')
```

**動作確認**

```bash
# 1. 開発サーバー起動確認
pnpm dev
# → http://localhost:3000 でNext.js が正常起動

# 2. ビルド確認
pnpm build
# → エラーなくビルド完了

# 3. 型チェック
pnpm type-check
# → TypeScript エラーなし

# 4. Lint チェック
pnpm lint
# → ESLint エラーなし

# 5. フォーマットチェック
pnpm format:check
# → Prettier エラーなし

# 6. 未使用コードチェック
pnpm knip
# → 未使用コード・依存関係なし

# 7. 全体チェック
pnpm check-all
# → 全チェック通過
```

#### ✅ 完了条件

- [ ] Next.js 14.2 プロジェクトが正常に作成されている
- [ ] pnpm での依存関係管理が動作している
- [ ] TypeScript 設定が適切に構成されている
- [ ] ESLint 9 Flat Config が動作している
- [ ] Prettier による自動フォーマットが動作している
- [ ] knip による未使用コード検出が動作している
- [ ] 全スクリプトが正常に実行される
- [ ] `pnpm dev`で開発サーバーが起動する
- [ ] `pnpm build`でエラーなくビルドできる
- [ ] `pnpm check-all`で全チェックが通る

#### 🚨 注意点・トラブルシューティング

**よくある問題と解決策**

```bash
# pnpm でのインストールエラー
# → .npmrc の設定を確認、auto-install-peers=true を設定

# ESLint Flat Config エラー
# → eslint.config.js の export default 構文を確認

# TypeScript の厳密設定エラー
# → 段階的に strict オプションを有効化

# Next.js 14.2 の Turbopack エラー
# → --turbo フラグなしで開発サーバーを起動
```

**参考リンク**

- [Next.js 14.2 Documentation](https://nextjs.org/docs)
- [ESLint Flat Config](https://eslint.org/docs/latest/use/configure/configuration-files)
- [TypeScript Strict Mode](https://www.typescriptlang.org/tsconfig#strict)
- [Prettier Configuration](https://prettier.io/docs/en/configuration.html)

---

### Task 1.2: ディレクトリ構造・基本設定

**目的**：プロジェクトの基本構造とファイル配置  
**優先度**：🔴 High  
**推定時間**：1 時間  
**担当**：開発者

#### 🎯 詳細実装手順

**Step 1: ディレクトリ構造作成**

```bash
# 標準的なNext.js 14.2 App Router構造
mkdir -p src/{components/{ui,forms,layout,dashboard,expenses},lib,hooks,store,types}
mkdir -p public/{uploads,data,images}

# テスト用ディレクトリ
mkdir -p __tests__/{components,lib,hooks}
```

**Step 2: 基本ユーティリティファイル作成**

```typescript
// src/lib/utils.ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Tailwind CSSクラスをマージするユーティリティ
 * shadcn/ui標準のcn関数
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * 日付フォーマット関数
 */
export function formatDate(
  date: Date | string,
  format: "short" | "long" = "short"
): string {
  const d = new Date(date);
  if (format === "long") {
    return d.toLocaleDateString("ja-JP", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }
  return d.toLocaleDateString("ja-JP");
}

/**
 * 金額フォーマット関数
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
  }).format(amount);
}

/**
 * カテゴリの表示名取得
 */
export function getCategoryLabel(category: string): string {
  const categoryLabels = {
    transportation: "交通費",
    accommodation: "宿泊費",
    entertainment: "接待費",
    supplies: "備品費",
    meals: "食事代",
    other: "その他",
  } as const;
  return categoryLabels[category as keyof typeof categoryLabels] || category;
}

/**
 * ステータスの設定取得
 */
export function getStatusConfig(status: string) {
  const statusConfig = {
    draft: {
      label: "下書き",
      variant: "secondary" as const,
      color: "bg-gray-100 text-gray-800",
    },
    submitted: {
      label: "申請済み",
      variant: "default" as const,
      color: "bg-blue-100 text-blue-800",
    },
    approved: {
      label: "承認済み",
      variant: "success" as const,
      color: "bg-green-100 text-green-800",
    },
    rejected: {
      label: "却下",
      variant: "destructive" as const,
      color: "bg-red-100 text-red-800",
    },
  } as const;
  return (
    statusConfig[status as keyof typeof statusConfig] || {
      label: status,
      variant: "outline" as const,
      color: "bg-gray-100 text-gray-800",
    }
  );
}

/**
 * ファイルサイズフォーマット
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}
```

**Step 3: TypeScript 型定義ファイル作成**

```typescript
// src/types/index.ts
export type ExpenseCategory =
  | "transportation"
  | "accommodation"
  | "entertainment"
  | "supplies"
  | "meals"
  | "other";

export type ExpenseStatus = "draft" | "submitted" | "approved" | "rejected";

export interface User {
  id: string;
  name: string;
  email: string;
  department: string;
  employeeId: string;
  avatar?: string;
}

export interface Expense {
  id: string;
  userId: string;
  title: string;
  category: ExpenseCategory;
  amount: number;
  usageDate: string;
  description: string;
  receiptImagePath?: string;
  status: ExpenseStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseStats {
  totalExpenses: number;
  totalAmount: number;
  monthlyAmount: number;
  approvedCount: number;
  rejectedCount: number;
  pendingCount: number;
  categoryTotals: CategoryTotal[];
  monthlyTrend: MonthlyTotal[];
}

export interface CategoryTotal {
  category: ExpenseCategory;
  total: number;
  count: number;
}

export interface MonthlyTotal {
  month: string;
  total: number;
  count: number;
}

export interface FilterOptions {
  category?: ExpenseCategory;
  status?: ExpenseStatus;
  dateFrom?: string;
  dateTo?: string;
  userId?: string;
  search?: string;
}

export interface PaginationOptions {
  page: number;
  limit: number;
  sortBy?: "createdAt" | "amount" | "usageDate";
  sortOrder?: "asc" | "desc";
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasMore: boolean;
  };
}
```

**Step 4: Zod バリデーションスキーマ作成**

```typescript
// src/lib/validations.ts
import { z } from "zod";

// 基本スキーマ
export const expenseCategorySchema = z.enum([
  "transportation",
  "accommodation",
  "entertainment",
  "supplies",
  "meals",
  "other",
]);

export const expenseStatusSchema = z.enum([
  "draft",
  "submitted",
  "approved",
  "rejected",
]);

// Expenseスキーマ
export const expenseSchema = z.object({
  id: z.string().uuid("無効なIDです"),
  userId: z.string().min(1, "ユーザーIDは必須です"),
  title: z
    .string()
    .min(1, "タイトルは必須です")
    .max(100, "タイトルは100文字以内で入力してください"),
  category: expenseCategorySchema,
  amount: z
    .number()
    .positive("金額は正の数である必要があります")
    .max(1000000, "金額は100万円以下で入力してください"),
  usageDate: z.string().datetime("無効な日付です"),
  description: z
    .string()
    .max(500, "説明は500文字以内で入力してください")
    .optional()
    .or(z.literal("")),
  receiptImagePath: z.string().optional(),
  status: expenseStatusSchema,
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

// フォーム用スキーマ（IDや日時を除外）
export const expenseFormSchema = expenseSchema
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    status: true,
  })
  .extend({
    usageDate: z.string().min(1, "使用日は必須です"),
    description: z.string().optional(),
  });

// ユーザースキーマ
export const userSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "名前は必須です"),
  email: z.string().email("無効なメールアドレスです"),
  department: z.string().min(1, "部署は必須です"),
  employeeId: z.string().min(1, "社員番号は必須です"),
  avatar: z.string().optional(),
});

// フィルタースキーマ
export const filterOptionsSchema = z.object({
  category: expenseCategorySchema.optional(),
  status: expenseStatusSchema.optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  userId: z.string().optional(),
  search: z.string().optional(),
});

// ページネーションスキーマ
export const paginationSchema = z.object({
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(100).default(20),
  sortBy: z.enum(["createdAt", "amount", "usageDate"]).default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

// 型のエクスポート
export type ExpenseFormData = z.infer<typeof expenseFormSchema>;
export type FilterOptions = z.infer<typeof filterOptionsSchema>;
export type PaginationOptions = z.infer<typeof paginationSchema>;
```

**Step 5: モックデータファイル作成**

```json
// public/data/mock-expenses.json
{
  "expenses": [
    {
      "id": "exp_001",
      "userId": "user_001",
      "title": "東京出張 交通費",
      "category": "transportation",
      "amount": 15000,
      "usageDate": "2024-08-20T00:00:00Z",
      "description": "新宿-品川 往復交通費および市内移動費",
      "receiptImagePath": "/uploads/sample-receipts/receipt_001.jpg",
      "status": "submitted",
      "createdAt": "2024-08-21T09:00:00Z",
      "updatedAt": "2024-08-21T09:00:00Z"
    },
    {
      "id": "exp_002",
      "userId": "user_001",
      "title": "クライアント接待費",
      "category": "entertainment",
      "amount": 25000,
      "usageDate": "2024-08-18T00:00:00Z",
      "description": "新規プロジェクト打ち合わせ時の接待費",
      "receiptImagePath": "/uploads/sample-receipts/receipt_002.jpg",
      "status": "approved",
      "createdAt": "2024-08-19T10:30:00Z",
      "updatedAt": "2024-08-20T14:15:00Z"
    },
    {
      "id": "exp_003",
      "userId": "user_002",
      "title": "オフィス備品購入",
      "category": "supplies",
      "amount": 8500,
      "usageDate": "2024-08-15T00:00:00Z",
      "description": "プロジェクト用ホワイトボードマーカー、付箋等",
      "receiptImagePath": "/uploads/sample-receipts/receipt_003.jpg",
      "status": "approved",
      "createdAt": "2024-08-16T16:20:00Z",
      "updatedAt": "2024-08-17T11:45:00Z"
    }
  ],
  "users": [
    {
      "id": "user_001",
      "name": "田中太郎",
      "email": "tanaka@example.com",
      "department": "営業部",
      "employeeId": "EMP001"
    },
    {
      "id": "user_002",
      "name": "佐藤花子",
      "email": "sato@example.com",
      "department": "開発部",
      "employeeId": "EMP002"
    }
  ]
}
```

```json
// public/data/demo-expenses.json
{
  "expenses": [],
  "lastUpdated": "2024-08-25T00:00:00Z"
}
```

**Step 6: 環境変数設定**

```bash
# .env.local
NEXT_PUBLIC_APP_NAME="経費申請デモ"
NEXT_PUBLIC_APP_VERSION="1.0.0"
NEXT_PUBLIC_MAX_FILE_SIZE=10485760
NEXT_PUBLIC_ALLOWED_FILE_TYPES="image/jpeg,image/png,image/webp"
```

**Step 7: gitignore 更新**

```gitignore
# .gitignore に追加
# Local uploads (demo purposes)
public/uploads/*.jpg
public/uploads/*.png
public/uploads/*.webp
!public/uploads/sample-receipts/

# Demo data changes
public/data/demo-expenses.json

# Environment variables
.env*.local

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db
```

#### 🧪 テスト・検証手順

**構造確認**

```bash
# ディレクトリ構造確認
tree src/ -I 'node_modules'

# ファイル作成確認
ls -la src/lib/
ls -la src/types/
ls -la public/data/
```

**型・バリデーション確認**

```typescript
// 型チェック確認用の簡単なテストコード作成
// __tests__/lib/validations.test.ts
import { expenseFormSchema } from "@/lib/validations";

const testData = {
  title: "テスト申請",
  category: "transportation" as const,
  amount: 1000,
  usageDate: "2024-08-25",
  description: "テスト説明",
};

const result = expenseFormSchema.safeParse(testData);
console.log("Validation result:", result.success);
```

#### ✅ 完了条件

- [ ] ディレクトリ構造が適切に作成されている
- [ ] `src/lib/utils.ts`にユーティリティ関数が実装されている
- [ ] `src/types/index.ts`に全型定義が含まれている
- [ ] `src/lib/validations.ts`に Zod スキーマが実装されている
- [ ] モックデータファイルが適切に配置されている
- [ ] 環境変数ファイルが設定されている
- [ ] gitignore が更新されている
- [ ] TypeScript 型チェックが通る
- [ ] Zod バリデーションが動作する
- [ ] ユーティリティ関数が動作する

#### 🚨 注意点・トラブルシューティング

**よくある問題と解決策**

```bash
# TypeScript型エラー
# → 段階的に型を追加、any型を避ける

# Zodバリデーションエラー
# → スキーマ定義と実際のデータ構造を確認

# ファイルパスエラー
# → @/* エイリアスの設定を確認

# 環境変数エラー
# → NEXT_PUBLIC_ プレフィックスを確認
```

---

### Task 1.3: shadcn/ui セットアップ

**目的**：コンポーネントライブラリの導入と基本コンポーネント準備  
**優先度**：🔴 High  
**推定時間**：1.5 時間  
**担当**：開発者

#### 🎯 詳細実装手順

**Step 1: shadcn/ui CLI インストール**

```bash
# shadcn/ui CLIのインストール
pnpm dlx shadcn-ui@latest init

# 設定の確認（手動で設定する場合）
# 以下の設定を選択：
# ✔ Would you like to use TypeScript? ... yes
# ✔ Which style would you like to use? ... Default
# ✔ Which color would you like to use as base color? ... Slate
# ✔ Where is your global CSS file? ... src/app/globals.css
# ✔ Do you want to use CSS variables for colors? ... yes
# ✔ Are you using a custom tailwind prefix? ... no
# ✔ Where is your tailwind.config.js located? ... tailwind.config.ts
# ✔ Configure the import alias for components? ... src/components
# ✔ Configure the import alias for utils? ... src/lib/utils
```

**Step 2: 必要な基本コンポーネントの追加**

```bash
# UI基本コンポーネント
pnpm dlx shadcn-ui@latest add button
pnpm dlx shadcn-ui@latest add input
pnpm dlx shadcn-ui@latest add label
pnpm dlx shadcn-ui@latest add textarea
pnpm dlx shadcn-ui@latest add select
pnpm dlx shadcn-ui@latest add card
pnpm dlx shadcn-ui@latest add badge
pnpm dlx shadcn-ui@latest add avatar
pnpm dlx shadcn-ui@latest add separator
pnpm dlx shadcn-ui@latest add skeleton

# フォーム関連
pnpm dlx shadcn-ui@latest add form
pnpm dlx shadcn-ui@latest add checkbox
pnpm dlx shadcn-ui@latest add radio-group
pnpm dlx shadcn-ui@latest add switch

# ナビゲーション・レイアウト
pnpm dlx shadcn-ui@latest add navigation-menu
pnpm dlx shadcn-ui@latest add breadcrumb
pnpm dlx shadcn-ui@latest add tabs
pnpm dlx shadcn-ui@latest add sheet

# フィードバック・通知
pnpm dlx shadcn-ui@latest add alert
pnpm dlx shadcn-ui@latest add toast
pnpm dlx shadcn-ui@latest add dialog
pnpm dlx shadcn-ui@latest add alert-dialog

# データ表示
pnpm dlx shadcn-ui@latest add table
pnpm dlx shadcn-ui@latest add dropdown-menu
pnpm dlx shadcn-ui@latest add popover
pnpm dlx shadcn-ui@latest add tooltip

# 日付・ファイル関連
pnpm dlx shadcn-ui@latest add calendar
pnpm dlx shadcn-ui@latest add date-picker
```

**Step 3: カスタムコンポーネントの作成**

```typescript
// src/components/ui/loading-spinner.tsx
import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function LoadingSpinner({
  size = "md",
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      className={cn(
        "inline-block animate-spin rounded-full border-2 border-solid border-current border-r-transparent motion-reduce:animate-[spin_1.5s_linear_infinite]",
        {
          "h-4 w-4": size === "sm",
          "h-6 w-6": size === "md",
          "h-8 w-8": size === "lg",
        },
        className
      )}
      role="status"
      aria-label="loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
}
```

```typescript
// src/components/ui/currency-input.tsx
"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface CurrencyInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "value" | "onChange"
  > {
  value?: number;
  onChange?: (value: number | undefined) => void;
}

const CurrencyInput = React.forwardRef<HTMLInputElement, CurrencyInputProps>(
  ({ className, value, onChange, ...props }, ref) => {
    const [displayValue, setDisplayValue] = React.useState("");

    const formatCurrency = (num: number): string => {
      return new Intl.NumberFormat("ja-JP").format(num);
    };

    const parseCurrency = (str: string): number | undefined => {
      const cleaned = str.replace(/[^\d]/g, "");
      const num = parseInt(cleaned, 10);
      return isNaN(num) ? undefined : num;
    };

    React.useEffect(() => {
      if (value !== undefined) {
        setDisplayValue(formatCurrency(value));
      } else {
        setDisplayValue("");
      }
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const inputValue = e.target.value;
      const numericValue = parseCurrency(inputValue);

      if (numericValue !== undefined) {
        setDisplayValue(formatCurrency(numericValue));
        onChange?.(numericValue);
      } else if (inputValue === "") {
        setDisplayValue("");
        onChange?.(undefined);
      }
    };

    return (
      <Input
        {...props}
        type="text"
        inputMode="numeric"
        ref={ref}
        value={displayValue}
        onChange={handleChange}
        className={cn("text-right tabular-nums", className)}
      />
    );
  }
);
CurrencyInput.displayName = "CurrencyInput";

export { CurrencyInput };
```

```typescript
// src/components/ui/file-upload.tsx
"use client";

import * as React from "react";
import { Upload, X, FileImage } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  onFileSelect?: (file: File | null) => void;
  accept?: string;
  maxSize?: number;
  preview?: boolean;
  className?: string;
}

export function FileUpload({
  onFileSelect,
  accept = "image/*",
  maxSize = 10 * 1024 * 1024, // 10MB
  preview = true,
  className,
}: FileUploadProps) {
  const [file, setFile] = React.useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
  const [dragActive, setDragActive] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleFile = (selectedFile: File) => {
    if (selectedFile.size > maxSize) {
      alert(
        `ファイルサイズが大きすぎます。${Math.round(
          maxSize / 1024 / 1024
        )}MB以下のファイルを選択してください。`
      );
      return;
    }

    setFile(selectedFile);
    onFileSelect?.(selectedFile);

    if (preview && selectedFile.type.startsWith("image/")) {
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const clearFile = () => {
    setFile(null);
    setPreviewUrl(null);
    onFileSelect?.(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  React.useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  return (
    <div className={cn("w-full", className)}>
      {!file ? (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onDragEnter={() => setDragActive(true)}
          onDragLeave={() => setDragActive(false)}
          className={cn(
            "border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors",
            dragActive
              ? "border-primary bg-primary/5"
              : "border-muted-foreground/25 hover:border-primary"
          )}
          onClick={() => inputRef.current?.click()}
        >
          <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-sm text-muted-foreground">
            ファイルをドラッグ&ドロップするか、クリックして選択
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {accept} • 最大{Math.round(maxSize / 1024 / 1024)}MB
          </p>
        </div>
      ) : (
        <div className="border rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileImage className="h-4 w-4" />
              <span className="text-sm font-medium truncate">{file.name}</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFile}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {previewUrl && (
            <div className="mt-2">
              <img
                src={previewUrl}
                alt="プレビュー"
                className="max-w-full h-32 object-cover rounded border"
              />
            </div>
          )}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
}
```

#### 🧪 テスト・検証手順

**コンポーネント動作確認**

```typescript
// src/app/test/page.tsx （一時的なテストページ）
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { CurrencyInput } from "@/components/ui/currency-input";

export default function TestPage() {
  return (
    <div className="container mx-auto p-8 space-y-8">
      <h1 className="text-3xl font-bold">shadcn/ui コンポーネントテスト</h1>

      <Card>
        <CardHeader>
          <CardTitle>基本コンポーネント</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="destructive">Destructive</Button>
          </div>

          <Input placeholder="テスト入力" />

          <div className="flex gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
          </div>

          <LoadingSpinner />

          <CurrencyInput placeholder="金額を入力" />
        </CardContent>
      </Card>
    </div>
  );
}
```

#### ✅ 完了条件

- [ ] shadcn/ui CLI がセットアップされている
- [ ] 必要な基本コンポーネントがすべて追加されている
- [ ] カスタムコンポーネント（LoadingSpinner, CurrencyInput, FileUpload）が動作する
- [ ] 全コンポーネントが TypeScript エラーなしで動作する
- [ ] テストページで各コンポーネントが表示される
- [ ] レスポンシブデザインが動作する

#### 🚨 注意点・トラブルシューティング

**よくある問題と解決策**

```bash
# shadcn/ui初期化エラー
# → 既存のtailwind.config.*がある場合は削除してから実行

# コンポーネント追加エラー
# → components.jsonの設定を確認

# スタイルが適用されない
# → globals.cssのインポート順序を確認

# TypeScript型エラー
# → @radix-ui/react-* の型定義を確認
```

---

### Task 1.4: TanStack Query セットアップ

**目的**：データ管理の基盤構築  
**優先度**：🔴 High  
**推定時間**：1.5 時間  
**担当**：開発者

#### 🎯 詳細実装手順

**Step 1: QueryClient 設定**

```typescript
// src/lib/query-client.ts
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5分
      gcTime: 1000 * 60 * 10, // 10分（旧cacheTime）
      retry: (failureCount, error) => {
        // 404エラーの場合はリトライしない
        if (error instanceof Error && error.message.includes("404")) {
          return false;
        }
        return failureCount < 3;
      },
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 1,
      onError: (error) => {
        console.error("Mutation error:", error);
      },
    },
  },
});

// デバッグ用（開発環境のみ）
if (process.env.NODE_ENV === "development") {
  queryClient.setMutationDefaults(["expense"], {
    onSuccess: (data) => {
      console.log("Expense mutation successful:", data);
    },
  });
}
```

**Step 2: Providers 設定**

```typescript
// src/app/providers.tsx
"use client";

import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  // クライアントサイドでQueryClientを作成
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5, // 5分
            gcTime: 1000 * 60 * 10, // 10分
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools
        initialIsOpen={false}
        buttonPosition="bottom-left"
        position="bottom"
      />
    </QueryClientProvider>
  );
}
```

**Step 3: Layout 更新**

```typescript
// src/app/layout.tsx の更新
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "経費申請デモ",
  description:
    "Next.js 14.2 + TanStack Query + shadcn/ui で構築した経費申請システム",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

**Step 4: データフェッチ用の hooks 作成**

```typescript
// src/hooks/use-expenses.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  Expense,
  FilterOptions,
  PaginationOptions,
  PaginatedResponse,
} from "@/types";

// 経費データ取得
export function useExpenses(
  filters?: FilterOptions,
  pagination?: PaginationOptions
) {
  return useQuery({
    queryKey: ["expenses", filters, pagination],
    queryFn: async (): Promise<PaginatedResponse<Expense>> => {
      const params = new URLSearchParams();

      if (filters?.category) params.set("category", filters.category);
      if (filters?.status) params.set("status", filters.status);
      if (filters?.search) params.set("search", filters.search);
      if (pagination?.page) params.set("page", pagination.page.toString());
      if (pagination?.limit) params.set("limit", pagination.limit.toString());

      const response = await fetch(`/api/expenses?${params}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch expenses: ${response.statusText}`);
      }

      return response.json();
    },
    enabled: true,
    staleTime: 1000 * 60 * 2, // 2分
  });
}

// 単一経費データ取得
export function useExpense(id: string) {
  return useQuery({
    queryKey: ["expense", id],
    queryFn: async (): Promise<Expense> => {
      const response = await fetch(`/api/expenses/${id}`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Expense not found");
        }
        throw new Error(`Failed to fetch expense: ${response.statusText}`);
      }

      return response.json();
    },
    enabled: !!id,
  });
}

// 経費作成
export function useCreateExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      data: Omit<Expense, "id" | "createdAt" | "updatedAt">
    ): Promise<Expense> => {
      const response = await fetch("/api/expenses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Failed to create expense: ${response.statusText}`);
      }

      return response.json();
    },
    onSuccess: () => {
      // 経費一覧データを無効化して再取得
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
    },
    onError: (error) => {
      console.error("Failed to create expense:", error);
    },
  });
}

// 経費更新
export function useUpdateExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<Expense>;
    }): Promise<Expense> => {
      const response = await fetch(`/api/expenses/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Failed to update expense: ${response.statusText}`);
      }

      return response.json();
    },
    onSuccess: (updatedExpense) => {
      // 特定の経費データを更新
      queryClient.setQueryData(["expense", updatedExpense.id], updatedExpense);
      // 経費一覧を無効化
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
    },
  });
}

// 経費削除
export function useDeleteExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      const response = await fetch(`/api/expenses/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`Failed to delete expense: ${response.statusText}`);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
    },
  });
}
```

**Step 5: エラーハンドリング用コンポーネント**

```typescript
// src/components/ui/error-boundary.tsx
"use client";

import React from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error; reset: () => void }>;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      const FallbackComponent = this.props.fallback || DefaultErrorFallback;
      return (
        <FallbackComponent
          error={this.state.error!}
          reset={() => this.setState({ hasError: false, error: undefined })}
        />
      );
    }

    return this.props.children;
  }
}

function DefaultErrorFallback({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <Alert variant="destructive" className="my-4">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>エラーが発生しました</AlertTitle>
      <AlertDescription className="mt-2">
        <p className="mb-3">{error.message}</p>
        <Button onClick={reset} variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          再試行
        </Button>
      </AlertDescription>
    </Alert>
  );
}
```

#### 🧪 テスト・検証手順

**QueryClient 動作確認**

```typescript
// src/app/test-query/page.tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

export default function TestQueryPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["test"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return { message: "TanStack Query is working!" };
    },
  });

  if (isLoading) return <LoadingSpinner />;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <Card>
      <CardHeader>
        <CardTitle>TanStack Query テスト</CardTitle>
      </CardHeader>
      <CardContent>
        <p>{data?.message}</p>
      </CardContent>
    </Card>
  );
}
```

#### ✅ 完了条件

- [ ] TanStack Query DevTools が表示される
- [ ] QueryClient が正常に動作する
- [ ] Providers が適切に設定されている
- [ ] カスタム hooks が動作する
- [ ] エラーハンドリングが実装されている
- [ ] テストページでクエリが動作する

#### 🚨 注意点・トラブルシューティング

**よくある問題と解決策**

```bash
# Hydration エラー
# → useState でQueryClientを作成

# DevTools が表示されない
# → 'use client'ディレクティブを確認

# クエリが実行されない
# → queryKeyの設定を確認
```

---

## 🎨 Phase 2: UI コンポーネント・デザインシステム構築

### Task 2.1: レイアウトコンポーネント作成

**目的**：アプリケーション全体のレイアウト構築  
**優先度**：🔴 High  
**推定時間**：2.5 時間  
**担当**：開発者

#### 🎯 詳細実装手順

**Step 1: Header コンポーネント作成**

```typescript
// src/components/layout/header.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, User, Settings, LogOut, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

// モックユーザーデータ
const currentUser = {
  id: "user_001",
  name: "田中太郎",
  email: "tanaka@example.com",
  department: "営業部",
  avatar: undefined,
};

const navigationItems = [
  { href: "/dashboard", label: "ダッシュボード" },
  { href: "/expenses", label: "申請一覧" },
  { href: "/expenses/new", label: "新規申請" },
  { href: "/stats", label: "統計情報" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        {/* ロゴ・アプリ名 */}
        <div className="mr-4 flex">
          <Link href="/dashboard" className="mr-6 flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">
                経
              </span>
            </div>
            <span className="hidden font-bold sm:inline-block">
              経費申請システム
            </span>
          </Link>
        </div>

        {/* デスクトップナビゲーション */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "transition-colors hover:text-foreground/80",
                pathname === item.href
                  ? "text-foreground"
                  : "text-foreground/60"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* 右側のアクション */}
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {/* 検索バーは後で実装 */}
          </div>

          <div className="flex items-center space-x-2">
            {/* 通知ボタン */}
            <Button variant="ghost" size="sm" className="h-9 w-9 px-0">
              <Bell className="h-4 w-4" />
              <span className="sr-only">通知</span>
            </Button>

            {/* ユーザーメニュー */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-9 w-9 rounded-full"
                >
                  <Avatar className="h-9 w-9">
                    <AvatarImage
                      src={currentUser.avatar}
                      alt={currentUser.name}
                    />
                    <AvatarFallback>
                      {currentUser.name.substring(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {currentUser.name}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {currentUser.email}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {currentUser.department}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>プロフィール</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>設定</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>ログアウト</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* モバイルメニュー */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">メニューを開く</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="pr-0">
                <MobileNav />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}

function MobileNav() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col space-y-3">
      <Link href="/dashboard" className="flex items-center space-x-2">
        <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-sm">経</span>
        </div>
        <span className="font-bold">経費申請システム</span>
      </Link>

      <div className="flex flex-col space-y-3 pt-6">
        {navigationItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === item.href ? "text-primary" : "text-muted-foreground"
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
```

**Step 2: Sidebar コンポーネント作成**

```typescript
// src/components/layout/sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  LayoutDashboard,
  FileText,
  Plus,
  BarChart3,
  Settings,
  Receipt,
  TrendingUp,
  Calendar,
  Filter,
} from "lucide-react";

interface SidebarItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
  description?: string;
}

const sidebarItems: SidebarItem[] = [
  {
    title: "ダッシュボード",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "概要とサマリー",
  },
  {
    title: "申請一覧",
    href: "/expenses",
    icon: FileText,
    badge: 3, // 未処理件数など
    description: "経費申請の管理",
  },
  {
    title: "新規申請",
    href: "/expenses/new",
    icon: Plus,
    description: "新しい経費を申請",
  },
  {
    title: "統計情報",
    href: "/stats",
    icon: BarChart3,
    description: "レポートと分析",
  },
  {
    title: "月次レポート",
    href: "/reports/monthly",
    icon: Calendar,
    description: "月ごとの集計",
  },
  {
    title: "カテゴリ分析",
    href: "/reports/category",
    icon: TrendingUp,
    description: "カテゴリ別分析",
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="pb-12 w-64">
      <div className="space-y-4 py-4">
        {/* メインナビゲーション */}
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
            経費管理
          </h2>
          <div className="space-y-1">
            {sidebarItems.slice(0, 4).map((item) => (
              <SidebarButton
                key={item.href}
                item={item}
                isActive={pathname === item.href}
              />
            ))}
          </div>
        </div>

        {/* レポート・分析 */}
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
            レポート
          </h2>
          <div className="space-y-1">
            {sidebarItems.slice(4).map((item) => (
              <SidebarButton
                key={item.href}
                item={item}
                isActive={pathname === item.href}
              />
            ))}
          </div>
        </div>

        {/* フィルタ・設定 */}
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
            その他
          </h2>
          <div className="space-y-1">
            <Button variant="ghost" className="w-full justify-start">
              <Filter className="mr-2 h-4 w-4" />
              フィルタ設定
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Settings className="mr-2 h-4 w-4" />
              システム設定
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SidebarButtonProps {
  item: SidebarItem;
  isActive: boolean;
}

function SidebarButton({ item, isActive }: SidebarButtonProps) {
  return (
    <Button
      variant={isActive ? "secondary" : "ghost"}
      className={cn("w-full justify-start", isActive && "bg-secondary")}
      asChild
    >
      <Link href={item.href}>
        <item.icon className="mr-2 h-4 w-4" />
        <span className="flex-1 text-left">{item.title}</span>
        {item.badge && (
          <Badge variant="secondary" className="ml-auto">
            {item.badge}
          </Badge>
        )}
      </Link>
    </Button>
  );
}
```

**Step 3: Main Layout コンポーネント作成**

```typescript
// src/components/layout/main-layout.tsx
import React from "react";
import { Header } from "./header";
import { Sidebar } from "./sidebar";
import { cn } from "@/lib/utils";

interface MainLayoutProps {
  children: React.ReactNode;
  className?: string;
  sidebar?: boolean;
}

export function MainLayout({
  children,
  className,
  sidebar = true,
}: MainLayoutProps) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Header />
      <div className="flex-1 flex">
        {sidebar && (
          <aside className="hidden md:flex w-64 flex-col border-r bg-muted/40">
            <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
              <Sidebar />
            </div>
          </aside>
        )}
        <main className={cn("flex-1 flex flex-col", className)}>
          <div className="flex-1 container py-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
```

**Step 4: Breadcrumb コンポーネント作成**

```typescript
// src/components/layout/breadcrumb.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const pathLabels: Record<string, string> = {
  "/dashboard": "ダッシュボード",
  "/expenses": "申請一覧",
  "/expenses/new": "新規申請",
  "/stats": "統計情報",
  "/reports": "レポート",
  "/reports/monthly": "月次レポート",
  "/reports/category": "カテゴリ分析",
  "/settings": "設定",
};

export function DynamicBreadcrumb() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  const breadcrumbItems = segments.map((segment, index) => {
    const path = "/" + segments.slice(0, index + 1).join("/");
    const label = pathLabels[path] || segment;
    const isLast = index === segments.length - 1;

    return {
      path,
      label,
      isLast,
    };
  });

  if (breadcrumbItems.length <= 1) {
    return null;
  }

  return (
    <Breadcrumb className="mb-6">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/dashboard">
            <Home className="h-4 w-4" />
            <span className="sr-only">ホーム</span>
          </BreadcrumbLink>
        </BreadcrumbItem>

        {breadcrumbItems.map((item, index) => (
          <React.Fragment key={item.path}>
            <BreadcrumbSeparator>
              <ChevronRight className="h-4 w-4" />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              {item.isLast ? (
                <BreadcrumbPage>{item.label}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink href={item.path}>{item.label}</BreadcrumbLink>
              )}
            </BreadcrumbItem>
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
```

**Step 5: レスポンシブ対応とスタイル調整**

```css
/* src/app/globals.css に追加 */

/* レイアウト用のカスタムクラス */
@layer components {
  .main-content {
    @apply flex-1 flex flex-col min-h-0;
  }

  .sidebar-nav {
    @apply space-y-1;
  }

  .sidebar-nav-item {
    @apply flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors;
  }

  .sidebar-nav-item:hover {
    @apply bg-accent text-accent-foreground;
  }

  .sidebar-nav-item.active {
    @apply bg-primary text-primary-foreground;
  }

  .mobile-nav {
    @apply md:hidden;
  }

  .desktop-nav {
    @apply hidden md:flex;
  }
}

/* スムーズなスクロール */
@layer base {
  html {
    scroll-behavior: smooth;
  }

  .sidebar-scroll {
    scrollbar-width: thin;
    scrollbar-color: hsl(var(--border)) transparent;
  }

  .sidebar-scroll::-webkit-scrollbar {
    width: 6px;
  }

  .sidebar-scroll::-webkit-scrollbar-track {
    background: transparent;
  }

  .sidebar-scroll::-webkit-scrollbar-thumb {
    background-color: hsl(var(--border));
    border-radius: 3px;
  }
}
```

#### 🧪 テスト・検証手順

**レイアウト動作確認**

```typescript
// src/app/test-layout/page.tsx
import { MainLayout } from "@/components/layout/main-layout";
import { DynamicBreadcrumb } from "@/components/layout/breadcrumb";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TestLayoutPage() {
  return (
    <MainLayout>
      <DynamicBreadcrumb />
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">レイアウトテスト</h1>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>ヘッダー</CardTitle>
            </CardHeader>
            <CardContent>
              <p>ナビゲーション、ユーザーメニューが表示されている</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>サイドバー</CardTitle>
            </CardHeader>
            <CardContent>
              <p>メニュー項目、アクティブ状態が正しく表示されている</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>パンくずリスト</CardTitle>
            </CardHeader>
            <CardContent>
              <p>現在のページパスが正しく表示されている</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
```

**レスポンシブ確認**

```bash
# 開発サーバーで各ブレークポイントを確認
# - モバイル (< 768px): ハンバーガーメニュー
# - タブレット (768px - 1024px): サイドバー表示
# - デスクトップ (> 1024px): フル機能表示
```

#### ✅ 完了条件

- [ ] Header コンポーネントが正しく表示される
- [ ] Sidebar コンポーネントが機能する
- [ ] MainLayout でページ全体のレイアウトが適用される
- [ ] Breadcrumb が動的に生成される
- [ ] レスポンシブデザインが動作する（モバイル、タブレット、デスクトップ）
- [ ] ナビゲーションのアクティブ状態が正しく表示される
- [ ] ユーザーメニューが動作する
- [ ] モバイルハンバーガーメニューが機能する

#### 🚨 注意点・トラブルシューティング

**よくある問題と解決策**

```bash
# Hydration エラー
# → usePathname の使用方法を確認
# → 'use client' ディレクティブを確認

# スタイルが適用されない
# → Tailwind CSS クラスの競合を確認
# → z-index の設定を確認

# モバイルメニューが開かない
# → Sheet コンポーネントの設定を確認
# → onClick イベントの設定を確認
```

```typescript
// src/components/layout/main-layout.tsx
- Header + Sidebar + Content の組み合わせ
- レスポンシブ対応
```

#### 完了条件

- [ ] ヘッダー・サイドバーが表示される
- [ ] レスポンシブデザインが動作する
- [ ] ナビゲーションが動作する

---

## 📊 Phase 3: データ層・状態管理構築

### Task 3.1: データ型定義・バリデーション

**目的**：型安全なデータ構造の定義  
**優先度**：🔴 High  
**推定時間**：1 時間

#### 実装内容

1. **Zod スキーマ定義**

```typescript
// src/lib/validations.ts
const expenseSchema = z.object({
  id: z.string().uuid(),
  userId: z.string(),
  title: z.string().min(1).max(100),
  category: z.enum([
    "transportation",
    "accommodation",
    "entertainment",
    "supplies",
    "meals",
    "other",
  ]),
  amount: z.number().positive(),
  usageDate: z.string().datetime(),
  description: z.string().max(500),
  receiptImagePath: z.string().optional(),
  status: z.enum(["draft", "submitted", "approved", "rejected"]),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
```

2. **TypeScript 型生成**

```typescript
export type Expense = z.infer<typeof expenseSchema>;
export type ExpenseFormData = z.infer<typeof expenseFormSchema>;
```

#### 完了条件

- [ ] 全データ型が定義されている
- [ ] バリデーションが動作する

---

### Task 3.2: データアクセス層実装

**目的**：JSON ファイルベースのデータ操作  
**優先度**：🔴 High  
**推定時間**：2 時間

#### 実装内容

1. **基本データ操作**

```typescript
// src/lib/data.ts
export async function getExpenses(filters?: FilterOptions): Promise<Expense[]>;
export async function getExpenseById(id: string): Promise<Expense | null>;
export async function saveExpense(expense: Expense): Promise<void>;
export async function updateExpense(
  id: string,
  updates: Partial<Expense>
): Promise<void>;
export async function deleteExpense(id: string): Promise<void>;
```

2. **ファイル操作**

```typescript
// src/lib/file-utils.ts
export async function uploadReceiptImage(file: File): Promise<string>;
export async function deleteReceiptImage(imagePath: string): Promise<void>;
export async function readJsonFile<T>(filePath: string): Promise<T>;
export async function writeJsonFile<T>(
  filePath: string,
  data: T
): Promise<void>;
```

3. **統計データ生成**

```typescript
export async function getExpenseStats(): Promise<ExpenseStats>;
export async function getCategoryTotals(): Promise<CategoryTotal[]>;
```

#### 完了条件

- [ ] JSON ファイルの読み書きが動作する
- [ ] 画像アップロードが動作する
- [ ] 統計データが生成される

---

### Task 3.3: TanStack Query Hooks 実装

**目的**：効率的なデータフェッチングとキャッシュ管理  
**優先度**：🔴 High  
**推定時間**：2-3 時間

#### 実装内容

1. **基本クエリフック**

```typescript
// src/hooks/use-expenses.ts
export function useExpenses(filters?: FilterOptions);
export function useExpense(id: string);
export function useExpenseStats();
```

2. **ミューテーションフック**

```typescript
export function useCreateExpense();
export function useUpdateExpense();
export function useDeleteExpense();
```

3. **最適化フック**

```typescript
export function useOptimisticCreateExpense();
export function useInfiniteExpenses();
```

#### 完了条件

- [ ] 全クエリフックが動作する
- [ ] ミューテーション後のキャッシュ更新が動作する
- [ ] 楽観的更新が動作する

---

### Task 3.4: Zustand State Management

**目的**：クライアントサイド状態管理  
**優先度**：🟠 Medium  
**推定時間**：1 時間

#### 実装内容

1. **ユーザー状態管理**

```typescript
// src/store/user-store.ts
interface UserState {
  currentUser: User | null;
  setCurrentUser: (user: User) => void;
  logout: () => void;
}
```

2. **UI 状態管理**

```typescript
// src/store/ui-store.ts
interface UIState {
  theme: "light" | "dark";
  sidebarOpen: boolean;
  toggleTheme: () => void;
  toggleSidebar: () => void;
}
```

3. **フィルター状態管理**

```typescript
// src/store/filter-store.ts
interface FilterState {
  category: string | undefined;
  status: string | undefined;
  dateRange: { from: Date | undefined; to: Date | undefined };
}
```

#### 完了条件

- [ ] 全ストアが動作する
- [ ] 永続化が動作する（localStorage）

---

## 🚀 Phase 4: 核心機能実装

### Task 4.1: ダッシュボード実装

**目的**：申請統計とサマリー表示  
**優先度**：🟠 Medium  
**推定時間**：3 時間

#### 実装内容

1. **統計カード**

```typescript
// src/components/dashboard/stats-cards.tsx
-総申請数 - 今月の申請額 - 承認済み件数 - 却下件数;
```

2. **チャートコンポーネント**

```typescript
// src/components/dashboard/expense-chart.tsx
-月別支出グラフ - カテゴリ別円グラフ;
```

3. **最近の申請一覧**

```typescript
// src/components/dashboard/recent-expenses.tsx
-最新5件の申請表示 - 詳細ページへのリンク;
```

#### 完了条件

- [ ] 統計データが正しく表示される
- [ ] チャートが動作する
- [ ] 最近の申請が表示される

---

### Task 4.2: 申請一覧ページ実装

**目的**：申請の一覧表示とフィルタリング  
**優先度**：🔴 High  
**推定時間**：4 時間

#### 実装内容

1. **申請一覧テーブル**

```typescript
// src/app/expenses/page.tsx
// src/components/expenses/expense-list.tsx
- shadcn/ui Table コンポーネント使用
- ソート機能（日付、金額、ステータス）
- ページネーション
```

2. **フィルター機能**

```typescript
// src/components/expenses/expense-filters.tsx
-カテゴリフィルター -
  ステータスフィルター -
  日付範囲フィルター -
  フィルタークリア機能;
```

3. **検索機能**

```typescript
// src/components/expenses/expense-search.tsx
- タイトル・説明での検索
- リアルタイム検索
```

#### 完了条件

- [ ] 申請一覧が表示される
- [ ] フィルタリングが動作する
- [ ] ソート機能が動作する
- [ ] ページネーションが動作する

---

### Task 4.3: 申請詳細ページ実装

**目的**：個別申請の詳細表示  
**優先度**：🟠 Medium  
**推定時間**：2 時間

#### 実装内容

1. **詳細表示**

```typescript
// src/app/expenses/[id]/page.tsx
// src/components/expenses/expense-detail.tsx
-申請情報の表示 - レシート画像の表示 - ステータスバッジ;
```

2. **アクション**

```typescript
-編集ボタン - 削除ボタン - 一覧に戻るボタン;
```

#### 完了条件

- [ ] 申請詳細が正しく表示される
- [ ] レシート画像が表示される
- [ ] アクションボタンが動作する

---

### Task 4.4: 新規申請フォーム実装

**目的**：新しい経費申請の作成  
**優先度**：🔴 High  
**推定時間**：5 時間

#### 実装内容

1. **フォームコンポーネント**

```typescript
// src/app/expenses/new/page.tsx
// src/components/forms/expense-form.tsx
- React Hook Form + Zod バリデーション
- shadcn/ui Form コンポーネント使用
```

2. **フォームフィールド**

```typescript
-タイトル入力 -
  カテゴリ選択 -
  金額入力 -
  使用日選択 -
  説明入力 -
  レシート画像アップロード;
```

3. **バリデーション**

```typescript
-リアルタイムバリデーション - エラーメッセージ表示 - 送信前の最終チェック;
```

4. **ファイルアップロード**

```typescript
// src/components/forms/file-upload.tsx
-ドラッグ & (ドロップ対応 - 画像プレビュー - ファイルサイズ制限);
```

#### 完了条件

- [ ] フォームが正常に動作する
- [ ] バリデーションが動作する
- [ ] ファイルアップロードが動作する
- [ ] 申請作成後にリダイレクトされる

---

### Task 4.5: 申請編集機能実装

**目的**：既存申請の編集  
**優先度**：🟡 Low  
**推定時間**：2 時間

#### 実装内容

1. **編集フォーム**

```typescript
// src/app/expenses/[id]/edit/page.tsx
-新規申請フォームの再利用 - 既存データの事前入力;
```

2. **更新処理**

```typescript
- useUpdateExpense フック使用
- 楽観的更新
- エラーハンドリング
```

#### 完了条件

- [ ] 編集フォームが表示される
- [ ] 既存データが事前入力される
- [ ] 更新処理が動作する

---

## 🎨 Phase 5: UX 改善・最適化

### Task 5.1: ローディング・エラー状態

**目的**：ユーザー体験の向上  
**優先度**：🟠 Medium  
**推定時間**：2 時間

#### 実装内容

1. **ローディング状態**

```typescript
// 各ページでのスケルトン表示
- Skeleton コンポーネント使用
- 適切なローディングインジケーター
```

2. **エラー状態**

```typescript
// src/components/ui/error-state.tsx
-エラーバウンダリー - エラーメッセージ表示 - リトライ機能;
```

3. **Empty 状態**

```typescript
// src/components/ui/empty-state.tsx
- データがない場合の表示
- アクションボタン（新規作成等）
```

#### 完了条件

- [ ] ローディング状態が適切に表示される
- [ ] エラー状態が適切に処理される
- [ ] Empty 状態が表示される

---

### Task 5.2: トースト通知・フィードバック

**目的**：操作フィードバックの改善  
**優先度**：🟠 Medium  
**推定時間**：1 時間

#### 実装内容

1. **Toast 通知**

```typescript
// shadcn/ui Toast使用
-成功通知 - エラー通知 - 警告通知;
```

2. **確認ダイアログ**

```typescript
// src/components/ui/confirm-dialog.tsx
-削除確認 - 重要な操作の確認;
```

#### 完了条件

- [ ] 操作後に適切な通知が表示される
- [ ] 確認ダイアログが動作する

---

### Task 5.3: レスポンシブ対応

**目的**：マルチデバイス対応  
**優先度**：🟠 Medium  
**推定時間**：2 時間

#### 実装内容

1. **モバイル対応**

```typescript
-サイドバーの折りたたみ - テーブルの横スクロール - フォームのモバイル最適化;
```

2. **タブレット対応**

```typescript
-中間サイズでのレイアウト調整 - タッチ操作の最適化;
```

#### 完了条件

- [ ] モバイルデバイスで正常に動作する
- [ ] タブレットデバイスで正常に動作する

---

## 🔧 Phase 6: 品質・パフォーマンス改善

### Task 6.1: テスト実装

**目的**：コード品質の保証  
**優先度**：🟡 Low  
**推定時間**：3 時間

#### 実装内容

1. **単体テスト**

```typescript
// Vitest + Testing Library
-ユーティリティ関数のテスト - コンポーネントのテスト;
```

2. **統合テスト**

```typescript
-フォーム送信のテスト - データフローのテスト;
```

#### 完了条件

- [ ] 主要な機能のテストが実装されている
- [ ] テストが全て通る

---

### Task 6.2: パフォーマンス最適化

**目的**：アプリケーション性能の向上  
**優先度**：🟡 Low  
**推定時間**：1 時間

#### 実装内容

1. **React 最適化**

```typescript
- React.memo の適用
- useMemo, useCallback の適用
- 不要な再レンダリングの防止
```

2. **画像最適化**

```typescript
- Next.js Image コンポーネント使用
- 適切な画像フォーマット
```

#### 完了条件

- [ ] パフォーマンス改善が確認される
- [ ] 不要な再レンダリングが解消される

---

### Task 6.3: コード品質改善

**目的**：保守性の向上  
**優先度**：🟡 Low  
**推定時間**：1 時間

#### 実装内容

1. **リファクタリング**

```typescript
-重複コードの削除 - 共通化できる処理の抽出;
```

2. **ドキュメント**

```typescript
- コメントの追加
- README の更新
```

#### 完了条件

- [ ] ESLint・Prettier チェックが通る
- [ ] knip で未使用コードがない
- [ ] TypeScript エラーがない

---

## 📋 Phase 7: 最終調整・デプロイ準備

### Task 7.1: モックデータ充実

**目的**：デモの質向上  
**優先度**：🟠 Medium  
**推定時間**：1 時間

#### 実装内容

1. **サンプルデータ作成**

```json
// public/data/mock-expenses.json
- 多様なカテゴリの申請データ
- 異なるステータスの申請
- リアルな金額・日付
```

2. **サンプル画像**

```typescript
// public/uploads/sample-receipts/
-レシートサンプル画像 - 異なる種類の領収書;
```

#### 完了条件

- [ ] 十分なモックデータが用意されている
- [ ] サンプル画像が配置されている

---

### Task 7.2: 最終テスト・動作確認

**目的**：本番前の品質確認  
**優先度**：🔴 High  
**推定時間**：2 時間

#### 実装内容

1. **機能テスト**

```typescript
-全機能の動作確認 - エラーケースの確認 - ブラウザ間互換性確認;
```

2. **ユーザビリティテスト**

```typescript
-操作フローの確認 - 直感的な操作性の確認;
```

#### 完了条件

- [ ] 全機能が正常に動作する
- [ ] エラーが適切に処理される
- [ ] ユーザビリティが良好である

---

### Task 7.3: デプロイ準備

**目的**：本番環境での稼働準備  
**優先度**：🟠 Medium  
**推定時間**：30 分

#### 実装内容

1. **ビルド確認**

```bash
pnpm build
pnpm start
```

2. **環境変数設定**

```bash
# .env.local の設定
NEXT_PUBLIC_APP_NAME="経費申請デモ"
NEXT_PUBLIC_APP_VERSION="1.0.0"
```

#### 完了条件

- [ ] ビルドが成功する
- [ ] 本番モードで動作する

---

## 📊 進捗管理

### 重要度・優先度

- 🔴 **High**: 必須機能（核心機能）
- 🟠 **Medium**: 重要機能（UX 向上）
- 🟡 **Low**: 追加機能（品質向上）

### 推定総工数

- **Phase 1-3**: 10-15 時間（基盤構築）
- **Phase 4**: 15-20 時間（核心機能）
- **Phase 5-7**: 8-12 時間（改善・最適化）
- **合計**: 33-47 時間

### マイルストーン

1. **α 版**: Phase 1-3 完了 → 基本的なデータ操作が動作
2. **β 版**: Phase 4 完了 → 全核心機能が動作
3. **RC 版**: Phase 5-6 完了 → UX・品質が向上
4. **本番版**: Phase 7 完了 → デプロイ可能状態

### 成功基準

- [ ] 要件定義書の全機能が実装されている
- [ ] TypeScript エラーが 0 件
- [ ] ESLint・Prettier チェックが通る
- [ ] 主要機能のテストが通る
- [ ] モバイル・デスクトップで正常動作
- [ ] レスポンス時間が良好（<3 秒）
