import http from "@/api";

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

export const userLoginRequest = (data: LoginPayload) =>
  http.post("/auth/login", data);
export const userRegistrationRequest = (data: RegistrationPayload) =>
  http.post("/auth/signup", data);
