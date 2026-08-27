import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

const TOOLS = [
  {
    href: "/lottery",
    number: "01",
    name: "抽獎轉盤",
    summary: "輸入名單，轉動轉盤，公平抽出這次的幸運兒。",
    accent: "#ff6b4a",
  },
  {
    href: "/pomodoro",
    number: "02",
    name: "番茄鐘",
    summary: "用專注與休息的節奏，幫你把工作切成可完成的一段段。",
    accent: "#2ec4b6",
  },
  {
    href: "/fortune",
    number: "03",
    name: "好運抽籤",
    summary: "隨機抽出今日運勢，從大吉到大凶，給生活一點趣味指引。",
    accent: "#c8f04d",
  },
] as const;

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-[#eef3f0] text-[#14212b]">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative isolate min-h-[100svh] overflow-hidden">
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 10% 20%, #d9f2e8 0%, transparent 55%), radial-gradient(ellipse 70% 50% at 90% 10%, #ffe8df 0%, transparent 50%), linear-gradient(165deg, #f4f7f5 0%, #e7eeea 45%, #dfe8e3 100%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(20,33,43,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(20,33,43,0.06) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage:
                "radial-gradient(ellipse at center, black 20%, transparent 75%)",
            }}
          />

          <div className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-20">
            <div className="animate-hero-rise space-y-7">
              <p className="font-[family-name:var(--font-syne)] text-6xl font-bold leading-[0.95] tracking-tight text-[#14212b] sm:text-7xl lg:text-8xl">
                mini
                <span className="mt-2 block font-[family-name:var(--font-noto-sans)] text-[0.55em] font-bold tracking-tight text-[#14212b]">
                  小工具箱
                </span>
              </p>
              <p className="max-w-md text-lg leading-relaxed text-[#3d5160]">
                三個立刻能上手的小工具，幫你抽獎、專注，再抽一支今日運勢。
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#tools"
                  className="rounded-xl bg-[#14212b] px-6 py-3.5 text-sm font-semibold text-[#e8f6c8] transition hover:-translate-y-0.5 hover:bg-[#0d161d]"
                >
                  看看有什麼工具
                </a>
                <Link
                  href="/pomodoro"
                  className="rounded-xl border border-[#14212b]/20 bg-white/50 px-6 py-3.5 text-sm font-semibold text-[#14212b] backdrop-blur-sm transition hover:border-[#14212b]/40 hover:bg-white"
                >
                  先用番茄鐘
                </Link>
              </div>
            </div>

            {/* Dominant visual: abstract toolbox collage */}
            <div
              className="relative mx-auto aspect-square w-full max-w-[420px] animate-hero-rise lg:max-w-none"
              style={{ animationDelay: "120ms" }}
              aria-hidden
            >
              <div className="animate-float-slow absolute inset-[8%] rounded-[2rem] bg-[#14212b] shadow-[0_30px_60px_-28px_rgba(20,33,43,0.55)]" />
              <div className="animate-float absolute right-[4%] top-[10%] size-[58%] rounded-full border-[14px] border-[#ff6b4a] bg-[#fff4f0]" />
              <div className="absolute left-[8%] top-[42%] size-[36%] rounded-full border-[10px] border-[#2ec4b6] bg-[#e8faf7]" />
              <div className="animate-float-slow absolute bottom-[10%] right-[18%] h-[42%] w-14 rounded-full bg-gradient-to-b from-[#c8f04d] to-[#8fbc2a]" />
              <div className="absolute left-[18%] top-[18%] rounded-lg bg-[#c8f04d] px-3 py-1.5 font-[family-name:var(--font-syne)] text-sm font-bold text-[#14212b]">
                GO
              </div>
              <div className="absolute bottom-[22%] left-[12%] font-[family-name:var(--font-syne)] text-5xl font-bold text-white/90">
                25:00
              </div>
            </div>
          </div>
        </section>

        {/* Tools */}
        <section id="tools" className="bg-[#f7faf8] py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-12 max-w-xl space-y-3">
              <h2 className="font-[family-name:var(--font-syne)] text-3xl font-bold tracking-tight text-[#14212b] sm:text-4xl">
                工具一覽
              </h2>
              <p className="text-[#4a6070]">
                每個工具各司其職，點進去就能直接使用。
              </p>
            </div>

            <ul className="divide-y divide-[#14212b]/10 border-y border-[#14212b]/10">
              {TOOLS.map((tool) => (
                <li key={tool.href}>
                  <Link
                    href={tool.href}
                    className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-8 transition sm:gap-8 sm:py-10"
                  >
                    <span
                      className="font-[family-name:var(--font-syne)] text-sm font-bold tabular-nums"
                      style={{ color: tool.accent }}
                    >
                      {tool.number}
                    </span>
                    <div className="min-w-0 space-y-1.5">
                      <p className="text-xl font-bold tracking-tight text-[#14212b] sm:text-2xl">
                        {tool.name}
                      </p>
                      <p className="max-w-xl text-sm leading-relaxed text-[#526779] sm:text-base">
                        {tool.summary}
                      </p>
                    </div>
                    <span className="translate-x-0 text-sm font-semibold text-[#14212b] transition group-hover:translate-x-1">
                      前往 →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
