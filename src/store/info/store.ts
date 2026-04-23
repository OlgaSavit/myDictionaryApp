import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {  IUserInfo } from "@/store/user/types";
import { InfoStore } from "@/store/info/types";

export const useInfoStore = create<InfoStore>()(
  persist(
    (set) => ({
      topUsers: [],
      setTopUsers: (topUsers: IUserInfo[]) => set({ topUsers }),
    }),
    {
      name: "info-store",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
