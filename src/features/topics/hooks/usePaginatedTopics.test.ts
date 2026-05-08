import { act, renderHook, waitFor } from "@testing-library/react-native";
import { usePaginatedTopics } from "@/features/topics/hooks/usePaginatedTopics";
import { TopicItem } from "@/features/topics/types";

type TestResponse = {
  items: TopicItem[];
  hasMore: boolean;
};

const createResponse = (
  ids: Array<string | number>,
  hasMore = false
): TestResponse => ({
  items: ids.map((id) => ({ id, title: `Topic ${id}` })),
  hasMore,
});

describe("usePaginatedTopics", () => {
  it("loads the first page once on mount", async () => {
    const fetchPage = jest.fn(async (page: number) =>
      createResponse([`page-${page}`], true)
    );

    const { result } = renderHook(() =>
      usePaginatedTopics({
        fetchPage,
        normalizeResponse: (response: TestResponse) => response,
        errorMessage: "Failed to load topics",
      })
    );

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.topics).toHaveLength(1);
    });

    expect(fetchPage).toHaveBeenCalledTimes(1);
    expect(fetchPage).toHaveBeenCalledWith(1);
    expect(result.current.hasMore).toBe(true);
  });

  it("refreshes from the first page", async () => {
    const fetchPage = jest
      .fn<Promise<TestResponse>, [number]>()
      .mockResolvedValueOnce(createResponse([1], true))
      .mockResolvedValueOnce(createResponse([10], false));

    const { result } = renderHook(() =>
      usePaginatedTopics({
        fetchPage,
        normalizeResponse: (response: TestResponse) => response,
        errorMessage: "Failed to load topics",
      })
    );

    await waitFor(() => {
      expect(result.current.topics[0]?.id).toBe(1);
    });

    act(() => {
      result.current.refresh();
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.topics[0]?.id).toBe(10);
    });

    expect(fetchPage).toHaveBeenCalledTimes(2);
    expect(fetchPage).toHaveBeenNthCalledWith(1, 1);
    expect(fetchPage).toHaveBeenNthCalledWith(2, 1);
  });

  it("loads the next page and merges topics", async () => {
    const fetchPage = jest
      .fn<Promise<TestResponse>, [number]>()
      .mockResolvedValueOnce(createResponse([1, 2], true))
      .mockResolvedValueOnce(createResponse([3], false));

    const { result } = renderHook(() =>
      usePaginatedTopics({
        fetchPage,
        normalizeResponse: (response: TestResponse) => response,
        errorMessage: "Failed to load topics",
      })
    );

    await waitFor(() => {
      expect(result.current.topics).toHaveLength(2);
    });

    act(() => {
      result.current.loadMore();
    });

    await waitFor(() => {
      expect(result.current.isLoadingMore).toBe(false);
      expect(result.current.topics.map((topic) => topic.id)).toEqual([1, 2, 3]);
    });

    expect(fetchPage).toHaveBeenCalledTimes(2);
    expect(fetchPage).toHaveBeenNthCalledWith(2, 2);
    expect(result.current.hasMore).toBe(false);
  });

  it("reloads when reset dependencies change", async () => {
    const fetchPage = jest
      .fn<Promise<TestResponse>, [number]>()
      .mockResolvedValueOnce(createResponse([1], true))
      .mockResolvedValueOnce(createResponse([2], false));

    const useHookWithResetDeps = (props: { onlyMy: boolean }) =>
      usePaginatedTopics({
        fetchPage,
        normalizeResponse: (response: TestResponse) => response,
        errorMessage: "Failed to load topics",
        resetDeps: [props.onlyMy],
      });

    const { result, rerender } = renderHook(useHookWithResetDeps, {
      initialProps: { onlyMy: false },
    });

    await waitFor(() => {
      expect(result.current.topics[0]?.id).toBe(1);
    });

    rerender({ onlyMy: true });

    await waitFor(() => {
      expect(result.current.topics[0]?.id).toBe(2);
    });

    expect(fetchPage).toHaveBeenCalledTimes(2);
    expect(fetchPage).toHaveBeenNthCalledWith(1, 1);
    expect(fetchPage).toHaveBeenNthCalledWith(2, 1);
  });
});
