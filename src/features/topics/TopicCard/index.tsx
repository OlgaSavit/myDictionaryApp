import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Card, IconButton, Menu, Text, useTheme } from "react-native-paper";
import { TopicItem } from "@/features/topics/types";
import { getTopicTitle } from "@/features/topics/utils";

type TopicCardProps = {
  topic: TopicItem;
  index?: number;
  onDelete?: (topic: TopicItem) => void;
  onEdit?: (topic: TopicItem) => void;
  onPin?: (topic: TopicItem) => void;
};

const getTopicStats = (topic: TopicItem) => ({
  all: topic.wordsCount,
  done: topic.wordsDoneCount,
  translate: topic.wordKnowTranslateCount,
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
  const isMyTopic = topic.isMyTopic !== false;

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
        {isMyTopic ? (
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
        ) : (
          <IconButton
            icon={topic.fasten || topic.pinned ? "pin" : "pin-outline"}
            size={20}
            mode="contained-tonal"
            containerColor={theme.colors.surfaceVariant}
            iconColor={theme.colors.onSurfaceVariant}
            onPress={handlePin}
          />
        )}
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
