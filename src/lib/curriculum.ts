import type {
  CurriculumItem,
  Diagnostic,
  EmployeeInfo,
  Lecture,
  SkillAnalysis,
} from "./types";

// 자가진단 점수 기반 규칙 매칭 (AI 실패/키없음 시 폴백).
// 자가진단 문항은 카탈로그(데이터셋) 강좌의 학습목표와 동일 순서이므로
// selfScores[i] ↔ lectures[i] 가 1:1로 대응한다.
// - 점수 낮은 강좌(부족) → 1~2번에 우선 배치
// - 점수 높은 강좌(강점) → 3번 심화(special)에 배치

export function buildFallback(
  _employee: EmployeeInfo,
  diagnostic: Diagnostic,
  lectures: Lecture[],
  durationWeeks: number
): { analysis: SkillAnalysis; curriculum: CurriculumItem[] } {
  void _employee;
  const scored = lectures.map((l, i) => ({
    l,
    score: diagnostic.selfScores[i] ?? 3,
  }));

  const asc = [...scored].sort((a, b) => a.score - b.score); // 약점 먼저
  const desc = [...scored].sort((a, b) => b.score - a.score); // 강점 먼저

  const picked: Lecture[] = [];
  const push = (lec?: Lecture) => {
    if (lec && !picked.includes(lec)) picked.push(lec);
  };
  // 1~2번: 가장 약한 2개
  asc.slice(0, 2).forEach((x) => push(x.l));
  // 3번: 가장 강한 강좌 (심화)
  push(desc.find((x) => !picked.includes(x.l))?.l);
  // 부족분 채우기
  for (const x of scored) {
    if (picked.length >= 3) break;
    push(x.l);
  }
  const finalPicks = picked.slice(0, 3);

  const span = Math.max(1, Math.round(durationWeeks / Math.max(finalPicks.length, 1)));
  const curriculum: CurriculumItem[] = finalPicks.map((lec, i) => ({
    title: lec.title,
    category: lec.category,
    level: lec.level,
    hours: lec.hours,
    weekFrom: i * span + 1,
    weekTo: i === finalPicks.length - 1 ? durationWeeks : Math.min(durationWeeks, (i + 1) * span),
    summary: lec.summary,
    special: i === finalPicks.length - 1,
  }));

  const strengths = scored.filter((x) => x.score >= 4).map((x) => x.l.title).slice(0, 3);
  const weaknesses = scored.filter((x) => x.score <= 3).map((x) => x.l.title).slice(0, 3);
  const hiddenLec = desc.find((x) => !finalPicks.slice(0, 2).includes(x.l))?.l ?? finalPicks[finalPicks.length - 1];

  const analysis: SkillAnalysis = {
    strengths: strengths.length ? strengths : [finalPicks[0]?.title ?? "핵심 역량"],
    weaknesses: weaknesses.length ? weaknesses : [finalPicks[0]?.title ?? "핵심 역량"],
    hidden: hiddenLec ? [hiddenLec.title] : [],
    order: curriculum.map((c) => c.category),
  };

  return { analysis, curriculum };
}
