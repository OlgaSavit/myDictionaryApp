import ScreenLayout from "@/components/ui/layout/ScreenLayout";
import { TopicsLayout } from "@/features/topics/TopicsLayout";
import { TopicHeaderRight } from "@/features/topics/TopicHeaderRight";
import { useCustomHeader } from "@/hooks/useCustomHeader";
import { IconButton } from "@/components/ui/IconButton";
import { useNavigation } from "@react-navigation/native";
import { TopicNavigation } from "@/types/navigation";
import { APP_ROUTER_PATH } from "@/constants/router";
import { useTopicStore } from "@/store/topic/store";

const TopicScreen = () => {
  const navigation = useNavigation<TopicNavigation>();
  const onlyMy = useTopicStore((state) => state.onlyMy);
  const toggleOnlyMy = useTopicStore((state) => state.toggleOnlyMy);

  useCustomHeader({
    title: "Topic",
    headerLeft: () => (
      <IconButton
        icon="plus"
        onPress={() => console.log("add")}
      />
    ),
    headerRight: () => (
      <TopicHeaderRight
        onlyMy={onlyMy}
        onToggleOnlyMy={toggleOnlyMy}
        onOpenPinned={() => navigation.navigate(APP_ROUTER_PATH.topicPinned)}
        onOpenFilter={() => navigation.navigate(APP_ROUTER_PATH.topicFilter)}
      />
    ),
  });

  return (
    <ScreenLayout>
      <TopicsLayout onlyMy={onlyMy} />
    </ScreenLayout>
  );
};

export default TopicScreen;
