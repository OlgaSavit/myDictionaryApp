import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Card, IconButton, Menu, Text, useTheme } from "react-native-paper";
import { TopicPinAction } from "@/features/topics/hooks/useTopicPin";
import { TopicItem } from "@/features/topics/types";
import { getTopicTitle } from "@/features/topics/utils";

type TopicCardProps = {
  topic: TopicItem;
  index?: number;
  onDelete?: (topic: TopicItem) => void;
  onEdit?: (topic: TopicItem) => void;
  onPin?: (topic: TopicItem, action: TopicPinAction) => void;
  pinAction?: TopicPinAction;
  isPinLoading?: boolean;
};

const getTopicStats = (topic: TopicItem) => ({
  all: topic.wordsCount,
  done: topic.wordsDoneCount,
  translate: topic.wordKnowTranslateCount,
});

const getPinIcon = (pinAction: TopicPinAction) =>
  pinAction === "unpin" ? "pin-off-outline" : "pin-outline";

export const TopicCard = ({
  topic,
  index,
  onDelete,
  onEdit,
  onPin,
  pinAction = "pin",
  isPinLoading = false,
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
    onPin?.(topic, pinAction);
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
              leadingIcon={getPinIcon(pinAction)}
              onPress={handlePin}
              title={pinAction === "unpin" ? "Unpin" : "Pin"}
              disabled={isPinLoading}
            />
          </Menu>
        ) : (
          <IconButton
            icon={getPinIcon(pinAction)}
            size={20}
            mode="contained-tonal"
            containerColor={theme.colors.surfaceVariant}
            iconColor={theme.colors.onSurfaceVariant}
            onPress={handlePin}
            disabled={isPinLoading}
            loading={isPinLoading}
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
