import { useMemo } from "react";
import { FlatList } from "react-native";
import {  Text, useTheme } from "react-native-paper";
import { useCurrentTopic } from "@/features/topics/hooks/useCurrentTopic";
import { WordItemType } from "@/features/topics/types";
import { WordCard } from "@/features/words/WordCard";

type TopicViewProps = {
  topicId: string;
  sortMode: "alphabetical" | "latest";
  wordVisible: boolean;
  translationVisible: boolean;
};

const getWordLabel = (word: WordItemType) => {
  const rawValue = word.word

  return typeof rawValue === "string" ? rawValue.trim() : "";
};

const getWordTimestamp = (word: WordItemType) => {
  const rawDate = word.updatedAt ?? word.createdAt;

  if (typeof rawDate === "string") {
    const parsedDate = Date.parse(rawDate);

    if (!Number.isNaN(parsedDate)) {
      return parsedDate;
    }
  }

  if (typeof word.id === "number") {
    return word.id;
  }

  const parsedId = Number(word.id);
  return Number.isNaN(parsedId) ? 0 : parsedId;
};

export const TopicView = ({ topicId, sortMode,wordVisible,translationVisible }: TopicViewProps) => {
  const { topic, isLoading, toggleWordMarker, changeWordStatus } = useCurrentTopic({ topicId });

  const theme = useTheme();
  const sortedWords = useMemo(() => {
    const words = Array.isArray(topic?.words) ? [...topic.words] : [];

    return words.sort((leftWord, rightWord) => {
      if (sortMode === "latest") {
        return getWordTimestamp(rightWord) - getWordTimestamp(leftWord);
      }

      return getWordLabel(leftWord).localeCompare(getWordLabel(rightWord), undefined, {
        sensitivity: "base",
      });
    });
  }, [sortMode, topic?.words]);

  if (isLoading) {
    return <Text>Skeleton...</Text>;
  }

  return (
    <FlatList
      data={sortedWords}
      keyExtractor={(item, index) =>
        String(item.id ?? `${getWordLabel(item)}-${index}`)
      }
      contentContainerStyle={{
        gap: 12,
        paddingVertical: 24,
        paddingHorizontal: 16,
      }}
      ListEmptyComponent={<Text>No words yet.</Text>}
      renderItem={(item) => (
        <WordCard
          word={item.item}
          wordVisible={wordVisible}
          translationVisible={translationVisible}
          onToggleFavorite={toggleWordMarker}
          onChangeStatus={changeWordStatus}
        />
      )}
    />
  );
};
