import { act, renderHook, waitFor } from "@testing-library/react-native";
import { useStudySession } from "./useStudySession";
import { WordItemType } from "@/features/topics/types";

const makeWord = (overrides: Partial<WordItemType> = {}): WordItemType => ({
  id: 1,
  word: "apple",
  wordTranslate: "яблуко",
  wordPhonetic: null,
  marker: "star-blank",
  status: "new",
  emoji: null,
  image: null,
  voice: null,
  langDirect: "en-uk",
  version: 1,
  userId: 1,
  createdAt: "2024-01-01",
  updatedAt: "2024-01-01",
  ...overrides,
});

const changeWordStatus = jest.fn();

describe("useStudySession — goNext", () => {
  it("stops at the last word and does not go beyond it", () => {
    const words = [
      makeWord({ id: 1 }),
      makeWord({ id: 2 }),
      makeWord({ id: 3 }),
    ];

    const { result } = renderHook(() =>
      useStudySession({ words, changeWordStatus })
    );

    act(() => result.current.goNext());
    act(() => result.current.goNext());
    expect(result.current.currentIndex).toBe(2);

    // already at last — should not advance
    act(() => result.current.goNext());
    expect(result.current.currentIndex).toBe(2);
  });

  it("stops at the last word after the list is filtered to fewer items", async () => {
    // 3 "new" + 2 "done"; start at the end of the full list (index 4)
    const words = [
      makeWord({ id: 1, status: "new" }),
      makeWord({ id: 2, status: "new" }),
      makeWord({ id: 3, status: "new" }),
      makeWord({ id: 4, status: "done" }),
      makeWord({ id: 5, status: "done" }),
    ];

    const { result } = renderHook(() =>
      useStudySession({ words, changeWordStatus })
    );

    // navigate to the last word of the unfiltered list (index 4)
    act(() => result.current.goNext());
    act(() => result.current.goNext());
    act(() => result.current.goNext());
    act(() => result.current.goNext());
    expect(result.current.currentIndex).toBe(4);

    // filter to "done" — 2 words remain; RESET_INDEX fires
    act(() => result.current.setStatusFilter("done"));
    await waitFor(() => expect(result.current.currentIndex).toBe(0));
    expect(result.current.total).toBe(2);

    // navigate to the last word of the filtered list (index 1)
    act(() => result.current.goNext());
    expect(result.current.currentIndex).toBe(1);

    // already at last filtered word — goNext must clamp, not go to index 2
    act(() => result.current.goNext());
    expect(result.current.currentIndex).toBe(1);
  });
});