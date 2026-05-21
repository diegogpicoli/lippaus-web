import { AuthLayout } from "@/components/layout/auth-layout";
import { AuthBrandPanel } from "@/features/auth/components/auth-brand-panel";
import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <AuthLayout brand={<AuthBrandPanel variant="login" />}>
      <LoginForm />
    </AuthLayout>
  );
}
