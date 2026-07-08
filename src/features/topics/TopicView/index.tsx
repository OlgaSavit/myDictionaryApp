import { useMemo } from "react";
import { FlatList, View } from "react-native";
import { Portal, Snackbar, Text, useTheme } from "react-native-paper";
import { useCurrentTopic } from "@/features/topics/hooks/useCurrentTopic";
import { WordItemType } from "@/features/topics/types";
import { WordCard } from "@/features/words/WordCard";

type TopicViewProps = {
  topicId: string;
  sortMode: "alphabetical" | "latest";
  wordVisible: boolean;
  translationVisible: boolean;
  onEditWord?: (word: WordItemType) => void;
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

export const TopicView = ({ topicId, sortMode, wordVisible, translationVisible, onEditWord }: TopicViewProps) => {
  const { topic, isLoading, error, clearError, toggleWordMarker, changeWordStatus } = useCurrentTopic({ topicId });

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
    <View style={{ flex: 1 }}>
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
            onEdit={onEditWord}
          />
        )}
      />
      <Portal>
        <Snackbar
          visible={!!error}
          onDismiss={clearError}
          duration={3000}
          style={{
            position: "absolute",
            left: 16,
            right: 16,
            bottom: 24,
          }}
        >
          {error}
        </Snackbar>
      </Portal>
    </View>
  );
};