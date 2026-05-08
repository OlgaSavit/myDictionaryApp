import ScreenLayout from "@/components/ui/layout/ScreenLayout";
import { TopicsList } from "@/features/topics/TopicsList";
import { TopicHeaderRight } from "@/features/topics/TopicHeaderRight";
import { useCustomHeader } from "@/hooks/useCustomHeader";
import { IconButton } from "@/components/ui/IconButton";
import { useNavigation } from "@react-navigation/native";
import { TopicNavigation } from "@/types/navigation";
import { APP_ROUTER_PATH } from "@/constants/router";
import { useTopicStore } from "@/store/topic/store";
import { View } from "react-native";
import { TopicItem } from "@/features/topics/types";

const TopicListScreen = () => {
  const navigation = useNavigation<TopicNavigation>();
  const onlyMy = useTopicStore((state) => state.onlyMy);
  const toggleOnlyMy = useTopicStore((state) => state.toggleOnlyMy);
  const handleCreateTopic = () =>
    navigation.navigate(APP_ROUTER_PATH.topicForm, { mode: "create" });
  const handleEditTopic = (topic: TopicItem) =>
    navigation.navigate(APP_ROUTER_PATH.topicForm, { mode: "edit", topic });

  useCustomHeader({
    title: "Topic",
    headerLeft: () => (
      <View style={{ flexDirection: "row", flexShrink: 1 }}>
        <IconButton icon="plus" onPress={handleCreateTopic} />
        <IconButton
          onPress={() => navigation.navigate(APP_ROUTER_PATH.topicFilter)}
          icon="filter-variant"
        />
      </View>
    ),
    headerRight: () => (
      <TopicHeaderRight
        onlyMy={onlyMy}
        onToggleOnlyMy={toggleOnlyMy}
        onOpenPinned={() => navigation.navigate(APP_ROUTER_PATH.topicPinned)}
      />
    ),
  });

  return (
    <ScreenLayout>
      <TopicsList onlyMy={onlyMy} onEdit={handleEditTopic} />
    </ScreenLayout>
  );
};

export default TopicListScreen;
