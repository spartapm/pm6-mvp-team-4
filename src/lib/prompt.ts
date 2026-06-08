import { CAREER_LABEL, JOB_LABEL } from "./types";
import type {
  CompanyInfo,
  Diagnostic,
  EmployeeInfo,
  Lecture,
} from "./types";
import { QUESTIONS } from "./questions";

export const SYSTEM_PROMPT = `너는 B2B 사내교육 커리큘럼 설계 전문가다.
입력값과 자가진단 응답을 바탕으로 맞춤형 학습 커리큘럼을 설계한다.
반드시 JSON 객체만 출력한다. 설명 문장이나 코드블록 표시는 출력하지 않는다.`;

export function buildPrompt(input: {
  company: CompanyInfo;
  employee: EmployeeInfo;
  diagnostic: Diagnostic;
  lectures: Lecture[];
}): string {
  const { company, employee, diagnostic, lectures } = input;
  const qs = QUESTIONS[employee.jobRole];

  const selfLines = diagnostic.selfScores
    .map((s, i) => `  Q${i + 1} (${qs.self[i]}): ${s}점`)
    .join("\n");
  const goalLines = diagnostic.goalScores
    .map((s, i) => `  G${i + 1} (${qs.goal[i]}): ${s}점`)
    .join("\n");
  const styleLines = diagnostic.styleChoices
    .map((c, i) => `  S${i + 1} (${qs.style[i].q}): ${qs.style[i].options[c] ?? "-"}`)
    .join("\n");

  const catalog = lectures
    .map(
      (l) =>
        `  - "${l.title}" | 분류:${l.category} | 난이도:${l.level} | ${l.hours}시간 | 키워드:${l.keywords.join(",")}`
    )
    .join("\n");

  return `## 입력값
- 업종: ${company.industry}
- 기업 규모: ${company.companySize}
- 학습 기간: ${company.durationWeeks}주
- 조직 목표(OKR): ${company.okrSummary || "(미입력)"}
- 직무: ${JOB_LABEL[employee.jobRole]}
- 연차: ${CAREER_LABEL[employee.careerLevel]}
- 수강 후 목표: ${employee.goal}
- 학습 포커스: ${employee.focus}

## 자가진단 (1~5점)
${selfLines}

## 학습목표 응답 (1~5점)
${goalLines}

## 학습성향
${styleLines}

## 사용 가능한 강의 카탈로그 (이 안에서 3개를 선택)
${catalog}

## 작업
1) 스킬 분석: 자가진단 4점 이상=강점, 3점 이하=부족, 업종·직무 기반으로 "미처 몰랐던 필수 스킬" 1~2개 제안.
2) 위 카탈로그에서 정확히 3개의 강의를 선택해 학습 순서대로 배치한다.
   - 부족 역량 관련 강의를 1~2번에 우선 배치
   - 강점/심화 또는 도메인 강의를 3번에 배치하고 special=true 로 표시
   - 각 강의에 ${company.durationWeeks}주 안에서 weekFrom~weekTo 를 겹치지 않게 배분

## 출력(JSON 스키마, 키 이름 정확히)
{
  "analysis": {
    "strengths": ["역량명", ...],
    "weaknesses": ["역량명", ...],
    "hidden": ["역량명", ...],
    "order": ["1번 강의 분류", "2번", "3번"]
  },
  "curriculum": [
    {
      "title": "카탈로그의 강의명과 정확히 일치",
      "category": "분류",
      "level": "intro|basic|inter|advanced",
      "hours": 숫자,
      "weekFrom": 숫자,
      "weekTo": 숫자,
      "summary": "한 줄 수강 효과",
      "special": false
    }
  ]
}`;
}
