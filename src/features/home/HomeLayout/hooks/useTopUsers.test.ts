import { renderHook, waitFor } from '@testing-library/react-native';
import axios from 'axios';
import { useTopUsers } from './useTopUsers';
import { getTopUsers } from '@/api/requests/info';
import { useInfoStore } from '@/store/info/store';
import { IUserInfo } from '@/store/user/types';

jest.mock('@/api/requests/info', () => ({ getTopUsers: jest.fn() }));
jest.mock('@/store/info/store', () => ({ useInfoStore: jest.fn() }));

const mockSetTopUsers = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();
  (useInfoStore as unknown as jest.Mock).mockImplementation(
    (selector: (s: { setTopUsers: typeof mockSetTopUsers }) => unknown) =>
      selector({ setTopUsers: mockSetTopUsers }),
  );
});

const makeUser = (id: string): IUserInfo => ({
  id,
  name: `User ${id}`,
  email: `${id}@test.com`,
  createdAt: '2024-01-01',
  updatedAt: '2024-01-01',
  statistic: { topicWords: 0, words: 0, wordsDone: 0, wordsTranslate: 0 },
});

const makeAxiosError = (status: number, data: unknown) => {
  const err = new axios.AxiosError('Request failed');
  err.response = { status, data, headers: {}, config: {} as never, statusText: '' };
  return err;
};

describe('useTopUsers', () => {
  it('fetches on mount and stores the result', async () => {
    const users = [makeUser('1'), makeUser('2')];
    (getTopUsers as jest.Mock).mockResolvedValue({ data: users });

    const { result } = renderHook(() => useTopUsers());

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(getTopUsers).toHaveBeenCalledTimes(1);
    expect(mockSetTopUsers).toHaveBeenCalledWith(users);
    expect(result.current.error).toBeUndefined();
  });

  it('exposes a server error message on failure', async () => {
    (getTopUsers as jest.Mock).mockRejectedValue(
      makeAxiosError(500, { message: 'Internal server error' }),
    );

    const { result } = renderHook(() => useTopUsers());

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.error).toBe('Internal server error');
    expect(mockSetTopUsers).not.toHaveBeenCalled();
  });

  it('falls back to a default message when the server sends no message', async () => {
    (getTopUsers as jest.Mock).mockRejectedValue(makeAxiosError(503, {}));

    const { result } = renderHook(() => useTopUsers());

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.error).toBe('Failed to load top users.');
  });

  it('exposes an error for non-axios failures', async () => {
    (getTopUsers as jest.Mock).mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => useTopUsers());

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.error).toBe('Failed to load top users.');
  });
});
