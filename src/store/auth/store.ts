import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthStore } from '@/store/auth/types';
import { reactotronLogger } from '@/store/middleware';

export const useAuthStore = create<AuthStore>()(
  reactotronLogger('auth')(
    persist(
      (set) => ({
        token: null,
        setToken: (token) => set({ token }),
        clearToken: () => set({ token: null }),
      }),
      {
        name: 'auth-store',
        storage: createJSONStorage(() => AsyncStorage),
      },
    ),
  ),
);
