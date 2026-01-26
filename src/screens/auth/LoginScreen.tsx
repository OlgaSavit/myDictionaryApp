import { Button } from "react-native-paper";
import FormScreenLayout from "@/components/ui/layout/FormScreenLayout";
import LoginForm from "@/features/auth/login/components/LoginForm";
import { FormProvider } from "react-hook-form";
import { useLogin } from "@/features/auth/login/hooks/useLogin";

function LoginScreen() {
const { methods, submit } = useLogin();
  return (
    <FormProvider {...methods}>
      <FormScreenLayout
        footer={
          <Button mode="outlined" onPress={submit}>
            Submit
          </Button>
        }
      >
        <LoginForm />
      </FormScreenLayout>
    </FormProvider>
  );

}
export default LoginScreen;