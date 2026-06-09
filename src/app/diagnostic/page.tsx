"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useRun } from "@/lib/RunContext";
import { getQuestions } from "@/lib/questions";
import { SCORE_LABELS } from "@/lib/types";
import { StepIndicator } from "@/components/StepIndicator";
import { BottomBar, Card, NextButton, SecondaryButton } from "@/components/ui";
import { useToast } from "@/components/Toast";

type Sub = "self" | "goal" | "style";
const ORDER: Sub[] = ["self", "goal", "style"];
const SUB_TITLE: Record<Sub, string> = {
  self: "자가진단",
  goal: "학습 목표",
  style: "학습 성향",
};
const SUB_DESC: Record<Sub, string> = {
  self: "현재 역량 수준 및 스킬 갭 파악",
  goal: "우선 성장 방향 파악",
  style: "효과적인 학습 방식 파악",
};
// 강조색: 자가진단=보라, 학습목표=초록, 학습성향=노랑
const ACCENT: Record<Sub, { ring: string; bg: string; text: string; bar: string }> = {
  self: { ring: "border-brand", bg: "bg-brandSoft", text: "text-brand", bar: "bg-brand" },
  goal: { ring: "border-good", bg: "bg-good/15", text: "text-good", bar: "bg-good" },
  style: { ring: "border-warn", bg: "bg-warn/15", text: "text-warn", bar: "bg-warn" },
};

export default function DiagnosticPage() {
  const router = useRouter();
  const { run, ready, update } = useRun();
  const toast = useToast();

  const [sub, setSub] = useState<Sub>("self");
  const [selfScores, setSelfScores] = useState<number[]>([]);
  const [goalScores, setGoalScores] = useState<number[]>([]);
  const [styleChoices, setStyleChoices] = useState<number[]>([]);

  useEffect(() => {
    if (ready && (!run.company || !run.employee)) {
      router.replace(run.company ? "/employee" : "/company");
    }
  }, [ready, run.company, run.employee, router]);

  // 자가진단 문항 수는 직무·연차(데이터셋)에 따라 달라지므로 동적으로 초기화
  useEffect(() => {
    if (ready && run.employee) {
      const questions = getQuestions(run.employee.jobRole, run.employee.careerLevel);
      const selfCount = questions.self.length;
      const goalCount = questions.goal.length;
      const styleCount = questions.style.length;
      setSelfScores((prev) => (prev.length === selfCount ? prev : Array(selfCount).fill(0)));
      setGoalScores((prev) => (prev.length === goalCount ? prev : Array(goalCount).fill(-1)));
      setStyleChoices((prev) => (prev.length === styleCount ? prev : Array(styleCount).fill(-1)));
    }
  }, [ready, run.employee]);

  if (!ready || !run.employee) {
    return <StepIndicator current={2} />;
  }

  const qs = getQuestions(run.employee.jobRole, run.employee.careerLevel);
  const subIndex = ORDER.indexOf(sub);
  const accent = ACCENT[sub];

  const selfDone = selfScores.length > 0 && selfScores.every((s) => s > 0);
  const goalDone = goalScores.every((s) => s >= 0);
  const styleDone = styleChoices.every((c) => c >= 0);
  const currentDone = sub === "self" ? selfDone : sub === "goal" ? goalDone : styleDone;

  const goNext = async () => {
    if (!currentDone) return;
    if (sub === "self") {
      setSub("goal");
      window.scrollTo(0, 0);
    } else if (sub === "goal") {
      setSub("style");
      window.scrollTo(0, 0);
    } else {
      await update({
        diagnostic: { selfScores, goalScores, styleChoices },
      });
      router.push("/generate");
    }
  };

  const goPrev = () => {
    if (sub === "self") {
      router.push("/employee");
    } else if (sub === "goal") {
      setSub("self");
    } else {
      setSub("goal");
    }
    window.scrollTo(0, 0);
  };

  const completedCount = (arr: number[], threshold: number) =>
    arr.filter((v) => v >= threshold).length;

  return (
    <>
      <StepIndicator current={2} />
      <main className="flex-1 px-5 py-6">
        <Card className="animate-fade-up">
          <h1 className="text-xl font-bold">사전 진단</h1>
          <p className="mt-1 text-sm text-sub">
            {run.employee.jobRole === "pm" ? "PM/PO" : run.employee.jobRole === "dev" ? "개발자" : "디자이너"} 맞춤 {qs.self.length + qs.goal.length + qs.style.length}문항 · AI가 커리큘럼 설계에 활용합니다
          </p>

          {/* 3섹션 진행 요약 */}
          <div className="mt-5 grid grid-cols-3 gap-2">
            {ORDER.map((s) => {
              const a = ACCENT[s];
              const total = s === "self" ? qs.self.length : s === "goal" ? qs.goal.length : qs.style.length;
              const done =
                s === "self"
                  ? completedCount(selfScores, 1)
                  : s === "goal"
                  ? goalScores.filter((v) => v >= 0).length
                  : styleChoices.filter((c) => c >= 0).length;
              return (
                <div
                  key={s}
                  className={[
                    "rounded-xl border bg-surface2 p-3",
                    s === sub ? a.ring : "border-line",
                  ].join(" ")}
                >
                  <p className={`text-xs font-semibold ${s === sub ? a.text : "text-sub"}`}>
                    {SUB_TITLE[s]}
                  </p>
                  <p className="mt-0.5 text-base text-muted">{SUB_DESC[s]}</p>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-line">
                    <div className={`h-full ${a.bar}`} style={{ width: `${(done / total) * 100}%` }} />
                  </div>
                  <p className="mt-1 text-base text-muted">{done}/{total} 완료</p>
                </div>
              );
            })}
          </div>

          {/* 서브 프로그레스 텍스트 */}
          <p className={`mt-5 text-sm font-semibold ${accent.text}`}>
            ● 사전 진단 {subIndex + 1}/3 — {SUB_TITLE[sub]}
            <span className="ml-1 font-normal text-muted">
              ({sub === "self" ? qs.self.length : sub === "goal" ? qs.goal.length : qs.style.length}문항)
            </span>
          </p>

          {/* 문항 */}
          <div className="mt-4 space-y-4">
            {sub === "self" &&
              qs.self.map((q, i) => (
                <ScaleQuestion
                  key={i}
                  index={i + 1}
                  question={q}
                  value={selfScores[i]}
                  accent={accent}
                  onChange={(v) =>
                    setSelfScores((prev) => prev.map((p, idx) => (idx === i ? v : p)))
                  }
                />
              ))}
            {sub === "goal" &&
              qs.goal.map((q, i) => (
                <ChoiceQuestion
                  key={i}
                  index={i + 1}
                  question={q.q}
                  options={q.options}
                  value={goalScores[i]}
                  onChange={(v) =>
                    setGoalScores((prev) => prev.map((p, idx) => (idx === i ? v : p)))
                  }
                />
              ))}
            {sub === "style" &&
              qs.style.map((sq, i) => (
                <ChoiceQuestion
                  key={i}
                  index={i + 1}
                  question={sq.q}
                  options={sq.options}
                  value={styleChoices[i]}
                  onChange={(v) =>
                    setStyleChoices((prev) => prev.map((p, idx) => (idx === i ? v : p)))
                  }
                />
              ))}
          </div>
        </Card>
      </main>

      <BottomBar>
        <SecondaryButton back onClick={goPrev}>
          이전
        </SecondaryButton>
        <NextButton
          onClick={() => {
            if (!currentDone) {
              toast("모든 문항에 응답해주세요.");
              return;
            }
            goNext();
          }}
          disabled={!currentDone}
        >
          {sub === "style" ? "AI 커리큘럼 생성" : sub === "self" ? "다음: 학습 목표" : "다음: 학습 성향"}
        </NextButton>
      </BottomBar>
    </>
  );
}

