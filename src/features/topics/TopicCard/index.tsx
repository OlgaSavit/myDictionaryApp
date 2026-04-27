import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Card, IconButton, Menu, Text, useTheme } from "react-native-paper";
import { TopicItem } from "@/features/topics/hooks/useTopics";

type TopicCardProps = {
  topic: TopicItem;
  index?: number;
  onDelete?: (topic: TopicItem) => void;
  onEdit?: (topic: TopicItem) => void;
  onPin?: (topic: TopicItem) => void;
};

const getFirstNumber = (values: unknown[]) => {
  for (const value of values) {
    if (typeof value === "number" && Number.isFinite(value)) {
      return value;
    }
  }

  return 0;
};

const getTopicTitle = (topic: TopicItem, index?: number) =>
  topic.title ?? topic.name ?? topic.topic ?? `Topic ${index ? index + 1 : 1}`;

const getTopicStats = (topic: TopicItem) => ({
  all: getFirstNumber([topic.wordsCount]),
  done: getFirstNumber([topic.wordsDoneCount, topic.wordsDone, topic.doneCount, topic.done]),
  translate: getFirstNumber([
    topic.wordKnowTranslateCount,
    topic.wordsTranslate,
    topic.translateCount,
    topic.translatedCount,
    topic.translate,
  ]),
});

export const TopicCard = ({
  topic,
  index,
  onDelete,
  onEdit,
  onPin,
}: TopicCardProps) => {
  const theme = useTheme();
  const stats = getTopicStats(topic);
  const [isMenuVisible, setIsMenuVisible] = useState(false);

  const handleCloseMenu = () => setIsMenuVisible(false);

  const handleDelete = () => {
    handleCloseMenu();
    onDelete?.(topic);
  };

  const handleEdit = () => {
    handleCloseMenu();
    onEdit?.(topic);
  };

  const handlePin = () => {
    handleCloseMenu();
    onPin?.(topic);
  };

  return (
    <Card
      style={[
        styles.card,
        { backgroundColor: theme.colors.elevation.level2 },
      ]}
    >
      <Card.Content style={styles.content}>
        <View style={styles.info}>
          <Text
            variant="titleMedium"
            style={[styles.title, { color: theme.colors.primary }]}
            numberOfLines={1}
          >
            {getTopicTitle(topic, index)}
          </Text>
          <View style={styles.statsRow}>
            <Text style={[styles.statText, { color: theme.colors.onSurface }]}>
              All: {stats.all}
            </Text>
            <Text style={[styles.statText, { color: theme.colors.onSurface }]}>
              Done: {stats.done}
            </Text>
            <Text style={[styles.statText, { color: theme.colors.onSurface }]}>
              Translate: {stats.translate}
            </Text>
          </View>
        </View>
        <Menu
          visible={isMenuVisible}
          onDismiss={handleCloseMenu}
          anchor={(
            <IconButton
              icon="dots-vertical"
              size={20}
              mode="contained-tonal"
              containerColor={theme.colors.surfaceVariant}
              iconColor={theme.colors.onSurfaceVariant}
              onPress={() => setIsMenuVisible(true)}
            />
          )}
          contentStyle={{ backgroundColor: theme.colors.elevation.level3 }}
        >
          <Menu.Item leadingIcon="delete-outline" onPress={handleDelete} title="Delete" />
          <Menu.Item leadingIcon="pencil" onPress={handleEdit} title="Edit" />
          <Menu.Item
            leadingIcon={topic.fasten || topic.pinned ? "pin" : "pin-outline"}
            onPress={handlePin}
            title={topic.fasten || topic.pinned ? "Unpin" : "Pin"}
          />
        </Menu>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  info: {
    flex: 1,
    gap: 6,
  },
  title: {
    fontWeight: "500",
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
  },
  statText: {
    fontSize: 13,
  },
});
