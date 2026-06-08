import type { CareerLevel, JobRole, Lecture, Level } from "./types";

// 자동 생성: 커리큘럼_데이터셋_4조 (커리큘럼 리스트.csv) 기반 단일 소스.
// 사전 질문(자가진단)과 커리큘럼 후보 강좌가 모두 이 데이터셋에서 나온다.
export interface DatasetClass {
  classId: string;
  jobRole: JobRole;
  careerLevel: CareerLevel;
  durationWeeks: number;
  className: string;
  classGoal: string;
  keywords: string[];
  hours: number;
}

export const DATASET: DatasetClass[] = [
  { classId: "P0001", jobRole: "pm", careerLevel: "under1", durationWeeks: 12, className: "사용자 이해와 리서치 기초", classGoal: "사용자 인터뷰와 설문 설계를 통해 실제 문제를 발견할 수 있다", keywords: ["사용자 인터뷰", "설문 설계", "페르소나 작성"], hours: 4 },
  { classId: "P0002", jobRole: "pm", careerLevel: "under1", durationWeeks: 12, className: "PRD 작성과 기능 우선순위", classGoal: "제품 요구사항 문서를 작성하고 기능 우선순위를 논리적으로 정할 수 있다", keywords: ["PRD 작성법", "기능 우선순위", "MoSCoW 프레임워크"], hours: 5 },
  { classId: "P0003", jobRole: "pm", careerLevel: "under1", durationWeeks: 12, className: "협업과 이해관계자 커뮤니케이션", classGoal: "개발·디자인팀과 협업하고 이해관계자에게 기획안을 설득력 있게 전달할 수 있다", keywords: ["애자일 스크럼", "이해관계자 관리", "스프린트 운영"], hours: 4 },
  { classId: "P0013", jobRole: "pm", careerLevel: "under1", durationWeeks: 12, className: "데이터 분석 기초와 지표 읽기", classGoal: "제품 대시보드를 읽고 핵심 지표를 파악해 팀에 공유할 수 있다", keywords: ["데이터 대시보드", "핵심 지표", "DAU MAU"], hours: 3 },
  { classId: "P0014", jobRole: "pm", careerLevel: "under1", durationWeeks: 12, className: "경쟁사 분석과 시장 조사", classGoal: "경쟁사 제품을 비교 분석하고 시장 기회를 리포트로 정리할 수 있다", keywords: ["경쟁사 분석", "시장 조사", "벤치마킹"], hours: 4 },
  { classId: "P0015", jobRole: "pm", careerLevel: "under1", durationWeeks: 12, className: "MVP 기획과 프로토타이핑", classGoal: "MVP 범위를 정의하고 와이어프레임으로 아이디어를 시각화할 수 있다", keywords: ["MVP 정의", "와이어프레임", "프로토타이핑"], hours: 4 },
  { classId: "P0016", jobRole: "pm", careerLevel: "under1", durationWeeks: 12, className: "스프린트 플래닝과 백로그 관리", classGoal: "스프린트 목표를 설정하고 백로그를 우선순위에 맞게 관리할 수 있다", keywords: ["스프린트 플래닝", "백로그 관리", "애자일 의식"], hours: 3 },
  { classId: "P0017", jobRole: "pm", careerLevel: "under1", durationWeeks: 12, className: "사용자 피드백 수집과 분석", classGoal: "앱스토어 리뷰와 CS 데이터를 분석해 개선 포인트를 도출할 수 있다", keywords: ["사용자 피드백", "CS 분석", "개선 우선순위"], hours: 3 },
  { classId: "P0004", jobRole: "pm", careerLevel: "y1to3", durationWeeks: 12, className: "데이터 기반 의사결정", classGoal: "SQL과 BI 도구를 활용해 제품 지표를 분석하고 가설을 검증할 수 있다", keywords: ["SQL 기초", "데이터 분석", "A/B 테스트 설계"], hours: 5 },
  { classId: "P0005", jobRole: "pm", careerLevel: "y1to3", durationWeeks: 12, className: "제품 전략과 로드맵 수립", classGoal: "비즈니스 목표와 사용자 목표를 연결해 분기 로드맵을 독립적으로 수립할 수 있다", keywords: ["제품 로드맵", "OKR 설계", "비즈니스 목표 연결"], hours: 5 },
  { classId: "P0006", jobRole: "pm", careerLevel: "y1to3", durationWeeks: 12, className: "출시 후 관리와 GTM 실행", classGoal: "제품 출시 후 지표를 추적하고 후속 액션을 주도할 수 있다", keywords: ["Go-to-Market", "출시 후 지표 추적", "이해관계자 설득"], hours: 4 },
  { classId: "P0018", jobRole: "pm", careerLevel: "y1to3", durationWeeks: 12, className: "실험 설계와 A/B 테스트 운영", classGoal: "A/B 테스트를 직접 설계하고 결과를 통계적으로 해석할 수 있다", keywords: ["A/B 테스트 운영", "가설 검증", "통계적 유의성"], hours: 5 },
  { classId: "P0019", jobRole: "pm", careerLevel: "y1to3", durationWeeks: 12, className: "성장 지표와 퍼널 분석", classGoal: "퍼널 단계별 이탈률을 분석하고 전환율 개선 방향을 제안할 수 있다", keywords: ["퍼널 분석", "전환율 최적화", "성장 지표"], hours: 4 },
  { classId: "P0020", jobRole: "pm", careerLevel: "y1to3", durationWeeks: 12, className: "파트너십과 외부 협업 기획", classGoal: "외부 파트너와의 협업 기획서를 작성하고 기대 효과를 정량화할 수 있다", keywords: ["파트너십 기획", "B2B 협업", "제휴 전략"], hours: 4 },
  { classId: "P0021", jobRole: "pm", careerLevel: "y1to3", durationWeeks: 12, className: "고객 세그먼트와 개인화 전략", classGoal: "사용자 세그먼트를 정의하고 세그먼트별 맞춤 전략을 수립할 수 있다", keywords: ["고객 세그먼트", "개인화 전략", "타겟 마케팅"], hours: 4 },
  { classId: "P0022", jobRole: "pm", careerLevel: "y1to3", durationWeeks: 12, className: "제품 문서화와 지식 관리", classGoal: "제품 결정 이유를 문서화하고 팀 지식베이스를 체계적으로 관리할 수 있다", keywords: ["제품 문서화", "지식 관리", "의사결정 기록"], hours: 3 },
  { classId: "P0007", jobRole: "pm", careerLevel: "y3to5", durationWeeks: 12, className: "제품 비전과 OKR 설계", classGoal: "제품 비전을 수립하고 팀 목표를 OKR로 구체화할 수 있다", keywords: ["제품 비전 수립", "OKR 설계", "팀 목표 설정"], hours: 4 },
  { classId: "P0008", jobRole: "pm", careerLevel: "y3to5", durationWeeks: 12, className: "비즈니스 임팩트 분석과 수익화", classGoal: "제품 지표가 비즈니스 성과에 미치는 영향을 분석하고 수익화 전략을 검토할 수 있다", keywords: ["비즈니스 임팩트", "수익화 전략", "Monetization 모델"], hours: 5 },
  { classId: "P0009", jobRole: "pm", careerLevel: "y3to5", durationWeeks: 12, className: "리더십과 AI 제품 기획", classGoal: "주니어를 코칭하고 AI 기술을 제품에 접목하는 방향을 제안할 수 있다", keywords: ["AI 제품 기획", "PM 리더십", "코칭 스킬"], hours: 4 },
  { classId: "P0023", jobRole: "pm", careerLevel: "y3to5", durationWeeks: 12, className: "크로스펑셔널 프로젝트 리드", classGoal: "여러 팀이 참여하는 프로젝트를 리드하고 이해관계자 기대를 조율할 수 있다", keywords: ["크로스펑셔널 리드", "프로젝트 관리", "이해관계자 조율"], hours: 4 },
  { classId: "P0024", jobRole: "pm", careerLevel: "y3to5", durationWeeks: 12, className: "제품 가격 전략과 수익 모델", classGoal: "가격 전략을 수립하고 수익 모델 변경이 지표에 미치는 영향을 분석할 수 있다", keywords: ["가격 전략", "수익 모델", "Pricing 최적화"], hours: 5 },
  { classId: "P0025", jobRole: "pm", careerLevel: "y3to5", durationWeeks: 12, className: "팀 목표 설정과 성과 관리", classGoal: "팀 OKR 달성 현황을 모니터링하고 분기 회고를 주도할 수 있다", keywords: ["OKR 모니터링", "분기 회고", "성과 관리"], hours: 4 },
  { classId: "P0026", jobRole: "pm", careerLevel: "y3to5", durationWeeks: 12, className: "B2B SaaS 제품 관리", classGoal: "엔터프라이즈 고객의 요구사항을 제품 로드맵에 반영하고 온보딩을 설계할 수 있다", keywords: ["B2B SaaS", "엔터프라이즈 고객", "고객 온보딩"], hours: 5 },
  { classId: "P0027", jobRole: "pm", careerLevel: "y3to5", durationWeeks: 12, className: "API 제품 기획과 개발자 경험", classGoal: "개발자를 위한 API 제품을 기획하고 개발자 경험(DX)을 개선할 수 있다", keywords: ["API 제품 기획", "개발자 경험", "DX 개선"], hours: 4 },
  { classId: "P0010", jobRole: "pm", careerLevel: "over5", durationWeeks: 12, className: "전사 제품 전략 수립", classGoal: "복수의 제품과 팀을 아우르는 전사 제품 전략을 수립하고 조직에 공유할 수 있다", keywords: ["전사 제품 전략", "포트폴리오 관리", "제품 조직 설계"], hours: 5 },
  { classId: "P0011", jobRole: "pm", careerLevel: "over5", durationWeeks: 12, className: "재무-제품 연계와 외부 커뮤니케이션", classGoal: "제품 전략이 재무 성과에 미치는 영향을 분석하고 투자자에게 발표할 수 있다", keywords: ["재무-제품 연계", "임원 보고", "외부 발표 스킬"], hours: 4 },
  { classId: "P0012", jobRole: "pm", careerLevel: "over5", durationWeeks: 12, className: "AI 전략과 팀 빌딩", classGoal: "AI 기반 제품 전략을 수립하고 팀 채용·온보딩 체계를 구축할 수 있다", keywords: ["AI 제품 전략", "팀 빌딩", "조직 문화 구축"], hours: 4 },
  { classId: "P0028", jobRole: "pm", careerLevel: "over5", durationWeeks: 12, className: "인수합병(M&A)과 제품 통합 전략", classGoal: "인수한 제품과 기존 제품을 통합하는 전략을 수립하고 실행할 수 있다", keywords: ["M&A 제품 통합", "포트폴리오 전략", "제품 통합 설계"], hours: 5 },
  { classId: "P0029", jobRole: "pm", careerLevel: "over5", durationWeeks: 12, className: "이사회·투자자 커뮤니케이션", classGoal: "제품 성과를 이사회와 투자자에게 효과적으로 발표하고 질문에 대응할 수 있다", keywords: ["이사회 보고", "투자자 IR", "C레벨 커뮤니케이션"], hours: 4 },
  { classId: "P0030", jobRole: "pm", careerLevel: "over5", durationWeeks: 12, className: "글로벌 제품 전략과 현지화", classGoal: "해외 시장 진출 전략을 수립하고 현지화 로드맵을 실행 가능하게 설계할 수 있다", keywords: ["글로벌 제품 전략", "현지화 기획", "해외 시장 진출"], hours: 5 },
  { classId: "P0031", jobRole: "pm", careerLevel: "over5", durationWeeks: 12, className: "제품 조직 문화와 채용 전략", classGoal: "제품 조직이 지향하는 문화를 정의하고 그에 맞는 채용 기준을 수립할 수 있다", keywords: ["제품 조직 문화", "채용 전략", "PM 온보딩"], hours: 4 },
  { classId: "P0032", jobRole: "pm", careerLevel: "over5", durationWeeks: 12, className: "AI 거버넌스와 윤리적 제품 설계", classGoal: "AI 제품의 윤리 기준을 수립하고 편향·오용 리스크를 설계 단계에서 방지할 수 있다", keywords: ["AI 거버넌스", "AI 윤리", "책임 있는 AI"], hours: 4 },
  { classId: "P0033", jobRole: "pm", careerLevel: "over5", durationWeeks: 12, className: "규제·컴플라이언스와 제품 설계", classGoal: "법적 규제 요건을 제품 설계에 반영하고 리스크를 사전에 관리할 수 있다", keywords: ["규제 대응", "컴플라이언스", "리스크 관리"], hours: 4 },
  { classId: "L0001", jobRole: "dev", careerLevel: "under1", durationWeeks: 12, className: "언어·프레임워크 기초와 Git 협업", classGoal: "주력 언어로 기능을 구현하고 Git 브랜치 전략으로 팀 협업을 할 수 있다", keywords: ["Git 브랜치 전략", "코드 컨벤션", "프레임워크 기초"], hours: 5 },
  { classId: "L0002", jobRole: "dev", careerLevel: "under1", durationWeeks: 12, className: "디버깅과 API 연동", classGoal: "버그 원인을 스스로 파악하고 외부 API를 문서 보고 연동할 수 있다", keywords: ["디버깅 기법", "REST API 연동", "에러 핸들링"], hours: 4 },
  { classId: "L0003", jobRole: "dev", careerLevel: "under1", durationWeeks: 12, className: "테스트 코드와 팀 커뮤니케이션", classGoal: "유닛 테스트를 작성하고 이슈를 팀원에게 명확하게 공유할 수 있다", keywords: ["유닛 테스트", "테스트 코드 작성", "개발자 협업 소통"], hours: 4 },
  { classId: "L0013", jobRole: "dev", careerLevel: "under1", durationWeeks: 12, className: "데이터베이스 기초와 SQL 작성", classGoal: "관계형 DB를 설계하고 기본 CRUD SQL을 작성할 수 있다", keywords: ["SQL 기초", "데이터베이스 설계", "RDBMS"], hours: 4 },
  { classId: "L0014", jobRole: "dev", careerLevel: "under1", durationWeeks: 12, className: "보안 기초와 인증 구현", classGoal: "인증·인가 흐름을 이해하고 JWT 기반 로그인을 구현할 수 있다", keywords: ["보안 기초", "JWT 인증", "OAuth 흐름"], hours: 4 },
  { classId: "L0015", jobRole: "dev", careerLevel: "under1", durationWeeks: 12, className: "컨테이너와 배포 환경 이해", classGoal: "Docker로 개발 환경을 구성하고 기본 배포 흐름을 실습할 수 있다", keywords: ["Docker 기초", "컨테이너 환경", "배포 입문"], hours: 4 },
  { classId: "L0016", jobRole: "dev", careerLevel: "under1", durationWeeks: 12, className: "코드 리뷰 수용과 기술 문서 작성", classGoal: "코드 리뷰 피드백을 수용하고 기술 문서를 팀 표준에 맞게 작성할 수 있다", keywords: ["코드 리뷰 수용", "기술 문서 작성", "개발 문서화"], hours: 3 },
  { classId: "L0017", jobRole: "dev", careerLevel: "under1", durationWeeks: 12, className: "알고리즘과 자료구조 기초", classGoal: "기본 자료구조와 알고리즘을 활용해 코딩 문제를 해결할 수 있다", keywords: ["알고리즘 기초", "자료구조", "코딩 테스트"], hours: 5 },
  { classId: "L0004", jobRole: "dev", careerLevel: "y1to3", durationWeeks: 12, className: "코드 품질과 리팩토링", classGoal: "코드 리뷰에서 의미 있는 피드백을 주고 레거시 코드를 리팩토링할 수 있다", keywords: ["코드 리뷰", "리팩토링", "클린 코드"], hours: 5 },
  { classId: "L0005", jobRole: "dev", careerLevel: "y1to3", durationWeeks: 12, className: "성능 최적화와 CI/CD", classGoal: "성능 이슈를 진단하고 CI/CD 파이프라인을 직접 구성할 수 있다", keywords: ["성능 최적화", "CI/CD 자동화", "배포 프로세스"], hours: 5 },
  { classId: "L0006", jobRole: "dev", careerLevel: "y1to3", durationWeeks: 12, className: "클라우드와 기술 커뮤니케이션", classGoal: "클라우드 환경에서 서비스를 운영하고 비개발 직군과 기술 소통을 할 수 있다", keywords: ["AWS 기초", "클라우드 서비스", "기술 커뮤니케이션"], hours: 4 },
  { classId: "L0018", jobRole: "dev", careerLevel: "y1to3", durationWeeks: 12, className: "마이크로서비스 아키텍처 이해", classGoal: "모놀리스와 마이크로서비스 장단점을 비교하고 서비스 분리 기준을 제시할 수 있다", keywords: ["마이크로서비스", "서비스 분리", "API 게이트웨이"], hours: 5 },
  { classId: "L0019", jobRole: "dev", careerLevel: "y1to3", durationWeeks: 12, className: "모니터링과 장애 대응", classGoal: "서비스 장애를 신속히 탐지하고 팀에 공유하며 원인을 분석할 수 있다", keywords: ["모니터링 도구", "장애 대응", "사후 분석"], hours: 4 },
  { classId: "L0020", jobRole: "dev", careerLevel: "y1to3", durationWeeks: 12, className: "데이터베이스 최적화와 인덱싱", classGoal: "쿼리 실행 계획을 분석하고 인덱스 전략으로 성능을 개선할 수 있다", keywords: ["쿼리 최적화", "인덱싱 전략", "DB 성능 튜닝"], hours: 5 },
  { classId: "L0021", jobRole: "dev", careerLevel: "y1to3", durationWeeks: 12, className: "보안 취약점 방어와 코드 감사", classGoal: "OWASP 상위 취약점을 식별하고 코드 레벨에서 방어 로직을 구현할 수 있다", keywords: ["OWASP 보안", "취약점 방어", "보안 코드 리뷰"], hours: 4 },
  { classId: "L0022", jobRole: "dev", careerLevel: "y1to3", durationWeeks: 12, className: "오픈소스 기여와 커뮤니티 참여", classGoal: "오픈소스 프로젝트에 PR을 제출하고 기술 커뮤니티에서 지식을 공유할 수 있다", keywords: ["오픈소스 기여", "Pull Request", "기술 커뮤니티"], hours: 3 },
  { classId: "L0007", jobRole: "dev", careerLevel: "y3to5", durationWeeks: 12, className: "시스템 아키텍처 설계", classGoal: "시스템 아키텍처를 설계하고 팀에 제안할 수 있다", keywords: ["시스템 아키텍처", "소프트웨어 설계", "대규모 트래픽 처리"], hours: 5 },
  { classId: "L0008", jobRole: "dev", careerLevel: "y3to5", durationWeeks: 12, className: "기술 부채 관리와 코드 품질 기준", classGoal: "기술 부채를 파악하고 팀 전체 코드 품질 기준을 수립할 수 있다", keywords: ["기술 부채 관리", "코드 품질 기준", "테크 리더십"], hours: 4 },
  { classId: "L0009", jobRole: "dev", careerLevel: "y3to5", durationWeeks: 12, className: "AI·ML 엔지니어링과 멘토링", classGoal: "AI/ML 기능을 서비스에 접목하고 주니어 개발자를 실질적으로 지원할 수 있다", keywords: ["AI ML 엔지니어링", "주니어 멘토링", "팀 멘토링 스킬"], hours: 4 },
  { classId: "L0023", jobRole: "dev", careerLevel: "y3to5", durationWeeks: 12, className: "분산 시스템 설계와 CAP 이론", classGoal: "분산 시스템의 트레이드오프를 이해하고 장애 내성 설계 방안을 제시할 수 있다", keywords: ["분산 시스템", "CAP 이론", "장애 내성 설계"], hours: 5 },
  { classId: "L0024", jobRole: "dev", careerLevel: "y3to5", durationWeeks: 12, className: "데이터 파이프라인과 실시간 처리", classGoal: "배치·스트리밍 파이프라인을 설계하고 실시간 데이터 처리 아키텍처를 구축할 수 있다", keywords: ["데이터 파이프라인", "스트리밍 처리", "Kafka 기초"], hours: 5 },
  { classId: "L0025", jobRole: "dev", careerLevel: "y3to5", durationWeeks: 12, className: "개발 표준과 문서화 체계 수립", classGoal: "팀 코딩 컨벤션과 API 문서화 표준을 수립하고 전사에 공유할 수 있다", keywords: ["코딩 컨벤션", "API 문서화", "개발 표준 수립"], hours: 4 },
  { classId: "L0026", jobRole: "dev", careerLevel: "y3to5", durationWeeks: 12, className: "조직 내 기술 교육과 스터디 운영", classGoal: "기술 스터디를 기획하고 팀원의 기술 성장을 체계적으로 지원할 수 있다", keywords: ["기술 스터디", "팀 교육", "기술 성장 지원"], hours: 3 },
  { classId: "L0027", jobRole: "dev", careerLevel: "y3to5", durationWeeks: 12, className: "클라우드 비용 최적화", classGoal: "클라우드 비용 구조를 분석하고 최적화 전략을 수립해 비용을 절감할 수 있다", keywords: ["클라우드 비용", "FinOps", "AWS 비용 최적화"], hours: 4 },
  { classId: "L0010", jobRole: "dev", careerLevel: "over5", durationWeeks: 12, className: "플랫폼 아키텍처와 기술 로드맵", classGoal: "전사 기술 아키텍처를 결정하고 기술 로드맵을 수립해 경영진에 설득할 수 있다", keywords: ["플랫폼 아키텍처", "기술 로드맵", "엔터프라이즈 설계"], hours: 5 },
  { classId: "L0011", jobRole: "dev", careerLevel: "over5", durationWeeks: 12, className: "생성형 AI 엔지니어링", classGoal: "LLM·생성형 AI 기술을 제품과 개발 프로세스에 실무 적용할 수 있다", keywords: ["생성형 AI 엔지니어링", "LLM 활용", "AI 기술 적용"], hours: 5 },
  { classId: "L0012", jobRole: "dev", careerLevel: "over5", durationWeeks: 12, className: "엔지니어링 문화와 기술 ROI", classGoal: "팀 문화를 개선하고 기술 의사결정의 비즈니스 임팩트를 정량적으로 설명할 수 있다", keywords: ["엔지니어링 문화", "기술 ROI 분석", "기술-비즈니스 연계"], hours: 4 },
  { classId: "L0028", jobRole: "dev", careerLevel: "over5", durationWeeks: 12, className: "기술 조직 설계와 팀 토폴로지", classGoal: "팀 간 의존성을 최소화하는 조직 구조를 설계하고 팀 토폴로지를 적용할 수 있다", keywords: ["팀 토폴로지", "기술 조직 설계", "조직 구조 최적화"], hours: 5 },
  { classId: "L0029", jobRole: "dev", careerLevel: "over5", durationWeeks: 12, className: "오픈소스 제품화와 개발자 생태계", classGoal: "내부 도구를 오픈소스화하고 외부 개발자 생태계를 활성화할 수 있다", keywords: ["오픈소스 전략", "개발자 생태계", "기술 브랜딩"], hours: 4 },
  { classId: "L0030", jobRole: "dev", careerLevel: "over5", durationWeeks: 12, className: "보안 아키텍처와 컴플라이언스", classGoal: "전사 보안 아키텍처를 수립하고 ISO·SOC2 등 컴플라이언스 대응을 주도할 수 있다", keywords: ["보안 아키텍처", "컴플라이언스", "SOC2 대응"], hours: 5 },
  { classId: "L0031", jobRole: "dev", careerLevel: "over5", durationWeeks: 12, className: "기술 M&A 실사와 통합", classGoal: "인수 후보 기술 스택을 평가하고 기술 통합 계획을 수립할 수 있다", keywords: ["기술 M&A", "기술 실사", "시스템 통합"], hours: 4 },
  { classId: "L0032", jobRole: "dev", careerLevel: "over5", durationWeeks: 12, className: "CTO 커뮤니케이션과 기술 비전 공유", classGoal: "기술 비전을 조직 전체에 설득력 있게 공유하고 비기술 경영진과 소통할 수 있다", keywords: ["CTO 리더십", "기술 비전", "경영진 소통"], hours: 4 },
  { classId: "L0033", jobRole: "dev", careerLevel: "over5", durationWeeks: 12, className: "SRE와 신뢰성 엔지니어링 문화", classGoal: "SLO·SLI를 정의하고 신뢰성 중심의 엔지니어링 문화를 전사에 확산할 수 있다", keywords: ["SRE 문화", "SLO 설계", "신뢰성 엔지니어링"], hours: 5 },
  { classId: "D0001", jobRole: "design", careerLevel: "under1", durationWeeks: 12, className: "Figma 활용과 시각 디자인 원칙", classGoal: "Figma로 화면을 독립적으로 설계하고 색상·타이포그래피 원칙을 적용할 수 있다", keywords: ["Figma 기초", "시각 디자인 원칙", "UI 컴포넌트 설계"], hours: 4 },
  { classId: "D0002", jobRole: "design", careerLevel: "under1", durationWeeks: 12, className: "UX 플로우와 프로토타이핑", classGoal: "사용자 흐름을 시각적으로 정리하고 프로토타입으로 아이디어를 검증할 수 있다", keywords: ["UX 플로우 설계", "프로토타이핑", "사용자 흐름 구조화"], hours: 4 },
  { classId: "D0003", jobRole: "design", careerLevel: "under1", durationWeeks: 12, className: "핸드오프와 디자인 커뮤니케이션", classGoal: "개발자에게 디자인 의도를 명확히 전달하고 작업물에 대한 근거를 설명할 수 있다", keywords: ["디자인 핸드오프", "개발자 협업", "디자인 발표 스킬"], hours: 4 },
  { classId: "D0013", jobRole: "design", careerLevel: "under1", durationWeeks: 12, className: "디자인 시스템 기여와 컴포넌트 활용", classGoal: "기존 디자인 시스템을 이해하고 컴포넌트를 일관성 있게 활용할 수 있다", keywords: ["디자인 시스템", "컴포넌트 활용", "UI 일관성"], hours: 3 },
  { classId: "D0014", jobRole: "design", careerLevel: "under1", durationWeeks: 12, className: "모션 디자인과 인터랙션 기초", classGoal: "기본 마이크로인터랙션을 설계하고 사용자 경험을 향상시킬 수 있다", keywords: ["모션 디자인", "마이크로인터랙션", "인터랙션 디자인"], hours: 4 },
  { classId: "D0015", jobRole: "design", careerLevel: "under1", durationWeeks: 12, className: "다크모드·다국어 대응 설계", classGoal: "다크모드와 다국어 환경을 고려한 UI를 설계하고 개발자에게 전달할 수 있다", keywords: ["다크모드 설계", "다국어 UI", "크로스플랫폼 디자인"], hours: 3 },
  { classId: "D0016", jobRole: "design", careerLevel: "under1", durationWeeks: 12, className: "디자인 피드백 수용과 반영", classGoal: "디자인 리뷰에서 피드백을 수용하고 개선 이유를 팀에 설명할 수 있다", keywords: ["디자인 피드백", "리뷰 프로세스", "디자인 근거 설명"], hours: 3 },
  { classId: "D0017", jobRole: "design", careerLevel: "under1", durationWeeks: 12, className: "사용자 여정 지도 작성", classGoal: "사용자 여정을 단계별로 시각화하고 고통점(Pain Point)을 도출할 수 있다", keywords: ["사용자 여정 지도", "Journey Map", "Pain Point 도출"], hours: 4 },
  { classId: "D0004", jobRole: "design", careerLevel: "y1to3", durationWeeks: 12, className: "UX 리서치와 사용성 테스트", classGoal: "사용자 리서치 결과를 분석하고 사용성 테스트를 기획부터 분석까지 진행할 수 있다", keywords: ["UX 리서치", "사용성 테스트", "리서치 기반 디자인"], hours: 5 },
  { classId: "D0005", jobRole: "design", careerLevel: "y1to3", durationWeeks: 12, className: "데이터 기반 디자인과 반응형 설계", classGoal: "지표를 보고 디자인 개선 방향을 제안하고 반응형 UI를 설계할 수 있다", keywords: ["데이터 기반 디자인", "반응형 UI 설계", "디자인 시스템 구축"], hours: 5 },
  { classId: "D0006", jobRole: "design", careerLevel: "y1to3", durationWeeks: 12, className: "디자인 설득과 접근성", classGoal: "PM·경영진에게 디자인 결정을 논리적으로 설득하고 접근성 기준을 적용할 수 있다", keywords: ["디자인 설득 스킬", "접근성 WCAG", "이해관계자 커뮤니케이션"], hours: 4 },
  { classId: "D0018", jobRole: "design", careerLevel: "y1to3", durationWeeks: 12, className: "디자인 시스템 구축과 운영", classGoal: "팀 디자인 시스템을 직접 구축하고 버전 관리를 주도할 수 있다", keywords: ["디자인 시스템 구축", "컴포넌트 라이브러리", "디자인 토큰"], hours: 5 },
  { classId: "D0019", jobRole: "design", careerLevel: "y1to3", durationWeeks: 12, className: "콘텐츠 전략과 UX 라이팅", classGoal: "사용자 맥락에 맞는 UX 문구를 작성하고 콘텐츠 계층 구조를 설계할 수 있다", keywords: ["UX 라이팅", "콘텐츠 전략", "마이크로카피"], hours: 4 },
  { classId: "D0020", jobRole: "design", careerLevel: "y1to3", durationWeeks: 12, className: "B2B SaaS UX 설계", classGoal: "복잡한 엔터프라이즈 기능을 직관적으로 설계하고 온보딩 플로우를 최적화할 수 있다", keywords: ["B2B UX", "엔터프라이즈 설계", "온보딩 최적화"], hours: 5 },
  { classId: "D0021", jobRole: "design", careerLevel: "y1to3", durationWeeks: 12, className: "디자인 A/B 테스트 설계", classGoal: "디자인 변경의 효과를 측정하는 A/B 테스트를 기획하고 결과를 해석할 수 있다", keywords: ["디자인 A/B 테스트", "UI 실험", "전환율 개선"], hours: 4 },
  { classId: "D0022", jobRole: "design", careerLevel: "y1to3", durationWeeks: 12, className: "크로스플랫폼 디자인(앱·웹)", classGoal: "모바일 앱과 웹 UI를 플랫폼 가이드라인에 맞게 각각 최적화해 설계할 수 있다", keywords: ["크로스플랫폼 디자인", "모바일 UX", "웹 UI 최적화"], hours: 4 },
  { classId: "D0007", jobRole: "design", careerLevel: "y3to5", durationWeeks: 12, className: "디자인 전략과 비즈니스 연계", classGoal: "제품 전략과 비즈니스 목표를 디자인 방향과 연결해 설명할 수 있다", keywords: ["디자인 전략 수립", "비즈니스 디자인 연계", "디자인 원칙 정의"], hours: 4 },
  { classId: "D0008", jobRole: "design", careerLevel: "y3to5", durationWeeks: 12, className: "AI UX 설계와 디자인 임팩트 측정", classGoal: "AI 기능이 포함된 UX를 설계하고 디자인 결정이 제품 지표에 미친 영향을 분석할 수 있다", keywords: ["AI UX 설계", "디자인 임팩트 측정", "UX 지표 분석"], hours: 5 },
  { classId: "D0009", jobRole: "design", careerLevel: "y3to5", durationWeeks: 12, className: "디자인 리더십과 멘토링", classGoal: "주니어 디자이너를 리뷰하고 이해관계자의 상충 요구를 조율하는 디자인 방향을 도출할 수 있다", keywords: ["디자인 리더십", "주니어 멘토링", "이해관계자 조율"], hours: 4 },
  { classId: "D0023", jobRole: "design", careerLevel: "y3to5", durationWeeks: 12, className: "서비스 디자인과 청사진", classGoal: "서비스 청사진을 작성해 프론트스테이지·백스테이지 경험을 통합 설계할 수 있다", keywords: ["서비스 디자인", "서비스 청사진", "경험 통합 설계"], hours: 5 },
  { classId: "D0024", jobRole: "design", careerLevel: "y3to5", durationWeeks: 12, className: "디자인 R&D와 신기술 적용", classGoal: "최신 디자인 트렌드를 분석하고 팀에 적용 가능한 실험을 주도할 수 있다", keywords: ["디자인 R&D", "트렌드 분석", "신기술 적용"], hours: 4 },
  { classId: "D0025", jobRole: "design", careerLevel: "y3to5", durationWeeks: 12, className: "디자인 OKR 수립과 성과 측정", classGoal: "디자인 팀의 목표를 OKR로 정의하고 기여도를 정량적으로 측정할 수 있다", keywords: ["디자인 OKR", "성과 지표", "디자인 기여도"], hours: 4 },
  { classId: "D0026", jobRole: "design", careerLevel: "y3to5", durationWeeks: 12, className: "에이전시·외주 협업과 품질 관리", classGoal: "외주 디자인 결과물을 검수하고 브랜드·UX 기준을 유지할 수 있다", keywords: ["외주 협업", "품질 검수", "브랜드 일관성"], hours: 3 },
  { classId: "D0027", jobRole: "design", careerLevel: "y3to5", durationWeeks: 12, className: "감성 디자인과 브랜드 경험", classGoal: "감성적 연결을 만드는 브랜드 경험 디자인 원칙을 수립하고 적용할 수 있다", keywords: ["감성 디자인", "브랜드 경험", "정서적 UX"], hours: 4 },
  { classId: "D0028", jobRole: "design", careerLevel: "y3to5", durationWeeks: 12, className: "제품 전략 기반 UX 리서치 설계", classGoal: "비즈니스 의사결정을 지원하는 리서치 계획을 수립하고 결과를 전략 문서로 정리할 수 있다", keywords: ["전략적 UX 리서치", "리서치 설계", "비즈니스 연계"], hours: 5 },
  { classId: "D0010", jobRole: "design", careerLevel: "over5", durationWeeks: 12, className: "디자인 조직 전략과 팀 빌딩", classGoal: "조직 전체의 디자인 비전을 수립하고 팀 채용·온보딩 체계를 구축할 수 있다", keywords: ["디자인 조직 전략", "팀 빌딩", "디자인 비전 수립"], hours: 4 },
  { classId: "D0011", jobRole: "design", careerLevel: "over5", durationWeeks: 12, className: "AI 디자인 워크플로우와 브랜드 UX", classGoal: "AI 도구를 디자인 프로세스에 도입하고 브랜드 아이덴티티와 UX 일관성 기준을 만들 수 있다", keywords: ["AI 디자인 워크플로우", "브랜드 UX 통합", "생성형 AI 디자인"], hours: 5 },
  { classId: "D0012", jobRole: "design", careerLevel: "over5", durationWeeks: 12, className: "디자인 성과 측정과 임원 커뮤니케이션", classGoal: "디자인 조직의 성과를 정량적으로 측정하고 C레벨에게 설명해 의사결정을 이끌 수 있다", keywords: ["디자인 KPI", "임원 보고", "디자인 성과 측정"], hours: 4 },
  { classId: "D0029", jobRole: "design", careerLevel: "over5", durationWeeks: 12, className: "디자인 운영 시스템(DesignOps) 구축", classGoal: "디자인 팀의 워크플로우를 체계화하고 도구·프로세스를 전사 표준으로 확립할 수 있다", keywords: ["DesignOps", "디자인 워크플로우", "조직 프로세스 표준화"], hours: 5 },
  { classId: "D0030", jobRole: "design", careerLevel: "over5", durationWeeks: 12, className: "글로벌 디자인과 문화적 감수성", classGoal: "문화적 차이를 고려한 글로벌 UI/UX를 설계하고 현지화 가이드를 수립할 수 있다", keywords: ["글로벌 UX", "문화적 감수성", "현지화 디자인"], hours: 4 },
  { classId: "D0031", jobRole: "design", careerLevel: "over5", durationWeeks: 12, className: "디자인 투자 수익(ROI) 분석", classGoal: "디자인 개선이 비즈니스 KPI에 미친 영향을 정량화하고 경영진에 보고할 수 있다", keywords: ["디자인 ROI", "비즈니스 임팩트", "KPI 연계 분석"], hours: 4 },
  { classId: "D0032", jobRole: "design", careerLevel: "over5", durationWeeks: 12, className: "생성형 AI 디자인 도구 도입 전략", classGoal: "생성형 AI 도구를 조직 디자인 프로세스에 도입하고 품질 기준을 수립할 수 있다", keywords: ["생성형 AI 도구", "AI 디자인 전략", "도구 도입 관리"], hours: 4 },
  { classId: "D0033", jobRole: "design", careerLevel: "over5", durationWeeks: 12, className: "접근성 전략과 포용적 디자인", classGoal: "조직 전체 접근성 기준을 수립하고 포용적 디자인 원칙을 제품에 내재화할 수 있다", keywords: ["포용적 디자인", "접근성 전략", "WCAG 2.2"], hours: 4 },
  { classId: "D0034", jobRole: "design", careerLevel: "over5", durationWeeks: 12, className: "디자인 커뮤니티 리더십과 외부 발표", classGoal: "디자인 컨퍼런스에서 발표하고 조직 밖 디자이너 커뮤니티에 영향력을 확장할 수 있다", keywords: ["디자인 컨퍼런스", "외부 발표", "커뮤니티 리더십"], hours: 3 },
];

