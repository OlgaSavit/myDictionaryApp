import HomeScreen from "@/screens/home/HomeScreen";
import { Icon, useTheme } from "react-native-paper";
import { createMaterialBottomTabNavigator } from "react-native-paper/react-navigation";
import TopicScreen from "@/screens/topic/TopicScreen";
import { APP_ROUTER_PATH } from "@/constants/router";
import SettingsScreen from "@/screens/Settings";
import { getTabsScreenOptions } from "@/app/navigation/getTabsScreenOptions";
import { NavigationProp, ParamListBase } from "@react-navigation/native";

const Tab = createMaterialBottomTabNavigator();
export default function TabsNavigator() {
  const theme=useTheme();
  return (
    <Tab.Navigator
      screenListeners={({
        route,
        navigation,
      }: {
        route: { name: string };
        navigation: NavigationProp<ParamListBase>;
      }) => ({
        focus: () => {
          const parentNavigation = navigation.getParent() ?? navigation;
          parentNavigation.setOptions(
            getTabsScreenOptions(route.name, parentNavigation),
          );
        },
      })}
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
