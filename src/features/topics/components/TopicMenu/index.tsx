import { View } from "react-native";
import { getStyles } from "./styles";
import { Menu, useTheme, Text, Switch } from "react-native-paper";
import { useState } from "react";

type Props = {
  onClose: () => void;
}
type SwitchProps = {
  label: string;
  value: boolean;
}

const SwitchComponent = ({ label, value }: SwitchProps) => {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 2 }}>
      <Switch
        value={value}
        style={{ transform: [{ scale: 0.65 }], marginLeft: -16 }}
      />
      <Text variant={"bodyLarge"}>{label}</Text>
    </View>
  );
};

export const TopicMenu = ({ onClose }: Props) => {
  const theme = useTheme();
  const styles = getStyles(theme);
  const [showWord, setShowWord] = useState<boolean>(false);
  const [showTranslation, setShowTranslation] = useState<boolean>(false);

  return (
    <View style={styles.wrapper}>
      <Menu.Item
        leadingIcon="plus"
        onPress={() => {}}
        title="Create Topic"
      />
      <Menu.Item
        leadingIcon="book-plus-multiple-outline"
        onPress={() => {}}
        title="Create by Topic"
      />
      <Menu.Item
        onPress={() => setShowWord(!showWord)}
        title={<SwitchComponent label={"Hide word"} value={showWord} />}
      ></Menu.Item>
      <Menu.Item
        onPress={() => {
          setShowTranslation(!showTranslation);
        }}
        title={
          <SwitchComponent label={"Hide translation"} value={showTranslation} />
        }
      />
      <Menu.Item
        leadingIcon="share-variant"
        onPress={() => {}}
        title="Share topic"
      />
    </View>
  );
};
