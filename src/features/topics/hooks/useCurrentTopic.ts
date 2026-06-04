import { getCurrentTopicRequest } from "@/api/requests/topic";
import { updateWordMarkerRequest, updateWordStatusRequest } from "@/api/requests/words";
import { useEffect, useState } from "react";
import { TopicItem, WordItemType } from "@/features/topics/types";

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

  const toggleWordMarker = async (word: WordItemType) => {
    const newMarker = word.marker === "star-yellow" ? "star-blank" : "star-yellow";

    setTopic((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        words: prev.words?.map((w) =>
          w.id === word.id ? { ...w, marker: newMarker } : w
        ),
      };
    });

    try {
      await updateWordMarkerRequest(word.id, newMarker);
    } catch (e) {
      setTopic((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          words: prev.words?.map((w) =>
            w.id === word.id ? { ...w, marker: word.marker } : w
          ),
        };
      });
    }
  };

  const changeWordStatus = async (word: WordItemType, status: string) => {
    setTopic((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        words: prev.words?.map((w) =>
          w.id === word.id ? { ...w, status } : w
        ),
      };
    });

    try {
      await updateWordStatusRequest(word.id, status);
    } catch (e) {
      setTopic((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          words: prev.words?.map((w) =>
            w.id === word.id ? { ...w, status: word.status } : w
          ),
        };
      });
    }
  };

  return { topic, isLoading, toggleWordMarker, changeWordStatus };
};