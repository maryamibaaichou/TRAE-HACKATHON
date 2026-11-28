import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PERSONAS, PERSONA_MAP } from "@/lib/personas";
import type { L } from "@/lib/types";

const nonEmpty = (value: L) => value.zh.trim().length > 0 && value.en.trim().length > 0;

describe("persona data", () => {
  it("has six unique personas", () => {
    expect(PERSONAS).toHaveLength(6);
    expect(new Set(PERSONAS.map((p) => p.id)).size).toBe(6);
    expect(Object.keys(PERSONA_MAP)).toHaveLength(6);
  });

  it("covers both studio tracks", () => {
    const text = PERSONAS.filter((p) => p.track === "text");
    const weaving = PERSONAS.filter((p) => p.track === "weaving");
    expect(text.map((p) => p.id).sort()).toEqual(
      ["confucius", "dufu", "ibnbattuta", "napoleon"].sort(),
    );
    expect(weaving.map((p) => p.id).sort()).toEqual(["ada", "artisan"].sort());
  });

  it.each(PERSONAS.map((p) => [p.id, p] as const))(
    "%s has complete bilingual content",
    (_id, persona) => {
      expect(nonEmpty(persona.name)).toBe(true);
      expect(nonEmpty(persona.bio)).toBe(true);
      expect(nonEmpty(persona.greeting)).toBe(true);
      expect(persona.starters.length).toBeGreaterThanOrEqual(3);
      expect(persona.traits.length).toBeGreaterThanOrEqual(3);
      expect(persona.facts.length).toBeGreaterThanOrEqual(3);
      expect(persona.posts.length).toBeGreaterThanOrEqual(3);
      expect(persona.challenge).toBeDefined();
      expect(nonEmpty(persona.challenge!.brief)).toBe(true);
      expect(nonEmpty(persona.challenge!.example)).toBe(true);
    },
  );

  it.each(PERSONAS.map((p) => [p.id, p] as const))(
    "%s has a portrait file",
    (_id, persona) => {
      const file = path.join(process.cwd(), "public", persona.portrait);
      expect(existsSync(file), file).toBe(true);
    },
  );

  it("every post carries a bilingual fact card with a basis note", () => {
    for (const persona of PERSONAS) {
      for (const post of persona.posts) {
        expect(nonEmpty(post.body)).toBe(true);
        expect(nonEmpty(post.fact.title)).toBe(true);
        expect(nonEmpty(post.fact.body)).toBe(true);
        expect(post.fact.sourceNote, post.id).toBeDefined();
        expect(nonEmpty(post.fact.sourceNote!)).toBe(true);
        expect(post.likes).toBeGreaterThan(0);
      }
    }
  });

  it("never presents facts as quotations", () => {
    for (const persona of PERSONAS) {
      for (const fact of persona.facts) {
        const note = fact.sourceNote?.en ?? "";
        expect(note).not.toMatch(/https?:\/\//i);
      }
    }
  });

  it("labels the fictional weaver", () => {
    expect(PERSONA_MAP.artisan.era.en.toLowerCase()).toContain("fictional");
    expect(PERSONA_MAP.artisan.era.zh).toContain("虚构");
  });
});
