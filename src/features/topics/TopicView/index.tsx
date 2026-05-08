import { Text } from 'react-native-paper';
import { useCurrentTopic } from "@/features/topics/hooks/useCurrentTopic";
type TopicViewProps = {
  topicId: string;
}
export const TopicView = ({topicId}:TopicViewProps) => {
  const { topic, isLoading } = useCurrentTopic({ topicId });
  console.log(topic);
  if(isLoading){
    return <Text>Skeleton...</Text>;
  }

  return <Text>TopicView {topic?.title}</Text>;
  
}