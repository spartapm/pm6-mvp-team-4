import type { Lecture } from "./types";

// Supabase 미설정(또는 시드 전)일 때 사용하는 로컬 강의 카탈로그.
// supabase/seed_content.sql 과 동일한 데이터셋.
export const LOCAL_LECTURES: Lecture[] = [
  // PM/PO
  { id: "pm-1", jobRole: "pm", title: "PM이 알아야 할 데이터 분석 기초", category: "데이터분석", level: "intro", hours: 6, keywords: ["지표 정의", "SQL 기초", "대시보드"], summary: "기획 업무에서 데이터를 근거로 의사결정하는 습관을 익힐 수 있습니다" },
  { id: "pm-2", jobRole: "pm", title: "처음 만나는 기획자의 PM 실무", category: "기획·PM", level: "intro", hours: 10, keywords: ["PRD 작성", "스프린트", "백로그 관리"], summary: "실제 업무에 바로 적용할 수 있는 PM 프로세스를 습득합니다" },
  { id: "pm-3", jobRole: "pm", title: "데이터 기반 의사결정과 A/B 테스트", category: "데이터분석", level: "basic", hours: 8, keywords: ["A/B 테스트", "가설 검증", "퍼널 분석"], summary: "실험 설계로 제품 의사결정의 근거를 만드는 법을 배웁니다" },
  { id: "pm-4", jobRole: "pm", title: "핀테크 서비스 기획 및 UX 전략", category: "핀테크·도메인", level: "basic", hours: 12, keywords: ["핀테크 규제", "금융 UX", "서비스 기획"], summary: "핀테크 업종의 서비스 특성을 이해하고 현업 기획안 작성에 직결됩니다" },
  { id: "pm-5", jobRole: "pm", title: "프로젝트 일정·리스크 관리 실전", category: "기획·PM", level: "inter", hours: 9, keywords: ["일정 관리", "리스크", "이해관계자"], summary: "일정과 리스크를 주도적으로 관리하는 역량을 키웁니다" },
  { id: "pm-6", jobRole: "pm", title: "지표로 말하는 프로덕트 그로스", category: "데이터분석", level: "inter", hours: 11, keywords: ["그로스", "리텐션", "노스스타 지표"], summary: "성장 지표를 설계하고 그로스 전략을 수립합니다" },
  // 개발자
  { id: "dev-1", jobRole: "dev", title: "실무로 배우는 프론트엔드 기초", category: "프론트엔드", level: "intro", hours: 8, keywords: ["HTML/CSS", "JavaScript", "React 입문"], summary: "화면을 직접 만들며 프론트엔드 기본기를 다집니다" },
  { id: "dev-2", jobRole: "dev", title: "API 설계와 백엔드 기초", category: "백엔드", level: "intro", hours: 10, keywords: ["REST", "데이터베이스", "인증"], summary: "서버와 API의 동작 원리를 이해하고 직접 설계합니다" },
  { id: "dev-3", jobRole: "dev", title: "실전 Git & 협업 워크플로우", category: "협업", level: "basic", hours: 5, keywords: ["Git", "브랜치 전략", "코드리뷰"], summary: "팀 단위 협업에 필요한 버전관리 흐름을 익힙니다" },
  { id: "dev-4", jobRole: "dev", title: "핀테크 백엔드와 보안 기초", category: "핀테크·도메인", level: "basic", hours: 12, keywords: ["결제", "보안", "트랜잭션"], summary: "금융 도메인에서 요구되는 보안·정합성 개념을 배웁니다" },
  { id: "dev-5", jobRole: "dev", title: "클라우드 배포와 CI/CD", category: "인프라", level: "inter", hours: 9, keywords: ["Docker", "CI/CD", "클라우드"], summary: "혼자서도 서비스를 배포·운영할 수 있는 역량을 키웁니다" },
  { id: "dev-6", jobRole: "dev", title: "대규모 트래픽을 위한 시스템 설계", category: "아키텍처", level: "advanced", hours: 14, keywords: ["캐싱", "확장성", "분산 시스템"], summary: "확장 가능한 아키텍처 설계 관점을 습득합니다" },
  // 디자이너
  { id: "ds-1", jobRole: "design", title: "UX 리서치와 사용자 인터뷰", category: "UX리서치", level: "intro", hours: 7, keywords: ["사용자 인터뷰", "페르소나", "저니맵"], summary: "사용자를 이해하고 인사이트를 도출하는 법을 배웁니다" },
  { id: "ds-2", jobRole: "design", title: "Figma로 시작하는 UI 디자인", category: "UI디자인", level: "intro", hours: 9, keywords: ["Figma", "컴포넌트", "오토레이아웃"], summary: "실무 UI 제작 도구를 능숙하게 다룰 수 있게 됩니다" },
  { id: "ds-3", jobRole: "design", title: "디자인 시스템 구축 실무", category: "UI디자인", level: "basic", hours: 11, keywords: ["디자인 토큰", "컴포넌트 라이브러리", "일관성"], summary: "확장 가능한 디자인 시스템을 만드는 법을 배웁니다" },
  { id: "ds-4", jobRole: "design", title: "데이터 기반 디자인 의사결정", category: "UX리서치", level: "basic", hours: 8, keywords: ["지표", "사용성 테스트", "데이터 해석"], summary: "데이터를 근거로 디자인 의사결정을 내리는 습관을 익힙니다" },
  { id: "ds-5", jobRole: "design", title: "핀테크 금융 서비스 UX 디자인", category: "핀테크·도메인", level: "inter", hours: 12, keywords: ["금융 UX", "신뢰 디자인", "정보구조"], summary: "금융 서비스의 신뢰감 있는 UX를 설계합니다" },
  { id: "ds-6", jobRole: "design", title: "인터랙션과 프로토타이핑 심화", category: "UI디자인", level: "inter", hours: 10, keywords: ["마이크로인터랙션", "프로토타입", "모션"], summary: "동적인 인터랙션으로 완성도 높은 경험을 만듭니다" },
];
