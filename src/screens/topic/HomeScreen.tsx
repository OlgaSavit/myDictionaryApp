import { View, Text, TouchableOpacity } from "react-native";
import ScreenLayout from "@/components/ui/layout/ScreenLayout";
import { useNavigation } from "@react-navigation/native";
import { Navigation } from "@/types/navigation";
import { APP_ROUTER_PATH } from "@/constants/router";

const TopicScreen=()=>{
  const navigation = useNavigation<Navigation>();
  return<ScreenLayout>
    <Text>Topic</Text>
    <TouchableOpacity onPress={()=>{
      navigation.navigate(APP_ROUTER_PATH.tabs,{
        screen:APP_ROUTER_PATH.home
      })
    }}>
      <Text>Home</Text>
    </TouchableOpacity>
  </ScreenLayout>
}
export default TopicScreen;