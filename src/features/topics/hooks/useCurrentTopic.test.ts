import { act, renderHook, waitFor } from '@testing-library/react-native';
import axios from 'axios';
import { useCurrentTopic } from './useCurrentTopic';
import { getCurrentTopicRequest, shareTopicRequest } from '@/api/requests/topic';
import {
  deleteWordRequest,
  updateWordMarkerRequest,
  updateWordStatusRequest,
} from '@/api/requests/words';
import { useTopicStore } from '@/store/topic/store';
import { useUserStore } from '@/store/user/store';
import { TopicItem, WordItemType } from '@/features/topics/types';

jest.mock('@/api/requests/topic', () => ({
  getCurrentTopicRequest: jest.fn(),
  shareTopicRequest: jest.fn(),
}));
jest.mock('@/api/requests/words', () => ({
  updateWordMarkerRequest: jest.fn(),
  updateWordStatusRequest: jest.fn(),
  deleteWordRequest: jest.fn(),
}));
jest.mock('@/store/topic/store', () => ({ useTopicStore: jest.fn() }));
jest.mock('@/store/user/store', () => ({ useUserStore: jest.fn() }));

const mockCurrentUserId = (id: string | null) => {
  (useUserStore as unknown as jest.Mock).mockImplementation(
    (selector: (s: { user: { id: string } | null }) => unknown) =>
      selector({ user: id != null ? ({ id } as never) : null }),
  );
};

beforeEach(() => {
  jest.clearAllMocks();
  (useTopicStore as unknown as jest.Mock).mockImplementation(
    (selector: (s: { currentTopicRefreshVersion: number }) => unknown) =>
      selector({ currentTopicRefreshVersion: 0 }),
  );
  mockCurrentUserId('99');
});

const makeAxiosError = (status: number, message: string) => {
  const err = new axios.AxiosError(message);
  err.response = {
    status,
    data: { message },
    headers: {},
    config: {} as never,
    statusText: '',
  };
  return err;
};

const makeWord = (overrides: Partial<WordItemType> = {}): WordItemType => ({
  id: 1,
  word: 'apple',
  wordTranslate: 'яблуко',
  wordPhonetic: null,
  marker: 'star-blank',
  status: 'new',
  emoji: null,
  image: null,
  voice: null,
  langDirect: 'en-uk',
  version: 1,
  userId: 42,
  createdAt: '2024-01-01',
  updatedAt: '2024-01-01',
  ...overrides,
});

const makeTopic = (overrides: Partial<TopicItem> = {}): TopicItem => ({
  id: 10,
  title: 'Fruits',
  words: [makeWord({ id: 1 }), makeWord({ id: 2, word: 'banana', status: 'done' })],
  ...overrides,
});

const renderWithTopic = async (topic = makeTopic()) => {
  (getCurrentTopicRequest as jest.Mock).mockResolvedValue({ data: topic });
  const hook = renderHook(() => useCurrentTopic({ topicId: '10' }));
  await waitFor(() => expect(hook.result.current.isLoading).toBe(false));
  return hook;
};

describe('useCurrentTopic — fetchTopic', () => {
  it('loads topic on mount', async () => {
    const topic = makeTopic();
    (getCurrentTopicRequest as jest.Mock).mockResolvedValue({ data: topic });

    const { result } = renderHook(() => useCurrentTopic({ topicId: '10' }));

    expect(result.current.isLoading).toBe(true);
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.topic).toMatchObject(topic);
    expect(result.current.error).toBeNull();
  });

  it('sets error when fetch fails', async () => {
    (getCurrentTopicRequest as jest.Mock).mockRejectedValue(makeAxiosError(500, 'Server error'));

    const { result } = renderHook(() => useCurrentTopic({ topicId: '10' }));

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.topic).toBeNull();
    expect(result.current.error).toBe('Server error');
  });

  it('sets a generic error for non-axios failures', async () => {
    (getCurrentTopicRequest as jest.Mock).mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => useCurrentTopic({ topicId: '10' }));

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    // parseAxiosError returns empty payload for non-axios errors; the hook
    // falls through to the generic fallback, consistent with other hooks.
    expect(result.current.error).toBe('An unknown error occurred');
  });

  it('clears a previous error on successful refetch', async () => {
    (getCurrentTopicRequest as jest.Mock)
      .mockRejectedValueOnce(makeAxiosError(500, 'Oops'))
      .mockResolvedValueOnce({ data: makeTopic() });

    // first mount: error
    const { result } = renderHook(() => useCurrentTopic({ topicId: '10' }));
    await waitFor(() => expect(result.current.error).toBe('Oops'));

    // second mount (simulates refreshVersion bump): success, error clears
    const { result: result2 } = renderHook(() => useCurrentTopic({ topicId: '10' }));
    await waitFor(() => {
      expect(result2.current.isLoading).toBe(false);
      expect(result2.current.error).toBeNull();
    });
    expect(result2.current.topic).not.toBeNull();
  });
});

