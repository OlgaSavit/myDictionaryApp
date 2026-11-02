import { useForm } from "react-hook-form";
import { LoginFormType, loginSchema } from "@/features/auth/login/components/LoginForm/validation";
import { yupResolver } from "@hookform/resolvers/yup";
import { userLoginRequest } from "@/api/requests/auth";
import { useAuthStore } from "@/store/auth/store";
import { getErrorMessage as getMessage } from "@/api/getErrorMessage";
import { parseAxiosError } from "@/api/parseAxiosError";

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
        getMessage(response.token) ||
        getMessage(response.accessToken) ||
        getMessage(response.data?.token) ||
        getMessage(response.data?.accessToken);

      if (token) {
        setToken(token);
      }
    } catch (e) {
      const { errors, message, error } = parseAxiosError(e);
      const fields: (keyof LoginFormType)[] = ["email", "password"];
      let hasFieldErrors = false;

      fields.forEach((field) => {
        const fieldError = getMessage(errors[field]);
        if (fieldError) {
          hasFieldErrors = true;
          methods.setError(field, { type: "server", message: fieldError });
        }
      });

      if (!hasFieldErrors) {
        const fallbackMessage =
          getMessage(message) ||
          getMessage(error) ||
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
