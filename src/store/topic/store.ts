import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { TopicStore } from "@/store/topic/types";

export const useTopicStore = create<TopicStore>()(
  persist(
    (set) => ({
      onlyMy: true,
      setOnlyMy: (onlyMy) => set({ onlyMy }),
      toggleOnlyMy: () => set((state) => ({ onlyMy: !state.onlyMy })),
    }),
    {
      name: "topic-store",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
