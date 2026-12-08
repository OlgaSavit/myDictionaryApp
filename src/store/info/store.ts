import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { IUserInfo } from '@/store/user/types';
import { InfoStore } from '@/store/info/types';
import { reactotronLogger } from '@/store/middleware';

export const useInfoStore = create<InfoStore>()(
  reactotronLogger('info')(
    persist(
      (set) => ({
        topUsers: [],
        setTopUsers: (topUsers: IUserInfo[]) => set({ topUsers }),
      }),
      {
        name: 'info-store',
        storage: createJSONStorage(() => AsyncStorage),
      },
    ),
  ),
);
