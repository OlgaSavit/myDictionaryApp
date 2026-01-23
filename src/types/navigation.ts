import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { APP_ROUTER_PATH } from "../../constants/router";
import { NavigatorScreenParams } from "@react-navigation/native";


export type TabsParamList = {
  [APP_ROUTER_PATH.home]: undefined;
  [APP_ROUTER_PATH.topicList]: undefined;
};
export type RootStackParamList = {
  [APP_ROUTER_PATH.tabs]: NavigatorScreenParams<TabsParamList>;
  [APP_ROUTER_PATH.profile]: undefined;
};
export type Navigation = NativeStackNavigationProp<RootStackParamList>;