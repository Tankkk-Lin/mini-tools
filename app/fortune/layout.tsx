import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "好運抽籤 | mini小工具箱",
  description: "隨機抽取今日運勢籤詩",
};

export default function FortuneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
