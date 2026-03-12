import { Button } from "react-native-paper";
import FormScreenLayout from "@/components/ui/layout/FormScreenLayout";
import LoginForm from "@/features/auth/login/components/LoginForm";
import { FormProvider } from "react-hook-form";
import { useLogin } from "@/features/auth/login/hooks/useLogin";
import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";

function LoginScreen() {
  const { methods, submit, isLoading } = useLogin();
  const navigation = useNavigation();
  return (
    <FormProvider {...methods}>
      <FormScreenLayout
        footer={
          <View style={{ gap: 8 }}>
            <Button
              mode="outlined"
              onPress={submit}
              loading={isLoading}
              disabled={isLoading}
            >
              Submit
            </Button>
            <Button
              mode="text"
              onPress={() => navigation.navigate("Registration" as never)}
              disabled={isLoading}
            >
              Create account
            </Button>
          </View>
        }
      >
        <LoginForm />
      </FormScreenLayout>
    </FormProvider>
  );
}
export default LoginScreen;
