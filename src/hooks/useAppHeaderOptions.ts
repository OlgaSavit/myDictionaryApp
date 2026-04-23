import { useFocusEffect, useRoute } from "@react-navigation/native";
import { NativeStackNavigationOptions } from "@react-navigation/native-stack";
import { useCallback } from "react";
import { APP_ROUTER_PATH } from "@/constants/router";
import { Navigation } from "@/types/navigation";
import { useNavigation } from "@react-navigation/native";

const TAB_ROUTES = new Set<string>([
  APP_ROUTER_PATH.home,
  APP_ROUTER_PATH.topicList,
  APP_ROUTER_PATH.settings,
]);

export default function useAppHeaderOptions(
  optionsFactory: () => NativeStackNavigationOptions,
) {
  const navigation = useNavigation<Navigation>();
  const route = useRoute();

  useFocusEffect(
    useCallback(() => {
      const options = optionsFactory();
      const targetNavigation = TAB_ROUTES.has(route.name)
        ? navigation.getParent()
        : navigation;

      targetNavigation?.setOptions(options);

      return () => {
        targetNavigation?.setOptions({
          headerLeft: undefined,
          headerRight: undefined,
          title: undefined,
          headerTitle: undefined,
        });
      };
    }, [navigation, optionsFactory, route.name]),
  );
}
