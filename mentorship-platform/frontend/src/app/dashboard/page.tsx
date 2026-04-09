"use client";

import { useRouter } from "next/navigation";
import { createSession, joinSession } from "@/lib/api";
import { clearAuth, getCurrentUser, getToken } from "@/lib/auth";
import SessionControls from "@/components/SessionControls";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.push("/");
      return;
    }
    const user = getCurrentUser();
    setEmail(user.email);
    setRole(user.role);
  }, [router]);

  async function handleCreate() {
    const session = await createSession();
    router.push(`/session/${session.id}`);
  }

  async function handleJoin(sessionId: string) {
    const session = await joinSession(sessionId);
    router.push(`/session/${session.id}`);
  }

  function logout() {
    clearAuth();
    router.push("/");
  }

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="card p-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Mentor Platform Dashboard</h1>
            <p className="text-sm text-slate-600">
              Logged in as {email || "user"} {role ? `(${role})` : ""}
            </p>
          </div>
          <button onClick={logout} className="rounded border border-slate-300 px-3 py-2 text-sm">
            Logout
          </button>
        </div>
        <SessionControls onCreate={handleCreate} onJoin={handleJoin} />
      </div>
    </main>
  );
}

