import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProfileScreen from "@/screens/Profile";
import TabsNavigator from "@/shared/ui/BottomTabs";
import {  getHeaderTitle } from "@react-navigation/elements";
import HeaderPanel from "@/shared/ui/HeaderPanel";
import { Text, TouchableOpacity } from "react-native";
import { getFocusedRouteNameFromRoute, useNavigation } from "@react-navigation/native";
import {  Avatar } from "react-native-paper";
import { APP_ROUTER_PATH } from "constants/router";
import { Navigation } from "@/types/navigation";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        header: ({ options, route, back }) => {
          return (
            <HeaderPanel
              {...options}
              title={getHeaderTitle(options, route.name)}
            />
          );
        },
      }}
    >
      <Stack.Screen
        name={APP_ROUTER_PATH.tabs}
        component={TabsNavigator}
        options={({ route, navigation }) => {
          const routeName = getFocusedRouteNameFromRoute(route) ?? "HomeScreen";
          return {
            title: routeName,
            headerLeft: (props) => {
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
        }}
      />
      <Stack.Screen
        name={APP_ROUTER_PATH.profile}
        component={ProfileScreen}

      />
    </Stack.Navigator>
  );
}
