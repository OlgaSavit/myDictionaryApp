import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { TopicStore } from "@/store/topic/types";
import { reactotronLogger } from "@/store/middleware";

export const useTopicStore = create<TopicStore>()(
  reactotronLogger('topic')(
    persist(
      (set) => ({
        onlyMy: true,
        refreshVersion: 0,
        currentTopicRefreshVersion: 0,
        editedTopic: null,
        deletedTopicIds: [],
        pinnedTopicState: {},
        setOnlyMy: (onlyMy) => set({ onlyMy }),
        toggleOnlyMy: () => set((state) => ({ onlyMy: !state.onlyMy })),
        bumpRefreshVersion: () =>
          set((state) => ({ refreshVersion: state.refreshVersion + 1 })),
        bumpCurrentTopicRefreshVersion: () =>
          set((state) => ({ currentTopicRefreshVersion: state.currentTopicRefreshVersion + 1 })),
        setEditedTopic: (editedTopic) => set({ editedTopic }),
        addDeletedTopicId: (topicId) =>
          set((state) => ({
            deletedTopicIds: state.deletedTopicIds.includes(topicId)
              ? state.deletedTopicIds
              : [...state.deletedTopicIds, topicId],
          })),
        removeDeletedTopicId: (topicId) =>
          set((state) => ({
            deletedTopicIds: state.deletedTopicIds.filter(
              (deletedTopicId) => deletedTopicId !== topicId
            ),
          })),
        resetDeletedTopicIds: () => set({ deletedTopicIds: [] }),
        setPinnedTopicState: (topicId, isPinned) =>
          set((state) => ({
            pinnedTopicState: {
              ...state.pinnedTopicState,
              [String(topicId)]: isPinned,
            },
          })),
        resetPinnedTopicState: () => set({ pinnedTopicState: {} }),
      }),
      {
        name: "topic-store",
        storage: createJSONStorage(() => AsyncStorage),
        partialize: (state) => ({
          onlyMy: state.onlyMy,
        }),
      }
    )
  )
);