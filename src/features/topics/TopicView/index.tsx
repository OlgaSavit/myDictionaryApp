import { useMemo, useState } from "react";
import { useIsFocused } from "@react-navigation/native";
import { FlatList, View } from "react-native";
import { Button, Dialog, IconButton, Portal, Searchbar, Snackbar, Text, useTheme } from "react-native-paper";
import { useCurrentTopic } from "@/features/topics/hooks/useCurrentTopic";
import { WordItemType } from "@/features/topics/types";
import { WordCard } from "@/features/words/WordCard";
import { TopicDescriptionDialog } from "@/features/topics/components/TopicDescriptionDialog";
import { TopicMenu } from "@/features/topics/components/TopicMenu";
import { getTopicTitle } from "@/features/topics/utils";
import { styles } from "./styles";

type TopicViewProps = {
  topicId: string;
  sortMode: "alphabetical" | "latest";
  wordVisible: boolean;
  translationVisible: boolean;
  onEditWord?: (word: WordItemType) => void;
  menuVisible: boolean;
  onCloseMenu: () => void;
  onCreateWord: () => void;
  onAddWord?: (word: string) => void;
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
  onAddWord,
  toggleVisibleState,
}: TopicViewProps) => {
  const { topic, isLoading, error, clearError, toggleWordMarker, changeWordStatus, deleteWord, shareTopic, isShared } = useCurrentTopic({ topicId });
  const [pendingDeleteWord, setPendingDeleteWord] = useState<WordItemType | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDescriptionVisible, setIsDescriptionVisible] = useState(false);
  const isFocused = useIsFocused();

  const isMyTopic = topic?.isMyTopic !== false;
  const description = typeof topic?.description === "string" ? topic.description.trim() : "";
  const hasDescription = description.length > 0;

  const theme = useTheme();
  const sortedWords = useMemo(() => {
    const words = Array.isArray(topic?.words) ? [...topic.words] : [];

    const query = searchQuery.trim().toLowerCase();
    const filtered = query
      ? words.filter(
          (w) =>
            w.word.toLowerCase().includes(query) ||
            w.wordTranslate.toLowerCase().includes(query)
        )
      : words;

    return filtered.sort((leftWord, rightWord) => {
      if (sortMode === "latest") {
        return getWordTimestamp(rightWord) - getWordTimestamp(leftWord);
      }

      return getWordLabel(leftWord).localeCompare(getWordLabel(rightWord), undefined, {
        sensitivity: "base",
      });
    });
  }, [sortMode, topic?.words, searchQuery]);

  if (isLoading) {
    return <Text>Skeleton...</Text>;
  }

  return (
    <View style={styles.container}>
      {menuVisible && (
        <TopicMenu
          onClose={onCloseMenu}
          onCreateWord={onCreateWord}
          wordVisible={wordVisible}
          translationVisible={translationVisible}
          toggleVisibleState={toggleVisibleState}
          isShared={isShared}
          isMyTopic={isMyTopic}
          onShare={shareTopic}
        />
      )}
      <View style={styles.searchbarWrapper}>
        <Searchbar
          style={styles.searchbar}
          placeholder="Search words..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          accessibilityLabel="Search words"
          accessibilityHint="Filter words by name or translation"
        />
        {hasDescription ? (
          <IconButton
            icon="text-box-outline"
            size={20}
            mode="contained-tonal"
            containerColor={theme.colors.surfaceVariant}
            iconColor={theme.colors.onSurfaceVariant}
            onPress={() => setIsDescriptionVisible(true)}
          />
        ) : null}
      </View>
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
        ListEmptyComponent={<Text>{searchQuery ? "No results." : "No words yet."}</Text>}
        renderItem={(item) => (
          <WordCard
            word={item.item}
            wordVisible={wordVisible}
            translationVisible={translationVisible}
            onToggleFavorite={toggleWordMarker}
            onChangeStatus={changeWordStatus}
            onEdit={isMyTopic ? onEditWord : undefined}
            onDelete={isMyTopic ? setPendingDeleteWord : undefined}
          />
        )}
      />
      {hasDescription && topic != null && isFocused ? (
        <TopicDescriptionDialog
          title={getTopicTitle(topic)}
          description={description}
          visible={isDescriptionVisible}
          onDismiss={() => setIsDescriptionVisible(false)}
          onAddWord={isMyTopic ? onAddWord : undefined}
        />
      ) : null}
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