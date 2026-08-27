"use client";

import BackHome from "@/components/BackHome";
import { useMemo, useState } from "react";

type FortuneRank =
  | "大吉"
  | "中吉"
  | "小吉"
  | "吉"
  | "末吉"
  | "凶"
  | "大凶";

type Fortune = {
  rank: FortuneRank;
  title: string;
  message: string;
  tip: string;
};

const FORTUNES: Fortune[] = [
  {
    rank: "大吉",
    title: "萬事順遂",
    message: "今日氣勢高昂，適合推進重要計畫。你的直覺與行動會互相成全。",
    tip: "把握上午時段做關鍵決策。",
  },
  {
    rank: "大吉",
    title: "貴人相助",
    message: "有人會在你需要時伸出援手。別害羞，適時求助反而更快到達。",
    tip: "主動聯繫一位許久未見的朋友。",
  },
  {
    rank: "中吉",
    title: "穩中求進",
    message: "整體運勢不錯，按部就班就會有收穫。不急躁，成果會慢慢浮現。",
    tip: "把大目標拆成三件今天能做完的小事。",
  },
  {
    rank: "中吉",
    title: "靈感湧現",
    message: "腦中容易冒出好點子。先記下來，再挑一個真正值得投入的。",
    tip: "隨身備好筆記本或手機備忘。",
  },
  {
    rank: "小吉",
    title: "小有收穫",
    message: "或許不是大爆發的一天，但細微進展會累積成喜悅。",
    tip: "完成一件拖延已久的小事。",
  },
  {
    rank: "小吉",
    title: "人緣漸開",
    message: "溝通氣氛佳，適合聊聊合作或分享近況。語氣溫和會更有力量。",
    tip: "今天多說一句真誠的謝謝。",
  },
  {
    rank: "吉",
    title: "平安是福",
    message: "運勢平和，沒有大風大浪。維持節奏，少做不必要的冒險。",
    tip: "早點休息，明天會更清楚。",
  },
  {
    rank: "吉",
    title: "靜待花開",
    message: "成果尚未完全兌現，但種子已在土裡。耐心是今天的關鍵字。",
    tip: "複習一次你正在進行的計畫。",
  },
  {
    rank: "末吉",
    title: "先苦後甘",
    message: "前半段或許卡關，後半段會慢慢鬆開。別在最低潮時放棄。",
    tip: "遇阻時先走一走，再回來想。",
  },
  {
    rank: "末吉",
    title: "小心踩雷",
    message: "小事容易出錯，仔細確認細節就能避開。整體仍屬可過關。",
    tip: "寄出重要訊息前再讀一遍。",
  },
  {
    rank: "凶",
    title: "宜守不宜攻",
    message: "今天不適合硬闖。把力氣放在整理、修復與傾聽會比較穩。",
    tip: "暫緩重大決定到明天再說。",
  },
  {
    rank: "凶",
    title: "情緒起伏",
    message: "心裡容易被小事牽動。留給自己一點空白，別急著回應所有事。",
    tip: "深呼吸三次，再回覆棘手訊息。",
  },
  {
    rank: "大凶",
    title: "低調過日",
    message: "運勢低迷，適合休養生息。少承諾、少爭執，明天會比較明朗。",
    tip: "今天以休息與整理為主。",
  },
  {
    rank: "大凶",
    title: "慎防口舌",
    message: "言談間容易誤會。能不說就不說，能晚說就晚說。",
    tip: "重要對話改用文字，慢慢想清楚。",
  },
];

const RANK_STYLE: Record<
  FortuneRank,
  { badge: string; glow: string; stick: string }
> = {
  大吉: {
    badge: "bg-[#c62828] text-white",
    glow: "from-[#fff1f0] to-[#ffe4e1]",
    stick: "#c62828",
  },
  中吉: {
    badge: "bg-[#d84315] text-white",
    glow: "from-[#fff7ed] to-[#ffedd5]",
    stick: "#e64a19",
  },
  小吉: {
    badge: "bg-[#ef6c00] text-white",
    glow: "from-[#fff8e7] to-[#ffecb3]",
    stick: "#fb8c00",
  },
  吉: {
    badge: "bg-[#546e7a] text-white",
    glow: "from-[#f8fafc] to-[#eceff1]",
    stick: "#607d8b",
  },
  末吉: {
    badge: "bg-[#6d4c41] text-white",
    glow: "from-[#faf6f1] to-[#efebe9]",
    stick: "#8d6e63",
  },
  凶: {
    badge: "bg-[#455a64] text-white",
    glow: "from-[#eceff1] to-[#cfd8dc]",
    stick: "#546e7a",
  },
  大凶: {
    badge: "bg-[#212121] text-white",
    glow: "from-[#eceff1] to-[#b0bec5]",
    stick: "#263238",
  },
};

