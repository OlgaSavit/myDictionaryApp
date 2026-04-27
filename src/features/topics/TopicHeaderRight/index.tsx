import { View } from "react-native";
import { IconButton } from "@/components/ui/IconButton";

type TopicHeaderRightProps = {
  onlyMy: boolean;
  showPinned: boolean;
  onToggleOnlyMy: () => void;
  onToggleShowPinned: () => void;
};

export const TopicHeaderRight = ({
  onlyMy,
  showPinned,
  onToggleOnlyMy,
  onToggleShowPinned,
}: TopicHeaderRightProps) => {
  return (
    <View style={{ flexDirection: "row", flexShrink: 1 }}>
      <IconButton
        onPress={onToggleShowPinned}
        icon={showPinned ? "eye-outline" : "eye-off-outline"}
      />
      <IconButton
        onPress={onToggleOnlyMy}
        icon={onlyMy ? "account" : "account-group"}
      />
    </View>
  );
};
