-- =========================================================
-- SproutSquad (team-4) 스키마
-- AI 기반 B2B 사내교육 커리큘럼 큐레이터
-- Supabase SQL Editor 에 붙여넣어 1회 실행하세요.
-- 강의 카탈로그 시드는 seed_content.sql 참고.
-- 로그인 없음(데모 위저드) — 한 번의 학습 여정 = runs 1행.
-- =========================================================

create extension if not exists "pgcrypto";

-- ---------- 강의 카탈로그 ----------
-- AI 커리큘럼이 매칭하는 가상 강의 데이터셋.
create table if not exists lectures (
  id uuid primary key default gen_random_uuid(),
  job_role text not null,            -- 'pm' | 'dev' | 'design'
  title text not null,
  category text not null,            -- 예: 데이터분석 / 기획·PM / 핀테크·도메인
  level text not null,               -- 'intro' | 'basic' | 'inter' | 'advanced'
  hours int not null default 0,      -- 예상 학습 시간
  keywords text[] not null default '{}',
  summary text not null default '',  -- 한 줄 수강 효과
  created_at timestamptz not null default now()
);

-- ---------- 학습 여정 (위저드 1회 완주 = 1행) ----------
-- 인증이 없으므로 클라이언트가 run id 를 localStorage 로 보관한다.
create table if not exists runs (
  id uuid primary key default gen_random_uuid(),
  -- 기업 정보 (SCR-001)
  industry text,
  company_size text,
  duration_weeks int,
  okr_summary text,                  -- 업로드 대신 텍스트로 보관
  -- 직원 정보 (SCR-002)
  job_role text,                     -- 'pm' | 'dev' | 'design'
  career_level text,                 -- 'junior' | 'mid' | 'senior'
  goal text,
  focus text,                        -- 'hard' | 'balanced' | 'soft'
  employee_name text default '학습자',
  -- 사전 진단 (SCR-003)
  self_scores jsonb,                 -- 7문항 점수 [n,...]
  goal_scores jsonb,                 -- 5문항 점수
  style_choices jsonb,               -- 3문항 선택 인덱스
  -- AI 결과 (SCR-004/005)
  analysis jsonb,                    -- { strengths[], weaknesses[], hidden[], order[] }
  curriculum jsonb,                  -- [{ title, category, level, hours, weekFrom, weekTo, summary, special }]
  -- 강의실 진행 (SCR-006)
  completed jsonb default '[]'::jsonb, -- 완료된 강의 index 배열
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_lectures_role on lectures(job_role);
create index if not exists idx_runs_created on runs(created_at desc);

-- ---------- RLS (MVP 데모용: anon 전체 허용) ----------
alter table lectures enable row level security;
alter table runs enable row level security;

do $$
declare t text;
begin
  foreach t in array array['lectures','runs']
  loop
    execute format('drop policy if exists "anon all %1$s" on %1$s;', t);
    execute format('create policy "anon all %1$s" on %1$s for all to anon, authenticated using (true) with check (true);', t);
  end loop;
end $$;
