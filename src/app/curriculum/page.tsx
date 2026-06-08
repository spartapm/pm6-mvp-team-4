"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useRun } from "@/lib/RunContext";
import { CAREER_LABEL, JOB_LABEL, LEVEL_LABEL, type CurriculumItem } from "@/lib/types";
import { StepIndicator } from "@/components/StepIndicator";
import { BottomBar, Card, NextButton, SecondaryButton } from "@/components/ui";
import { BoltIcon } from "@/components/icons";

export default function CurriculumPage() {
  const router = useRouter();
  const { run, ready } = useRun();

  useEffect(() => {
    if (ready && (!run.curriculum || !run.employee)) {
      router.replace(run.employee ? "/generate" : "/company");
    }
  }, [ready, run.curriculum, run.employee, router]);

  if (!ready || !run.curriculum || !run.employee || !run.company || !run.analysis) {
    return <StepIndicator current={4} />;
  }

  const { employee, company, analysis, curriculum } = run;
  const initial = employee.name.charAt(0) || "학";

  return (
    <>
      <StepIndicator current={4} />
      <main className="flex-1 px-5 py-6">
        <div className="animate-fade-up">
          <h1 className="text-xl font-bold">AI 추천 커리큘럼</h1>
          <p className="mt-1 text-sm text-sub">
            {company.industry} · {company.companySize} · 학습 기간 {company.durationWeeks}주
          </p>
          <p className="text-sm text-muted">
            AI가 사전 진단 결과와 조직 목표를 바탕으로 설계한 커리큘럼입니다
          </p>

          {/* 스킬 분석 카드 */}
          <Card className="mt-5 border-brand/40">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                {initial}
              </span>
              <div>
                <p className="text-sm font-bold">{employee.name}님 스킬 분석 결과</p>
                <p className="text-xs text-sub">
                  {JOB_LABEL[employee.jobRole]} · {CAREER_LABEL[employee.careerLevel]}
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              <AnalysisBox tone="good" emoji="✅" title="잘하고 있는 것" items={analysis.strengths} />
              <AnalysisBox tone="warn" emoji="⚠️" title="알지만 부족" items={analysis.weaknesses} />
              <AnalysisBox tone="brand" emoji="💡" title="미처 몰랐던 필수 스킬" items={analysis.hidden} />
            </div>

            {analysis.order.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {analysis.order.map((t, i) => (
                  <span key={i} className="rounded-full bg-surface2 px-2.5 py-1 text-xs text-sub">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </Card>

          {/* 추천 순서 안내 */}
          <p className="mt-5 flex items-center gap-1.5 text-sm text-sub">
            <BoltIcon className="h-4 w-4 text-brand" />
            이 순서로 학습해요:{" "}
            {curriculum.map((c, i) => (
              <span key={i}>
                {i > 0 && " → "}
                <span className="font-semibold text-ink">
                  {i + 1}번 {c.category}
                </span>
              </span>
            ))}
          </p>

          {/* 강의 카드 목록 */}
          <div className="mt-4 space-y-3">
            {curriculum.map((c, i) => (
              <LectureCard key={i} index={i + 1} item={c} />
            ))}
          </div>
        </div>
      </main>

      <BottomBar>
        <SecondaryButton back onClick={() => router.push("/generate")}>
          재생성
        </SecondaryButton>
        <NextButton onClick={() => router.push("/classroom")}>강의실로 이동</NextButton>
      </BottomBar>
    </>
  );
}

function AnalysisBox({
  tone,
  emoji,
  title,
  items,
}: {
  tone: "good" | "warn" | "brand";
  emoji: string;
  title: string;
  items: string[];
}) {
  const toneClass =
    tone === "good"
      ? "border-good/40 bg-good/10"
      : tone === "warn"
      ? "border-warn/40 bg-warn/10"
      : "border-brand/40 bg-brandSoft/40";
  return (
    <div className={`rounded-xl border p-3 ${toneClass}`}>
      <p className="text-xs font-semibold">
        {emoji} {title}
      </p>
      <ul className="mt-1.5 space-y-1">
        {items.length === 0 ? (
          <li className="text-xs text-muted">-</li>
        ) : (
          items.map((it, i) => (
            <li key={i} className="text-xs text-ink">
              {it}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

function LectureCard({ index, item }: { index: number; item: CurriculumItem }) {
  return (
    <Card className="flex gap-3">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
        {index}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-sm font-bold">{item.title}</h3>
          <span className="rounded-md bg-surface2 px-2 py-0.5 text-[11px] text-sub">{item.category}</span>
          <span className="rounded-md bg-surface2 px-2 py-0.5 text-[11px] text-sub">
            {LEVEL_LABEL[item.level]}
          </span>
          {item.special && (
            <span className="rounded-md bg-brandSoft px-2 py-0.5 text-[11px] font-medium text-brand">
              💡 몰랐던 스킬
            </span>
          )}
        </div>
        <p className="mt-1.5 text-xs text-muted">
          🕐 {item.hours}시간 · 📅 {item.weekFrom}~{item.weekTo}주차
        </p>
        <p className="mt-1.5 text-xs text-sub">💡 {item.summary}</p>
      </div>
    </Card>
  );
}
