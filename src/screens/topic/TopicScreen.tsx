
import ScreenLayout from "@/components/ui/layout/ScreenLayout";
import { TopicsLayout } from "@/features/topics/TopicsLayout";
import { Text, Icon, Button, IconButton, MD2Colors } from "react-native-paper";
import useAppHeaderOptions from "@/hooks/useAppHeaderOptions";
import { View } from "react-native";
import { defaultColors } from "@/theme";
import { useState } from "react";

const TopicScreen=()=>{
  const [onlyMy,setOnlyMy]=useState<Boolean>(true);
  const [showPinned,setShowPinned]=useState<Boolean>(true);

  useAppHeaderOptions(() => ({
    headerLeft: () => (
      <View style={{ flexShrink: 1}}>
        <IconButton
          onPress={() => {
            console.log("topic left");
          }}
          iconColor={defaultColors.violet}
          icon="plus-circle-outline"
        />
      </View>
    ),
    headerRight: () => (
      <View
        style={{ flexDirection: "row", flexShrink: 1}}
      >
        <IconButton
          onPress={() => {
            setShowPinned((prevState) => !prevState);
          }}
          iconColor={defaultColors.violet}
          icon={showPinned ? "eye-outline" : "eye-off-outline"}
        />
          <IconButton
            onPress={() => {
              setOnlyMy((prevState) => !prevState);
            }}
            iconColor={defaultColors.violet}
            icon={onlyMy ? "account" : "account-group"}
          />
      </View>
    ),
  }));
  return<ScreenLayout>
    <TopicsLayout/>
  </ScreenLayout>
}
export default TopicScreen;
