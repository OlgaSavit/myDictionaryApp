import { act, renderHook } from "@testing-library/react-native";
import { useLogin } from "./useLogin";
import { userLoginRequest } from "@/api/requests/auth";
import { useAuthStore } from "@/store/auth/store";

jest.mock("@/api/requests/auth", () => ({
  userLoginRequest: jest.fn(),
}));

jest.mock("@/store/auth/store", () => ({
  useAuthStore: jest.fn(),
}));

const mockSetToken = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();

  (useAuthStore as unknown as jest.Mock).mockImplementation(
    (selector: (s: { setToken: typeof mockSetToken }) => unknown) =>
      selector({ setToken: mockSetToken })
  );
});

const submitForm = async (
  result: ReturnType<typeof renderHook<ReturnType<typeof useLogin>, unknown>>["result"],
  data = { email: "user@test.com", password: "secret123" }
) => {

  act(() => {
    result.current.methods.setValue("email", data.email);
    result.current.methods.setValue("password", data.password);
  });

  await act(async () => {
    await result.current.submit();
  });
};

describe("useLogin", () => {
  it("зберігає токен у стор після успішного логіну", async () => {
    (userLoginRequest as jest.Mock).mockResolvedValue({ token: "abc123" });

    const { result } = renderHook(() => useLogin());

    await submitForm(result);

    expect(mockSetToken).toHaveBeenCalledWith("abc123");
  });

  it("встановлює помилку поля коли сервер повернув errors.email", async () => {
    // mockRejectedValue — симулює що запит кинув помилку (catch-блок)
    // Axios при статусі 4xx/5xx кидає помилку, тому ми теж кидаємо
    (userLoginRequest as jest.Mock).mockRejectedValue({
      isAxiosError: true,
      response: {
        status: 422,
        data: { errors: { email: "Email not found" } },
      },
    });

    const { result } = renderHook(() => useLogin());
    await submitForm(result);

    // methods.formState.errors — об'єкт з помилками форми
    // react-hook-form заповнює його після setError(field, ...)
    expect(result.current.methods.formState.errors.email?.message).toBe(
      "Email not found"
    );
    // загальна помилка не мала встановитись
    expect(result.current.methods.formState.errors.root?.server).toBeUndefined();
    expect(mockSetToken).not.toHaveBeenCalled();
  });

  it("встановлює root.server коли сервер повернув загальний message", async () => {
    (userLoginRequest as jest.Mock).mockRejectedValue({
      isAxiosError: true,
      response: {
        status: 401,
        // немає errors — тільки message
        data: { message: "Invalid credentials" },
      },
    });

    const { result } = renderHook(() => useLogin());
    await submitForm(result);

    // root.server — спеціальна назва для "загальної" помилки форми
    // в react-hook-form: errors.root?.server?.message
    expect(result.current.methods.formState.errors.root?.server?.message).toBe(
      "Invalid credentials"
    );
    expect(result.current.methods.formState.errors.email).toBeUndefined();
    expect(mockSetToken).not.toHaveBeenCalled();
  });

  it("показує fallback message коли сервер не повернув жодного опису", async () => {
    // порожній data — немає ані errors, ані message
    (userLoginRequest as jest.Mock).mockRejectedValue({
      isAxiosError: true,
      response: { status: 500, data: {} },
    });

    const { result } = renderHook(() => useLogin());
    await submitForm(result);

    expect(result.current.methods.formState.errors.root?.server?.message).toBe(
      "Login failed. Please try again."
    );
  });
});