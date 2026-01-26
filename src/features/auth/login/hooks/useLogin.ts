import { useForm } from "react-hook-form";
import { LoginFormType, loginSchema } from "@/features/auth/login/components/LoginForm/validation";
import { yupResolver } from "@hookform/resolvers/yup";

export const useLogin = () => {
  const methods = useForm<LoginFormType>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginFormType) => {
    console.log("handleSubmit", data);
  };
  const submit = methods.handleSubmit(onSubmit);
  return { methods, submit };
}
