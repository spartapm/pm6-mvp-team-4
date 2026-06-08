"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useRun } from "@/lib/RunContext";
import { JOB_LABEL, LEVEL_LABEL, type CurriculumItem } from "@/lib/types";
import { StepIndicator } from "@/components/StepIndicator";
import { Card, SecondaryButton } from "@/components/ui";
import { useToast } from "@/components/Toast";
import { CheckIcon, PlayIcon } from "@/components/icons";

const LEVELS = ["Lv.1 기초", "Lv.2 실무", "Lv.3 전문가", "Lv.4 마스터"];

export default function ClassroomPage() {
  const router = useRouter();
  const { run, ready, update, reset } = useRun();
  const toast = useToast();
  const [completed, setCompleted] = useState<number[]>([]);

  useEffect(() => {
    if (ready && (!run.curriculum || !run.employee)) {
      router.replace(run.employee ? "/generate" : "/company");
    }
  }, [ready, run.curriculum, run.employee, router]);

  useEffect(() => {
    if (ready) setCompleted(run.completed ?? []);
  }, [ready, run.completed]);

  if (!ready || !run.curriculum || !run.employee || !run.company || !run.analysis) {
    return <StepIndicator current={5} />;
  }

  const { employee, company, analysis, curriculum } = run;
  const total = curriculum.length;
  const doneCount = completed.length;
  const progress = total > 0 ? Math.round((doneCount / total) * 100) : 0;

  const totalHours = curriculum.reduce((s, c) => s + c.hours, 0);
  const doneHours = curriculum
    .filter((_, i) => completed.includes(i))
    .reduce((s, c) => s + c.hours, 0);

  // 역량 레벨: 완료 강의 비율로 산출
  const levelIndex = doneCount === 0 ? 0 : doneCount >= total ? 3 : doneCount >= Math.ceil(total / 2) ? 2 : 1;

  // 팀 비교 (데모 mock)
  const teamAvg = { role: 29, career: 27, company: 24 };
  const maxBar = Math.max(doneHours, teamAvg.role, teamAvg.career, teamAvg.company, 1);
  const topPercent = Math.max(2, Math.min(99, 100 - Math.round((doneHours / (teamAvg.role || 1)) * 60)));

  const toggleComplete = async (i: number) => {
    const next = completed.includes(i)
      ? completed.filter((x) => x !== i)
      : [...completed, i];
    setCompleted(next);
    await update({ completed: next });
  };

  const initial = employee.name.charAt(0) || "학";

  return (
    <>
      <StepIndicator current={5} />
      <main className="flex-1 px-5 py-6">
        <div className="animate-fade-up">
          <h1 className="text-xl font-bold">강의실</h1>
          <p className="mt-1 text-sm text-sub">배정된 강의를 수강하고 나의 학습 현황을 확인하세요.</p>

          {/* 진행 현황 카드 */}
          <Card className="mt-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                  {initial}
                </span>
                <div>
                  <p className="text-sm font-bold">{employee.name}님의 학습 여정</p>
                  <p className="text-xs text-sub">{company.durationWeeks}주 커리큘럼 · {doneCount}/{total}개 완료</p>
                </div>
              </div>
              <span className="text-2xl font-extrabold text-brand">{progress}%</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface2">
              <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${progress}%` }} />
            </div>
          </Card>

          {/* 학습 목표 배너 */}
          <div className="mt-4 rounded-xl border border-line bg-surface2 p-4">
            <p className="text-xs font-semibold text-sub">🎯 학습 목표</p>
            <p className="mt-1 text-sm text-ink">{company.okrSummary}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {analysis.order.map((t, i) => (
                <span key={i} className="rounded-full bg-surface px-2.5 py-1 text-[11px] text-sub">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* 강의 카드 목록 */}
          <h2 className="mt-6 text-sm font-bold">📚 강의실</h2>
          <div className="mt-3 space-y-3">
            {curriculum.map((c, i) => (
              <ClassLectureCard
                key={i}
                index={i + 1}
                item={c}
                done={completed.includes(i)}
                onStudy={() => toast("강의 플레이어는 데모에서 생략됩니다. '완료'로 진도를 체크해보세요!")}
                onToggle={() => toggleComplete(i)}
              />
            ))}
          </div>

          {/* 내 현황 */}
          <h2 className="mt-6 text-sm font-bold">📊 내 현황</h2>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <StatCard value={`${doneHours}h`} label={`목표 ${totalHours}h`} caption="누적 학습시간" />
            <StatCard value={`${doneCount}/${total}`} label="진행 중" caption="완료 강의" />
            <StatCard value={`${progress}%`} label="학습 중" caption="학습 진행률" />
          </div>

          {/* 역량 레벨 */}
          <Card className="mt-3">
            <p className="text-xs text-sub">
              내 역량 수준 · 현재 <span className="font-semibold text-brand">{LEVELS[levelIndex]}</span>
            </p>
            <div className="mt-3 flex gap-1">
              {LEVELS.map((lv, i) => (
                <div key={lv} className="flex-1">
                  <div className={`h-1.5 rounded-full ${i <= levelIndex ? "bg-brand" : "bg-surface2"}`} />
                  <p className={`mt-1 text-[10px] ${i === levelIndex ? "text-ink" : "text-muted"}`}>{lv}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* 팀원 학습 현황 */}
          <Card className="mt-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold">팀원들 학습 현황</p>
              <span className="rounded-full bg-brandSoft px-2.5 py-1 text-[11px] font-semibold text-brand">
                동일 직무 상위 {topPercent}%
              </span>
            </div>
            <div className="mt-4 space-y-2.5">
              <CompareBar label="⭐ 나의 학습" hours={doneHours} max={maxBar} mine />
              <CompareBar label={`같은 직무 평균 (${JOB_LABEL[employee.jobRole]})`} hours={teamAvg.role} max={maxBar} />
              <CompareBar label="같은 연차 평균 (주니어)" hours={teamAvg.career} max={maxBar} />
              <CompareBar label="전사 평균" hours={teamAvg.company} max={maxBar} />
            </div>
          </Card>

          <div className="mt-6 flex justify-end">
            <SecondaryButton
              back
              onClick={() => {
                reset();
                router.push("/company");
              }}
            >
              초기화
            </SecondaryButton>
          </div>
        </div>
      </main>
    </>
  );
}

function ClassLectureCard({
  index,
  item,
  done,
  onStudy,
  onToggle,
}: {
  index: number;
  item: CurriculumItem;
  done: boolean;
  onStudy: () => void;
  onToggle: () => void;
}) {
  return (
    <Card className={done ? "border-good/40" : ""}>
      <div className="flex items-start gap-3">
        <span
          className={[
            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
            done ? "bg-good text-bg" : "bg-surface2 text-sub",
          ].join(" ")}
        >
          {done ? <CheckIcon className="h-4 w-4" /> : <PlayIcon className="h-3.5 w-3.5" />}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-bold">
              {index}. {item.title}
            </h3>
            <span className="rounded-md bg-surface2 px-2 py-0.5 text-[11px] text-sub">{item.category}</span>
            <span className="rounded-md bg-surface2 px-2 py-0.5 text-[11px] text-sub">{LEVEL_LABEL[item.level]}</span>
          </div>
          <p className="mt-1.5 text-xs text-muted">
            🕐 {item.hours}시간 · 📅 {item.weekFrom}~{item.weekTo}주차
          </p>
          <div className="mt-3 flex gap-2">
            <button
              onClick={onStudy}
              className="rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-white transition active:scale-95"
            >
              ▶ 학습하기
            </button>
            <button
              onClick={onToggle}
              className={[
                "rounded-lg border px-3.5 py-2 text-xs font-semibold transition active:scale-95",
                done ? "border-good text-good" : "border-line text-sub hover:text-ink",
              ].join(" ")}
            >
              {done ? "✓ 완료" : "완료"}
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
}

function StatCard({ value, label, caption }: { value: string; label: string; caption: string }) {
  return (
    <div className="rounded-xl border border-line bg-surface2 p-3">
      <p className="text-[11px] text-muted">{caption}</p>
      <p className="mt-1 text-lg font-extrabold">{value}</p>
      <p className="text-[11px] text-sub">{label}</p>
    </div>
  );
}

function CompareBar({
  label,
  hours,
  max,
  mine = false,
}: {
  label: string;
  hours: number;
  max: number;
  mine?: boolean;
}) {
  const pct = Math.round((hours / max) * 100);
  return (
    <div>
      <div className="flex items-center justify-between text-xs">
        <span className={mine ? "font-semibold text-ink" : "text-sub"}>{label}</span>
        <span className="text-muted">{hours}h</span>
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface2">
        <div
          className={`h-full rounded-full ${mine ? "bg-warn" : "bg-brand/60"}`}
          style={{ width: `${Math.max(pct, 3)}%` }}
        />
      </div>
    </div>
  );
}
