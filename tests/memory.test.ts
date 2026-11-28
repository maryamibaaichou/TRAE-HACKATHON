import { describe, expect, it } from "vitest";
import { extractMemory, mergeMemory, memoryToPrompt } from "@/lib/memory";
import type { MemoryNote } from "@/lib/types";

describe("memory extraction", () => {
  it("captures a Chinese name", () => {
    const note = extractMemory("我叫林然，很高兴见到你。");
    expect(note?.label.en).toBe("Name");
    expect(note?.value).toBe("林然");
  });

  it("captures an English name", () => {
    const note = extractMemory("Hi, my name is Alice Chen.");
    expect(note?.label.en).toBe("Name");
    expect(note?.value?.toLowerCase()).toContain("alice");
  });

  it("captures what the user studies", () => {
    const note = extractMemory("我是四川大学计算机专业的学生");
    expect(note?.label.en).toBe("Studying");
    expect(note?.value).toContain("计算机");
  });

  it("captures likes and location", () => {
    expect(extractMemory("我喜欢织布和旧地图")?.label.en).toBe("Likes");
    expect(extractMemory("我住在成都")?.label.en).toBe("Based in");
  });

  it("returns null for small talk", () => {
    expect(extractMemory("你好，今天天气不错。")).toBeNull();
    expect(extractMemory("")).toBeNull();
  });
});

describe("memory merging", () => {
  const note = (id: string, value: string): MemoryNote => ({
    id,
    label: { zh: "喜欢", en: "Likes" },
    value,
    at: Date.now(),
  });

  it("deduplicates the same value", () => {
    const merged = mergeMemory([note("1", "织布")], note("2", "织布"));
    expect(merged).toHaveLength(1);
  });

  it("keeps at most eight notes", () => {
    let notes: MemoryNote[] = [];
    for (let i = 0; i < 12; i++) notes = mergeMemory(notes, note(String(i), `item-${i}`));
    expect(notes).toHaveLength(8);
  });

  it("renders prompt-safe strings", () => {
    const strings = memoryToPrompt([note("1", "织布")]);
    expect(strings[0]).toContain("Likes");
    expect(strings[0]).toContain("织布");
  });
});
