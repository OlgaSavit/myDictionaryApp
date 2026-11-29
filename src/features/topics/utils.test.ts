import { getTopicTitle, isTopicPinned, normalizeTopicsResponse } from "@/features/topics/utils";
import { TopicItem } from "./types";

describe("return topic title if topic is provided", () => {
  test("return topic title", () => {
    expect(getTopicTitle({id:1, title: "topic title" })).toBe("topic title");
  });
});

const topic = (overrides: Partial<TopicItem> = {}): TopicItem => ({
  id: 1,
  title: "Test topic",
  ...overrides,
});

describe("isTopicPinned", () => {
  describe("boolean values", () => {
    it("returns true when pinned: true", () => {
      expect(isTopicPinned(topic({ pinned: true }))).toBe(true);
    });

    it("returns false when pinned: false", () => {
      expect(isTopicPinned(topic({ pinned: false }))).toBe(false);
    });
  });

  describe("numeric values", () => {
    it("returns true when fastened: 1", () => {
      expect(isTopicPinned(topic({ fastened: 1 }))).toBe(true);
    });

    it("returns false when fastened: 0", () => {
      expect(isTopicPinned(topic({ fastened: 0 }))).toBe(false);
    });

    it("ignores numbers other than 0 or 1 and returns fallback", () => {
      expect(isTopicPinned(topic({ fastened: 2 }))).toBe(false);
    });
  });

  describe("string values", () => {
    it('returns true when isPinned: "1"', () => {
      expect(isTopicPinned(topic({ isPinned: "1" }))).toBe(true);
    });

    it('returns true when isPinned: "true"', () => {
      expect(isTopicPinned(topic({ isPinned: "true" }))).toBe(true);
    });

    it('returns true when isPinned: "TRUE" (case-insensitive)', () => {
      expect(isTopicPinned(topic({ isPinned: "TRUE" }))).toBe(true);
    });

    it('returns false when isPinned: "0"', () => {
      expect(isTopicPinned(topic({ isPinned: "0" }))).toBe(false);
    });

    it('returns false when isPinned: "false"', () => {
      expect(isTopicPinned(topic({ isPinned: "false" }))).toBe(false);
    });

    it('ignores unrecognized string ("yes") and returns fallback', () => {
      expect(isTopicPinned(topic({ isPinned: "yes" }))).toBe(false);
      expect(isTopicPinned(topic({ isPinned: "yes" }), true)).toBe(true);
    });
  });

  describe("fallback", () => {
    it("returns false when no pinned field is set and no fallback provided", () => {
      expect(isTopicPinned(topic())).toBe(false);
    });

    it("returns the provided fallback when no pinned field is set", () => {
      expect(isTopicPinned(topic(), true)).toBe(true);
    });
  });

  describe("field priority", () => {
    it("fasten takes priority over pinned", () => {
      expect(isTopicPinned(topic({ fasten: false, pinned: true }))).toBe(false);
    });

    it("first field with a defined value wins", () => {
      expect(isTopicPinned(topic({ fastened: 1, isPinned: 0 }))).toBe(true);
    });
  });
});

describe("normalizeTopicsResponse", () => {
  it("returns hasMore: true when current page is less than last page", () => {
    expect(
      normalizeTopicsResponse(
        {
          data: [
            {
              id: 1,
              title: "test",
            },
          ],
          meta: {
            current_page: 1,
            last_page: 3,
          },
        },
        1
      )
    ).toStrictEqual({ items: [{ id: 1, title: "test" }], hasMore: true });
  })
  it("returns hasMore: false when current page equals last page", () => {
    expect(
      normalizeTopicsResponse(
        {
          data: [
            {
              id: 1,
              title: "test",
            },
          ],
          meta: {
            current_page: 3,
            last_page: 3,
          },
        },
        1
      )
    ).toStrictEqual({ items: [{ id: 1, title: "test" }], hasMore: false });
  });
  it("returns hasMore: false when meta is absent", () => {
    expect(
      normalizeTopicsResponse(
        {
          data: [
            {
              id: 1,
              title: "test",
            },
          ],
        },
        1
      )
    ).toStrictEqual({ items: [{ id: 1, title: "test" }], hasMore: false });
  });

  it("returns empty items when data is not an array", () => {
    expect(
      normalizeTopicsResponse(
        { data: undefined, meta: { current_page: 1, last_page: 1 } },
        1
      )
    ).toStrictEqual({ items: [], hasMore: false });
  });
})
