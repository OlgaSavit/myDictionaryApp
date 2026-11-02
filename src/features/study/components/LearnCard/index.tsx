import { Animated, Image, View } from "react-native";
import { Card, IconButton, Text, useTheme } from "react-native-paper";
import { WordItemType } from "@/features/topics/types";
import { useAudioPlayer } from "@/features/words/WordCard/useAudioPlayer";
import { getStyles } from "./styles";

type Props = {
  word: WordItemType;
  animatedStyle?: { opacity: Animated.Value; backgroundColor: string };
};

export const LearnCard = ({ word, animatedStyle }: Props) => {
  const theme = useTheme();
  const styles = getStyles(theme);
  const { isPlaying, playAudio } = useAudioPlayer();

  return (
    <View>
      <Card mode="contained" style={styles.card}>
        <Card.Content style={styles.content}>
          {word.image ? (
            <Image
              source={{ uri: word.image }}
              style={styles.image}
              accessibilityLabel={word.word}
              resizeMode="contain"
            />
          ) : word.emoji ? (
            <Text variant="headlineLarge" style={styles.emojiText}>
              {word.emoji}
            </Text>
          ) : null}

          <Text variant="headlineMedium" style={styles.wordText}>
            {word.word}
          </Text>

          {word.wordPhonetic ? (
            <Text variant="bodyMedium" style={styles.phoneticText}>
              [{word.wordPhonetic}]
            </Text>
          ) : null}

          {word.voice ? (
            <IconButton
              icon={isPlaying ? "volume-off" : "play-circle-outline"}
              size={40}
              iconColor={theme.colors.primary}
              disabled={isPlaying}
              onPress={() => playAudio(word.voice!)}
              accessibilityLabel="Play pronunciation"
            />
          ) : null}

          <View style={styles.divider} />

          <Text variant="titleLarge" style={styles.translateText}>
            {word.wordTranslate}
          </Text>
        </Card.Content>
      </Card>

      {animatedStyle ? (
        <Animated.View style={[styles.feedbackOverlay, animatedStyle]} />
      ) : null}
    </View>
  );
};