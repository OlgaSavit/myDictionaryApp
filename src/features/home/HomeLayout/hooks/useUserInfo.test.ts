import { renderHook, waitFor } from "@testing-library/react-native";
import axios from "axios";
import { useUserInfo } from "./useUserInfo";
import { getUserInfo } from "@/api/requests/user";
import { useUserStore } from "@/store/user/store";
import { IUserInfo } from "@/store/user/types";

jest.mock("@/api/requests/user", () => ({ getUserInfo: jest.fn() }));
jest.mock("@/store/user/store", () => ({ useUserStore: jest.fn() }));

const mockSetUser = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();
  (useUserStore as unknown as jest.Mock).mockImplementation(
    (selector: (s: { setUser: typeof mockSetUser }) => unknown) =>
      selector({ setUser: mockSetUser })
  );
});

const makeUser = (): IUserInfo => ({
  id: "u1",
  name: "Alice",
  email: "alice@test.com",
  createdAt: "2024-01-01",
  updatedAt: "2024-01-01",
  statistic: { topicWords: 5, words: 10, wordsDone: 3, wordsTranslate: 2 },
});

const makeAxiosError = (status: number, data: unknown) => {
  const err = new axios.AxiosError("Request failed");
  err.response = { status, data, headers: {}, config: {} as never, statusText: "" };
  return err;
};

describe("useUserInfo", () => {
  it("fetches on mount and stores the result", async () => {
    const user = makeUser();
    (getUserInfo as jest.Mock).mockResolvedValue({ data: user });

    const { result } = renderHook(() => useUserInfo());

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(getUserInfo).toHaveBeenCalledTimes(1);
    expect(mockSetUser).toHaveBeenCalledWith(user);
    expect(result.current.error).toBeUndefined();
  });

  it("exposes a server error message on failure", async () => {
    (getUserInfo as jest.Mock).mockRejectedValue(
      makeAxiosError(401, { message: "Unauthorized" })
    );

    const { result } = renderHook(() => useUserInfo());

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.error).toBe("Unauthorized");
    expect(mockSetUser).not.toHaveBeenCalled();
  });

  it("falls back to a default message when the server sends no message", async () => {
    (getUserInfo as jest.Mock).mockRejectedValue(makeAxiosError(500, {}));

    const { result } = renderHook(() => useUserInfo());

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.error).toBe("Failed to load user info.");
  });

  it("exposes an error for non-axios failures", async () => {
    (getUserInfo as jest.Mock).mockRejectedValue(new Error("Network error"));

    const { result } = renderHook(() => useUserInfo());

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.error).toBe("Failed to load user info.");
  });
});