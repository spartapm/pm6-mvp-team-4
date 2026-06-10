import type { CareerLevel, JobRole } from "./types";
import { QUESTION_BANK } from "./questionBank";

// 사전 진단 문항
// - team-4-data-set.csv 기반 직무·연차별 질문 뱅크
// - 자가진단(self): 5점 척도
// - 학습목표(goal): 단일 선택(보기 선택)
// - 학습성향(style): 단일 선택(보기 선택)

export interface StyleQuestion {
  q: string;
  options: string[];
}

export interface QuestionSet {
  self: string[]; // 직무·연차별
  goal: StyleQuestion[]; // 5
  style: StyleQuestion[]; // 3
}

// 직무 + 연차에 맞춘 문항 세트 (자가진단은 데이터셋에서 생성)
export function getQuestions(job: JobRole, career: CareerLevel): QuestionSet {
  const byJob = QUESTION_BANK[job as keyof typeof QUESTION_BANK];
  const byCareer = byJob?.[career as keyof typeof byJob];
  if (byCareer) return byCareer;
  // 일부 기기에서 오래된 localStorage 값으로 job/career 가 깨져도 위저드가 죽지 않게 기본값으로 복구
  console.warn("[questions] invalid job/career, fallback to dev-under1", {
    job,
    career,
  });
  return QUESTION_BANK.dev.under1;
}
