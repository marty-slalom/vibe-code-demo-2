# 経費申請システム 設計書（デモアプリ版）

## 1. システム設計概要

### 1.1 アーキテクチャ概要

- **フロントエンド専用アプリケーション**：Next.js + Tailwind CSS
- **データ管理**：JSON ファイルベース（ファイルシステム）
- **画像管理**：ローカルディレクトリ保存
- **デプロイ**：静的サイト生成（SSG）または開発サーバー

### 1.2 技術スタック（2025 年 8 月時点最新）

```
フロントエンド： Next.js 14.2 (App Router + Server Components)
React：         React 18.3 (最新安定版)
UI ライブラリ：  shadcn/ui (Radix UI + Tailwind CSS)
スタイリング：   Tailwind CSS v3.4 (最新安定版)
型チェック：     TypeScript 5.5
状態管理：       Zustand v5 (軽量・シンプル)
フォーム処理：   React Hook Form v7 + Zod
データ管理：     JSONファイル + TanStack Query v5 (React Query)
開発環境：       Turbopack, ESLint 9.9+, Prettier 3.3+
コード品質：     knip (未使用コード検出)
画像処理：       Next.js Image + Sharp
アイコン：       Lucide React (最軽量)
```

## 2. システム構成

### 2.1 ディレクトリ構成（shadcn/ui + 最新ツール）

```
expense-demo/
├── src/
│   ├── app/                    # Next.js 15 App Router
│   │   ├── layout.tsx         # ルートレイアウト
│   │   ├── page.tsx           # ダッシュボード
│   │   ├── expenses/          # 経費申請関連
│   │   │   ├── page.tsx       # 申請一覧
│   │   │   ├── new/page.tsx   # 新規申請
│   │   │   └── [id]/page.tsx  # 申請詳細
│   │   └── globals.css        # Tailwind v3.4 + shadcn/ui
│   ├── components/            # shadcn/ui components
│   │   ├── ui/               # shadcn/ui基本コンポーネント
│   │   │   ├── button.tsx    # shadcn Button
│   │   │   ├── input.tsx     # shadcn Input
│   │   │   ├── select.tsx    # shadcn Select
│   │   │   ├── card.tsx      # shadcn Card
│   │   │   ├── dialog.tsx    # shadcn Dialog
│   │   │   ├── badge.tsx     # shadcn Badge
│   │   │   ├── table.tsx     # shadcn Table
│   │   │   ├── skeleton.tsx  # shadcn Skeleton
│   │   │   └── toast.tsx     # shadcn Toast
│   │   ├── forms/            # カスタムフォームコンポーネント
│   │   └── layout/           # レイアウトコンポーネント
│   ├── lib/                  # ユーティリティ
│   │   ├── data.ts           # データアクセス層
│   │   ├── validations.ts    # Zod スキーマ
│   │   ├── types.ts          # TypeScript型定義
│   │   └── utils.ts          # cn()等のユーティリティ
│   ├── hooks/                # カスタムHooks + TanStack Query
│   └── store/                # Zustand store
├── public/
│   ├── uploads/              # 画像保存先
│   └── data/                 # JSONデータ
│       ├── mock-expenses.json
│       └── demo-expenses.json
├── components.json           # shadcn/ui設定
├── package.json
├── pnpm-lock.yaml           # pnpm lockfile
├── tailwind.config.ts        # Tailwind + shadcn設定
├── next.config.ts            # Turbopack設定
├── eslint.config.js          # ESLint 9 Flat Config
├── prettier.config.js        # Prettier設定
├── knip.config.ts           # knip設定
└── tsconfig.json
```

### 2.2 データ構造設計

#### 2.2.1 申請データ（Zod + TypeScript）

