import Link from "next/link";

const LINKS = [
  { href: "/lottery", label: "抽獎轉盤" },
  { href: "/pomodoro", label: "番茄鐘" },
  { href: "/fortune", label: "好運抽籤" },
] as const;

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#14212b]/10 bg-[#14212b] text-[#d7e0e7]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3">
          <p className="font-[family-name:var(--font-syne)] text-2xl font-bold tracking-tight text-white">
            mini小工具箱
          </p>
          <p className="max-w-sm text-sm leading-relaxed text-[#9aafbd]">
            把日常會用到的小工具收在一起，抽獎、專注、求個好運，打開就能用。
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:items-end">
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[#c5d4de] transition hover:text-[#c8f04d]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="text-xs text-[#7e94a3]">
            © {new Date().getFullYear()} mini小工具箱
          </p>
        </div>
      </div>
    </footer>
  );
}
