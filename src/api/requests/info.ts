import http from "@/api";
import { IUserInfo } from "@/store/user/types";

type TopUsersResponse = {
  data: IUserInfo[];
};

export const getTopUsers = (): Promise<TopUsersResponse> =>
  http.get("/users/common/top");
