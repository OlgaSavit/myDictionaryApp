import { useForm } from "react-hook-form";
import { LoginFormType, loginSchema } from "@/features/auth/login/components/LoginForm/validation";
import { yupResolver } from "@hookform/resolvers/yup";
import { userLoginRequest } from "@/api/requests/auth";

export const useLogin = () => {
  const methods = useForm<LoginFormType>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit =async (data: LoginFormType) => {
    console.log("handleSubmit", data);
    try {
      const response = await userLoginRequest(data);
      console.log("response", response);
    }catch (e) {
      console.error(e);
    }

  };
  const submit = methods.handleSubmit(onSubmit);
  return { methods, submit };
}
