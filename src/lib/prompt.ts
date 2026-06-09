import { CAREER_LABEL, JOB_LABEL } from "./types";
import type { CompanyInfo, Diagnostic, EmployeeInfo, Lecture } from "./types";
import { getQuestions } from "./questions";

export const SYSTEM_PROMPT = `너는 B2B 사내교육 커리큘럼 설계 전문가다.
입력값과 자가진단 응답을 바탕으로 맞춤형 학습 커리큘럼을 설계한다.
강의는 반드시 제공된 강의 카탈로그(데이터셋) 안에서만 선택한다. 카탈로그에 없는 강의명은 절대 만들지 않는다.
반드시 JSON 객체만 출력한다. 설명 문장이나 코드블록 표시는 출력하지 않는다.`;

export function buildPrompt(input: {
  company: CompanyInfo;
  employee: EmployeeInfo;
  diagnostic: Diagnostic;
  lectures: Lecture[];
}): string {
  const { company, employee, diagnostic, lectures } = input;
  const qs = getQuestions(employee.jobRole, employee.careerLevel);

  // 자가진단 문항(=데이터셋 강좌 학습목표)과 점수는 동일 순서로 매핑된다.
  const selfLines = qs.self
    .map((q, i) => `- Q${i + 1}: ${q} → ${diagnostic.selfScores[i] ?? 0}점`)
    .join("\n");
  const goalLines = qs.goal
    .map((q, i) => `- ${q.q} → ${q.options[diagnostic.goalScores[i]] ?? "-"}`)
    .join("\n");
  const styleLines = qs.style
    .map((s, i) => `- ${s.q} → ${s.options[diagnostic.styleChoices[i]] ?? "-"}`)
    .join("\n");

  const catalog = lectures
    .map(
      (l, i) =>
        `${i + 1}. "${l.title}" | 키워드: ${l.keywords.join(", ")} | 예상 학습 ${l.hours}시간`
    )
    .join("\n");

  return `너는 B2B 사내교육 커리큘럼 설계 전문가다.
아래 입력값과 자가진단 응답을 바탕으로 맞춤형 학습 커리큘럼을 생성하라.

## 입력값
- 업종: ${company.industry}
- 직무: ${JOB_LABEL[employee.jobRole]}
- 연차: ${CAREER_LABEL[employee.careerLevel]}
- 조직 목표(OKR): ${company.okrSummary || "(미입력)"}
- 학습 기간: ${company.durationWeeks}주
- 수강 후 목표: ${employee.goal}

## 자가진단 응답 (SELF_ASSESSMENT, 5점 척도)
${selfLines}

## 학습목표 응답 (LEARNING_GOAL, 객관식)
${goalLines}

## 학습성향 응답 (LEARNING_STYLE)
${styleLines}

## 강의 카탈로그 (이 안에서만 정확히 3개 선택)
${catalog}

## 조건
- 자가진단 3점 이하(부족) 역량에 해당하는 강의를 1~2번에 우선 배치할 것
- 자가진단 4점 이상(강점) 역량의 심화 강의를 3번에 배치하고 special=true 로 표시할 것
- 학습목표(LEARNING_GOAL) 응답을 커리큘럼 방향에 반영할 것
- 학습성향(주간 학습 시간·선호 난이도)에 맞게 강의를 선택할 것
- 업종(${company.industry})과 조직 목표(OKR)에서 강조된 역량을 우선 반영할 것
- "미처 몰랐던 필수 스킬"은 카탈로그 안에서 사용자가 미처 고려하지 못한 강의로 도출해 3번 강의에 반영할 것
- 스킬 분석의 추천 학습 순서와 커리큘럼 강의 순서가 일치할 것
- 각 강의에 ${company.durationWeeks}주 안에서 weekFrom~weekTo 를 겹치지 않게 배분할 것
- title 은 위 카탈로그의 강좌명과 글자까지 정확히 일치해야 하며, 카탈로그에 없는 강의는 절대 생성하지 말 것

## 출력 (JSON 스키마, 키 이름 정확히)
{
  "analysis": {
    "strengths": ["잘하고 있는 역량 2~3개"],
    "weaknesses": ["알지만 부족한 역량 2~3개"],
    "hidden": ["미처 몰랐던 필수 스킬 1~2개"],
    "order": ["1번 강의 대표 키워드", "2번", "3번"]
  },
  "curriculum": [
    {
      "title": "카탈로그의 강좌명과 정확히 일치",
      "category": "대표 키워드",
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
