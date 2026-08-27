"use client";

import BackHome from "@/components/BackHome";
import { useMemo, useState } from "react";

const SEGMENT_A = "#fffaf3";
const SEGMENT_B = "#ffe4cc";
const RING_RED = "#e53935";
const LIGHT_COUNT = 18;

function parseNames(raw: string): string[] {
  return raw
    .split(/\n|,/)
    .map((n) => n.trim())
    .filter(Boolean);
}

function GiftIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 sm:size-6" aria-hidden>
      <rect x="4" y="10" width="16" height="11" rx="1.5" fill="#e53935" />
      <rect x="3" y="7" width="18" height="4" rx="1" fill="#ef5350" />
      <rect x="11" y="7" width="2.5" height="14" fill="#ffd54f" />
      <path
        d="M12 7c-2.2-3.2-5.5-2.2-5.5 0C6.5 8.6 9.2 9.2 12 7c2.8 2.2 5.5 1.6 5.5 0 0-2.2-3.3-3.2-5.5 0Z"
        fill="#ff7043"
      />
    </svg>
  );
}

export default function LotteryPage() {
  const [rawNames, setRawNames] = useState("小明\n小華\n小美\n阿強\n阿玲\n阿杰");
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);

  const names = useMemo(() => parseNames(rawNames), [rawNames]);

  const gradient = useMemo(() => {
    if (names.length === 0) return "#f5f5f5";
    if (names.length === 1) return SEGMENT_A;
    const slice = 360 / names.length;
    return names
      .map((_, i) => {
        const color = i % 2 === 0 ? SEGMENT_A : SEGMENT_B;
        return `${color} ${i * slice}deg ${(i + 1) * slice}deg`;
      })
      .join(", ");
  }, [names]);

  function spin() {
    if (spinning || names.length < 2) return;

    const index = Math.floor(Math.random() * names.length);
    const slice = 360 / names.length;
    // Pointer is fixed at 3 o'clock (90deg)
    const targetCenter = index * slice + slice / 2;
    const extraSpins = 5 + Math.floor(Math.random() * 3);
    const delta =
      ((90 - targetCenter - (rotation % 360) + 360 * 10) % 360) +
      extraSpins * 360;
    const next = rotation + delta;

    setSpinning(true);
    setWinner(null);
    setRotation(next);

    window.setTimeout(() => {
      setWinner(names[index]);
      setSpinning(false);
    }, 4500);
  }

  return (
    <div className="min-h-full bg-[radial-gradient(ellipse_at_top,#fff5f0_0%,#fafaf9_50%,#f5f5f4_100%)]">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8">
        <header className="space-y-3 text-center sm:text-left">
          <BackHome />
          <p className="text-sm font-medium tracking-wide text-red-600/80">
            mini小工具箱
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            抽獎轉盤
          </h1>
          <p className="max-w-xl text-stone-600">
            輸入這次的名單，按下中央 GO，轉盤會停在抽出的那位。
          </p>
        </header>

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
          <section className="flex flex-col items-center gap-6">
            <div className="relative size-[min(90vw,440px)]">
              {/* Outer red ring + marquee lights (fixed) */}
              <div
                className="absolute inset-0 rounded-full shadow-[0_18px_40px_-18px_rgba(198,40,40,0.55)]"
                style={{
                  background: RING_RED,
                  boxShadow:
                    "0 18px 40px -18px rgba(198,40,40,0.55), inset 0 0 0 3px #c62828",
                }}
              >
                {Array.from({ length: LIGHT_COUNT }).map((_, i) => {
                  const angle = (360 / LIGHT_COUNT) * i;
                  const isYellow = i % 2 === 0;
                  return (
                    <span
                      key={i}
                      className={`absolute left-1/2 top-1/2 size-3 rounded-full sm:size-3.5 ${
                        spinning ? "animate-pulse" : ""
                      }`}
                      style={{
                        background: isYellow ? "#ffd54f" : "#ffffff",
                        boxShadow: isYellow
                          ? "0 0 6px rgba(255,213,79,0.9)"
                          : "0 0 4px rgba(255,255,255,0.8)",
                        transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(calc(-1 * min(43vw, 210px)))`,
                      }}
                    />
                  );
                })}
              </div>

              {/* Inner spinning disc */}
              <div
                className="absolute inset-[7%] overflow-hidden rounded-full border-[3px] border-white"
                style={{
                  background: `conic-gradient(from 0deg, ${gradient})`,
                  transform: `rotate(${rotation}deg)`,
                  transition: spinning
                    ? "transform 4.5s cubic-bezier(0.12, 0.75, 0.12, 1)"
                    : "none",
                }}
              >
                {/* Segment divider lines */}
                {names.length > 1 &&
                  names.map((_, i) => {
                    const slice = 360 / names.length;
                    return (
                      <span
                        key={`line-${i}`}
                        className="absolute left-1/2 top-0 h-1/2 w-px origin-bottom bg-red-200/70"
                        style={{
                          transform: `translateX(-50%) rotate(${i * slice}deg)`,
                        }}
                      />
                    );
                  })}

                {names.map((name, i) => {
                  const slice = 360 / names.length;
                  const mid = i * slice + slice / 2;
                  return (
                    <div
                      key={`${name}-${i}`}
                      className="pointer-events-none absolute left-1/2 top-1/2 flex w-24 flex-col items-center gap-1 sm:w-28"
                      style={{
                        transform: `translate(-50%, -50%) rotate(${mid}deg) translateY(calc(-1 * min(26vw, 128px)))`,
                      }}
                    >
                      <span
                        className="max-w-full truncate text-center text-[11px] font-bold leading-tight text-[#d32f2f] sm:text-sm"
                        title={name}
                      >
                        {name}
                      </span>
                      <GiftIcon />
                    </div>
                  );
                })}
              </div>

              {/* Center GO + pointer (fixed, points right) */}
              <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
                <button
                  type="button"
                  onClick={spin}
                  disabled={spinning || names.length < 2}
                  className="relative flex size-[4.5rem] items-center justify-center rounded-full border-[3px] border-white bg-[#e53935] text-xl font-black tracking-wide text-white shadow-[0_6px_16px_rgba(198,40,40,0.45)] transition hover:bg-[#d32f2f] active:scale-95 disabled:cursor-not-allowed disabled:opacity-55 sm:size-20 sm:text-2xl"
                  aria-label="開始抽獎"
                >
                  GO
                  {/* Pointer triangle at 3 o'clock */}
                  <span
                    className="absolute left-[calc(100%-2px)] top-1/2 -translate-y-1/2"
                    aria-hidden
                  >
                    <span className="block h-0 w-0 border-y-[12px] border-l-[18px] border-y-transparent border-l-[#e53935] drop-shadow-sm" />
                  </span>
                </button>
              </div>
            </div>

            {winner && !spinning && (
              <p
                className="rounded-2xl bg-red-50 px-6 py-4 text-center text-lg font-semibold text-red-950 ring-1 ring-red-100"
                role="status"
              >
                恭喜！抽出的是{" "}
                <span className="text-[#e53935]">{winner}</span>
              </p>
            )}

            {names.length < 2 && (
              <p className="text-sm text-red-600">至少需要 2 人才能抽獎</p>
            )}
          </section>

          <aside className="space-y-4">
            <label className="block space-y-2">
              <span className="text-sm font-semibold text-stone-800">
                抽獎名單
              </span>
              <textarea
                value={rawNames}
                onChange={(e) => {
                  setRawNames(e.target.value);
                  setWinner(null);
                }}
                disabled={spinning}
                rows={14}
                placeholder={"一行一個名字\n也可用逗號分隔"}
                className="w-full resize-y rounded-2xl border border-stone-300 bg-white/90 px-4 py-3 text-sm leading-relaxed text-stone-800 outline-none ring-red-300/50 placeholder:text-stone-400 focus:ring-2 disabled:opacity-60"
              />
            </label>
            <p className="text-sm text-stone-500">
              目前共{" "}
              <span className="font-semibold text-stone-800">{names.length}</span>{" "}
              人 · 點擊轉盤中央 <span className="font-semibold text-red-600">GO</span>{" "}
              開始
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
