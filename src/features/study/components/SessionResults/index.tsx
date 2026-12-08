import { ScrollView, View } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper';
import { WordItemType } from '@/features/topics/types';
import { getStyles } from './styles';

export type SessionResult = {
  word: WordItemType;
  correct: boolean;
};

type Props = {
  results: SessionResult[];
  onRestart: () => void;
  onBack: () => void;
};

export const SessionResults = ({ results, onRestart, onBack }: Props) => {
  const theme = useTheme();
  const styles = getStyles(theme);

  const correctCount = results.filter((r) => r.correct).length;
  const wrongCount = results.length - correctCount;
  const wrongResults = results.filter((r) => !r.correct);

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={styles.container}
      accessibilityLabel="Session results"
    >
      <View style={styles.scoreBlock}>
        <Text variant="displaySmall" style={styles.scoreText}>
          {correctCount} / {results.length}
        </Text>
        <Text variant="bodyLarge" style={styles.scoreSubtext}>
          {correctCount === results.length
            ? 'Perfect score! 🎉'
            : correctCount === 0
              ? 'Keep practicing!'
              : 'Good effort, keep going!'}
        </Text>
      </View>

      <View style={styles.statsRow}>
        <View style={[styles.statCard, styles.statCardCorrect]}>
          <Text variant="headlineMedium" style={[styles.statNumber, styles.statNumberCorrect]}>
            {correctCount}
          </Text>
          <Text variant="labelMedium" style={styles.statLabel}>
            Correct
          </Text>
        </View>
        <View style={[styles.statCard, styles.statCardWrong]}>
          <Text variant="headlineMedium" style={[styles.statNumber, styles.statNumberWrong]}>
            {wrongCount}
          </Text>
          <Text variant="labelMedium" style={styles.statLabel}>
            Wrong
          </Text>
        </View>
      </View>

      {wrongResults.length > 0 ? (
        <View style={styles.wrongSection}>
          <Text variant="labelLarge" style={styles.wrongLabel}>
            Words to review
          </Text>
          <View style={styles.wrongList}>
            {wrongResults.map((r) => (
              <View key={r.word.id} style={styles.wrongItem}>
                <Text variant="bodyMedium" style={styles.wrongWord}>
                  {r.word.word}
                </Text>
                <Text variant="bodyMedium" style={styles.wrongTranslate}>
                  {r.word.wordTranslate}
                </Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}

      <View style={styles.actions}>
        <Button mode="contained" onPress={onRestart}>
          Study again
        </Button>
        <Button mode="outlined" onPress={onBack}>
          Back to topic
        </Button>
      </View>
    </ScrollView>
  );
};
