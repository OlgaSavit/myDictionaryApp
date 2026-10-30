import HomeScreen from "@/screens/home/HomeScreen";
import { Icon, useTheme } from "react-native-paper";
import { createMaterialBottomTabNavigator } from "react-native-paper/react-navigation";
import TopicListScreen from "@/screens/topic/TopicListScreen/TopicListScreen";
import PinnedTopicsScreen from "@/screens/topic/PinnedTopicsScreen/PinnedTopicsScreen";
import TopicFilterScreen from "@/screens/topic/TopicFilterScreen/TopicFilterScreen";
import TopicFormScreen from "@/screens/topic/TopicFormScreen/TopicFormScreen";
import { TopicScreen } from "@/screens/topic/TopicScreen/TopicScreen";
import WordFormScreen from "@/screens/words/WordFormScreen/WordFormScreen";
import { StudyScreen } from "@/screens/study/StudyScreen/StudyScreen";
import { APP_ROUTER_PATH, ROUTE_TITLES } from "@/constants/router";
import SettingsScreen from "@/screens/Settings";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HeaderPanel from "@/components/ui/layout/HeaderPanel";
import {
  HomeStackParamList,
  SettingsStackParamList,
  TabsParamList,
  TopicStackParamList,
} from "@/types/navigation";


const Tab = createMaterialBottomTabNavigator<TabsParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const TopicStack = createNativeStackNavigator<TopicStackParamList>();
const SettingsStack = createNativeStackNavigator<SettingsStackParamList>();

function HomeTabStack() {
  return (
    <HomeStack.Navigator
      screenOptions={{
        header: ({ options, route, back, navigation }) => {
          return (
            <HeaderPanel
              options={options}
              route={route}
              back={back}
              navigation={navigation}
            />
          );
        },
      }}
    >
      <HomeStack.Screen
        name={APP_ROUTER_PATH.home}
        component={HomeScreen}
        options={{
          headerTitle: ROUTE_TITLES[APP_ROUTER_PATH.home],
        }}
      />
    </HomeStack.Navigator>
  );
}

function TopicTabStack() {
  return (
    <TopicStack.Navigator
      screenOptions={{
        header: ({ options, route, back, navigation }) => {
          return (
            <HeaderPanel
              options={options}
              route={route}
              back={back}
              navigation={navigation}
            />
          );
        },
      }}
    >
      <TopicStack.Screen
        name={APP_ROUTER_PATH.topicList}
        component={TopicListScreen}
        options={{
          headerTitle: ROUTE_TITLES[APP_ROUTER_PATH.topicList],
        }}
      />
      <TopicStack.Screen
        name={APP_ROUTER_PATH.topicPinned}
        component={PinnedTopicsScreen}
        options={{
          headerTitle: ROUTE_TITLES[APP_ROUTER_PATH.topicPinned],
        }}
      />
      <TopicStack.Screen
        name={APP_ROUTER_PATH.topicFilter}
        component={TopicFilterScreen}
        options={{
          headerTitle: ROUTE_TITLES[APP_ROUTER_PATH.topicFilter],
        }}
      />
      <TopicStack.Screen
        name={APP_ROUTER_PATH.topicForm}
        component={TopicFormScreen}
        options={{
          headerTitle: ROUTE_TITLES[APP_ROUTER_PATH.topicForm],
        }}
      />
      <TopicStack.Screen
        name={APP_ROUTER_PATH.topic}
        component={TopicScreen}
        options={{
          headerTitle: ROUTE_TITLES[APP_ROUTER_PATH.topicForm],
        }}
      />
      <TopicStack.Screen
        name={APP_ROUTER_PATH.wordForm}
        component={WordFormScreen}
        options={{
          headerTitle: ROUTE_TITLES[APP_ROUTER_PATH.wordForm],
        }}
      />
      <TopicStack.Screen
        name={APP_ROUTER_PATH.study}
        component={StudyScreen}
        options={{
          headerTitle: ROUTE_TITLES[APP_ROUTER_PATH.study],
        }}
      />
    </TopicStack.Navigator>
  );
}

function SettingsTabStack() {
  return (
    <SettingsStack.Navigator
      screenOptions={{
        header: ({ options, route, back, navigation }) => {
          return (
            <HeaderPanel
              options={options}
              route={route}
              back={back}
              navigation={navigation}
            />
          );
        },
      }}
    >
      <SettingsStack.Screen
        name={APP_ROUTER_PATH.settings}
        component={SettingsScreen}
        options={{
          headerTitle: ROUTE_TITLES[APP_ROUTER_PATH.settings],
        }}
      />
    </SettingsStack.Navigator>
  );
}

export default function TabsNavigator() {
  const theme = useTheme();

  return (
    <Tab.Navigator
      activeColor={theme.colors.primary}
      inactiveColor={theme.colors.onSurfaceVariant}
      barStyle={{ backgroundColor: theme.colors.elevation.level2 }}
    >
      <Tab.Screen
        component={HomeTabStack}
        name={APP_ROUTER_PATH.home}
        options={{
          title: "Home",
          tabBarIcon: () => <Icon source={"home"} size={20} />,
        }}
      />
      <Tab.Screen
        component={TopicTabStack}
        name={APP_ROUTER_PATH.topic}
        options={{
          title: "Topic",
          tabBarIcon: () => <Icon source={"list-box"} size={20} />,
        }}
      />
      <Tab.Screen
        component={SettingsTabStack}
        name={APP_ROUTER_PATH.settings}
        options={{
          title: "Settings",
          tabBarIcon: () => <Icon source={"cog"} size={20} />,
        }}
      />
    </Tab.Navigator>
  );
}
