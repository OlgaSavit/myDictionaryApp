import { useForm } from "react-hook-form";
import {
  RegistrationFormType,
  registrationSchema,
} from "@/features/auth/registration/components/RegistrationForm/validation";
import { yupResolver } from "@hookform/resolvers/yup";
import { userRegistrationRequest } from "@/api/requests/auth";
import { getErrorMessage as getMessage } from "@/api/getErrorMessage";
import { parseAxiosError } from "@/api/parseAxiosError";

type Options = {
  onSuccess?: () => void;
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
      const { errors, message, error } = parseAxiosError(e);
      const fields: (keyof RegistrationFormType)[] = [
        "name",
        "email",
        "password",
        "passwordConfirmation",
      ];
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
