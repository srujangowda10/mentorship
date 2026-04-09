"use client";

import { useRouter } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { signup } from "@/lib/api";
import { setAuth } from "@/lib/auth";
import { Role } from "@/lib/types";

export default function SignupPage() {
  const router = useRouter();

  async function handleSignup(email: string, password: string, role?: Role) {
    const res = await signup({ email, password, role });
    setAuth(res.token, email, role ?? "STUDENT");
    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        <AuthForm mode="signup" onSubmit={handleSignup} />
        <p className="text-center text-sm">
          Already have account? <a href="/" className="text-accent font-semibold">Login</a>
        </p>
      </div>
    </main>
  );
}
