import { NavigationContainer, useNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AppNavigator from "./AppNavigator";
import AuthNavigator from "./AuthNavigator";


const Stack = createNativeStackNavigator();



export default function RootNavigator( ) {
  const isAuth = false;
  return (
    <NavigationContainer>
      {isAuth ? <AppNavigator  /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
