import { TouchableOpacity, View } from "react-native";
import { Avatar, IconButton } from "react-native-paper";
import { NativeStackNavigationOptions } from "@react-navigation/native-stack";
import { APP_ROUTER_PATH, ROUTE_TITLES } from "@/constants/router";
import { NavigationProp, ParamListBase } from "@react-navigation/native";
import { defaultColors } from "@/theme";
import { TopicHeaderRight } from "@/features/topics/TopicHeaderRight";

export function getTabsScreenOptions(
  routeName: string,
  navigation: NavigationProp<ParamListBase>,
): NativeStackNavigationOptions {
  switch (routeName) {
    case APP_ROUTER_PATH.topicList:
      return {
        headerTitle: "Topic",
        headerLeft: () => (
          <View style={{ flexShrink: 1 }}>
            <IconButton
              onPress={() => {
                console.log("topic left");
              }}
              iconColor={defaultColors.violet}
              icon="plus-circle-outline"
            />
          </View>
        ),
      };
    default:
      return {
        title: ROUTE_TITLES[routeName],
        headerLeft: undefined,
        headerRight: () => {
          return (
            <TouchableOpacity
              onPress={() => {
                navigation.navigate(APP_ROUTER_PATH.profile);
              }}
            >
              <Avatar.Icon size={24} icon="account" />
            </TouchableOpacity>
          );
        },
      };
  }

}
