import {  View } from "react-native";
import { styles } from "./styles";
import FormTextInput from "@/components/ui/form/FormTextInput";



const LoginForm = () => {
  return (
    <View style={styles.wrapperGroup}>
      <FormTextInput
        name="email"
        label="Email"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <FormTextInput
        name="password"
        label="Password"
        secureTextEntry
      />
    </View>
  );
}
export default LoginForm


