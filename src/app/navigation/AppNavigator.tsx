import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProfileScreen from "@/screens/Profile";
import TabsNavigator from "@/app/navigation/BottomTabs";
import HeaderPanel from "@/components/ui/layout/HeaderPanel";
import { APP_ROUTER_PATH, ROUTE_TITLES } from "@/constants/router";
import { RootStackParamList } from "@/types/navigation";
import { StudyScreen } from "@/screens/study/StudyScreen/StudyScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator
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
      <Stack.Screen
        name={APP_ROUTER_PATH.tabs}
        component={TabsNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={APP_ROUTER_PATH.profile}
        component={ProfileScreen}
        options={{
          headerTitle: ROUTE_TITLES[APP_ROUTER_PATH.profile],
        }}
      />
      <Stack.Screen
        name={APP_ROUTER_PATH.study}
        component={StudyScreen}
        options={{
          headerTitle: ROUTE_TITLES[APP_ROUTER_PATH.study],
        }}
      />
    </Stack.Navigator>
  );
}