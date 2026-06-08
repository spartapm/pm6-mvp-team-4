"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useRun } from "@/lib/RunContext";
import {
  CAREER_LABEL,
  FOCUS_LABEL,
  JOB_LABEL,
  JOB_SUB,
  type CareerLevel,
  type Focus,
  type JobRole,
} from "@/lib/types";
import { StepIndicator } from "@/components/StepIndicator";
import { BottomBar, Card, FieldLabel, NextButton, SecondaryButton } from "@/components/ui";

const JOB_EMOJI: Record<JobRole, string> = { pm: "📋", dev: "💻", design: "🎨" };
const FOCUS_HINT: Record<Focus, string> = {
  hard: "툴, 분석, 기술",
  balanced: "",
  soft: "소통, 리더십",
};
const GOAL_PLACEHOLDER: Record<JobRole, string> = {
  pm: "데이터를 보고 스스로 의사결정할 수 있는 PM이 되고 싶어요",
  dev: "혼자 서비스를 설계하고 배포까지 할 수 있는 개발자가 되고 싶어요",
  design: "데이터 기반으로 디자인 의사결정을 내릴 수 있는 디자이너가 되고 싶어요",
};

export default function EmployeePage() {
  const router = useRouter();
  const { run, ready, update } = useRun();

  const [jobRole, setJobRole] = useState<JobRole | null>(null);
  const [careerLevel, setCareerLevel] = useState<CareerLevel>("junior");
  const [goal, setGoal] = useState("");
  const [focus, setFocus] = useState<Focus>("balanced");

  useEffect(() => {
    if (ready && !run.company) {
      router.replace("/company");
    }
  }, [ready, run.company, router]);

  useEffect(() => {
    if (ready && run.employee) {
      setJobRole(run.employee.jobRole);
      setCareerLevel(run.employee.careerLevel);
      setGoal(run.employee.goal);
      setFocus(run.employee.focus);
    }
  }, [ready, run.employee]);

  const valid = !!jobRole && !!careerLevel && goal.trim().length > 0;

  const submit = async () => {
    if (!jobRole) return;
    await update({
      employee: {
        jobRole,
        careerLevel,
        goal: goal.trim(),
        focus,
        name: run.employee?.name ?? "학습자",
      },
    });
    router.push("/diagnostic");
  };

  const company = run.company;
  const targetDate = company
    ? new Date(Date.now() + company.durationWeeks * 7 * 86400000).toLocaleDateString("ko-KR")
    : "";

  return (
    <>
      <StepIndicator current={1} />
      <main className="flex-1 px-5 py-6">
        <Card className="animate-fade-up">
          <h1 className="text-xl font-bold">안녕하세요! 먼저 나를 소개해주세요</h1>
          <p className="mt-1 text-sm text-sub">직무와 목표를 알려주시면 AI가 맞춤 커리큘럼을 설계합니다</p>

          {/* OKR 배너 */}
          {company && company.okrSummary ? (
            <div className="mt-5 rounded-xl border border-brand/40 bg-brandSoft/40 p-4">
              <p className="text-xs font-semibold text-brand">🏢 우리 회사 올해 목표</p>
              <p className="mt-1 text-sm text-ink">{company.okrSummary}</p>
              <p className="mt-2 text-xs text-sub">
                📅 학습 기간 {company.durationWeeks}주 · 🎯 완료 목표일 {targetDate}
              </p>
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-line bg-surface2 p-4 text-sm text-muted">
              회사 목표가 아직 등록되지 않았습니다
            </div>
          )}

          {/* 직무 */}
          <div className="mt-6">
            <FieldLabel required>직무</FieldLabel>
            <div className="grid grid-cols-3 gap-2">
              {(["pm", "dev", "design"] as JobRole[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setJobRole(r)}
                  className={[
                    "rounded-xl border p-4 text-center transition",
                    jobRole === r
                      ? "border-brand bg-brandSoft"
                      : "border-line bg-surface2 hover:border-brand/50",
                  ].join(" ")}
                >
                  <div className="text-2xl">{JOB_EMOJI[r]}</div>
                  <div className="mt-1.5 text-sm font-semibold">{JOB_LABEL[r]}</div>
                  <div className="mt-0.5 text-[11px] text-muted">{JOB_SUB[r]}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 연차 */}
          <div className="mt-5">
            <FieldLabel required>연차</FieldLabel>
            <select
              value={careerLevel}
              onChange={(e) => setCareerLevel(e.target.value as CareerLevel)}
              className="w-full rounded-xl border border-line bg-surface2 px-3.5 py-3 text-sm outline-none focus:border-brand"
            >
              {(Object.keys(CAREER_LABEL) as CareerLevel[]).map((c) => (
                <option key={c} value={c}>
                  {CAREER_LABEL[c]}
                </option>
              ))}
            </select>
          </div>

          {/* 목표 */}
          <div className="mt-5">
            <FieldLabel required>수강 후 어떤 사람이 되고 싶나요?</FieldLabel>
            <input
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder={jobRole ? GOAL_PLACEHOLDER[jobRole] : "자유롭게 작성해주세요"}
              className="w-full rounded-xl border border-line bg-surface2 px-3.5 py-3 text-sm outline-none focus:border-brand"
            />
          </div>

          {/* 학습 포커스 */}
          <div className="mt-5">
            <FieldLabel>학습 포커스</FieldLabel>
            <div className="grid grid-cols-3 gap-2">
              {(["hard", "balanced", "soft"] as Focus[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFocus(f)}
                  className={[
                    "rounded-xl border px-3 py-3 text-center transition",
                    focus === f
                      ? "border-brand bg-brandSoft"
                      : "border-line bg-surface2 hover:border-brand/50",
                  ].join(" ")}
                >
                  <div className="text-sm font-semibold">{FOCUS_LABEL[f]}</div>
                  {FOCUS_HINT[f] && <div className="mt-0.5 text-[11px] text-muted">{FOCUS_HINT[f]}</div>}
                </button>
              ))}
            </div>
          </div>
        </Card>
      </main>

      <BottomBar>
        <SecondaryButton back onClick={() => router.push("/company")}>
          이전
        </SecondaryButton>
        <NextButton onClick={submit} disabled={!valid}>
          다음: 사전 진단
        </NextButton>
      </BottomBar>
    </>
  );
}
