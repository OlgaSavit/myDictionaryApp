import {
  CompositeNavigationProp,
  NavigatorScreenParams,
} from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { APP_ROUTER_PATH } from "@/constants/router";

export type HomeStackParamList = {
  [APP_ROUTER_PATH.home]: undefined;
};

export type TopicStackParamList = {
  [APP_ROUTER_PATH.topicList]: undefined;
  [APP_ROUTER_PATH.topicPinned]: undefined;
  [APP_ROUTER_PATH.topicFilter]: undefined;
};

export type SettingsStackParamList = {
  [APP_ROUTER_PATH.settings]: undefined;
};

export type TabsParamList = {
  [APP_ROUTER_PATH.home]: NavigatorScreenParams<HomeStackParamList> | undefined;
  [APP_ROUTER_PATH.topic]: NavigatorScreenParams<TopicStackParamList> | undefined;
  [APP_ROUTER_PATH.settings]: NavigatorScreenParams<SettingsStackParamList> | undefined;
};

export type RootStackParamList = {
  [APP_ROUTER_PATH.tabs]: NavigatorScreenParams<TabsParamList>;
  [APP_ROUTER_PATH.profile]: undefined;
};

export type RootNavigation = NativeStackNavigationProp<RootStackParamList>;
export type TopicNavigation = NativeStackNavigationProp<TopicStackParamList>;

export type HomeScreenNavigation = CompositeNavigationProp<
  NativeStackNavigationProp<HomeStackParamList, typeof APP_ROUTER_PATH.home>,
  RootNavigation
>;
