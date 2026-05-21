import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { toApiError } from "@/lib/http/api-error";

import { loginSchema, type LoginInput } from "../schemas/login.schema";
import { useLogin } from "./use-login";

export function useLoginForm() {
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const login = useLogin();

  const onSubmit = form.handleSubmit((values) => {
    login.mutate(values, {
      onError: (error) => toast.error(toApiError(error).message),
    });
  });

  return { form, onSubmit, isPending: login.isPending };
}
