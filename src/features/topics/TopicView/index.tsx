import { useMemo } from "react";
import { FlatList, View } from "react-native";
import { Card, Text, useTheme } from "react-native-paper";
import { useCurrentTopic } from "@/features/topics/hooks/useCurrentTopic";
import { TopicWordItem } from "@/features/topics/types";

type TopicViewProps = {
  topicId: string;
  sortMode: "alphabetical" | "latest";
};

const getWordLabel = (word: TopicWordItem) => {
  const rawValue = word.word ?? word.title ?? word.name ?? word.value;

  return typeof rawValue === "string" ? rawValue.trim() : "";
};

const getWordTimestamp = (word: TopicWordItem) => {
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

export const TopicView = ({ topicId, sortMode }: TopicViewProps) => {
  const { topic, isLoading } = useCurrentTopic({ topicId });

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
      keyExtractor={(item, index) => String(item.id ?? `${getWordLabel(item)}-${index}`)}
      contentContainerStyle={{ gap: 12, paddingBottom: 24 }}
      ListEmptyComponent={<Text>No words yet.</Text>}
      renderItem={({ item }) => (
        <Card mode="contained">
          <Card.Content>
            <Text variant="titleMedium">{getWordLabel(item) || "Untitled word"}</Text>
          </Card.Content>
        </Card>
      )}
    />
  );
};