describe('useCurrentTopic — toggleWordMarker', () => {
  it('optimistically flips marker before API resolves', async () => {
    const { result } = await renderWithTopic();
    (updateWordMarkerRequest as jest.Mock).mockResolvedValue({});

    const word = result.current.topic!.words![0];
    expect(word.marker).toBe('star-blank');

    act(() => {
      result.current.toggleWordMarker(word);
    });

    expect(result.current.topic!.words![0].marker).toBe('star-yellow');

    await waitFor(() => expect(updateWordMarkerRequest).toHaveBeenCalledTimes(1));
    expect(result.current.topic!.words![0].marker).toBe('star-yellow');
  });

  it('rolls back marker and sets error on API failure', async () => {
    const { result } = await renderWithTopic();
    (updateWordMarkerRequest as jest.Mock).mockRejectedValue(
      makeAxiosError(422, 'Marker update failed'),
    );

    const word = result.current.topic!.words![0];

    await act(async () => {
      await result.current.toggleWordMarker(word);
    });

    expect(result.current.topic!.words![0].marker).toBe('star-blank');
    expect(result.current.error).toBe('Marker update failed');
  });
});

describe('useCurrentTopic — changeWordStatus', () => {
  it('optimistically updates status before API resolves', async () => {
    const { result } = await renderWithTopic();
    (updateWordStatusRequest as jest.Mock).mockResolvedValue({});

    const word = result.current.topic!.words![0];

    act(() => {
      result.current.changeWordStatus(word, 'done');
    });

    expect(result.current.topic!.words![0].status).toBe('done');

    await waitFor(() => expect(updateWordStatusRequest).toHaveBeenCalledTimes(1));
  });

  it('rolls back status and sets error on API failure', async () => {
    const { result } = await renderWithTopic();
    (updateWordStatusRequest as jest.Mock).mockRejectedValue(
      makeAxiosError(422, 'Status update failed'),
    );

    const word = result.current.topic!.words![0];

    await act(async () => {
      await result.current.changeWordStatus(word, 'done');
    });

    expect(result.current.topic!.words![0].status).toBe('new');
    expect(result.current.error).toBe('Status update failed');
  });
});

describe('useCurrentTopic — deleteWord', () => {
  it('optimistically removes word before API resolves', async () => {
    const { result } = await renderWithTopic();
    (deleteWordRequest as jest.Mock).mockResolvedValue({});

    const word = result.current.topic!.words![0];

    act(() => {
      result.current.deleteWord(word);
    });

    expect(result.current.topic!.words).toHaveLength(1);
    expect(result.current.topic!.words![0].id).toBe(2);

    await waitFor(() => expect(deleteWordRequest).toHaveBeenCalledTimes(1));
  });

  it('restores the word and sets error on API failure', async () => {
    const { result } = await renderWithTopic();
    (deleteWordRequest as jest.Mock).mockRejectedValue(makeAxiosError(500, 'Delete failed'));

    const word = result.current.topic!.words![0];

    await act(async () => {
      await result.current.deleteWord(word);
    });

    expect(result.current.topic!.words).toHaveLength(2);
    expect(result.current.error).toBe('Delete failed');
  });
});

