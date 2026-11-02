import http from "@/api";
import { IUserInfo } from "@/store/user/types";

type UserInfoResponse = {
  data: IUserInfo;
};

export const getUserInfo = (): Promise<UserInfoResponse> =>
  http.get("/users/me/info");