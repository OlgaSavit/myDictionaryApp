import { useForm } from "react-hook-form";
import {
  RegistrationFormType,
  registrationSchema,
} from "@/features/auth/registration/components/RegistrationForm/validation";
import { yupResolver } from "@hookform/resolvers/yup";
import { userRegistrationRequest } from "@/api/requests/auth";

type Options = {
  onSuccess?: () => void;
};

const getMessage = (value: unknown): string | undefined => {
  if (typeof value === "string") return value;
  if (Array.isArray(value) && typeof value[0] === "string") return value[0];
  return undefined;
};

export const useRegistration = (options?: Options) => {
  const methods = useForm<RegistrationFormType>({
    resolver: yupResolver(registrationSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      passwordConfirmation: "",
    },
  });

  const onSubmit = async (data: RegistrationFormType) => {
    console.log("handleSubmit", data);
    methods.clearErrors("root.server");

    try {
      const response = await userRegistrationRequest(data);

      options?.onSuccess?.();
    } catch (e) {
      const responseData = (e as any)?.response?.data;
      const fields: (keyof RegistrationFormType)[] = [
        "name",
        "email",
        "password",
        "passwordConfirmation",
      ];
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
          "Registration failed. Please try again.";

        methods.setError("root.server", {
          type: "server",
          message: fallbackMessage,
        });
      }
      console.error(e);
    }
  };
  const submit = methods.handleSubmit(onSubmit);
  const isLoading = methods.formState.isSubmitting;
  return { methods, submit, isLoading };
};
