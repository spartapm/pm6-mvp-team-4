import type { CareerLevel, JobRole } from "./types";
import { getSelfStatements } from "./dataset";

// 사전 진단 문항
// - 자가진단(self): 직무 + 연차별 데이터셋 강좌의 학습 목표(class_goal)에서 동적으로 생성 (5점 척도)
// - 학습목표(goal): 직무별 5문항 (5점 척도)
// - 학습성향(style): 공통 3문항 (단일 선택형 카드)

export interface StyleQuestion {
  q: string;
  options: string[];
}

export interface QuestionSet {
  self: string[]; // 직무·연차별 (데이터셋 기반)
  goal: string[]; // 5
  style: StyleQuestion[]; // 3
}

const COMMON_STYLE: StyleQuestion[] = [
  {
    q: "새로운 내용을 배울 때 어떤 방식이 가장 효과적인가요?",
    options: ["실습·프로젝트 중심", "영상 강의 + 개념 정리", "사례 분석 후 적용"],
  },
  {
    q: "일주일에 학습에 쓸 수 있는 시간은 어느 정도인가요?",
    options: ["3시간 미만", "3~6시간", "6시간 이상"],
  },
  {
    q: "선호하는 콘텐츠 난이도는 어느 쪽에 가깝나요?",
    options: ["기초부터 차근차근", "핵심만 빠르게", "심화·도전적인 내용"],
  },
];

const GOAL: Record<JobRole, string[]> = {
  pm: [
    "6개월 안에 데이터를 스스로 해석해 기획 근거로 활용할 수 있게 되고 싶다",
    "제품 전략과 로드맵을 주도적으로 수립하고 싶다",
    "사용자 리서치를 체계적으로 수행하고 싶다",
    "지표 기반의 그로스 전략을 설계하고 싶다",
    "업종 도메인 전문성을 깊게 갖추고 싶다",
  ],
  dev: [
    "혼자 서비스를 설계하고 배포까지 할 수 있는 개발자가 되고 싶다",
    "대규모 트래픽을 다루는 아키텍처를 이해하고 싶다",
    "코드 품질과 테스트 문화를 주도하고 싶다",
    "프론트와 백엔드를 아우르는 풀스택 역량을 갖추고 싶다",
    "업종 도메인에 특화된 기술 전문성을 키우고 싶다",
  ],
  design: [
    "데이터 기반으로 디자인 의사결정을 내릴 수 있는 디자이너가 되고 싶다",
    "확장 가능한 디자인 시스템을 구축하고 싶다",
    "UX 리서치를 체계적으로 수행하고 싶다",
    "인터랙션·모션까지 완성도 있게 다루고 싶다",
    "업종 도메인에 특화된 UX 전문성을 갖추고 싶다",
  ],
};

// 직무 + 연차에 맞춘 문항 세트 (자가진단은 데이터셋에서 생성)
export function getQuestions(job: JobRole, career: CareerLevel): QuestionSet {
  return {
    self: getSelfStatements(job, career),
    goal: GOAL[job],
    style: COMMON_STYLE,
  };
}
