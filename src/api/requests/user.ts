import http from "@/api";

export const getUserInfo = () => http.get("/users/me/info");