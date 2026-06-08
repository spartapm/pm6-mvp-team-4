import type {
  CurriculumItem,
  Diagnostic,
  EmployeeInfo,
  Lecture,
  SkillAnalysis,
} from "./types";

// 자가진단 점수 기반 규칙 매칭 (AI 실패 시 폴백 + AI 결과 보정용)
// - 점수 낮은 영역(부족) → 앞 강의에 우선 배치
// - 점수 높은 영역(강점) → 심화(뒤) 배치
// - 업종/직무 기반 강의 1개를 "몰랐던 스킬"로 표시

export function buildFallback(
  employee: EmployeeInfo,
  diagnostic: Diagnostic,
  lectures: Lecture[],
  durationWeeks: number
): { analysis: SkillAnalysis; curriculum: CurriculumItem[] } {
  const self = diagnostic.selfScores;
  // 강점/약점 인덱스
  const indexed = self.map((s, i) => ({ s, i }));
  const strongIdx = indexed.filter((x) => x.s >= 4).map((x) => x.i);
  const weakIdx = indexed.filter((x) => x.s <= 3).map((x) => x.i);

  // 약점 우선 정렬된 강의: level intro/basic 먼저
  const order: Record<string, number> = { intro: 0, basic: 1, inter: 2, advanced: 3 };
  const sorted = [...lectures].sort((a, b) => order[a.level] - order[b.level]);

  const picked = sorted.slice(0, 3);
  // 마지막 강의를 "몰랐던 스킬"로 (도메인/심화)
  const curriculum: CurriculumItem[] = [];
  let week = 1;
  picked.forEach((lec, i) => {
    const span = Math.max(1, Math.round((durationWeeks / picked.length)));
    const weekFrom = week;
    const weekTo = i === picked.length - 1 ? durationWeeks : Math.min(durationWeeks, week + span - 1);
    week = weekTo + 1;
    curriculum.push({
      title: lec.title,
      category: lec.category,
      level: lec.level,
      hours: lec.hours,
      weekFrom,
      weekTo,
      summary: lec.summary,
      special: i === picked.length - 1,
    });
  });

  const skillNames = lectures.map((l) => l.category);
  const analysis: SkillAnalysis = {
    strengths: strongIdx.slice(0, 3).map((i) => skillFromIndex(employee.jobRole, i)),
    weaknesses: weakIdx.slice(0, 3).map((i) => skillFromIndex(employee.jobRole, i)),
    hidden: [domainSkill(employee.jobRole)],
    order: picked.map((p) => p.category),
  };
  // 빈 배열 방어
  if (analysis.strengths.length === 0) analysis.strengths = [skillFromIndex(employee.jobRole, 1)];
  if (analysis.weaknesses.length === 0) analysis.weaknesses = [skillFromIndex(employee.jobRole, 0)];
  void skillNames;

  return { analysis, curriculum };
}

function skillFromIndex(role: EmployeeInfo["jobRole"], i: number): string {
  const map: Record<EmployeeInfo["jobRole"], string[]> = {
    pm: [
      "데이터 기반 의사결정",
      "요구사항 정의·PRD",
      "스프린트 운영",
      "가설 검증",
      "일정·리스크 관리",
      "실험 설계(A/B)",
      "도메인 이해",
    ],
    dev: [
      "기능 설계·구현",
      "API·DB 설계",
      "협업 워크플로우",
      "프론트엔드 구현",
      "테스트·디버깅",
      "배포·CI/CD",
      "도메인 보안",
    ],
    design: [
      "UX 리서치",
      "UI 제작(Figma)",
      "디자인 시스템",
      "정보 구조 설계",
      "데이터 기반 결정",
      "프로토타이핑",
      "도메인 UX",
    ],
  };
  return map[role][i] ?? "핵심 역량";
}

function domainSkill(role: EmployeeInfo["jobRole"]): string {
  const map: Record<EmployeeInfo["jobRole"], string> = {
    pm: "핀테크 규제 리터러시",
    dev: "금융 보안·정합성",
    design: "금융 신뢰 UX",
  };
  return map[role];
}
