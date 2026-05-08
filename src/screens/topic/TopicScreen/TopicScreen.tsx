import ScreenLayout from "@/components/ui/layout/ScreenLayout";
import { useCustomHeader } from "@/hooks/useCustomHeader";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { TopicView } from "@/features/topics/TopicView";
type RootStackParamList = {
  Topic: {
    topicId: string;
    topicTitle: string;
  };
};

type Props = NativeStackScreenProps<RootStackParamList, "Topic">;
export const TopicScreen = ({ route }: Props) => {
  const { topicId, topicTitle } = route.params;
  console.log(topicTitle);
  useCustomHeader({
    title: topicTitle,
  });
  return (
    <ScreenLayout>
      <TopicView topicId={topicId}/>
    </ScreenLayout>
  );
};