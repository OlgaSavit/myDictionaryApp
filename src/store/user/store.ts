import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { IUserInfo, UserStore } from '@/store/user/types';
import { reactotronLogger } from '@/store/middleware';

export const useUserStore = create<UserStore>()(
  reactotronLogger('user')(
    persist(
      (set) => ({
        user: null,
        setUser: (user: IUserInfo) => set({ user }),
        clearUser: () => set({ user: null }),
      }),
      {
        name: 'user-store',
        storage: createJSONStorage(() => AsyncStorage),
      },
    ),
  ),
);
