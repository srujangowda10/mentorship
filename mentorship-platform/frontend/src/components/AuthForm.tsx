"use client";

import { useState } from "react";
import { Role } from "@/lib/types";

type Props = {
  mode: "login" | "signup";
  onSubmit: (email: string, password: string, role?: Role) => Promise<void>;
};

export default function AuthForm({ mode, onSubmit }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("STUDENT");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isSignup = mode === "signup";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await onSubmit(email, password, isSignup ? role : undefined);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 space-y-4">
      <h1 className="text-xl font-semibold">{isSignup ? "Create Account" : "Welcome Back"}</h1>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full rounded-lg border border-amber-200 px-3 py-2 bg-white"
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full rounded-lg border border-amber-200 px-3 py-2 bg-white"
        required
      />
      {isSignup && (
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as Role)}
          className="w-full rounded-lg border border-amber-200 px-3 py-2 bg-white"
        >
          <option value="MENTOR">Mentor</option>
          <option value="STUDENT">Student</option>
        </select>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        className="w-full rounded-lg bg-accent text-white py-2 font-medium disabled:opacity-70"
        disabled={loading}
      >
        {loading ? "Please wait..." : isSignup ? "Sign Up" : "Login"}
      </button>
    </form>
  );
}

