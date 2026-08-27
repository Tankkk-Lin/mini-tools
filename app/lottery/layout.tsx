import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "抽獎轉盤 | mini小工具箱",
  description: "輸入名單，轉動轉盤抽出幸運兒",
};

export default function LotteryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