// 직무 + 연차에 해당하는 강좌만 반환 (커리큘럼 후보 = 자가진단 문항 풀)
export function getClasses(job: JobRole, career: CareerLevel): DatasetClass[] {
  return DATASET.filter((c) => c.jobRole === job && c.careerLevel === career);
}

// 연차 구간 → 강의 난이도 (표시용)
const LEVEL_BY_CAREER: Record<CareerLevel, Level> = {
  under1: "intro",
  y1to3: "basic",
  y3to5: "inter",
  over5: "advanced",
};

export function toLecture(c: DatasetClass): Lecture {
  return {
    id: c.classId,
    jobRole: c.jobRole,
    title: c.className,
    category: c.keywords[0] ?? c.className,
    level: LEVEL_BY_CAREER[c.careerLevel],
    hours: c.hours,
    keywords: c.keywords,
    summary: c.classGoal,
  };
}

// 직무 + 연차 커리큘럼 후보 카탈로그 (Lecture 형태)
export function getCatalog(job: JobRole, career: CareerLevel): Lecture[] {
  return getClasses(job, career).map(toLecture);
}

// 자가진단 문항 = 해당 직무·연차 강좌의 학습 목표(class_goal)
export function getSelfStatements(job: JobRole, career: CareerLevel): string[] {
  return getClasses(job, career).map((c) => c.classGoal);
}
