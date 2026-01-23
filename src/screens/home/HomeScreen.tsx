import { View, Text } from "react-native";
import ScreenLayout from "@/shared/ui/ScreenLayout";
import { Button } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { APP_ROUTER_PATH } from "../../../constants/router";
import { Navigation } from "@/types/navigation";

const HomeScreen=()=>{
  const navigation = useNavigation<Navigation>();

  return (
    <ScreenLayout>
      <Text>Home</Text>
      <Button onPress={()=>{navigation.navigate(APP_ROUTER_PATH.profile);}}>
        Profile
      </Button>
    </ScreenLayout>
  );
}
export default HomeScreen;