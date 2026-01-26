import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProfileScreen from "@/screens/Profile";
import TabsNavigator from "@/components/ui/BottomTabs";
import {  getHeaderTitle } from "@react-navigation/elements";

import {  TouchableOpacity } from "react-native";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";
import {  Avatar } from "react-native-paper";

import HeaderPanel from "@/components/ui/layout/HeaderPanel";
import { APP_ROUTER_PATH, ROUTE_TITLES } from "@/constants/router";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        header: ({ options, route }) => {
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
          const routeName =
            getFocusedRouteNameFromRoute(route) ?? APP_ROUTER_PATH.home;
          return {
            title: ROUTE_TITLES[routeName],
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
        options={{
          headerTitle: ROUTE_TITLES[APP_ROUTER_PATH.profile],
        }}
      />
    </Stack.Navigator>
  );
}