```typescript
import { z } from "zod";

// Zodスキーマ定義（バリデーション付き）
const expenseCategorySchema = z.enum([
  "transportation",
  "accommodation",
  "entertainment",
  "supplies",
  "meals",
  "other",
]);

const expenseStatusSchema = z.enum([
  "draft",
  "submitted",
  "approved",
  "rejected",
]);

const expenseSchema = z.object({
  id: z.string().uuid(),
  userId: z.string(),
  title: z.string().min(1, "タイトルは必須です").max(100),
  category: expenseCategorySchema,
  amount: z.number().positive("金額は正の数である必要があります"),
  usageDate: z.string().datetime(),
  description: z.string().max(500, "説明は500文字以内で入力してください"),
  receiptImagePath: z.string().optional(),
  status: expenseStatusSchema,
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

// TypeScript型の自動生成
type Expense = z.infer<typeof expenseSchema>;
type ExpenseCategory = z.infer<typeof expenseCategorySchema>;
type ExpenseStatus = z.infer<typeof expenseStatusSchema>;

// フォーム用の部分スキーマ
export const expenseFormSchema = expenseSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  status: true,
});

export type ExpenseFormData = z.infer<typeof expenseFormSchema>;
```

#### 2.2.2 ユーザーデータ（Simplified）

```typescript
const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  department: z.string(),
  employeeId: z.string(),
});

export type User = z.infer<typeof userSchema>;
```

#### 2.2.3 JSON ファイル構造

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
      "usageDate": "2024-08-20",
      "description": "新宿-品川 往復交通費",
      "receiptImagePath": "/uploads/receipt_001.jpg",
      "status": "submitted",
      "createdAt": "2024-08-21T09:00:00Z",
      "updatedAt": "2024-08-21T09:00:00Z"
    }
  ]
}
```

## 3. コンポーネント設計

### 3.1 Server Components（2025 年ベストプラクティス）

#### 3.1.1 ダッシュボード（Server Component）

```typescript
// src/app/page.tsx
import { getExpenseStats } from "@/lib/data";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { RecentExpenses } from "@/components/dashboard/recent-expenses";

export default async function Dashboard() {
  // Server Componentでデータフェッチ（SSR）
  const stats = await getExpenseStats();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">ダッシュボード</h1>
      <StatsCards stats={stats} />
      <RecentExpenses />
    </div>
  );
}
```

#### 3.1.2 申請一覧（Server Component + TanStack Query）

```typescript
// src/app/expenses/page.tsx
import { getExpenses } from "@/lib/data";
import { ExpenseListClient } from "@/components/expenses/expense-list-client";
import { ExpenseFilters } from "@/components/expenses/expense-filters";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";

export default async function ExpensesPage({
  searchParams,
}: {
  searchParams: { category?: string; status?: string };
}) {
  const queryClient = new QueryClient();

  // Server Componentでデータをプリフェッチ
  await queryClient.prefetchQuery({
    queryKey: ["expenses", searchParams],
    queryFn: () => getExpenses(searchParams),
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">経費申請一覧</h1>
      <ExpenseFilters />
      <HydrationBoundary state={dehydrate(queryClient)}>
        <ExpenseListClient />
      </HydrationBoundary>
    </div>
  );
}

// src/components/expenses/expense-list-client.tsx
("use client");

import { useFilteredExpenses } from "@/hooks/use-expenses";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function ExpenseListClient() {
  const { data: expenses, isLoading, error } = useFilteredExpenses();

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Card key={i} className="p-6">
            <Skeleton className="h-4 w-1/4 mb-2" />
            <Skeleton className="h-4 w-1/2" />
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return <div>エラーが発生しました: {error.message}</div>;
  }

  return (
    <div className="space-y-4">
      {expenses?.map((expense) => (
        <Card key={expense.id} className="p-6">
          {/* 申請アイテム */}
        </Card>
      ))}
    </div>
  );
}
```

#### 3.1.3 新規申請フォーム（TanStack Query + Server Actions）

```typescript
// src/app/expenses/new/page.tsx
import { ExpenseForm } from "@/components/forms/expense-form";

export default function NewExpensePage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">新規経費申請</h1>
      <ExpenseForm />
    </div>
  );
}

// src/components/forms/expense-form.tsx
("use client");

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useCreateExpense } from "@/hooks/use-expenses";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { expenseFormSchema, type ExpenseFormData } from "@/lib/validations";
import { toast } from "@/hooks/use-toast";

