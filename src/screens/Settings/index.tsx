import { View } from "react-native";
import ScreenLayout from "@/components/ui/layout/ScreenLayout";
import { Text, Switch, Divider } from "react-native-paper";
import { useUIStore } from "@/store/ui/store";
import WrapperHorizontal from "@/components/ui/layout/WrapperHorizontal";

const SettingsScreen=()=>{
  const themeMode = useUIStore((s) => s.themeMode);
  const toggleTheme = useUIStore((s) => s.toggleTheme);

  return (
    <ScreenLayout>
      <WrapperHorizontal>
        <View >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent:'space-between',
              gap: 16,
              paddingVertical: 16,
            }}
          >
            <Text variant={"titleMedium"}>Dark theme</Text>
            <Switch value={themeMode === "dark"} onValueChange={toggleTheme} />
          </View>
          <Divider />
        </View>
      </WrapperHorizontal>
    </ScreenLayout>
  );
}
export default SettingsScreen;