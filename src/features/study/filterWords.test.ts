import { filterWords } from "./filterWords";
import { WordItemType } from "@/features/topics/types";

const word = (overrides: Partial<WordItemType> = {}): WordItemType => ({
  id: 1,
  word: "cat",
  wordTranslate: "кіт",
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
  ...overrides,
});

const words: WordItemType[] = [
  word({ id: 1, status: "new",       marker: "star-blank"  }),
  word({ id: 2, status: "translate", marker: "star-yellow" }),
  word({ id: 3, status: "write",     marker: "star-blank"  }),
  word({ id: 4, status: "done",      marker: "star-yellow" }),
];

describe("filterWords", () => {
  it("returns all words when statusFilter is 'all' and favoritesOnly is false", () => {
    expect(filterWords(words, "all", false)).toHaveLength(4);
  });

  it("filters by status 'new'", () => {
    const result = filterWords(words, "new", false);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(1);
  });

  it("filters by status 'translate'", () => {
    const result = filterWords(words, "translate", false);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(2);
  });

  it("filters by favoritesOnly", () => {
    const result = filterWords(words, "all", true);
    expect(result).toHaveLength(2);
    expect(result.map((w) => w.id)).toEqual([2, 4]);
  });

  it("combines status filter and favoritesOnly", () => {
    const result = filterWords(words, "translate", true);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(2);
  });

  it("returns empty array when no words match — edge case: 0 words", () => {
    const result = filterWords(words, "new", true);
    expect(result).toHaveLength(0);
  });

  it("returns empty array for empty input", () => {
    expect(filterWords([], "all", false)).toHaveLength(0);
  });
});