import { View, Text } from "react-native";
import ScreenLayout from "@/shared/ui/ScreenLayout";
import { Button, Switch } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { APP_ROUTER_PATH } from "../../../constants/router";
import { Navigation } from "@/types/navigation";
import { useTheme } from "../../../hooks/useTheme";
import { useUIStore } from "@/store/ui/store";

const HomeScreen=()=>{
  const navigation = useNavigation<Navigation>();
  const theme = useTheme();
  const themeMode = useUIStore((s) => s.themeMode);
  const toggleTheme = useUIStore((s) => s.toggleTheme);

  console.log("theme1", theme);

  return (
    <ScreenLayout>
      <Text>Home</Text>
      <Button
        onPress={() => {
          navigation.navigate(APP_ROUTER_PATH.profile);
        }}
      >
        Profile
      </Button>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <Text>dark theme</Text>
        <Switch value={themeMode === "dark"} onValueChange={toggleTheme} />
      </View>
    </ScreenLayout>
  );
}
export default HomeScreen;