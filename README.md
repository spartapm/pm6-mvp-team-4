# SproutSquad (pm6-mvp-team-4)

**AI-Powered B2B Learning Curator** — 기업 정보·직무·자가진단을 AI가 분석해 맞춤형 사내교육 커리큘럼을 자동 설계해주는 서비스 (떡잎방범대).

## 기술 스택

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (다크 테마 + 보라 Primary)
- Supabase (Postgres) — 강의 카탈로그 + 학습 여정(runs) 저장
- OpenAI (`gpt-4o-mini`) — 커리큘럼 자동 생성 (서버 라우트 `/api/generate`)

## 화면 (6단계 위저드 · 로그인 없음)

| Step | 화면 | 경로 |
| --- | --- | --- |
| ① | 기업 정보 입력 (SCR-001) | `/company` |
| ② | 직원 정보 입력 (SCR-002) | `/employee` |
| ③ | 사전 진단 A/B/C (SCR-003) | `/diagnostic` |
| ④ | AI 생성 (SCR-004) | `/generate` |
| ⑤ | 커리큘럼 확인 (SCR-005) | `/curriculum` |
| ⑥ | 강의실 (SCR-006) | `/classroom` |

상단 6단계 스텝 인디케이터가 진행 상태를 표시합니다.

## 셋업

1. 의존성 설치

```bash
npm install
```

2. 환경변수 — `.env.local`

```
NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon/publishable key>
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini
```

3. Supabase SQL Editor 에서 순서대로 실행
   - `supabase/schema.sql` (lectures, runs 테이블 + RLS)
   - `supabase/seed_content.sql` (직무별 강의 카탈로그)

4. 개발 서버

```bash
npm run dev   # http://localhost:3400
```

## 구현 메모

- **로그인 없음**: 기능명세 User Flow상 로그인/가입은 구현 제외. 6단계 위저드 한 줄기.
- **상태 관리**: 위저드 진행 상태는 React Context + localStorage. 각 단계 저장 시 Supabase `runs` 행에 best-effort 동기화 (Supabase 미설정이어도 로컬로 동작).
- **AI 생성**: `/api/generate` 서버 라우트에서 OpenAI 호출(JSON 모드). 자가진단 점수·OKR·직무로 스킬 분석 + 카탈로그에서 강의 3개 선택. **AI 실패/키 없음 시 규칙 기반 폴백**(`src/lib/curriculum.ts`)으로 항상 결과를 보장.
- **강의 카탈로그**: Supabase `lectures` 우선, 없으면 `src/lib/localLectures.ts` 사용 → DB 없이도 데모 가능.
- **강의실**: 완료 토글 → 진도율/학습시간/역량레벨 자동 계산. 팀원 비교는 데모용 mock 평균값.
- 데이터셋(강의/문항)은 기능명세 와이어프레임 예시(PM/PO 기준)를 토대로 개발자·디자이너 직무까지 확장해 구성.

## Vercel 배포

Environment Variables 에 위 4개 등록 후 배포. (`OPENAI_API_KEY` 는 서버 전용이라 `NEXT_PUBLIC_` 접두사 없음)
