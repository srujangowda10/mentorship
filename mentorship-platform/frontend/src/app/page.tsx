"use client";

import { useRouter } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { login } from "@/lib/api";
import { readRoleFromToken, setAuth } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();

  async function handleLogin(email: string, password: string) {
    const res = await login({ email, password });
    setAuth(res.token, email, readRoleFromToken(res.token));
    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        <AuthForm mode="login" onSubmit={handleLogin} />
        <p className="text-center text-sm">
          New user? <a href="/signup" className="text-accent font-semibold">Create account</a>
        </p>
      </div>
    </main>
  );
}
