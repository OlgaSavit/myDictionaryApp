import { View } from "react-native";
import { getStyles } from "./styles";
import { Menu, useTheme, Text, Switch } from "react-native-paper";
import { useState } from "react";

type Props = {
  onClose: () => void;
  onCreateWord: () => void;
  wordVisible: boolean;
  translationVisible: boolean;
  toggleVisibleState: ({ key }: { key: "word" | "translation" }) => void;
  isShared: boolean;
  isMyTopic: boolean;
  onShare: () => void;
};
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

export const TopicMenu = ({
  onClose,
  onCreateWord,
  wordVisible,
  translationVisible,
  toggleVisibleState,
  isShared,
  isMyTopic,
  onShare,
}: Props) => {
  const theme = useTheme();
  const styles = getStyles(theme);
  return (
    <View style={styles.wrapper}>
      {isMyTopic ? (
        <>
          <Menu.Item leadingIcon="plus" onPress={onCreateWord} title="Create Word" />
          <Menu.Item
            leadingIcon="book-plus-multiple-outline"
            onPress={() => {}}
            title="Create by Topic"
          />
        </>
      ) : null}
      <Menu.Item
        onPress={() => toggleVisibleState({ key: "word" })}
        title={<SwitchComponent label={"Show word"} value={wordVisible} />}
      ></Menu.Item>
      <Menu.Item
        onPress={() => toggleVisibleState({ key: "translation" })}
        title={
          <SwitchComponent
            label={"Show translation"}
            value={translationVisible}
          />
        }
      />
      {isMyTopic ? (
        <Menu.Item
          leadingIcon="share-variant"
          onPress={isShared ? undefined : onShare}
          disabled={isShared}
          title={isShared ? "Shared" : "Share topic"}
        />
      ) : null}
    </View>
  );
};
