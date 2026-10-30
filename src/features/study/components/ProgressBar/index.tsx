import { useEffect, useRef } from "react";
import { Animated, View } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { getStyles } from "./styles";

type Props = {
  current: number;
  total: number;
};

export const ProgressBar = ({ current, total }: Props) => {
  const theme = useTheme();
  const styles = getStyles(theme);
  const widthAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const ratio = total === 0 ? 0 : current / total;
    Animated.timing(widthAnim, {
      toValue: ratio,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [current, total, widthAnim]);

  const fillStyle = {
    width: widthAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ["0%", "100%"],
    }),
  };

  return (
    <View style={styles.wrapper}>
      <Text variant="labelMedium" style={styles.label}>
        {total === 0 ? "No words" : `Checking ${current} of ${total}`}
      </Text>
      <View
        style={styles.track}
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: total, now: current }}
      >
        <Animated.View style={[styles.fill, fillStyle]} />
      </View>
    </View>
  );
};