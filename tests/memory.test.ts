import { describe, expect, it } from "vitest";
import { extractMemory, mergeMemory, memoryToPrompt } from "@/lib/memory";
import type { MemoryNote } from "@/lib/types";

describe("memory extraction (Chinese)", () => {
  it("captures a name", () => {
    const note = extractMemory("我叫林然，很高兴见到你。");
    expect(note?.label.en).toBe("Name");
    expect(note?.value).toBe("林然");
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

describe("memory extraction (English)", () => {
  it("captures a name without trailing punctuation", () => {
    expect(extractMemory("Hi, my name is Alice Chen.")?.value).toBe("Alice Chen");
    expect(extractMemory("Please call me Xiao Ming")?.value).toBe("Xiao Ming");
  });

  it("stops a name capture before the rest of the sentence", () => {
    expect(extractMemory("My name is Lin and I study history.")?.value).toBe("Lin");
    expect(extractMemory("I'm Lin.")?.value).toBe("Lin");
  });

  it("stops at a sentence boundary while preserving compound names", () => {
    expect(extractMemory("My name is Lina. I study history in Chengdu.")?.value).toBe("Lina");
    expect(extractMemory("Call me Anne-Marie O'Neill. I enjoy weaving.")?.value).toBe("Anne-Marie O'Neill");
  });

  it("does not treat a feeling as a name", () => {
    expect(extractMemory("I'm tired of homework")).toBeNull();
    expect(extractMemory("I'm a student")).toBeNull();
  });

  it("captures what the user studies", () => {
    expect(extractMemory("I study computer science at SCU")?.value).toContain("computer");
    expect(extractMemory("My major is history")?.value).toBe("history");
    expect(extractMemory("I'm a computer science student")?.value).toBe("computer science");
    expect(extractMemory("I'm a student at Sichuan University")?.label.en).toBe("Based in");
  });

  it("captures likes and location", () => {
    expect(extractMemory("I like weaving and old maps")?.label.en).toBe("Likes");
    expect(extractMemory("I'm from Chengdu")?.value).toBe("Chengdu");
    expect(extractMemory("I live in Beijing")?.label.en).toBe("Based in");
    expect(extractMemory("I'm a student in Chengdu.")?.value).toBe("Chengdu");
  });

  it("returns null for small talk", () => {
    expect(extractMemory("Hello, nice weather today.")).toBeNull();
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
