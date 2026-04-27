import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "react-native-paper";

type Props = {
  children: ReactNode;
};
export default function ScreenLayout({ children }: Props) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.container,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
