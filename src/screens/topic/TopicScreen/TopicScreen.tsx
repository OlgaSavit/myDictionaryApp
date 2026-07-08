import ScreenLayout from "@/components/ui/layout/ScreenLayout";
import { APP_ROUTER_PATH } from "@/constants/router";
import { TopicMenu } from "@/features/topics/components/TopicMenu";
import { useTopicMenu } from "@/features/topics/hooks/useTopicMenu";
import { useCustomHeader } from "@/hooks/useCustomHeader";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { TopicView } from "@/features/topics/TopicView";
import { TopicStackParamList } from "@/types/navigation";
import { useState } from "react";
import { View } from "react-native";
import { IconButton } from "@/components/ui/IconButton";

type Props = NativeStackScreenProps<TopicStackParamList, typeof APP_ROUTER_PATH.topic>;
export const TopicScreen = ({ route,navigation }: Props) => {
  const { topicId, topicTitle } = route.params;
  const { menuVisible, onToggleMenu, onCloseMenu } = useTopicMenu();
  const [sortMode, setSortMode] = useState<"alphabetical" | "latest">("alphabetical");
  const [visibleState, setVisibleState] = useState<Record<"word" | "translation", boolean>>({
    word:true,
    translation:true,
  });
  const toggleVisibleState = ({key}: {key: "word" | "translation"}) => {
    setVisibleState((prevState) => ({
      ...prevState,
      [key]: !prevState[key],
    }));
  }

  const handleToggleSortMode = () => {
    setSortMode((currentSortMode) =>
      currentSortMode === "alphabetical" ? "latest" : "alphabetical"
    );
  };

  useCustomHeader({
    title: topicTitle ?? "Topic",
    headerLeft: () => (
      <View style={{ flexDirection: "row", flexShrink: 1 }}>
        <IconButton icon="keyboard-backspace" onPress={() => {navigation.goBack()}} />
        <IconButton icon="bell-check-outline" onPress={() => {}} />
      </View>
    ),
    headerRight: () => (
      <View style={{ flexDirection: "row", flexShrink: 1 }}>
        <IconButton
          icon={
            sortMode === "alphabetical"
              ? "sort-alphabetical-ascending"
              : "sort-numeric-variant"
          }
          onPress={handleToggleSortMode}
        />
        <IconButton icon="dots-vertical" onPress={onToggleMenu} />
      </View>
    ),
  });
  return (
    <View style={{ flex: 1 }}>
      {menuVisible && (
        <TopicMenu
          onClose={onCloseMenu}
          onCreateWord={() => {
            onCloseMenu();
            navigation.navigate(APP_ROUTER_PATH.wordForm, { mode: "create", topicId: Number(topicId) });
          }}
          wordVisible={visibleState.word}
          translationVisible={visibleState.translation}
          toggleVisibleState={toggleVisibleState}
        />
      )}
      <ScreenLayout>
        <TopicView
          topicId={String(topicId)}
          sortMode={sortMode}
          wordVisible={visibleState.word}
          translationVisible={visibleState.translation}
          onEditWord={(word) =>
            navigation.navigate(APP_ROUTER_PATH.wordForm, {
              mode: "edit",
              topicId: Number(topicId),
              word,
            })
          }
        />
      </ScreenLayout>
    </View>
  );
};
