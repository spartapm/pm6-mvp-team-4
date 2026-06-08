import { NextResponse } from "next/server";
import OpenAI from "openai";
import { SYSTEM_PROMPT, buildPrompt } from "@/lib/prompt";
import type {
  CompanyInfo,
  CurriculumItem,
  Diagnostic,
  EmployeeInfo,
  Lecture,
  SkillAnalysis,
} from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 30;

const MODEL = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

interface Body {
  company: CompanyInfo;
  employee: EmployeeInfo;
  diagnostic: Diagnostic;
  lectures: Lecture[];
}

export async function POST(req: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "NO_API_KEY" }, { status: 200 });
  }

  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  }

  if (!body.employee || !body.diagnostic || !body.company) {
    return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  }

  try {
    const client = new OpenAI({ apiKey });
    const completion = await client.chat.completions.create(
      {
        model: MODEL,
        temperature: 0.5,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: buildPrompt(body) },
        ],
      },
      { timeout: 25000 }
    );

    const raw = completion.choices[0]?.message?.content ?? "{}";
    const parsed = JSON.parse(raw) as {
      analysis?: SkillAnalysis;
      curriculum?: CurriculumItem[];
    };

    const analysis = normalizeAnalysis(parsed.analysis);
    const curriculum = normalizeCurriculum(
      parsed.curriculum,
      body.company.durationWeeks,
      body.lectures ?? []
    );

    if (!curriculum.length) {
      return NextResponse.json({ error: "EMPTY" }, { status: 200 });
    }

    return NextResponse.json({ analysis, curriculum });
  } catch (e) {
    console.error("[generate] error", e);
    return NextResponse.json({ error: "AI_ERROR" }, { status: 200 });
  }
}

function normalizeAnalysis(a?: SkillAnalysis): SkillAnalysis {
  return {
    strengths: arr(a?.strengths),
    weaknesses: arr(a?.weaknesses),
    hidden: arr(a?.hidden),
    order: arr(a?.order),
  };
}

// AI 결과를 카탈로그(데이터셋)에 대조해 검증한다.
// 카탈로그에 없는 강의는 버려서 "데이터셋 밖 강좌"가 등장하지 않도록 한다.
// 강의 메타데이터(category/level/hours/summary)는 데이터셋 값을 신뢰 소스로 사용한다.
function normalizeCurriculum(
  c: CurriculumItem[] | undefined,
  weeks: number,
  catalog: Lecture[]
): CurriculumItem[] {
  if (!Array.isArray(c) || catalog.length === 0) return [];

  const norm = (s: string) => s.replace(/\s+/g, "").toLowerCase();
  const used = new Set<string>();
  const picked: { lec: Lecture; special: boolean }[] = [];

  for (const item of c) {
    const title = String(item?.title ?? "");
    if (!title) continue;
    const match =
      catalog.find((l) => l.title === title) ??
      catalog.find((l) => norm(l.title) === norm(title)) ??
      catalog.find((l) => norm(l.title).includes(norm(title)) || norm(title).includes(norm(l.title)));
    if (!match || used.has(match.id)) continue;
    used.add(match.id);
    picked.push({ lec: match, special: Boolean(item?.special) });
    if (picked.length === 3) break;
  }

  if (picked.length === 0) return [];

  // 마지막 강의는 심화(special)로 표시 (명시 없을 때)
  if (!picked.some((p) => p.special)) {
    picked[picked.length - 1].special = true;
  }

  // 주차를 겹치지 않게 균등 배분
  const span = Math.max(1, Math.ceil(weeks / picked.length));
  return picked.map(({ lec, special }, i) => ({
    title: lec.title,
    category: lec.category,
    level: lec.level,
    hours: lec.hours,
    weekFrom: i * span + 1,
    weekTo: i === picked.length - 1 ? weeks : Math.min(weeks, (i + 1) * span),
    summary: lec.summary,
    special,
  }));
}

function arr(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return v.map((x) => String(x)).filter(Boolean).slice(0, 4);
}
