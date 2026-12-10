import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UIStore } from '@/store/ui/types';
import { reactotronLogger } from '@/store/middleware';

export const useUIStore = create<UIStore>()(
  reactotronLogger('ui')(
    persist(
      (set) => ({
        themeMode: 'dark',
        setThemeMode: (themeMode) => set({ themeMode }),
        toggleTheme: () =>
          set((state) => ({
            themeMode: state.themeMode === 'dark' ? 'light' : 'dark',
          })),
      }),
      {
        name: 'ui-store',
        storage: createJSONStorage(() => AsyncStorage),
      },
    ),
  ),
);