function todayLabel() {
  return new Intl.DateTimeFormat("zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short",
  }).format(new Date());
}

export default function FortunePage() {
  const [drawing, setDrawing] = useState(false);
  const [result, setResult] = useState<Fortune | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const dateText = useMemo(() => todayLabel(), []);

  function draw() {
    if (drawing) return;
    setDrawing(true);
    setResult(null);
    setShakeKey((k) => k + 1);

    window.setTimeout(() => {
      const picked = FORTUNES[Math.floor(Math.random() * FORTUNES.length)];
      setResult(picked);
      setDrawing(false);
    }, 1400);
  }

  const style = result ? RANK_STYLE[result.rank] : null;

  return (
    <div className="min-h-full bg-[radial-gradient(ellipse_at_top,#fff8f5_0%,#fafaf9_50%,#f5f5f4_100%)]">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-10 px-4 py-10 sm:px-6">
        <header className="space-y-3 text-center sm:text-left">
          <BackHome />
          <p className="text-sm font-medium tracking-wide text-red-700/80">
            mini小工具箱
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            好運抽籤
          </h1>
          <p className="max-w-xl text-stone-600">
            搖一搖今日運勢，隨機抽出大吉到大凶的籤詩，僅供娛樂參考。
          </p>
          <p className="text-sm text-stone-400">{dateText}</p>
        </header>

        <section className="flex flex-col items-center gap-8">
          {/* Stick tube */}
          <div className="relative flex h-64 w-40 items-end justify-center">
            <div
              key={shakeKey}
              className={`relative flex h-56 w-28 flex-col items-center justify-end overflow-hidden rounded-t-[2.5rem] rounded-b-xl border-[3px] border-[#8d6e63] bg-gradient-to-b from-[#efebe9] to-[#d7ccc8] shadow-[0_16px_32px_-16px_rgba(62,39,35,0.45)] ${
                drawing ? "animate-fortune-shake" : ""
              }`}
            >
              <div className="absolute inset-x-0 top-0 h-4 bg-[#6d4c41]" />
              {Array.from({ length: 7 }).map((_, i) => (
                <span
                  key={i}
                  className="absolute bottom-6 w-2 rounded-full bg-[#bcaaa4]"
                  style={{
                    height: `${70 + (i % 3) * 12}%`,
                    left: `${18 + i * 9}%`,
                    transform: drawing
                      ? `translateY(-${8 + (i % 4) * 6}px) rotate(${(i - 3) * 2}deg)`
                      : undefined,
                    transition: "transform 0.25s ease",
                    background:
                      i % 2 === 0
                        ? "linear-gradient(180deg,#ef9a9a,#e53935)"
                        : "linear-gradient(180deg,#ffccbc,#d84315)",
                  }}
                />
              ))}
              <div className="absolute inset-x-2 bottom-2 rounded-md bg-[#5d4037]/10 py-1 text-center text-[10px] font-semibold tracking-widest text-[#5d4037]">
                求籤
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={draw}
            disabled={drawing}
            className="rounded-full bg-[#c62828] px-10 py-3.5 text-base font-semibold text-white shadow-[0_10px_24px_-12px_rgba(198,40,40,0.8)] transition hover:bg-[#b71c1c] active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
          >
            {drawing ? "抽籤中…" : result ? "再抽一次" : "開始抽籤"}
          </button>

          {result && style && !drawing && (
            <article
              className={`w-full max-w-md animate-fortune-fade-up rounded-3xl bg-gradient-to-br p-6 shadow-sm ring-1 ring-stone-200/80 ${style.glow}`}
              role="status"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-sm font-bold tracking-wider ${style.badge}`}
                  >
                    {result.rank}
                  </span>
                  <h2 className="mt-3 text-2xl font-bold text-stone-900">
                    {result.title}
                  </h2>
                </div>
                <div
                  className="flex h-24 w-10 items-center justify-center rounded-full shadow-inner"
                  style={{ background: style.stick }}
                  aria-hidden
                >
                  <span className="text-sm font-bold tracking-[0.35em] text-white [writing-mode:vertical-rl]">
                    {result.rank}
                  </span>
                </div>
              </div>
              <p className="mt-4 leading-relaxed text-stone-700">
                {result.message}
              </p>
              <p className="mt-4 rounded-2xl bg-white/70 px-4 py-3 text-sm text-stone-600">
                <span className="font-semibold text-stone-800">今日提醒：</span>
                {result.tip}
              </p>
            </article>
          )}

          {!result && !drawing && (
            <p className="text-sm text-stone-400">點擊上方按鈕，抽出你的今日運勢</p>
          )}
        </section>
      </div>
    </div>
  );
}
