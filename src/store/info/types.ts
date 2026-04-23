import { IUserInfo } from "@/store/user/types";


export type InfoStore = {
  topUsers: IUserInfo[] | [];
  setTopUsers: (array: IUserInfo[]) => void;
};
