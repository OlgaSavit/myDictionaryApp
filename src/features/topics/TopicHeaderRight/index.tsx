import { View } from "react-native";

import { useState } from "react";
import { IconButton } from "react-native-paper";
import { defaultColors } from "@/theme";

export const TopicHeaderRight=()=>{
  const [onlyMy, setOnlyMy] = useState<Boolean>(true);
  const [showPinned, setShowPinned] = useState<Boolean>(true);

  return (
    <View style={{ flexDirection: "row", flexShrink: 1 }}>
      <IconButton
        onPress={() => {
          setShowPinned((prevState) => !prevState);
        }}
        icon={showPinned ? "eye-outline" : "eye-off-outline"}
      />
      <IconButton
        onPress={() => {
          setOnlyMy((prevState) => !prevState);
        }}
        icon={onlyMy ? "account" : "account-group"}
      />
    </View>
  );

}