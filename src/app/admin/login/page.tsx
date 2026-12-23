import { LoginForm } from "@/components/admin/login-form";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  return (
    <div className="adm-login">
      <span className="adm-brand">AI GreenTick</span>
      <h1>Sign in</h1>
      <p>Use the email and password you were given.</p>
      <div className="adm-card">
        <LoginForm />
      </div>
    </div>
  );
}
