import { act, renderHook } from '@testing-library/react-native';
import { useRegistration } from './useRegistration';
import { userRegistrationRequest } from '@/api/requests/auth';

jest.mock('@/api/requests/auth', () => ({
  userRegistrationRequest: jest.fn(),
}));

beforeEach(() => {
  jest.clearAllMocks();
});

const submitForm = async (
  result: ReturnType<typeof renderHook<ReturnType<typeof useRegistration>, unknown>>['result'],
  data = {
    name: 'olga',
    email: 'user@test.com',
    password: 'secret123',
    passwordConfirmation: 'secret123',
  },
) => {
  act(() => {
    result.current.methods.setValue('name', data.name);
    result.current.methods.setValue('email', data.email);
    result.current.methods.setValue('password', data.password);
    result.current.methods.setValue('passwordConfirmation', data.passwordConfirmation);
  });

  await act(async () => {
    await result.current.submit();
  });
};

describe('useRegistration', () => {
  it('calls onSuccess after successful registration', async () => {
    (userRegistrationRequest as jest.Mock).mockResolvedValue(undefined);
    const onSuccess = jest.fn();
    const { result } = renderHook(() => useRegistration({ onSuccess }));

    await submitForm(result);
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });
  it('sets field error when server returns errors.email', async () => {
    (userRegistrationRequest as jest.Mock).mockRejectedValue({
      isAxiosError: true,
      response: {
        status: 422,
        data: { errors: { email: 'Email not found' } },
      },
    });

    const { result } = renderHook(() => useRegistration());
    await submitForm(result);

    expect(result.current.methods.formState.errors.email?.message).toBe('Email not found');
    expect(result.current.methods.formState.errors.root?.server).toBeUndefined();
  });
  it('sets root.server error when server returns a general message', async () => {
    (userRegistrationRequest as jest.Mock).mockRejectedValue({
      isAxiosError: true,
      response: {
        status: 401,
        data: { message: 'Invalid credentials' },
      },
    });

    const { result } = renderHook(() => useRegistration());
    await submitForm(result);

    expect(result.current.methods.formState.errors.root?.server?.message).toBe(
      'Invalid credentials',
    );
    expect(result.current.methods.formState.errors.email).toBeUndefined();
  });

  it('shows fallback message when server returns no description', async () => {
    (userRegistrationRequest as jest.Mock).mockRejectedValue({
      isAxiosError: true,
      response: { status: 500, data: {} },
    });

    const { result } = renderHook(() => useRegistration());
    await submitForm(result);

    expect(result.current.methods.formState.errors.root?.server?.message).toBe(
      'Registration failed. Please try again.',
    );
  });
  it('does not submit when email is empty', async () => {
    const { result } = renderHook(() => useRegistration());

    await submitForm(result, {
      name: 'Olga',
      email: '',
      password: 'secret123',
      passwordConfirmation: 'secret123',
    });

    expect(userRegistrationRequest).not.toHaveBeenCalled();
  });
  it('does not submit when passwords do not match', async () => {
    const { result } = renderHook(() => useRegistration());

    await submitForm(result, {
      name: 'Olga',
      email: 'user@test.com',
      password: 'secret123',
      passwordConfirmation: 'different',
    });

    expect(userRegistrationRequest).not.toHaveBeenCalled();
    expect(result.current.methods.formState.errors.passwordConfirmation?.message).toBe(
      'Passwords must match',
    );
  });
});
