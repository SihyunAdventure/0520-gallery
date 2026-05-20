import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "0520 강의 작품 모음",
  description: "수강생들의 작품을 모아 보는 갤러리",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-neutral-900">
        <header className="border-b border-neutral-200">
          <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
            <Link href="/" className="font-semibold tracking-tight">
              0520 강의 작품 모음
            </Link>
            <Link
              href="/submit"
              className="text-sm rounded-full border border-neutral-900 px-4 py-1.5 hover:bg-neutral-900 hover:text-white transition"
            >
              + 작품 등록
            </Link>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-neutral-200">
          <div className="max-w-5xl mx-auto px-6 py-6 text-xs text-neutral-500">
            © 2026 · 0520 강의
          </div>
        </footer>
      </body>
    </html>
  );
}
