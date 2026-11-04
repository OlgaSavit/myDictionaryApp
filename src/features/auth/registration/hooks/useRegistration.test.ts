import { act, renderHook } from "@testing-library/react-native";
import { useRegistration } from "./useRegistration";
import {  userRegistrationRequest } from "@/api/requests/auth";


jest.mock("@/api/requests/auth", () => ({
  userRegistrationRequest: jest.fn(),
}));



beforeEach(() => {
  jest.clearAllMocks();
});

const submitForm = async (
  result: ReturnType<typeof renderHook<ReturnType<typeof useRegistration>, unknown>>["result"],
  data = { name:"olga", email: "user@test.com", password: "secret123",passwordConfirmation:"secret123" }
) => {

  act(() => {
    result.current.methods.setValue("name", data.name);
    result.current.methods.setValue("email", data.email);
    result.current.methods.setValue("password", data.password);
    result.current.methods.setValue("passwordConfirmation", data.passwordConfirmation);
  });

  await act(async () => {
    await result.current.submit();
  });
};

describe("useRegistration", () => {
  it("викликає функцію onSuccess", async () => {
    (userRegistrationRequest as jest.Mock).mockResolvedValue(undefined);
    const onSuccess = jest.fn();
    const { result } = renderHook(() => useRegistration({onSuccess}));

    await submitForm(result);
    expect(onSuccess).toHaveBeenCalledTimes(1);

  });
  it("встановлює помилку поля коли сервер повернув errors.email", async () => {
    (userRegistrationRequest as jest.Mock).mockRejectedValue({
      isAxiosError: true,
      response: {
        status: 422,
        data: { errors: { email: "Email not found" } },
      },
    });

    const { result } = renderHook(() => useRegistration());
    await submitForm(result);

    expect(result.current.methods.formState.errors.email?.message).toBe(
      "Email not found"
    );
    expect(result.current.methods.formState.errors.root?.server).toBeUndefined();
  });
  it("встановлює root.server коли сервер повернув загальний message", async () => {
    (userRegistrationRequest as jest.Mock).mockRejectedValue({
      isAxiosError: true,
      response: {
        status: 401,
        data: { message: "Invalid credentials" },
      },
    });

    const { result } = renderHook(() => useRegistration());
    await submitForm(result);

    expect(result.current.methods.formState.errors.root?.server?.message).toBe(
      "Invalid credentials"
    );
    expect(result.current.methods.formState.errors.email).toBeUndefined();
  });

  it("показує fallback message коли сервер не повернув жодного опису", async () => {
    (userRegistrationRequest as jest.Mock).mockRejectedValue({
      isAxiosError: true,
      response: { status: 500, data: {} },
    });

    const { result } = renderHook(() => useRegistration());
    await submitForm(result);

    expect(result.current.methods.formState.errors.root?.server?.message).toBe(
      "Registration failed. Please try again."
    );
  });
  it("не відправляє запит якщо email пустий", async () => {
    const { result } = renderHook(() => useRegistration());

    await submitForm(result, {
      name: "Olga",
      email: "",
      password: "secret123",
      passwordConfirmation: "secret123",
    });

    expect(userRegistrationRequest).not.toHaveBeenCalled();
  });
  it("не відправляє запит якщо паролі не збігаються", async () => {
    const { result } = renderHook(() => useRegistration());

    await submitForm(result, {
      name: "Olga",
      email: "user@test.com",
      password: "secret123",
      passwordConfirmation: "different",
    });

    expect(userRegistrationRequest).not.toHaveBeenCalled();
    expect(result.current.methods.formState.errors.passwordConfirmation?.message)
      .toBe("Passwords must match");
  });

});