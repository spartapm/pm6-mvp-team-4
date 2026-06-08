"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useRun } from "@/lib/RunContext";
import { COMPANY_SIZES, INDUSTRIES } from "@/lib/types";
import { StepIndicator } from "@/components/StepIndicator";
import { BottomBar, Card, FieldLabel, NextButton } from "@/components/ui";
import { FileIcon, UploadIcon } from "@/components/icons";

const PRESET_WEEKS = [4, 8, 12, 24];

export default function CompanyPage() {
  const router = useRouter();
  const { run, ready, update } = useRun();

  const [industry, setIndustry] = useState("");
  const [companySize, setCompanySize] = useState("");
  const [weeksPreset, setWeeksPreset] = useState<number | "custom">(12);
  const [customWeeks, setCustomWeeks] = useState("");
  const [okr, setOkr] = useState("");
  const [weekError, setWeekError] = useState<string | null>(null);

  useEffect(() => {
    if (ready && run.company) {
      setIndustry(run.company.industry);
      setCompanySize(run.company.companySize);
      setOkr(run.company.okrSummary);
      if (PRESET_WEEKS.includes(run.company.durationWeeks)) {
        setWeeksPreset(run.company.durationWeeks);
      } else {
        setWeeksPreset("custom");
        setCustomWeeks(String(run.company.durationWeeks));
      }
    }
  }, [ready, run.company]);

  const resolvedWeeks =
    weeksPreset === "custom" ? parseInt(customWeeks || "0", 10) : weeksPreset;

  const valid =
    !!industry &&
    !!companySize &&
    okr.trim().length > 0 &&
    resolvedWeeks >= 1 &&
    resolvedWeeks <= 52;

  const submit = async () => {
    if (weeksPreset === "custom" && (resolvedWeeks < 1 || resolvedWeeks > 52)) {
      setWeekError("1주 이상 52주 이하로 입력해주세요.");
      return;
    }
    await update({
      company: {
        industry,
        companySize,
        durationWeeks: resolvedWeeks,
        okrSummary: okr.trim(),
      },
    });
    router.push("/employee");
  };

  return (
    <>
      <StepIndicator current={0} />
      <main className="flex-1 px-5 py-6">
        <Card className="animate-fade-up">
          <span className="inline-block rounded-full bg-brandSoft px-2.5 py-1 text-[11px] font-semibold text-brand">
            HRD 어드민 전용
          </span>
          <h1 className="mt-3 text-xl font-bold">기업 정보를 설정해주세요</h1>
          <p className="mt-1 text-sm text-sub">
            입력된 정보는 전 직원의 커리큘럼 생성에 자동으로 반영됩니다.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <FieldLabel required>업종</FieldLabel>
              <Select value={industry} onChange={setIndustry} placeholder="선택해주세요" options={INDUSTRIES} />
            </div>
            <div>
              <FieldLabel required>기업 규모</FieldLabel>
              <Select value={companySize} onChange={setCompanySize} placeholder="선택해주세요" options={COMPANY_SIZES} />
            </div>
          </div>

          <div className="mt-5">
            <FieldLabel required>학습 기간 설정</FieldLabel>
            <div className="flex flex-wrap gap-2">
              {PRESET_WEEKS.map((w) => (
                <button
                  key={w}
                  onClick={() => {
                    setWeeksPreset(w);
                    setWeekError(null);
                  }}
                  className={chip(weeksPreset === w)}
                >
                  {w}주{w === 12 ? " (권장)" : ""}
                </button>
              ))}
              <button onClick={() => setWeeksPreset("custom")} className={chip(weeksPreset === "custom")}>
                직접 입력
              </button>
            </div>
            {weeksPreset === "custom" && (
              <div className="mt-2">
                <input
                  value={customWeeks}
                  inputMode="numeric"
                  onChange={(e) => {
                    setCustomWeeks(e.target.value.replace(/[^0-9]/g, "").slice(0, 2));
                    setWeekError(null);
                  }}
                  placeholder="주 단위 숫자 (1~52)"
                  className="w-40 rounded-xl border border-line bg-surface2 px-3 py-2.5 text-sm outline-none focus:border-brand"
                />
                {weekError && <p className="mt-1 text-xs text-danger">{weekError}</p>}
              </div>
            )}
            <p className="mt-2 text-xs text-muted">
              📅 오늘부터 {resolvedWeeks || "-"}주 후까지 · 강의 분량이 자동 조정됩니다
            </p>
          </div>

          <div className="mt-5">
            <FieldLabel required>올해 조직 목표 / OKR</FieldLabel>
            <textarea
              value={okr}
              onChange={(e) => setOkr(e.target.value)}
              rows={3}
              placeholder="올해 조직 목표를 작성해주세요 (예: 전 직원 AI 실무 역량 강화 및 DX 전환 가속화 — 핀테크 신규 서비스 3종 런칭)"
              className="w-full resize-none rounded-xl border border-line bg-surface2 px-3.5 py-3 text-sm outline-none focus:border-brand"
            />
            <p className="mt-1 text-xs text-muted">AI가 조직 맥락을 파악해 커리큘럼에 반영합니다.</p>
          </div>

          {/* 선택 자료 (데모: 파일명만 표시) */}
          <div className="mt-5 space-y-2">
            <p className="text-xs font-medium text-sub">자료 업로드 (선택)</p>
            <OptionalFile label="회사 소개 자료" hint="사업 도메인·비전·주요 서비스" />
            <OptionalFile label="온보딩 가이드" hint="조직 문화·업무 방식·기대 역량" />
            <OptionalFile label="직무기술서 / 역량 정의표" hint="직무별 필요 스킬 갭 분석" />
          </div>
        </Card>
      </main>

      <BottomBar>
        <NextButton onClick={submit} disabled={!valid}>
          저장하기
        </NextButton>
      </BottomBar>
    </>
  );
}

function Select({
  value,
  onChange,
  placeholder,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  options: string[];
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`w-full rounded-xl border border-line bg-surface2 px-3.5 py-3 text-sm outline-none focus:border-brand ${
        value ? "text-ink" : "text-muted"
      }`}
    >
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o} value={o} className="text-ink">
          {o}
        </option>
      ))}
    </select>
  );
}

function OptionalFile({ label, hint }: { label: string; hint: string }) {
  const [name, setName] = useState<string | null>(null);
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-line bg-surface2 px-3.5 py-3 transition hover:border-brand/60">
      <FileIcon className="h-5 w-5 text-muted" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm text-ink">{name ?? label}</p>
        <p className="truncate text-xs text-muted">{name ? "업로드됨" : hint}</p>
      </div>
      <UploadIcon className="h-4 w-4 text-muted" />
      <input
        type="file"
        accept=".pdf,.docx,.txt"
        className="hidden"
        onChange={(e) => setName(e.target.files?.[0]?.name ?? null)}
      />
    </label>
  );
}

function chip(active: boolean): string {
  return [
    "rounded-xl border px-4 py-2.5 text-sm font-medium transition",
    active
      ? "border-brand bg-brandSoft text-brand"
      : "border-line bg-surface2 text-sub hover:text-ink",
  ].join(" ");
}