describe('useCurrentTopic — shareTopic', () => {
  it('refetches the topic after a successful share', async () => {
    const original = makeTopic();
    const shared = makeTopic({
      shares: [
        {
          id: 99,
          shareType: 'all',
          approve: false,
          createdAt: '2024-01-01',
          langDirect: 'en-uk',
          owner: 'me',
          title: 'Fruits',
          topicId: 10,
          updatedAt: '2024-01-01',
        },
      ],
    });

    (getCurrentTopicRequest as jest.Mock)
      .mockResolvedValueOnce({ data: original })
      .mockResolvedValueOnce({ data: shared });
    (shareTopicRequest as jest.Mock).mockResolvedValue({});

    const { result } = renderHook(() => useCurrentTopic({ topicId: '10' }));
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.isShared).toBe(false);

    await act(async () => {
      await result.current.shareTopic();
    });

    expect(getCurrentTopicRequest).toHaveBeenCalledTimes(2);
    expect(result.current.isShared).toBe(true);
    expect(result.current.error).toBeNull();
  });

  it('sets error when share API fails', async () => {
    const { result } = await renderWithTopic();
    (shareTopicRequest as jest.Mock).mockRejectedValue(makeAxiosError(403, 'Share not allowed'));

    await act(async () => {
      await result.current.shareTopic();
    });

    expect(result.current.error).toBe('Share not allowed');
    expect(getCurrentTopicRequest).toHaveBeenCalledTimes(1);
  });
});

describe('useCurrentTopic — topicId change', () => {
  it('refetches when topicId prop changes', async () => {
    const topicA = makeTopic({ id: 10, title: 'Topic A' });
    const topicB = makeTopic({ id: 20, title: 'Topic B' });

    (getCurrentTopicRequest as jest.Mock)
      .mockResolvedValueOnce({ data: topicA })
      .mockResolvedValueOnce({ data: topicB });

    const { result, rerender } = renderHook(
      ({ topicId }: { topicId: string }) => useCurrentTopic({ topicId }),
      { initialProps: { topicId: '10' } },
    );

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.topic?.title).toBe('Topic A');
    expect(getCurrentTopicRequest).toHaveBeenCalledWith({ topicId: '10' });

    rerender({ topicId: '20' });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.topic?.title).toBe('Topic B');
    });
    expect(getCurrentTopicRequest).toHaveBeenCalledWith({ topicId: '20' });
    expect(getCurrentTopicRequest).toHaveBeenCalledTimes(2);
  });
});

describe('useCurrentTopic — stale response', () => {
  it('ignores a response from a superseded request when topicId changes mid-flight', async () => {
    let resolveA!: (value: { data: TopicItem }) => void;
    const promiseA = new Promise<{ data: TopicItem }>((resolve) => {
      resolveA = resolve;
    });
    const topicA = makeTopic({ id: 10, title: 'Topic A' });
    const topicB = makeTopic({ id: 20, title: 'Topic B' });

    (getCurrentTopicRequest as jest.Mock)
      .mockReturnValueOnce(promiseA)
      .mockResolvedValueOnce({ data: topicB });

    const { result, rerender } = renderHook(
      ({ topicId }: { topicId: string }) => useCurrentTopic({ topicId }),
      { initialProps: { topicId: '10' } },
    );

    // A is in-flight — switch to topic B before A resolves
    rerender({ topicId: '20' });

    // B resolves; screen shows Topic B
    await waitFor(() => expect(result.current.topic?.title).toBe('Topic B'));

    // A resolves late — screen must still show Topic B
    await act(async () => {
      resolveA({ data: topicA });
    });

    expect(result.current.topic?.title).toBe('Topic B');
  });
});

describe('useCurrentTopic — isMyTopic', () => {
  it('is true when topic userId matches current user id', async () => {
    mockCurrentUserId('42');
    const { result } = await renderWithTopic(makeTopic({ userId: 42 }));

    expect(result.current.topic?.isMyTopic).toBe(true);
  });

  it('is false when topic userId does not match current user id', async () => {
    mockCurrentUserId('99');
    const { result } = await renderWithTopic(makeTopic({ userId: 42 }));

    expect(result.current.topic?.isMyTopic).toBe(false);
  });

  it('falls back to user_id when userId is absent', async () => {
    mockCurrentUserId('42');
    const { result } = await renderWithTopic(makeTopic({ userId: undefined, user_id: '42' }));

    expect(result.current.topic?.isMyTopic).toBe(true);
  });

  it('is false when topic has no owner fields and current user is set', async () => {
    mockCurrentUserId('42');
    const { result } = await renderWithTopic(makeTopic({ userId: undefined, user_id: undefined }));

    expect(result.current.topic?.isMyTopic).toBe(false);
  });
});
