import { z } from "zod";

export const registerSchema = z
  .object({
    name: z.string().trim().optional(),
    email: z
      .string()
      .min(1, "Informe o e-mail")
      .pipe(z.email("E-mail inválido")),
    password: z.string().min(8, "A senha deve ter ao menos 8 caracteres"),
    confirmPassword: z.string().min(1, "Confirme a senha"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

export type RegisterInput = z.infer<typeof registerSchema>;
