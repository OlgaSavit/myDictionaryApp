import { buildOptions } from "./buildOptions";
import { WordItemType } from "@/features/topics/types";

const word = (id: number, wordTranslate: string): WordItemType => ({
  id,
  word: `word${id}`,
  wordTranslate,
  status: "new",
  marker: "star-blank",
  createdAt: "",
  updatedAt: "",
  emoji: null,
  image: null,
  langDirect: "en-uk",
  userId: 1,
  version: 1,
  voice: null,
  wordPhonetic: null,
});

const deterministicRandom = () => 0.5;

const correct = word(1, "кіт");
const pool6 = [
  correct,
  word(2, "пес"),
  word(3, "риба"),
  word(4, "птах"),
  word(5, "кінь"),
  word(6, "змія"),
];

describe("buildOptions", () => {
  it("always contains the correct answer", () => {
    const options = buildOptions(correct, pool6, deterministicRandom);
    expect(options).toContain("кіт");
  });

  it("returns exactly 4 items when pool has ≥ 4 words", () => {
    const options = buildOptions(correct, pool6, deterministicRandom);
    expect(options).toHaveLength(4);
  });

  it("returns no duplicates", () => {
    const options = buildOptions(correct, pool6, deterministicRandom);
    expect(new Set(options).size).toBe(options.length);
  });

  it("is deterministic with injected random", () => {
    const a = buildOptions(correct, pool6, deterministicRandom);
    const b = buildOptions(correct, pool6, deterministicRandom);
    expect(a).toEqual(b);
  });

  it("edge case: pool has 2 words — returns 2 items", () => {
    const small = [correct, word(2, "пес")];
    const options = buildOptions(correct, small, deterministicRandom);
    expect(options).toHaveLength(2);
    expect(options).toContain("кіт");
    expect(options).toContain("пес");
  });

  it("edge case: pool has 1 word (correct only) — returns ['correct']", () => {
    const options = buildOptions(correct, [correct], deterministicRandom);
    expect(options).toEqual(["кіт"]);
  });

  it("edge case: deduplicates identical translations in pool", () => {
    const poolWithDupes = [
      correct,
      word(2, "пес"),
      word(3, "пес"),
      word(4, "риба"),
    ];
    const options = buildOptions(correct, poolWithDupes, deterministicRandom);
    expect(new Set(options).size).toBe(options.length);
  });
});