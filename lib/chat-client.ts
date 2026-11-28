import type { ChatRequest, ChatResult } from "@/lib/types";
import { withDeadline } from "@/lib/ai/deadline";

export const CHAT_TIMEOUT_MS = 10_000;

/** The wire contract is a flat ChatResult, never a provider completion/envelope. */
export function validateChatResult(value: unknown, target: ChatRequest["target"]): ChatResult {
  if (!value || typeof value !== "object") throw new Error("Invalid chat response");
  const data = value as Record<string, unknown>;
  if (
    data.speakerId !== target ||
    typeof data.reply !== "string" || !data.reply.trim() ||
    (data.source !== "live" && data.source !== "scripted") ||
    !Array.isArray(data.followUps) || !data.followUps.every((x) => typeof x === "string")
  ) throw new Error("Invalid chat response");
  if (data.translation !== undefined && typeof data.translation !== "string") {
    throw new Error("Invalid translation");
  }
  if (data.contextCard !== undefined) {
    const card = data.contextCard as Record<string, unknown> | null;
    if (!card || typeof card !== "object" ||
      typeof card.title !== "string" || typeof card.body !== "string" ||
      (card.year !== undefined && typeof card.year !== "string") ||
      (card.sourceNote !== undefined && typeof card.sourceNote !== "string")) {
      throw new Error("Invalid context card");
    }
  }
  return value as ChatResult;
}

export function requestChat(request: ChatRequest, signal: AbortSignal): Promise<ChatResult> {
  return withDeadline(async (boundedSignal) => {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
      signal: boundedSignal,
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return validateChatResult(await response.json(), request.target);
  }, CHAT_TIMEOUT_MS, signal);
}
