
import ScreenLayout from "@/components/ui/layout/ScreenLayout";
import { TopicsLayout } from "@/features/topics/TopicsLayout";
import { IconButton } from "react-native-paper";
import { TopicHeaderRight } from "@/features/topics/TopicHeaderRight";
import { useCustomHeader } from "@/hooks/useCustomHeader";


const TopicScreen = () => {
  useCustomHeader({
    title: "Topic",
    headerLeft: () => <IconButton icon="plus" onPress={() => console.log("add")} />,
    headerRight: () => <TopicHeaderRight />,
  });

  return (
    <ScreenLayout>
      <TopicsLayout />
    </ScreenLayout>
  );
};

export default TopicScreen;
