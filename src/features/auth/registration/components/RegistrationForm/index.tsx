import { View } from "react-native";
import { styles } from "./styles";
import FormTextInput from "@/components/ui/form/FormTextInput";
import { HelperText } from "react-native-paper";
import { useFormContext } from "react-hook-form";

const RegistrationForm = () => {
  const {
    formState: { errors },
  } = useFormContext();
  const serverMessage =
    typeof errors.root?.server?.message === "string"
      ? errors.root.server.message
      : undefined;

  return (
    <View style={styles.wrapperGroup}>
      <FormTextInput name="name" label="Name" />
      <FormTextInput
        name="email"
        label="Email"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <FormTextInput name="password" label="Password" secureTextEntry />
      <FormTextInput
        name="passwordConfirmation"
        label="Confirm Password"
        secureTextEntry
      />
      {!!serverMessage && (
        <HelperText type="error" visible>
          {serverMessage}
        </HelperText>
      )}
    </View>
  );
};
export default RegistrationForm;
