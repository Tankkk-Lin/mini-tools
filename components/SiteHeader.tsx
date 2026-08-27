import Link from "next/link";

const NAV = [
  { href: "/lottery", label: "抽獎轉盤" },
  { href: "/pomodoro", label: "番茄鐘" },
  { href: "/fortune", label: "好運抽籤" },
] as const;

export default function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-5 sm:px-8">
        <Link
          href="/"
          className="font-[family-name:var(--font-syne)] text-lg font-bold tracking-tight text-[#14212b] sm:text-xl"
        >
          mini
          <span className="font-[family-name:var(--font-noto-sans)] font-semibold text-[#14212b]/80">
            小工具箱
          </span>
        </Link>
        <nav className="hidden items-center gap-1 sm:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#314351] transition hover:bg-[#14212b]/[0.06] hover:text-[#14212b]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href="#tools"
          className="rounded-lg bg-[#14212b] px-3.5 py-2 text-sm font-semibold text-[#e8f6c8] transition hover:bg-[#0d161d] sm:hidden"
        >
          工具
        </a>
      </div>
    </header>
  );
}
