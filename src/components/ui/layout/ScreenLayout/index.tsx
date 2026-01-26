import { ReactNode } from "react";
import { SafeAreaView, StatusBar, StyleSheet, View } from "react-native";


type Props = {
  children: ReactNode;
};
export default function ScreenLayout({ children }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <View
        style={{
          flex: 1,

        }}
      >
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 16,
  },
});
