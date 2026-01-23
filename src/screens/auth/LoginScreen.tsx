import { Text, View } from "react-native";
import {  TextInput } from "react-native-paper";
import { useState } from "react";
import ScreenLayout from "@/shared/ui/ScreenLayout";

function LoginScreen() {
  const [text,setText]=useState("");
  return (
    <ScreenLayout>
      <Text>Auth Screen 📘</Text>
      <TextInput
        label="Email"
        value={text}
        onChangeText={(text) => setText(text)}
      />

    </ScreenLayout>
  );

}
export default LoginScreen;