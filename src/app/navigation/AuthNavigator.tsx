import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '@/screens/auth/LoginScreen';
import RegistrationScreen from '@/screens/auth/RegistrationScreen';
import React from 'react';
import HeaderPanel from '@/components/ui/layout/HeaderPanel';

const Stack = createNativeStackNavigator();

export default function AuthNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        header: ({ options, route, back, navigation }) => {
          return (
            <HeaderPanel options={options} route={route} back={back} navigation={navigation} />
          );
        },
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen
        name="Registration"
        component={RegistrationScreen}
        options={{ title: 'Registration' }}
      />
    </Stack.Navigator>
  );
}
