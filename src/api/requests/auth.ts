import http from "@/api";

export const userLoginRequest = (data: any) => http.post("/auth/login", data);
