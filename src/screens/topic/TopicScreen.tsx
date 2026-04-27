
import ScreenLayout from "@/components/ui/layout/ScreenLayout";
import { TopicsLayout } from "@/features/topics/TopicsLayout";
import {   useTheme } from "react-native-paper";
import { TopicHeaderRight } from "@/features/topics/TopicHeaderRight";
import { useCustomHeader } from "@/hooks/useCustomHeader";
import { IconButton } from "@/components/ui/IconButton";



const TopicScreen = () => {
  const theme=useTheme()
  useCustomHeader({
    title: "Topic",
    headerLeft: () => (
      <IconButton
        icon="plus"
        onPress={() => console.log("add")}
      />
    ),
    headerRight: () => <TopicHeaderRight />,
  });

  return (
    <ScreenLayout>
      <TopicsLayout />
    </ScreenLayout>
  );
};

export default TopicScreen;
