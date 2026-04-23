import { TouchableOpacity } from "react-native";
import { Avatar } from "react-native-paper";
import { NativeStackNavigationOptions } from "@react-navigation/native-stack";
import { APP_ROUTER_PATH, ROUTE_TITLES } from "@/constants/router";
import { NavigationProp, ParamListBase } from "@react-navigation/native";

export function getTabsScreenOptions(
  routeName: string,
  navigation: NavigationProp<ParamListBase>,
): NativeStackNavigationOptions {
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
