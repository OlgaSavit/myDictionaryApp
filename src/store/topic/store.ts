import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { TopicStore } from "@/store/topic/types";

export const useTopicStore = create<TopicStore>()(
  persist(
    (set) => ({
      onlyMy: true,
      refreshVersion: 0,
      editedTopic: null,
      setOnlyMy: (onlyMy) => set({ onlyMy }),
      toggleOnlyMy: () => set((state) => ({ onlyMy: !state.onlyMy })),
      bumpRefreshVersion: () =>
        set((state) => ({ refreshVersion: state.refreshVersion + 1 })),
      setEditedTopic: (editedTopic) => set({ editedTopic }),
    }),
    {
      name: "topic-store",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
