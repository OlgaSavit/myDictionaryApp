import http from "@/api";

export const getTopUsers = () => http.get("/users/common/top");