function ScaleQuestion({
  index,
  question,
  value,
  accent,
  onChange,
}: {
  index: number;
  question: string;
  value: number;
  accent: { ring: string; bg: string; text: string };
  onChange: (v: number) => void;
}) {
  return (
    <div className="rounded-xl border border-line bg-surface2 p-4">
      <p className="text-sm">
        <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-surface text-xs text-muted">
          {index}
        </span>
        {question}
      </p>
      <div className="mt-3 grid grid-cols-5 gap-1.5">
        {SCORE_LABELS.map((label, i) => {
          const score = i + 1;
          const active = value === score;
          return (
            <button
              key={score}
              onClick={() => onChange(score)}
              className={[
                "rounded-lg border px-1 py-2 text-center transition",
                active ? `${accent.ring} ${accent.bg} ${accent.text}` : "border-line text-sub hover:text-ink",
              ].join(" ")}
            >
              <div className="text-sm font-bold">{score}점</div>
              <div className="mt-0.5 text-base leading-tight text-muted">{label}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ChoiceQuestion({
  index,
  question,
  options,
  value,
  onChange,
}: {
  index: number;
  question: string;
  options: string[];
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="rounded-xl border border-line bg-surface2 p-4">
      <p className="text-sm">
        <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-surface text-xs text-muted">
          {index}
        </span>
        {question}
      </p>
      <div className="mt-3 space-y-2">
        {options.map((opt, i) => {
          const active = value === i;
          return (
            <button
              key={i}
              onClick={() => onChange(i)}
              className={[
                "block w-full rounded-lg border px-4 py-3 text-left text-sm transition",
                active ? "border-warn bg-warn/15 text-warn" : "border-line text-sub hover:text-ink",
              ].join(" ")}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
