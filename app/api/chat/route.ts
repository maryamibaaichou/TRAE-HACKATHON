import { NextResponse } from "next/server";
import type { ChatRequest, Lang, ChatTurnInput } from "@/lib/types";
import { runChat, getEngineStatus, ValidationError } from "@/lib/ai/engine";
import { scriptedChat } from "@/lib/ai/scripted";
import { isPersonaId } from "@/lib/types";

const headers = { "Cache-Control": "no-store" };

/** Reports whether a live model is configured. Never exposes key material. */
export async function GET() {
  return NextResponse.json(getEngineStatus(), { headers });
}

export async function POST(req: Request) {
  let body: Partial<ChatRequest> | null = null;
  try {
    body = (await req.json()) as Partial<ChatRequest>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const target = body.target === "group" ? "group" : body.target;
  if (!target || (target !== "group" && !isPersonaId(target))) {
    return NextResponse.json({ error: "Unknown target" }, { status: 400 });
  }

  const lang: Lang = body.lang === "en" ? "en" : "zh";
  const history: ChatTurnInput[] = Array.isArray(body.history) ? body.history : [];
  const memory = Array.isArray(body.memory)
    ? body.memory.filter((m): m is string => typeof m === "string")
    : [];

  try {
    const result = await runChat({ target, history, lang, memory });
    return NextResponse.json(result, { headers });
  } catch (err) {
    if (err instanceof ValidationError) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    // Absolute last resort: keep the demo alive, still labelled as scripted.
    const lastUser = [...history].reverse().find((m) => m.role === "user");
    if (lastUser) {
      return NextResponse.json(scriptedChat(target, lastUser.text, lang), { headers });
    }
    return NextResponse.json({ error: "Unable to reply" }, { status: 500 });
  }
}