export function ExpenseForm() {
  const router = useRouter();
  const createExpense = useCreateExpense();

  const form = useForm<ExpenseFormData>({
    resolver: zodResolver(expenseFormSchema),
    defaultValues: {
      title: "",
      amount: 0,
      category: "other",
      description: "",
      usageDate: new Date().toISOString().split("T")[0],
    },
  });

  const onSubmit = async (data: ExpenseFormData) => {
    try {
      const expense = {
        ...data,
        id: crypto.randomUUID(),
        userId: "demo-user",
        status: "submitted" as const,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await createExpense.mutateAsync(expense);

      toast({
        title: "申請が送信されました",
        description: "経費申請が正常に作成されました。",
      });

      router.push("/expenses");
    } catch (error) {
      toast({
        title: "エラーが発生しました",
        description: "申請の送信に失敗しました。もう一度お試しください。",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>新規経費申請</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* フォームフィールド */}
            <Button
              type="submit"
              className="w-full"
              disabled={createExpense.isPending}
            >
              {createExpense.isPending ? "送信中..." : "申請を送信"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
```

### 3.2 shadcn/ui Components

#### 3.2.1 shadcn/ui セットアップ

```bash
# shadcn/ui 初期化
pnpm dlx shadcn-ui@latest init

# 必要なコンポーネントをインストール
pnpm dlx shadcn-ui@latest add button input select card dialog badge table skeleton toast form
```

#### 3.2.2 shadcn/ui 設定

```json
// components.json
{
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui"
  }
}
```

#### 3.2.3 カスタムフォームコンポーネント（shadcn/ui ベース）

```typescript
// src/components/forms/expense-form.tsx
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { expenseFormSchema, type ExpenseFormData } from "@/lib/validations";

export function ExpenseForm() {
  const form = useForm<ExpenseFormData>({
    resolver: zodResolver(expenseFormSchema),
    defaultValues: {
      title: "",
      amount: 0,
      category: "other",
      description: "",
    },
  });

  const onSubmit = async (data: ExpenseFormData) => {
    // Server Action または SWR mutate でデータ更新
    console.log(data);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>新規経費申請</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>申請タイトル</FormLabel>
                  <FormControl>
                    <Input placeholder="例：東京出張 交通費" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>経費カテゴリ</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="カテゴリを選択" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="transportation">交通費</SelectItem>
                      <SelectItem value="accommodation">宿泊費</SelectItem>
                      <SelectItem value="entertainment">接待費</SelectItem>
                      <SelectItem value="supplies">備品費</SelectItem>
                      <SelectItem value="meals">食事代</SelectItem>
                      <SelectItem value="other">その他</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full">
              申請を送信
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
```

#### 3.2.3 レイアウトコンポーネント

```typescript
// src/components/layout/
-Header.tsx - // ヘッダー
  Sidebar.tsx - // サイドバー
  Navigation.tsx - // ナビゲーション
  Footer.tsx; // フッター
```

## 4. Modern Data Management（TanStack Query v5 + Zustand）

### 4.1 TanStack Query Setup

```typescript
// src/lib/query-client.ts
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5分間
      gcTime: 1000 * 60 * 10, // 10分間（旧cacheTime）
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});

// src/app/providers.tsx
("use client");

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5,
            gcTime: 1000 * 60 * 10,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
```

### 4.2 TanStack Query Hooks

```typescript
// src/hooks/use-expenses.ts
"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getExpenses,
  saveExpense,
  deleteExpense,
  type Expense,
} from "@/lib/data";

// 申請一覧の取得
export function useExpenses(filters?: { category?: string; status?: string }) {
  return useQuery({
    queryKey: ["expenses", filters],
    queryFn: () => getExpenses(filters),
    staleTime: 1000 * 60 * 5, // 5分間
  });
}

// 特定の申請の取得
export function useExpense(id: string) {
  return useQuery({
    queryKey: ["expenses", id],
    queryFn: () => getExpenseById(id),
    enabled: !!id, // idが存在する場合のみクエリ実行
  });
}

// 申請の作成
export function useCreateExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveExpense,
    onSuccess: () => {
      // 申請一覧を無効化して再取得
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
    },
    onError: (error) => {
      console.error("申請の作成に失敗しました:", error);
    },
  });
}

// 申請の更新
export function useUpdateExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Expense> }) =>
      updateExpense(id, data),
    onSuccess: (_, { id }) => {
      // 特定の申請と一覧を無効化
      queryClient.invalidateQueries({ queryKey: ["expenses", id] });
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
    },
  });
}

