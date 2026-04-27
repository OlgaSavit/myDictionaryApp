import ScreenLayout from "@/components/ui/layout/ScreenLayout";
import { TopicsLayout } from "@/features/topics/TopicsLayout";
import { TopicHeaderRight } from "@/features/topics/TopicHeaderRight";
import { useCustomHeader } from "@/hooks/useCustomHeader";
import { IconButton } from "@/components/ui/IconButton";
import { useTopicsFilters } from "@/features/topics/hooks/useTopicsFilters";

const TopicScreen = () => {
  const { onlyMy, showPinned, toggleOnlyMy, toggleShowPinned } = useTopicsFilters();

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
        showPinned={showPinned}
        onToggleOnlyMy={toggleOnlyMy}
        onToggleShowPinned={toggleShowPinned}
      />
    ),
  });

  return (
    <ScreenLayout>
      <TopicsLayout onlyMy={onlyMy} showPinned={showPinned} />
    </ScreenLayout>
  );
};

export default TopicScreen;
