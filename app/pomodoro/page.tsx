"use client";

import BackHome from "@/components/BackHome";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Mode = "focus" | "shortBreak" | "longBreak";

const DEFAULTS = {
  focus: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
} as const;

const MODE_LABEL: Record<Mode, string> = {
  focus: "專注時間",
  shortBreak: "短休息",
  longBreak: "長休息",
};

const MODE_HINT: Record<Mode, string> = {
  focus: "保持專注，一次只做一件事",
  shortBreak: "起來伸展一下，喝口水",
  longBreak: "好好放鬆，下一段再出發",
};

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function playChime() {
  try {
    const ctx = new AudioContext();
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now + i * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.12, now + i * 0.18 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.18 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.18);
      osc.stop(now + i * 0.18 + 0.4);
    });
    window.setTimeout(() => ctx.close(), 1500);
  } catch {
    // ignore autoplay / unsupported
  }
}

export default function PomodoroPage() {
  const [durations, setDurations] = useState({ ...DEFAULTS });
  const [mode, setMode] = useState<Mode>("focus");
  const [remaining, setRemaining] = useState(DEFAULTS.focus);
  const [running, setRunning] = useState(false);
  const [completedFocus, setCompletedFocus] = useState(0);
  const endAtRef = useRef<number | null>(null);

  const total = durations[mode];
  const progress = total === 0 ? 0 : 1 - remaining / total;

  const ringColor = useMemo(() => {
    if (mode === "focus") return "#e53935";
    if (mode === "shortBreak") return "#2a9d8f";
    return "#457b9d";
  }, [mode]);

  const switchMode = useCallback(
    (next: Mode, autoStart = false) => {
      setMode(next);
      setRemaining(durations[next]);
      setRunning(autoStart);
      endAtRef.current = autoStart ? Date.now() + durations[next] * 1000 : null;
    },
    [durations],
  );

  const handleComplete = useCallback(() => {
    playChime();
    setRunning(false);
    endAtRef.current = null;

    if (mode === "focus") {
      const nextCount = completedFocus + 1;
      setCompletedFocus(nextCount);
      const nextMode: Mode =
        nextCount % 4 === 0 ? "longBreak" : "shortBreak";
      switchMode(nextMode, false);
      return;
    }

    switchMode("focus", false);
  }, [completedFocus, mode, switchMode]);

  useEffect(() => {
    if (!running) return;

    const tick = () => {
      if (endAtRef.current == null) return;
      const left = Math.max(0, Math.ceil((endAtRef.current - Date.now()) / 1000));
      setRemaining(left);
      if (left <= 0) handleComplete();
    };

    tick();
    const id = window.setInterval(tick, 250);
    return () => window.clearInterval(id);
  }, [running, handleComplete]);

  useEffect(() => {
    document.title = running
      ? `${formatTime(remaining)} · ${MODE_LABEL[mode]}`
      : "番茄鐘 | mini小工具箱";
  }, [running, remaining, mode]);

  function toggle() {
    if (remaining <= 0) return;
    if (running) {
      setRunning(false);
      endAtRef.current = null;
      return;
    }
    endAtRef.current = Date.now() + remaining * 1000;
    setRunning(true);
  }

  function reset() {
    setRunning(false);
    endAtRef.current = null;
    setRemaining(durations[mode]);
  }

  function selectMode(next: Mode) {
    if (running) return;
    switchMode(next, false);
  }

  function updateMinutes(key: Mode, minutes: number) {
    if (running) return;
    const secs = Math.min(90, Math.max(1, minutes)) * 60;
    setDurations((prev) => ({ ...prev, [key]: secs }));
    if (key === mode) setRemaining(secs);
  }

  const size = 280;
  const stroke = 12;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <div className="min-h-full bg-[radial-gradient(ellipse_at_top,#fff5f0_0%,#fafaf9_45%,#f4f4f5_100%)]">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-10 sm:px-6">
        <header className="space-y-3 text-center sm:text-left">
          <BackHome />
          <p className="text-sm font-medium tracking-wide text-red-600/80">
            mini小工具箱
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            番茄鐘
          </h1>
          <p className="max-w-xl text-stone-600">
            用固定節奏專注工作、短暫休息，一次一段，比較容易進入狀態。
          </p>
        </header>

        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-wrap justify-center gap-2">
            {(Object.keys(MODE_LABEL) as Mode[]).map((key) => {
              const active = mode === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => selectMode(key)}
                  disabled={running}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed ${
                    active
                      ? "bg-stone-900 text-white"
                      : "bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50"
                  }`}
                >
                  {MODE_LABEL[key]}
                </button>
              );
            })}
          </div>

          <div className="relative" style={{ width: size, height: size }}>
            <svg width={size} height={size} className="-rotate-90">
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke="#e7e5e4"
                strokeWidth={stroke}
              />
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={ringColor}
                strokeWidth={stroke}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-[stroke-dashoffset] duration-300 ease-linear"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
              <p className="text-sm font-medium text-stone-500">
                {MODE_LABEL[mode]}
              </p>
              <p className="font-mono text-5xl font-bold tracking-tight text-stone-900 tabular-nums sm:text-6xl">
                {formatTime(remaining)}
              </p>
              <p className="max-w-[12rem] text-center text-xs text-stone-400">
                {MODE_HINT[mode]}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={toggle}
              disabled={remaining <= 0}
              className="rounded-full bg-stone-900 px-10 py-3.5 text-base font-semibold text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {running ? "暫停" : "開始"}
            </button>
            <button
              type="button"
              onClick={reset}
              className="rounded-full bg-white px-8 py-3.5 text-base font-semibold text-stone-700 ring-1 ring-stone-200 transition hover:bg-stone-50"
            >
              重置
            </button>
          </div>

          <p className="text-sm text-stone-500">
            今日完成番茄{" "}
            <span className="font-semibold text-stone-800">{completedFocus}</span>{" "}
            顆
            {completedFocus > 0 && (
              <span className="text-stone-400">
                {" "}
                · 每 4 顆後進入長休息
              </span>
            )}
          </p>
        </div>

        <aside className="mx-auto w-full max-w-md space-y-4 rounded-2xl border border-stone-200 bg-white/80 p-5">
          <h2 className="text-sm font-semibold text-stone-800">時間設定（分鐘）</h2>
          <div className="grid grid-cols-3 gap-3">
            {(
              [
                ["focus", "專注"],
                ["shortBreak", "短休"],
                ["longBreak", "長休"],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="space-y-1.5">
                <span className="block text-xs text-stone-500">{label}</span>
                <input
                  type="number"
                  min={1}
                  max={90}
                  disabled={running}
                  value={durations[key] / 60}
                  onChange={(e) =>
                    updateMinutes(key, Number(e.target.value) || 1)
                  }
                  className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-center text-sm font-semibold text-stone-800 outline-none focus:ring-2 focus:ring-red-300/60 disabled:opacity-50"
                />
              </label>
            ))}
          </div>
          <p className="text-xs text-stone-400">計時中無法更改模式或時長</p>
        </aside>
      </div>
    </div>
  );
}
