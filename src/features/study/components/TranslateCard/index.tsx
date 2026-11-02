import { useState } from "react";
import { Animated, TouchableOpacity, View } from "react-native";
import { Button, Card, Icon, Text, useTheme } from "react-native-paper";
import { WordItemType } from "@/features/topics/types";
import { getStyles } from "./styles";

type CheckState = "idle" | "correct" | "wrong";

type Props = {
  word: WordItemType;
  options: string[];
  onCheck: (correct: boolean) => void;
  animatedStyle?: { opacity: Animated.Value; backgroundColor: string };
};

export const TranslateCard = ({ word, options, onCheck, animatedStyle }: Props) => {
  const theme = useTheme();
  const styles = getStyles(theme);
  const [selected, setSelected] = useState<string | null>(null);
  const [checkState, setCheckState] = useState<CheckState>("idle");

  const handleCheck = () => {
    if (selected === null) return;
    const correct = selected === word.wordTranslate;
    setCheckState(correct ? "correct" : "wrong");
    onCheck(correct);
  };

  const getOptionStyle = (option: string) => {
    if (checkState === "idle") {
      return selected === option ? styles.optionSelected : null;
    }
    if (option === word.wordTranslate) return styles.optionCorrect;
    if (option === selected) return styles.optionWrong;
    return null;
  };

  const getOptionIcon = (option: string): string | null => {
    if (checkState === "idle") return null;
    if (option === word.wordTranslate) return "check-circle-outline";
    if (option === selected) return "close-circle-outline";
    return null;
  };

  const getOptionIconColor = (option: string): string => {
    if (option === word.wordTranslate) return theme.colors.tertiary;
    return theme.colors.error;
  };

  return (
    <View>
      <Card mode="contained" style={styles.card}>
        <Card.Content style={styles.content}>
          <Text variant="headlineMedium" style={styles.wordText}>
            {word.word}
          </Text>

          <View
            style={styles.optionsList}
            accessibilityRole="radiogroup"
            accessibilityLabel="Translation options"
          >
            {options.map((option) => {
              const icon = getOptionIcon(option);
              return (
                <TouchableOpacity
                  key={option}
                  style={[styles.option, getOptionStyle(option)]}
                  onPress={() => {
                    if (checkState !== "idle") return;
                    setSelected(option);
                  }}
                  accessibilityRole="radio"
                  accessibilityLabel={option}
                  accessibilityState={{ checked: selected === option }}
                  disabled={checkState !== "idle"}
                >
                  <Text variant="bodyLarge" style={styles.optionText}>
                    {option}
                  </Text>
                  {icon ? (
                    <Icon
                      source={icon}
                      size={20}
                      color={getOptionIconColor(option)}
                    />
                  ) : null}
                </TouchableOpacity>
              );
            })}
          </View>

          <Button
            mode="contained"
            style={styles.checkButton}
            disabled={selected === null || checkState !== "idle"}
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