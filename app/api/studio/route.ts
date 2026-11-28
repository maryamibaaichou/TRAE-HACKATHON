import { NextResponse } from "next/server";
import type { Lang, PersonaId, StudioRequest } from "@/lib/types";
import { isPersonaId } from "@/lib/types";
import { runStudio, ValidationError } from "@/lib/ai/engine";
import { PERSONA_MAP } from "@/lib/personas";
import { scriptedStudio } from "@/lib/ai/scripted";

const headers = { "Cache-Control": "no-store" };

export async function POST(req: Request) {
  let body: Partial<StudioRequest> | null = null;
  try {
    body = (await req.json()) as Partial<StudioRequest>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const personaId = body?.personaId;
  if (!personaId || !isPersonaId(personaId)) {
    return NextResponse.json({ error: "Unknown persona" }, { status: 400 });
  }
  const persona = PERSONA_MAP[personaId as PersonaId];

  const draft = typeof body?.draft === "string" ? body.draft : "";
  const lang: Lang = body?.lang === "en" ? "en" : "zh";

  try {
    const feedback = await runStudio({
      personaId,
      lang,
      draft,
      note: typeof body?.note === "string" ? body.note : undefined,
    });
    return NextResponse.json(feedback, { headers });
  } catch (err) {
    if (err instanceof ValidationError) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    const trimmed = draft.trim().slice(0, 2000);
    if (persona.challenge && trimmed.length >= 10) {
      return NextResponse.json(scriptedStudio(persona, trimmed, lang), { headers });
    }
    return NextResponse.json({ error: "Unable to critique" }, { status: 500 });
  }
}
