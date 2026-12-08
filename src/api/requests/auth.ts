import http from '@/api';

type LoginPayload = {
  email: string;
  password: string;
};

type RegistrationPayload = {
  name: string;
  email: string;
  password: string;
  passwordConfirmation: string;
};

export type LoginResponse = {
  token?: string;
  accessToken?: string;
  data?: {
    token?: string;
    accessToken?: string;
  };
};

export const userLoginRequest = (data: LoginPayload): Promise<LoginResponse> =>
  http.post('/auth/login', data);
export const userRegistrationRequest = (data: RegistrationPayload): Promise<unknown> =>
  http.post('/auth/signup', data);
