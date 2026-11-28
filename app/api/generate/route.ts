import { NextResponse } from "next/server";

/**
 * AI generation endpoint.
 *
 * Works out of the box with a smart mock response.
 * To connect a real LLM, set one of these env vars:
 *   - OPENAI_API_KEY  (uses OpenAI-compatible /v1/chat/completions)
 *   - ANTHROPIC_API_KEY
 *
 * POST /api/generate
 * Body: { "prompt": "your prompt" }
 * Resp: { "output": "..." }
 */
export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();
    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json(
        { error: "A non-empty 'prompt' string is required." },
        { status: 400 },
      );
    }

    const openaiKey = process.env.OPENAI_API_KEY;
    const anthropicKey = process.env.ANTHROPIC_API_KEY;

    // --- Real LLM: OpenAI-compatible (OpenAI, Groq, Together, etc.) ---
    if (openaiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          messages: [
            { role: "system", content: "You are a helpful AI assistant." },
            { role: "user", content: prompt },
          ],
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || "OpenAI request failed");
      return NextResponse.json({ output: data.choices[0].message.content });
    }

    // --- Real LLM: Anthropic ---
    if (anthropicKey) {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": anthropicKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-3-5-sonnet-20241022",
          max_tokens: 1024,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || "Anthropic request failed");
      return NextResponse.json({ output: data.content[0].text });
    }

    // --- Mock fallback (no API key) ---
    const mock = `[Mock AI response — no API key set]\n\nYou asked: "${prompt}"\n\nThis is a placeholder so the UI works without credentials. Set OPENAI_API_KEY or ANTHROPIC_API_KEY in your .env.local to get real AI output.`;

    // Simulate a tiny delay for realism.
    await new Promise((r) => setTimeout(r, 500));

    return NextResponse.json({ output: mock });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Internal error" },
      { status: 500 },
    );
  }
}
