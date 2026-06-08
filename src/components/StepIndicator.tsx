"use client";

import { STEPS } from "@/lib/types";
import { CheckIcon, SproutIcon } from "./icons";

// 상단 고정 6단계 스텝 인디케이터. 현재 단계까지는 완료, 이후는 비활성.
export function StepIndicator({ current }: { current: number }) {
  return (
    <header className="border-b border-line bg-bg/80 px-5 py-4 backdrop-blur">
      {/* 브랜드 */}
      <div className="mb-4 flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">
          <SproutIcon className="h-5 w-5" />
        </span>
        <div className="leading-tight">
          <p className="text-sm font-bold">SproutSquad</p>
          <p className="text-[11px] text-muted">떡잎방범대 · AI-Powered B2B Learning Curator</p>
        </div>
      </div>

      {/* 스텝 */}
      <ol className="flex items-center">
        {STEPS.map((s, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={s.key} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1">
                <span
                  className={[
                    "flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold transition",
                    done
                      ? "bg-brand text-white"
                      : active
                      ? "bg-brand text-white shadow-glow"
                      : "bg-surface2 text-muted",
                  ].join(" ")}
                >
                  {done ? <CheckIcon className="h-4 w-4" /> : i + 1}
                </span>
                <span
                  className={[
                    "whitespace-nowrap text-[10px]",
                    active ? "text-ink font-semibold" : "text-muted",
                  ].join(" ")}
                >
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <span
                  className={[
                    "mx-1 mb-4 h-px flex-1",
                    i < current ? "bg-brand" : "bg-line",
                  ].join(" ")}
                />
              )}
            </li>
          );
        })}
      </ol>
    </header>
  );
}
