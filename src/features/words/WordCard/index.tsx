import { useState } from "react";
import { View } from "react-native";
import { BlurView } from "expo-blur";
import { Card, IconButton, Menu, Text, useTheme } from "react-native-paper";
import { WordItemType } from "@/features/topics/types";
import { PROGRESS_COLORS } from "@/constants/colors";
import { CHANGEABLE_STATUSES } from "@/constants/status";
import { getStyles } from "./styles";
import { useAudioPlayer } from "./useAudioPlayer";

type Props = {
  word: WordItemType;
  onPlayVoice?: (url: string) => void;
  onEdit?: (word: WordItemType) => void;
  onDelete?: (word: WordItemType) => void;
  onToggleFavorite?: (word: WordItemType) => void;
  onChangeStatus?: (word: WordItemType, status: string) => void;
  wordVisible?: boolean;
  translationVisible?: boolean;
};

export const WordCard = ({
  word,
  onPlayVoice,
  onEdit,
  onDelete,
  onToggleFavorite,
  onChangeStatus,
  wordVisible = true,
  translationVisible = true,
}: Props) => {
  const theme = useTheme();
  const styles = getStyles(theme);
  const [menuVisible, setMenuVisible] = useState(false);
  const [statusMenuVisible, setStatusMenuVisible] = useState(false);
  const { isPlaying, playAudio } = useAudioPlayer();
  const isFavorite = word.marker === "star-yellow";

  const handlePlayVoice = (url: string) => {
    onPlayVoice?.(url);
    playAudio(url);
  };

  return (
    <Card mode="contained" style={styles.card}>
      <Card.Content style={styles.content}>
        <View style={styles.topRow}>
          <Menu
            visible={statusMenuVisible}
            onDismiss={() => setStatusMenuVisible(false)}
            anchor={
              <View
                style={[
                  styles.statusRow,
                  {
                    backgroundColor:
                      (PROGRESS_COLORS[
                        word.status as keyof typeof PROGRESS_COLORS
                      ] ?? "#000") + "43",
                  },
                ]}
              >
                <View
                  style={[
                    styles.statusDot,
                    {
                      backgroundColor:
                        PROGRESS_COLORS[
                          word.status as keyof typeof PROGRESS_COLORS
                        ],
                    },
                  ]}
                />
                <Text
                  variant="bodySmall"
                  style={styles.statusText}
                  onPress={() => setStatusMenuVisible(true)}
                >
                  {word.status}
                </Text>
              </View>
            }
          >
            {CHANGEABLE_STATUSES
              .filter((status) => status !== word.status)
              .map((status) => {
                const color =
                  PROGRESS_COLORS[status as keyof typeof PROGRESS_COLORS];
                return (
                  <Menu.Item
                    key={status}
                    title={status}
                    leadingIcon={() => (
                      <View style={styles.statusIconWrapper}>
                        <View
                          style={[styles.statusDot, { backgroundColor: color }]}
                        />
                      </View>
                    )}
                    onPress={() => {
                      setStatusMenuVisible(false);
                      onChangeStatus?.(word, status);
                    }}
                  />
                );
              })}
          </Menu>

          <View style={styles.topActions}>
            {word.voice ? (
              <IconButton
                icon={isPlaying ? "volume-off" : "volume-high"}
                size={20}
                disabled={isPlaying}
                onPress={() => handlePlayVoice(word.voice!)}
              />
            ) : null}
            <IconButton
              icon={isFavorite ? "star" : "star-outline"}
              size={20}
              iconColor={isFavorite ? theme.colors.primary : undefined}
              onPress={() => onToggleFavorite?.(word)}
            />
          </View>
        </View>

        <View style={styles.bodyRow}>
          <View style={styles.textBlock}>
            <View style={styles.wordRow}>
              <View style={styles.wordRowWrapper}>
                <Text variant="titleMedium" style={styles.wordText}>
                  {word.word}
                </Text>
                {word.wordPhonetic ? (
                  <Text variant="bodySmall" style={styles.phoneticText}>
                    [{word.wordPhonetic}]
                  </Text>
                ) : null}
                {!wordVisible && (
                  <BlurView
                    intensity={50}
                    tint="regular"
                    style={styles.wordBlurOverlay}
                  />
                )}
              </View>
            </View>

            <View style={styles.translateWrapper}>
              <Text variant="bodyMedium" style={styles.translateText}>
                {word.wordTranslate}
              </Text>
              {!translationVisible && (
                <BlurView
                  intensity={50}
                  tint="regular"
                  style={styles.wordBlurOverlay}
                />
              )}
            </View>
          </View>

          {(onEdit != null || onDelete != null) ? (
            <Menu
              visible={menuVisible}
              onDismiss={() => setMenuVisible(false)}
              anchor={
                <IconButton
                  icon="dots-vertical"
                  size={20}
                  style={styles.menuButton}
                  accessibilityLabel="Open word menu"
                  onPress={() => setMenuVisible(true)}
                />
              }
            >
              {onEdit != null ? (
                <Menu.Item
                  leadingIcon="pencil-outline"
                  title="Edit"
                  onPress={() => {
                    setMenuVisible(false);
                    onEdit(word);
                  }}
                />
              ) : null}
              {onDelete != null ? (
                <Menu.Item
                  leadingIcon="delete-outline"
                  title="Remove"
                  onPress={() => {
                    setMenuVisible(false);
                    onDelete(word);
                  }}
                />
              ) : null}
            </Menu>
          ) : null}
        </View>
      </Card.Content>
    </Card>
  );
};