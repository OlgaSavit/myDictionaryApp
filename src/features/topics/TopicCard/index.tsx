import { useState } from "react";
import { StyleSheet, View, ScrollView, TextInput } from "react-native";
import {
  Button,
  Card,
  Dialog,
  IconButton,
  Menu,
  Portal,
  Text,
  useTheme,
} from "react-native-paper";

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
  goToTopic?: (topic: TopicItem) => void;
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
                            goToTopic,
  pinAction = "pin",
  isPinLoading = false,
}: TopicCardProps) => {
  const theme = useTheme();
  const stats = getTopicStats(topic);
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const [isDescriptionVisible, setIsDescriptionVisible] = useState(false);
  const isMyTopic = topic.isMyTopic !== false;
  const description =
    typeof topic.description === "string" ? topic.description.trim() : "";
  const hasDescription = description.length > 0;

  const handleCloseMenu = () => setIsMenuVisible(false);
  const handleOpenDescription = () => setIsDescriptionVisible(true);
  const handleCloseDescription = () => setIsDescriptionVisible(false);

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
    <>
      <Card
        onPress={() => goToTopic?.(topic)}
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
              <Text
                style={[styles.statText, { color: theme.colors.onSurface }]}
              >
                All: {stats.all}
              </Text>
              <Text
                style={[styles.statText, { color: theme.colors.onSurface }]}
              >
                Done: {stats.done}
              </Text>
              <Text
                style={[styles.statText, { color: theme.colors.onSurface }]}
              >
                Translate: {stats.translate}
              </Text>
            </View>
          </View>
          <View style={styles.actions}>
            {hasDescription ? (
              <IconButton
                icon="text-box-outline"
                size={20}
                mode="contained-tonal"
                containerColor={theme.colors.surfaceVariant}
                iconColor={theme.colors.onSurfaceVariant}
                onPress={handleOpenDescription}
              />
            ) : null}
            {isMyTopic ? (
              <Menu
                visible={isMenuVisible}
                onDismiss={handleCloseMenu}
                anchor={
                  <IconButton
                    icon="dots-vertical"
                    size={20}
                    mode="contained-tonal"
                    containerColor={theme.colors.surfaceVariant}
                    iconColor={theme.colors.onSurfaceVariant}
                    onPress={() => setIsMenuVisible(true)}
                  />
                }
                contentStyle={{
                  backgroundColor: theme.colors.elevation.level3,
                }}
              >
                <Menu.Item
                  leadingIcon="delete-outline"
                  onPress={handleDelete}
                  title="Delete"
                />
                <Menu.Item
                  leadingIcon="pencil"
                  onPress={handleEdit}
                  title="Edit"
                />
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
          </View>
        </Card.Content>
      </Card>
      {hasDescription ? (
        <Portal>
          <Dialog
            style={{ maxHeight: 500 }}
            visible={isDescriptionVisible}
            onDismiss={handleCloseDescription}
          >
            <Dialog.Title>{getTopicTitle(topic, index)}</Dialog.Title>
            <Dialog.ScrollArea
              style={{ paddingHorizontal: 0, paddingVertical: 8 }}
            >
              <ScrollView>
                <Dialog.Content>
                  <TextInput
                    value={description}
                    editable={false}
                    multiline
                    scrollEnabled={false}
                    selectionColor="#4F46E5"
                    style={[
                      styles.descriptionText,
                      { color: theme.colors.onSurface },
                    ]}
                  />
                </Dialog.Content>
              </ScrollView>
            </Dialog.ScrollArea>
            <Dialog.Actions>
              <Button onPress={handleCloseDescription}>Close</Button>
            </Dialog.Actions>
          </Dialog>
        </Portal>
      ) : null}
    </>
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
  actions: {
    flexDirection: "row",
    alignItems: "center",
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
  descriptionText: {
    fontSize: 14,
    lineHeight: 20,
  },
});
