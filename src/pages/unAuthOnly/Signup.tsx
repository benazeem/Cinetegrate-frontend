import { SignupForm } from "@/components/auths/SignupForm";

function Signup() {
  return (
    <div className="pt-20 pb-10 w-full bg-linear-to-r from-5% from-primary via-50% via-background to-100% to-accent">
      <div className="max-w-4xl max-h-2xl mx-auto">
        <SignupForm />
      </div>
    </div>
  );
}

export default Signup;