// 申請の削除
export function useDeleteExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteExpense,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
    },
  });
}

// 申請統計の取得
export function useExpenseStats() {
  return useQuery({
    queryKey: ["expense-stats"],
    queryFn: getExpenseStats,
    staleTime: 1000 * 60 * 10, // 10分間
  });
}
```

### 4.3 Optimistic Updates

```typescript
// src/hooks/use-optimistic-expense.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { saveExpense, type Expense } from "@/lib/data";

export function useOptimisticCreateExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveExpense,
    onMutate: async (newExpense: Expense) => {
      // 進行中のクエリをキャンセル
      await queryClient.cancelQueries({ queryKey: ["expenses"] });

      // 現在のデータを取得
      const previousExpenses = queryClient.getQueryData<Expense[]>([
        "expenses",
      ]);

      // 楽観的更新を実行
      queryClient.setQueryData<Expense[]>(["expenses"], (old) => {
        return old ? [newExpense, ...old] : [newExpense];
      });

      // ロールバック用のデータを返す
      return { previousExpenses };
    },
    onError: (error, newExpense, context) => {
      // エラー時にロールバック
      if (context?.previousExpenses) {
        queryClient.setQueryData(["expenses"], context.previousExpenses);
      }
    },
    onSettled: () => {
      // 成功・失敗に関わらず最終的に再取得
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
    },
  });
}
```

### 4.4 Server State + Client State 組み合わせ

```typescript
// src/hooks/use-expense-filters.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

// クライアント状態（フィルタ条件）
interface ExpenseFiltersState {
  category: string | undefined;
  status: string | undefined;
  dateRange: { from: Date | undefined; to: Date | undefined };
  setCategory: (category: string | undefined) => void;
  setStatus: (status: string | undefined) => void;
  setDateRange: (range: {
    from: Date | undefined;
    to: Date | undefined;
  }) => void;
  clearFilters: () => void;
}

export const useExpenseFilters = create<ExpenseFiltersState>()(
  persist(
    (set) => ({
      category: undefined,
      status: undefined,
      dateRange: { from: undefined, to: undefined },
      setCategory: (category) => set({ category }),
      setStatus: (status) => set({ status }),
      setDateRange: (dateRange) => set({ dateRange }),
      clearFilters: () =>
        set({
          category: undefined,
          status: undefined,
          dateRange: { from: undefined, to: undefined },
        }),
    }),
    {
      name: "expense-filters",
    }
  )
);

// フィルタ条件と組み合わせたデータ取得
export function useFilteredExpenses() {
  const { category, status, dateRange } = useExpenseFilters();

  return useExpenses({
    category,
    status,
    // 日付範囲もクエリに含める
    dateFrom: dateRange.from?.toISOString(),
    dateTo: dateRange.to?.toISOString(),
  });
}
```

### 4.5 Infinite Queries（ページネーション）

```typescript
// src/hooks/use-infinite-expenses.ts
import { useInfiniteQuery } from "@tanstack/react-query";
import { getExpensesPaginated } from "@/lib/data";

export function useInfiniteExpenses(filters?: {
  category?: string;
  status?: string;
}) {
  return useInfiniteQuery({
    queryKey: ["expenses", "infinite", filters],
    queryFn: ({ pageParam = 0 }) =>
      getExpensesPaginated({
        page: pageParam,
        limit: 20,
        ...filters,
      }),
    getNextPageParam: (lastPage, pages) => {
      return lastPage.hasMore ? pages.length : undefined;
    },
    initialPageParam: 0,
  });
}
```

## 5. shadcn/ui Styling System

### 5.1 Tailwind CSS + shadcn/ui 設定

```typescript
// tailwind.config.ts
import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

