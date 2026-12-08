import { Primary_Font } from "@/app/layout";
import LoginForm from "@/components/custom/LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8">
      <h1 className={`${Primary_Font.className} text-2xl font-bold mb-10`}>
        Login
      </h1>
      <LoginForm />
    </div>
  );
}
