import HomeScreen from "@/screens/home/HomeScreen";
import { Icon, MD3Colors } from 'react-native-paper';
import { createMaterialBottomTabNavigator } from "react-native-paper/react-navigation";
import TopicScreen from "@/screens/topic/HomeScreen";
import { APP_ROUTER_PATH } from "../../../../constants/router";

const Tab = createMaterialBottomTabNavigator();
export default function TabsNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name={APP_ROUTER_PATH.home}
        component={HomeScreen}
        options={{
          title: "Home",
          tabBarIcon: () => (
            <Icon source={"home"} color={MD3Colors.error50} size={20} />
          ),
        }}
      />
      <Tab.Screen
        name={APP_ROUTER_PATH.topicList}
        component={TopicScreen}
        options={{
          title: "Topic",
          tabBarIcon: () => (
            <Icon source={"account"} color={MD3Colors.error50} size={20} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}