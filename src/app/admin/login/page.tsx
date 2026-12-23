import { LoginForm } from "@/components/admin/login-form";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  return (
    <div className="adm-login">
      <h1>Admin sign in</h1>
      <div className="adm-card">
        <LoginForm />
      </div>
    </div>
  );
}
