import { Button, Snackbar, Text, useTheme } from "react-native-paper";
import FormScreenLayout from "@/components/ui/layout/FormScreenLayout";
import RegistrationForm from "@/features/auth/registration/components/RegistrationForm";
import { FormProvider } from "react-hook-form";
import { useRegistration } from "@/features/auth/registration/hooks/useRegistration";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useRef, useState } from "react";
import { View } from "react-native";

function RegistrationScreen() {
  const navigation = useNavigation();
  const theme = useTheme();
  const colors = theme.colors as typeof theme.colors & {
    success: string;
    onSuccess: string;
  };
  const [successVisible, setSuccessVisible] = useState(false);
  const redirectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { methods, submit, isLoading } = useRegistration({
    onSuccess: () => {
      setSuccessVisible(true);
      if (redirectTimeoutRef.current) {
        clearTimeout(redirectTimeoutRef.current);
      }
      redirectTimeoutRef.current = setTimeout(() => {
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" } as never],
        });
      }, 1500);
    },
  });

  useEffect(() => {
    return () => {
      if (redirectTimeoutRef.current) {
        clearTimeout(redirectTimeoutRef.current);
      }
    };
  }, []);
  return (
    <FormProvider {...methods}>
      <FormScreenLayout
        footer={
          <Button
            mode="outlined"
            onPress={submit}
            loading={isLoading}
            disabled={isLoading}
          >
            Register
          </Button>
        }
      >
        <RegistrationForm />
        <View style={{flex:1}}>
        <Snackbar
          visible={successVisible}
          onDismiss={() => setSuccessVisible(false)}
          duration={1500}
          style={{ backgroundColor: colors.success }}
        >
          <Text style={{ color: colors.onSuccess }}>
            Registration successful. Redirecting to login…
          </Text>
        </Snackbar>
        </View>
      </FormScreenLayout>
    </FormProvider>
  );
}
export default RegistrationScreen;
