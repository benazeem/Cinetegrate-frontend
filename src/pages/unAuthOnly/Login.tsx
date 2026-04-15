import { LoginForm } from "@/components/auths/LoginForm";

function Login() {
  return (
    <div className="pt-20 pb-10  bg-linear-to-r from-5% from-primary via-50% via-background to-100% to-accent">
      <div className="max-w-4xl max-h-2xl mx-auto">
        <LoginForm />
      </div>
    </div>
  );
}

export default Login;