export default {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
```

### 5.2 CSS Variables（shadcn/ui スタイル）

```css
/* src/app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 221.2 83.2% 53.3%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96%;
    --secondary-foreground: 222.2 84% 4.9%;
    --muted: 210 40% 96%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96%;
    --accent-foreground: 222.2 84% 4.9%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 221.2 83.2% 53.3%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 210 40% 98%;
    --primary-foreground: 222.2 84% 4.9%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 212.7 26.8% 83.9%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
```

### 5.3 ユーティリティ関数

```typescript
// src/lib/utils.ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// 経費カテゴリの表示名取得
export function getCategoryLabel(category: string): string {
  const categoryLabels = {
    transportation: "交通費",
    accommodation: "宿泊費",
    entertainment: "接待費",
    supplies: "備品費",
    meals: "食事代",
    other: "その他",
  };
  return categoryLabels[category as keyof typeof categoryLabels] || category;
}

// ステータスの表示名とバリアント取得
export function getStatusConfig(status: string) {
  const statusConfig = {
    draft: { label: "下書き", variant: "secondary" as const },
    submitted: { label: "申請済み", variant: "default" as const },
    approved: { label: "承認済み", variant: "success" as const },
    rejected: { label: "却下", variant: "destructive" as const },
  };
  return (
    statusConfig[status as keyof typeof statusConfig] || {
      label: status,
      variant: "outline" as const,
    }
  );
}
```

## 6. Modern Development Tools

### 6.1 Next.js 15 + Turbopack 設定

```typescript
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Turbopack (dev mode)
  experimental: {
    turbo: {
      rules: {
        "*.svg": {
          loaders: ["@svgr/webpack"],
          as: "*.js",
        },
      },
    },
    reactCompiler: true,
  },
  // 画像最適化
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },
};

export default nextConfig;
```

### 6.2 ESLint 9 Flat Config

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

### 6.3 Prettier 設定

```javascript
// prettier.config.js
/** @type {import('prettier').Config} */
export default {
  semi: false,
  singleQuote: true,
  tabWidth: 2,
  trailingComma: "es5",
  printWidth: 100,
  plugins: ["prettier-plugin-tailwindcss"],
  tailwindFunctions: ["cn", "cva"],
};
```

### 6.4 knip 設定（未使用コード検出）

```typescript
// knip.config.ts
import type { KnipConfig } from "knip";

export default {
  entry: [
    "src/app/**/*.{js,ts,jsx,tsx}",
    "src/pages/**/*.{js,ts,jsx,tsx}",
    "src/components/**/*.{js,ts,jsx,tsx}",
  ],
  project: ["src/**/*.{js,ts,jsx,tsx}"],
  ignore: [
    "src/**/*.stories.{js,ts,jsx,tsx}",
    "src/**/*.test.{js,ts,jsx,tsx}",
    "src/**/*.spec.{js,ts,jsx,tsx}",
  ],
  ignoreBinaries: ["sharp"],
  ignoreDependencies: ["@types/node", "@types/react", "@types/react-dom"],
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

### 6.5 package.json スクリプト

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
  },
  "dependencies": {
    "next": "^14.2.5",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "@radix-ui/react-dialog": "^1.1.1",
    "@radix-ui/react-select": "^2.1.1",
    "@tanstack/react-query": "^5.51.0",
    "@tanstack/react-query-devtools": "^5.51.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.5.0",
    "react-hook-form": "^7.52.0",
    "@hookform/resolvers": "^3.9.0",
    "zod": "^3.23.8",
    "zustand": "^5.0.0",
    "lucide-react": "^0.427.0"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "typescript": "^5.5.0",
    "eslint": "^9.9.0",
    "@eslint/eslintrc": "^3.1.0",
    "@eslint/js": "^9.9.0",
    "@typescript-eslint/eslint-plugin": "^8.2.0",
    "@typescript-eslint/parser": "^8.2.0",
    "eslint-plugin-react": "^7.35.0",
    "eslint-plugin-react-hooks": "^4.6.2",
    "eslint-plugin-import": "^2.29.1",
    "@next/eslint-plugin-next": "^14.2.5",
    "prettier": "^3.3.3",
    "prettier-plugin-tailwindcss": "^0.6.5",
    "knip": "^5.27.0",
    "vitest": "^2.0.5",
    "@testing-library/react": "^16.0.0",
    "@testing-library/jest-dom": "^6.4.8",
    "jsdom": "^24.1.1",
    "tailwindcss": "^3.4.10",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0"
  }
}
```

## 7. Modern Testing & Quality

### 7.1 Testing Stack（2025 年ベストプラクティス）

```typescript
// Vitest + Testing Library
import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { ExpenseForm } from "@/components/forms/expense-form";

