import { getCurrentTopicRequest } from "@/api/requests/topic";
import { useEffect, useState } from "react";
import { TopicItem } from "@/features/topics/types";

type Props={
  topicId:string;
}
export const useCurrentTopic = ({topicId}:Props) => {
  const [topic, setTopic] = useState<TopicItem | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  async function fetchTopic() {
    try {
      setIsLoading(true);
      const response = await getCurrentTopicRequest({topicId});
      if(response){
        setTopic(response.data);
      }
    }catch (e) {

    }
    finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    fetchTopic();
  },[])
  return { topic, isLoading };
};