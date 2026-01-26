import HomeScreen from "@/screens/home/HomeScreen";
import { Icon, MD3Colors, useTheme } from "react-native-paper";
import { createMaterialBottomTabNavigator } from "react-native-paper/react-navigation";
import TopicScreen from "@/screens/topic/HomeScreen";
import { APP_ROUTER_PATH } from "@/constants/router";
import SettingsScreen from "@/screens/Settings";

const Tab = createMaterialBottomTabNavigator();
export default function TabsNavigator() {
  const theme=useTheme();
  return (
    <Tab.Navigator

    >
      <Tab.Screen
        name={APP_ROUTER_PATH.home}
        component={HomeScreen}
        options={{
          title: "Home",
          tabBarIcon: () => <Icon source={"home"} size={20} />,
        }}
      />
      <Tab.Screen
        name={APP_ROUTER_PATH.topicList}
        component={TopicScreen}
        options={{
          title: "Topic",
          tabBarIcon: () => <Icon source={"account"} size={20} />,
        }}
      />
      <Tab.Screen
        name={APP_ROUTER_PATH.settings}
        component={SettingsScreen}
        options={{
          title: "Settings",
          tabBarIcon: () => <Icon source={"cog"} size={20} />,
        }}
      />
    </Tab.Navigator>
  );
}