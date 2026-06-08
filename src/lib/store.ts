"use client";

import { hasSupabase, supabase } from "./supabase";
import type {
  CompanyInfo,
  CurriculumItem,
  Diagnostic,
  EmployeeInfo,
  Lecture,
  RunState,
  SkillAnalysis,
} from "./types";

// 인증이 없으므로 run id 를 localStorage 로 보관한다.
const RUN_KEY = "sproutsquad.run";

export function loadLocalRun(): RunState | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(RUN_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as RunState;
  } catch {
    return null;
  }
}

export function saveLocalRun(state: RunState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(RUN_KEY, JSON.stringify(state));
}

export function clearLocalRun() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(RUN_KEY);
}

// =========================================================
// Supabase 동기화 (best-effort: 실패해도 로컬로 진행)
// =========================================================
function toRow(state: RunState) {
  return {
    industry: state.company?.industry ?? null,
    company_size: state.company?.companySize ?? null,
    duration_weeks: state.company?.durationWeeks ?? null,
    okr_summary: state.company?.okrSummary ?? null,
    job_role: state.employee?.jobRole ?? null,
    career_level: state.employee?.careerLevel ?? null,
    goal: state.employee?.goal ?? null,
    focus: state.employee?.focus ?? null,
    employee_name: state.employee?.name ?? "학습자",
    self_scores: state.diagnostic?.selfScores ?? null,
    goal_scores: state.diagnostic?.goalScores ?? null,
    style_choices: state.diagnostic?.styleChoices ?? null,
    analysis: state.analysis ?? null,
    curriculum: state.curriculum ?? null,
    completed: state.completed ?? [],
    updated_at: new Date().toISOString(),
  };
}

// run 생성 또는 업데이트 → run id 반환
export async function syncRun(state: RunState): Promise<string | null> {
  if (!hasSupabase) return state.id;
  try {
    if (state.id) {
      const { error } = await supabase.from("runs").update(toRow(state)).eq("id", state.id);
      if (error) throw error;
      return state.id;
    }
    const { data, error } = await supabase
      .from("runs")
      .insert(toRow(state))
      .select("id")
      .single();
    if (error || !data) throw error ?? new Error("insert run failed");
    return data.id as string;
  } catch (e) {
    console.warn("[runs] sync 실패, 로컬로만 진행합니다.", e);
    return state.id;
  }
}

// =========================================================
// 강의 카탈로그
// =========================================================
type LectureRow = {
  id: string;
  job_role: string;
  title: string;
  category: string;
  level: string;
  hours: number;
  keywords: string[] | null;
  summary: string | null;
};

const mapLecture = (r: LectureRow): Lecture => ({
  id: r.id,
  jobRole: r.job_role as Lecture["jobRole"],
  title: r.title,
  category: r.category,
  level: r.level as Lecture["level"],
  hours: r.hours,
  keywords: r.keywords ?? [],
  summary: r.summary ?? "",
});

export async function getLectures(jobRole: string): Promise<Lecture[]> {
  if (!hasSupabase) return [];
  const { data, error } = await supabase
    .from("lectures")
    .select("*")
    .eq("job_role", jobRole);
  if (error || !data) return [];
  return (data as LectureRow[]).map(mapLecture);
}

// =========================================================
// 빈 RunState
// =========================================================
export function emptyRun(): RunState {
  return {
    id: null,
    company: null,
    employee: null,
    diagnostic: null,
    analysis: null,
    curriculum: null,
    completed: [],
  };
}

export type { CompanyInfo, EmployeeInfo, Diagnostic, SkillAnalysis, CurriculumItem };
