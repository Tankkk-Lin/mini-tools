import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "番茄鐘 | mini小工具箱",
  description: "專注工作的番茄鐘計時器",
};

export default function PomodoroLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
