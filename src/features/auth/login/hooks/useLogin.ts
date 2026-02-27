import { useForm } from "react-hook-form";
import { LoginFormType, loginSchema } from "@/features/auth/login/components/LoginForm/validation";
import { yupResolver } from "@hookform/resolvers/yup";
import { userLoginRequest } from "@/api/requests/auth";
import { useAuthStore } from "@/store/auth/store";

const getMessage = (value: unknown): string | undefined => {
  if (typeof value === "string") return value;
  if (Array.isArray(value) && typeof value[0] === "string") return value[0];
  return undefined;
};

export const useLogin = () => {
  const setToken = useAuthStore((state) => state.setToken);
  const methods = useForm<LoginFormType>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit =async (data: LoginFormType) => {
    console.log("handleSubmit", data);
    methods.clearErrors("root.server");

    try {
      const response = await userLoginRequest(data);
      const token =
        getMessage((response as any)?.token) ||
        getMessage((response as any)?.accessToken) ||
        getMessage((response as any)?.data?.token) ||
        getMessage((response as any)?.data?.accessToken);

      if (token) {
        setToken(token);
      }
      console.log("response", response);
    }catch (e) {
      const responseData = (e as any)?.response?.data;
      const fields: (keyof LoginFormType)[] = ["email", "password"];
      let hasFieldErrors = false;

      fields.forEach((field) => {
        const fieldError = getMessage(responseData?.errors?.[field]);
        if (fieldError) {
          hasFieldErrors = true;
          methods.setError(field, { type: "server", message: fieldError });
        }
      });

      if (!hasFieldErrors) {
        const fallbackMessage =
          getMessage(responseData?.message) ||
          getMessage(responseData?.error) ||
          "Login failed. Please try again.";

        methods.setError("root.server", { type: "server", message: fallbackMessage });
      }
      console.error(e);
    }

  };
  const submit = methods.handleSubmit(onSubmit);
  const isLoading = methods.formState.isSubmitting;
  return { methods, submit, isLoading };
}
