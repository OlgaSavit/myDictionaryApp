import {
  CompositeNavigationProp,
  NavigatorScreenParams,
} from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { APP_ROUTER_PATH } from "@/constants/router";
import { TopicItem, WordItemType } from "@/features/topics/types";

export type HomeStackParamList = {
  [APP_ROUTER_PATH.home]: undefined;
};

export type TopicStackParamList = {
  [APP_ROUTER_PATH.topicList]: undefined;
  [APP_ROUTER_PATH.topic]: { topicId: string | number, topicTitle?: string };
  [APP_ROUTER_PATH.topicPinned]: undefined;
  [APP_ROUTER_PATH.topicFilter]: undefined;
  [APP_ROUTER_PATH.topicForm]:
    | { mode: "create" }
    | { mode: "edit"; topic: TopicItem };
  [APP_ROUTER_PATH.wordForm]:
    | { mode: "create"; topicId: number; initialWord?: string }
    | { mode: "edit"; topicId: number; word: WordItemType };
};

export type SettingsStackParamList = {
  [APP_ROUTER_PATH.settings]: undefined;
};

export type TabsParamList = {
  [APP_ROUTER_PATH.home]: NavigatorScreenParams<HomeStackParamList> | undefined;
  [APP_ROUTER_PATH.topicTab]: NavigatorScreenParams<TopicStackParamList> | undefined;
  [APP_ROUTER_PATH.settings]: NavigatorScreenParams<SettingsStackParamList> | undefined;
};

export type RootStackParamList = {
  [APP_ROUTER_PATH.tabs]: NavigatorScreenParams<TabsParamList>;
  [APP_ROUTER_PATH.profile]: undefined;
  [APP_ROUTER_PATH.study]: { topicId: number; topicTitle?: string };
};

export type RootNavigation = NativeStackNavigationProp<RootStackParamList>;
export type TopicNavigation = NativeStackNavigationProp<TopicStackParamList>;

export type HomeScreenNavigation = CompositeNavigationProp<
  NativeStackNavigationProp<HomeStackParamList, typeof APP_ROUTER_PATH.home>,
  RootNavigation
>;

export type TopicScreenNavigation = CompositeNavigationProp<
  NativeStackNavigationProp<TopicStackParamList, typeof APP_ROUTER_PATH.topic>,
  RootNavigation
>;