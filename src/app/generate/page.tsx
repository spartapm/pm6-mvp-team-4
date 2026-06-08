"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useRun } from "@/lib/RunContext";
import { getLectures } from "@/lib/store";
import { buildFallback } from "@/lib/curriculum";
import { StepIndicator } from "@/components/StepIndicator";
import { Card, PrimaryButton, SecondaryButton } from "@/components/ui";
import { CheckIcon, SproutIcon } from "@/components/icons";
import type { CurriculumItem, SkillAnalysis } from "@/lib/types";

// FALLBACK 카탈로그 (Supabase 미설정 시 사용)
import { LOCAL_LECTURES } from "@/lib/localLectures";

export default function GeneratePage() {
  const router = useRouter();
  const { run, ready, update } = useRun();

  const [stepDone, setStepDone] = useState(0); // 완료된 체크리스트 단계 수
  const [phase, setPhase] = useState<"running" | "done" | "error">("running");
  const startedRef = useRef(false);

  const weeks = run.company?.durationWeeks ?? 12;
  const STEP_TEXTS = [
    "기업 OKR + 직무 맥락 분석 완료",
    "사전 진단 결과 역량 갭 계산 중...",
    "강의 카탈로그 최적 매칭 중...",
    "학습 목표·습득 스킬 정의 중...",
    `${weeks}주 학습 일정 배분 최적화 중...`,
  ];

  const run_ = run;

  const generate = useCallback(async () => {
    if (!run_.company || !run_.employee || !run_.diagnostic) {
      router.replace("/diagnostic");
      return;
    }

    // 체크리스트 애니메이션 (단계별 지연)
    const tick = (n: number) => new Promise((r) => setTimeout(r, n));
    setStepDone(1);

    try {
      // 강의 카탈로그: Supabase 우선, 없으면 로컬
      let lectures = await getLectures(run_.employee.jobRole);
      if (lectures.length === 0) {
        lectures = LOCAL_LECTURES.filter((l) => l.jobRole === run_.employee!.jobRole);
      }

      await tick(700);
      setStepDone(2);

      // AI 호출
      let analysis: SkillAnalysis | null = null;
      let curriculum: CurriculumItem[] | null = null;

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company: run_.company,
          employee: run_.employee,
          diagnostic: run_.diagnostic,
          lectures,
        }),
      });
      await tick(700);
      setStepDone(3);

      if (res.ok) {
        const data = await res.json();
        if (!data.error && data.curriculum?.length) {
          analysis = data.analysis;
          curriculum = data.curriculum;
        }
      }

      // 폴백 (AI 실패/키없음/빈결과)
      if (!curriculum) {
        const fb = buildFallback(run_.employee, run_.diagnostic, lectures, weeks);
        analysis = fb.analysis;
        curriculum = fb.curriculum;
      }

      await tick(700);
      setStepDone(4);
      await tick(700);
      setStepDone(5);

      await update({ analysis, curriculum, completed: [] });
      setPhase("done");
    } catch {
      setPhase("error");
    }
  }, [run_, weeks, router, update]);

  useEffect(() => {
    if (ready && !startedRef.current) {
      startedRef.current = true;
      generate();
    }
  }, [ready, generate]);

  return (
    <>
      <StepIndicator current={3} />
      <main className="flex flex-1 items-center justify-center px-5 py-10">
        <Card className="w-full max-w-[560px] animate-fade-up">
          {phase === "error" ? (
            <div className="py-8 text-center">
              <p className="text-base font-semibold">커리큘럼 생성 중 오류가 발생했습니다.</p>
              <p className="mt-1 text-sm text-sub">다시 시도해주세요.</p>
              <div className="mt-6 flex justify-center gap-2">
                <SecondaryButton onClick={() => router.push("/diagnostic")}>이전으로</SecondaryButton>
                <PrimaryButton
                  onClick={() => {
                    setPhase("running");
                    setStepDone(0);
                    startedRef.current = false;
                  }}
                >
                  다시 시도
                </PrimaryButton>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-col items-center py-2 text-center">
                <span className="text-brand">
                  <SproutIcon className="h-12 w-12 animate-sprout" />
                </span>
                <h1 className="mt-4 text-xl font-bold">AI가 커리큘럼을 설계하는 중...</h1>
                <p className="mt-1.5 text-sm text-sub">
                  사전 진단 + 조직 목표 + 직무 분석 → 최적 커리큘럼 큐레이션
                </p>
              </div>

              <ul className="mt-7 space-y-2.5 rounded-xl border border-dashed border-brand/40 p-4">
                {STEP_TEXTS.map((text, i) => {
                  const done = i < stepDone;
                  const active = i === stepDone && phase === "running";
                  return (
                    <li key={i} className="flex items-center gap-3 text-sm">
                      {done ? (
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-good text-bg">
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                      ) : (
                        <span
                          className={[
                            "flex h-5 w-5 items-center justify-center rounded-full border",
                            active ? "border-brand" : "border-line",
                          ].join(" ")}
                        >
                          {active && <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />}
                        </span>
                      )}
                      <span className={done ? "text-ink" : active ? "text-sub" : "text-muted"}>
                        {text}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-7 flex justify-center">
                <PrimaryButton onClick={() => router.push("/curriculum")} disabled={phase !== "done"}>
                  커리큘럼 확인하기 →
                </PrimaryButton>
              </div>
            </>
          )}
        </Card>
      </main>
    </>
  );
}
