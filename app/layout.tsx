import type { Metadata } from "next";
import { Noto_Sans_TC, Syne } from "next/font/google";
import "./globals.css";

const notoSansTc = Noto_Sans_TC({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "mini小工具箱",
  description: "抽獎轉盤、番茄鐘、好運抽籤——mini 的三個日常小工具",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant"
      className={`${notoSansTc.variable} ${syne.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-[family-name:var(--font-noto-sans)]">
        {children}
      </body>
    </html>
  );
}
