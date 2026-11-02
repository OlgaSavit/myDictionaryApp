import { useState } from "react";
import { Animated, View } from "react-native";
import { Button, Card, Text, TextInput, useTheme } from "react-native-paper";
import { WordItemType } from "@/features/topics/types";
import { checkWrittenAnswer } from "../../checkWrittenAnswer";
import { getStyles } from "./styles";

type CheckState = "idle" | "correct" | "wrong";

type Props = {
  word: WordItemType;
  onCheck: (correct: boolean) => void;
  animatedStyle?: { opacity: Animated.Value; backgroundColor: string };
};

export const WriteCard = ({ word, onCheck, animatedStyle }: Props) => {
  const theme = useTheme();
  const styles = getStyles(theme);
  const [input, setInput] = useState("");
  const [checkState, setCheckState] = useState<CheckState>("idle");

  const handleCheck = () => {
    if (!input.trim()) return;
    const correct = checkWrittenAnswer(input, word.word);
    setCheckState(correct ? "correct" : "wrong");
    onCheck(correct);
  };

  const inputColor = (() => {
    if (checkState === "correct") return theme.colors.tertiary;
    if (checkState === "wrong") return theme.colors.error;
    return undefined;
  })();

  return (
    <View key={word.id}>
      <Card mode="contained" style={styles.card}>
        <Card.Content style={styles.content}>
          <Text variant="headlineMedium" style={styles.translateText}>
            {word.wordTranslate}
          </Text>

          <TextInput
            mode="outlined"
            label="Type in English"
            value={input}
            onChangeText={setInput}
            autoFocus
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
            onSubmitEditing={handleCheck}
            editable={checkState === "idle"}
            outlineColor={inputColor}
            activeOutlineColor={inputColor}
            accessibilityLabel="Type the English word"
            accessibilityHint={`Translation shown: ${word.wordTranslate}`}
          />

          {checkState === "wrong" ? (
            <Text variant="bodyLarge" style={styles.correctAnswer}>
              Correct: {word.word}
            </Text>
          ) : null}

          <Button
            mode="contained"
            style={styles.checkButton}
            disabled={!input.trim() || checkState !== "idle"}
            onPress={handleCheck}
          >
            Check
          </Button>
        </Card.Content>
      </Card>

      {animatedStyle ? (
        <Animated.View style={[styles.feedbackOverlay, animatedStyle]} />
      ) : null}
    </View>
  );
};