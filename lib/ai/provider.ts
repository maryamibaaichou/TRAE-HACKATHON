/**
 * Provider adapter for the single shared inference engine.
 * Keys are read only on the server and never logged or returned.
 */

import { withDeadline } from "./deadline";

export const INFERENCE_TIMEOUT_MS = 8_000;

interface ProviderConfig {
  label: string;
  model: string;
  baseUrl: string;
  key: string;
  style: "openai" | "anthropic";
}

export function detectProvider(): Omit<ProviderConfig, "key"> | null {
  const openaiKey = process.env.OPENAI_API_KEY;
  if (openaiKey) {
    return {
      label: "openai",
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      baseUrl: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
      style: "openai",
    };
  }

  const dashscopeKey = process.env.DASHSCOPE_API_KEY;
  if (dashscopeKey) {
    return {
      label: "dashscope",
      model: process.env.DASHSCOPE_MODEL || "qwen-plus",
      baseUrl:
        process.env.DASHSCOPE_BASE_URL ||
        "https://dashscope.aliyuncs.com/compatible-mode/v1",
      style: "openai",
    };
  }

  const anthropicKey = process.env.ANTHROPIC_API_KEY;
  if (anthropicKey) {
    return {
      label: "anthropic",
      model: process.env.ANTHROPIC_MODEL || "claude-3-5-sonnet-latest",
      baseUrl: "https://api.anthropic.com/v1",
      style: "anthropic",
    };
  }

  return null;
}

function resolveConfig(): ProviderConfig | null {
  const base = detectProvider();
  if (!base) return null;
  const key =
    base.label === "openai"
      ? process.env.OPENAI_API_KEY
      : base.label === "dashscope"
        ? process.env.DASHSCOPE_API_KEY
        : process.env.ANTHROPIC_API_KEY;
  if (!key) return null;
  return { ...base, key };
}

export interface CompletionResult {
  text: string;
  engine: string;
}

/** One structured request per turn. Returns null on any failure. */
export async function completeJSON(
  system: string,
  user: string,
  temperature = 0.8,
): Promise<CompletionResult | null> {
  const cfg = resolveConfig();
  if (!cfg) return null;

  try {
    const url =
      cfg.style === "openai"
        ? `${cfg.baseUrl.replace(/\/$/, "")}/chat/completions`
        : `${cfg.baseUrl.replace(/\/$/, "")}/messages`;

    const body =
      cfg.style === "openai"
        ? {
            model: cfg.model,
            temperature,
            max_tokens: 700,
            messages: [
              { role: "system", content: system },
              { role: "user", content: user },
            ],
          }
        : {
            model: cfg.model,
            max_tokens: 700,
            temperature,
            system,
            messages: [{ role: "user", content: user }],
          };

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (cfg.style === "openai") {
      headers.Authorization = `Bearer ${cfg.key}`;
    } else {
      headers["x-api-key"] = cfg.key;
      headers["anthropic-version"] = "2023-06-01";
    }

    return await withDeadline(async (signal) => {
      const res = await fetch(url, {
        method: "POST",
        headers,
        body: JSON.stringify(body),
        signal,
      });

      if (!res.ok) {
        // Deliberately do not include the response body: it may echo request data.
        console.warn(`[timebridge] inference ${cfg.label} failed: HTTP ${res.status}`);
        return null;
      }

      const data = await res.json();
      const text =
        cfg.style === "openai"
          ? data?.choices?.[0]?.message?.content
          : data?.content?.[0]?.text;

      if (typeof text !== "string" || !text.trim()) return null;
      return { text, engine: `${cfg.label}:${cfg.model}` };
    }, INFERENCE_TIMEOUT_MS);
  } catch (err) {
    console.warn(
      `[timebridge] inference error: ${err instanceof Error ? err.name : "unknown"}`,
    );
    return null;
  }
}

/** Tolerant JSON extraction: models sometimes wrap JSON in prose or fences. */
export function parseJSONLoose<T>(raw: string): T | null {
  const cleaned = raw.replace(/```json/gi, "```").trim();
  const fenced = cleaned.match(/```([\s\S]*?)```/);
  const candidate = fenced ? fenced[1] : cleaned;
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;
  try {
    return JSON.parse(candidate.slice(start, end + 1)) as T;
  } catch {
    return null;
  }
}