describe("ExpenseForm", () => {
  test("フォーム送信が正常に動作する", async () => {
    const user = userEvent.setup();

    render(<ExpenseForm />);

    await user.type(screen.getByLabelText("タイトル"), "交通費申請");
    await user.type(screen.getByLabelText("金額"), "1500");
    await user.click(screen.getByRole("button", { name: "申請する" }));

    expect(screen.getByText("申請が送信されました")).toBeInTheDocument();
  });
});
```

### 7.2 Type Safety

```typescript
// 型の厳密性を保つ設定
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

## 8. セットアップ手順

### 8.1 プロジェクト初期化

```bash
# Next.js プロジェクト作成
npx create-next-app@latest expense-demo --typescript --tailwind --eslint --app --src-dir

# pnpm に切り替え
rm package-lock.json
pnpm install

# shadcn/ui 初期化
pnpm dlx shadcn-ui@latest init

# 必要なコンポーネントをインストール
pnpm dlx shadcn-ui@latest add button input select card dialog badge table skeleton toast form

# 追加パッケージのインストール
pnpm add @tanstack/react-query @tanstack/react-query-devtools react-hook-form @hookform/resolvers zod zustand lucide-react class-variance-authority clsx tailwind-merge

# 開発ツールのインストール
pnpm add -D prettier prettier-plugin-tailwindcss knip @typescript-eslint/eslint-plugin @typescript-eslint/parser eslint-plugin-react eslint-plugin-react-hooks
```

### 8.2 設定ファイルの配置

```bash
# 各設定ファイルを作成
touch eslint.config.js prettier.config.js knip.config.ts components.json

# ディレクトリ構造を作成
mkdir -p src/{components/{ui,forms,layout},lib,hooks,store}
mkdir -p public/{uploads,data}
```

### 8.4 開発開始

```bash
# Turbopack で開発サーバー起動
pnpm dev

# コード品質チェック
pnpm run check-all

# 未使用コード検出
pnpm run knip

# TanStack Query DevTools でデータ状態を確認
# ブラウザ下部に React Query DevTools パネルが表示される
```

## 9. TanStack Query の利点（SWR との比較）

### 9.1 TanStack Query v5 の新機能・利点

```typescript
// ✅ より強力なキャッシュ管理
// gcTime (旧cacheTime) でガベージコレクション制御
// staleTime でデータの新鮮さ制御

// ✅ Optimistic Updates の簡単な実装
// onMutate, onError, onSettled での詳細な制御

// ✅ Infinite Queries のネイティブサポート
// ページネーション・無限スクロールの簡単実装

// ✅ Parallel & Dependent Queries
// 複数クエリの並行実行・依存関係のある逐次実行

// ✅ 強力な DevTools
// クエリの状態・キャッシュ・ネットワーク状況の詳細な可視化

// ✅ TypeScript 完全対応
// 型安全性の向上・型推論の強化
```

### 9.2 パフォーマンス最適化

```typescript
// Background Refetching
// stale データを表示しながらバックグラウンドで更新

// Window Focus Refetching
// ウィンドウフォーカス時の自動再取得

// Network Status に基づく再試行
// ネットワーク状況に応じた自動リトライ

// Query Invalidation
// 関連データの効率的な無効化・再取得
```
