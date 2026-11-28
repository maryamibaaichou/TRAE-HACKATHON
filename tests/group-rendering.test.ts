import { describe, expect, it } from "vitest";
import { splitGroupReply } from "@/components/connect/MessageBubble";

describe("group speaker attribution", () => {
  it("keeps A-Jin's hyphenated name and assigns each speaker their own turn", () => {
    const turns = splitGroupReply("Ada Lovelace — I read the cards.\nA-Jin — I lift the warp.");
    expect(turns.map((turn) => turn.persona?.id)).toEqual(["ada", "artisan"]);
    expect(turns[1].text).toBe("I lift the warp.");
  });

  it("recognises Chinese short names and preserves continued paragraphs", () => {
    const turns = splitGroupReply("孔子：先问。\n再听。\n阿达 — 先写步骤。");
    expect(turns.map((turn) => turn.persona?.id)).toEqual(["confucius", "ada"]);
    expect(turns[0].text).toBe("先问。\n再听。");
  });
});
