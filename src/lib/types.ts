// ---------- 도메인 타입 ----------

export type JobRole = "pm" | "dev" | "design";
// 데이터셋 career_range 와 1:1 매핑 (UNDER_1_YEAR / YEARS_1_TO_3 / YEARS_3_TO_5 / OVER_5_YEARS)
export type CareerLevel = "under1" | "y1to3" | "y3to5" | "over5";
export type Focus = "hard" | "balanced" | "soft";
export type Level = "intro" | "basic" | "inter" | "advanced";

// SCR-001 기업 정보
export interface CompanyInfo {
  industry: string;
  companySize: string;
  durationWeeks: number;
  okrSummary: string;
}

// SCR-002 직원 정보
export interface EmployeeInfo {
  jobRole: JobRole;
  careerLevel: CareerLevel;
  goal: string;
  focus: Focus;
  name: string;
}

// SCR-003 사전 진단 응답
export interface Diagnostic {
  selfScores: number[]; // 자가진단: 직무·연차별 데이터셋 강좌 수만큼 (1~5)
  goalScores: number[]; // 학습목표 선택 인덱스
  styleChoices: number[]; // 3문항 (선택 인덱스)
}

// AI 스킬 분석 (SCR-005 상단 카드)
export interface SkillAnalysis {
  strengths: string[]; // ✅ 잘하고 있는 것
  weaknesses: string[]; // ⚠️ 알지만 부족
  hidden: string[]; // 💡 미처 몰랐던 필수 스킬
  order: string[]; // 🚀 추천 학습 순서 (태그)
}

// 커리큘럼 강의 항목
export interface CurriculumItem {
  title: string;
  category: string;
  level: Level;
  hours: number;
  weekFrom: number;
  weekTo: number;
  summary: string;
  special: boolean; // 💡 몰랐던 스킬 강의 여부
}

export interface Lecture {
  id: string;
  jobRole: JobRole;
  title: string;
  category: string;
  level: Level;
  hours: number;
  keywords: string[];
  summary: string;
}

// 전체 학습 여정 상태 (위저드 Context + Supabase runs)
export interface RunState {
  id: string | null;
  company: CompanyInfo | null;
  employee: EmployeeInfo | null;
  diagnostic: Diagnostic | null;
  analysis: SkillAnalysis | null;
  curriculum: CurriculumItem[] | null;
  completed: number[]; // 완료된 강의 index
}

// ---------- 라벨/상수 ----------

export const JOB_LABEL: Record<JobRole, string> = {
  pm: "PM/PO",
  dev: "개발자",
  design: "디자이너",
};

export const JOB_SUB: Record<JobRole, string> = {
  pm: "프로덕트 기획·전략",
  dev: "프론트·백엔드·풀스택",
  design: "UX·UI·프로덕트 디자인",
};

export const CAREER_LABEL: Record<CareerLevel, string> = {
  under1: "1년 미만",
  y1to3: "1~3년",
  y3to5: "3~5년",
  over5: "5년 이상",
};

export const FOCUS_LABEL: Record<Focus, string> = {
  hard: "하드 스킬 집중",
  balanced: "균형있게",
  soft: "소프트 스킬 집중",
};

export const LEVEL_LABEL: Record<Level, string> = {
  intro: "입문",
  basic: "초급",
  inter: "중급",
  advanced: "고급",
};

export const INDUSTRIES = [
  "금융·핀테크",
  "IT·소프트웨어",
  "이커머스",
  "제조",
  "헬스케어",
  "교육",
  "미디어·콘텐츠",
];

export const COMPANY_SIZES = ["50인 이하", "51~300인", "301~1000인", "1000인 이상"];

export const SCORE_LABELS = [
  "전혀 아니다",
  "아닌 편이다",
  "보통이다",
  "그런 편이다",
  "매우 그렇다",
];

// 6단계 스텝
export const STEPS = [
  { key: "company", label: "기업 정보", path: "/company" },
  { key: "employee", label: "직원 정보", path: "/employee" },
  { key: "diagnostic", label: "사전 진단", path: "/diagnostic" },
  { key: "generate", label: "AI 생성", path: "/generate" },
  { key: "curriculum", label: "커리큘럼", path: "/curriculum" },
  { key: "classroom", label: "강의실", path: "/classroom" },
] as const;
