import { View } from "react-native";
import { IconButton } from "@/components/ui/IconButton";

type TopicHeaderRightProps = {
  onlyMy: boolean;
  onToggleOnlyMy: () => void;
  onOpenPinned: () => void;
};

export const TopicHeaderRight = ({
  onlyMy,
  onToggleOnlyMy,
  onOpenPinned,
}: TopicHeaderRightProps) => {
  return (
    <View style={{ flexDirection: "row", flexShrink: 1 }}>
      <IconButton onPress={onOpenPinned} icon="pin" />
      <IconButton
        onPress={onToggleOnlyMy}
        icon={onlyMy ? "account" : "account-group"}
      />

    </View>
  );
};
