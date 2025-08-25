import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "経費申請デモアプリ",
  description:
    "Next.js 15 + React 19 による経費申請システムのデモアプリケーション",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  );
}
