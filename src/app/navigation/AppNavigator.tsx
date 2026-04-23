import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProfileScreen from "@/screens/Profile";
import TabsNavigator from "@/components/ui/BottomTabs";
import {  getHeaderTitle } from "@react-navigation/elements";

import { getFocusedRouteNameFromRoute } from "@react-navigation/native";

import HeaderPanel from "@/components/ui/layout/HeaderPanel";
import { APP_ROUTER_PATH, ROUTE_TITLES } from "@/constants/router";
import { getTabsScreenOptions } from "@/app/navigation/getTabsScreenOptions";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        header: ({ options, route, back }) => {
          return (
            <HeaderPanel
              {...options}
              back={back}
              routeName={route.name}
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
          return getTabsScreenOptions(routeName, navigation);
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
