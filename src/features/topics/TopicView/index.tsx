import { useMemo, useState } from "react";
import { FlatList, View } from "react-native";
import { Button, Dialog, Portal, Snackbar, Text, useTheme } from "react-native-paper";
import { useCurrentTopic } from "@/features/topics/hooks/useCurrentTopic";
import { WordItemType } from "@/features/topics/types";
import { WordCard } from "@/features/words/WordCard";
import { TopicMenu } from "@/features/topics/components/TopicMenu";

type TopicViewProps = {
  topicId: string;
  sortMode: "alphabetical" | "latest";
  wordVisible: boolean;
  translationVisible: boolean;
  onEditWord?: (word: WordItemType) => void;
  menuVisible: boolean;
  onCloseMenu: () => void;
  onCreateWord: () => void;
  toggleVisibleState: ({ key }: { key: "word" | "translation" }) => void;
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

export const TopicView = ({
  topicId,
  sortMode,
  wordVisible,
  translationVisible,
  onEditWord,
  menuVisible,
  onCloseMenu,
  onCreateWord,
  toggleVisibleState,
}: TopicViewProps) => {
  const { topic, isLoading, error, clearError, toggleWordMarker, changeWordStatus, deleteWord, shareTopic, isShared } = useCurrentTopic({ topicId });
  const [pendingDeleteWord, setPendingDeleteWord] = useState<WordItemType | null>(null);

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
      {menuVisible && (
        <TopicMenu
          onClose={onCloseMenu}
          onCreateWord={onCreateWord}
          wordVisible={wordVisible}
          translationVisible={translationVisible}
          toggleVisibleState={toggleVisibleState}
          isShared={isShared}
          onShare={shareTopic}
        />
      )}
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
            onDelete={setPendingDeleteWord}
          />
        )}
      />
      <Portal>
        <Dialog
          visible={pendingDeleteWord != null}
          onDismiss={() => setPendingDeleteWord(null)}
        >
          <Dialog.Title>Remove word</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">
              Do you want remove current word "{pendingDeleteWord?.word}"?
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setPendingDeleteWord(null)}>Cancel</Button>
            <Button
              onPress={() => {
                if (pendingDeleteWord != null) {
                  deleteWord(pendingDeleteWord);
                }
                setPendingDeleteWord(null);
              }}
            >
              Remove
            </Button>
          </Dialog.Actions>
        </Dialog>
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