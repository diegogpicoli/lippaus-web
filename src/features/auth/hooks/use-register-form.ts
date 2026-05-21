import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { toApiError } from "@/lib/http/api-error";

import { registerSchema, type RegisterInput } from "../schemas/register.schema";
import { useRegister } from "./use-register";

export function useRegisterForm() {
  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });
  const register = useRegister();

  const onSubmit = form.handleSubmit((values) => {
    register.mutate(values, {
      onError: (error) => toast.error(toApiError(error).message),
    });
  });

  return { form, onSubmit, isPending: register.isPending };
}
