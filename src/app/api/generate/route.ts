import { NextResponse } from "next/server";
import OpenAI from "openai";
import { SYSTEM_PROMPT, buildPrompt } from "@/lib/prompt";
import type {
  CompanyInfo,
  CurriculumItem,
  Diagnostic,
  EmployeeInfo,
  Lecture,
  Level,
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
    const curriculum = normalizeCurriculum(parsed.curriculum, body.company.durationWeeks);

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

function normalizeCurriculum(c: CurriculumItem[] | undefined, weeks: number): CurriculumItem[] {
  if (!Array.isArray(c)) return [];
  const levels: Level[] = ["intro", "basic", "inter", "advanced"];
  return c.slice(0, 3).map((item, i, all) => ({
    title: String(item.title ?? "강의"),
    category: String(item.category ?? ""),
    level: levels.includes(item.level) ? item.level : "intro",
    hours: Number(item.hours) || 8,
    weekFrom: Number(item.weekFrom) || i * Math.ceil(weeks / 3) + 1,
    weekTo: Number(item.weekTo) || Math.min(weeks, (i + 1) * Math.ceil(weeks / 3)),
    summary: String(item.summary ?? ""),
    special: Boolean(item.special) || i === all.length - 1,
  }));
}

function arr(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return v.map((x) => String(x)).filter(Boolean).slice(0, 4);
}
