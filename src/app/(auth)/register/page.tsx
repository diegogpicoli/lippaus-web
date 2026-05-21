import { AuthLayout } from "@/components/layout/auth-layout";
import { AuthBrandPanel } from "@/features/auth/components/auth-brand-panel";
import { RegisterForm } from "@/features/auth/components/register-form";

export default function RegisterPage() {
  return (
    <AuthLayout brand={<AuthBrandPanel variant="register" />}>
      <RegisterForm />
    </AuthLayout>
  );
}
