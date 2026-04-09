"use client";

import { useState } from "react";

type Props = {
  onCreate: () => Promise<void>;
  onJoin: (sessionId: string) => Promise<void>;
};

export default function SessionControls({ onCreate, onJoin }: Props) {
  const [joinId, setJoinId] = useState("");
  const [loading, setLoading] = useState<"none" | "create" | "join">("none");
  const [error, setError] = useState("");

  async function createFlow() {
    setError("");
    setLoading("create");
    try {
      await onCreate();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create");
    } finally {
      setLoading("none");
    }
  }

  async function joinFlow() {
    setError("");
    setLoading("join");
    try {
      await onJoin(joinId.trim());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to join");
    } finally {
      setLoading("none");
    }
  }

  return (
    <div className="card p-6 space-y-4">
      <h2 className="text-lg font-semibold">Session Controls</h2>
      <button
        onClick={createFlow}
        disabled={loading !== "none"}
        className="rounded-lg bg-accent text-white px-4 py-2 disabled:opacity-70"
      >
        {loading === "create" ? "Creating..." : "Create Session"}
      </button>

      <div className="space-y-2">
        <input
          placeholder="Paste Session ID"
          value={joinId}
          onChange={(e) => setJoinId(e.target.value)}
          className="w-full rounded-lg border border-amber-200 px-3 py-2 bg-white"
        />
        <button
          onClick={joinFlow}
          disabled={loading !== "none" || !joinId.trim()}
          className="rounded-lg border border-accent text-accent px-4 py-2 disabled:opacity-70"
        >
          {loading === "join" ? "Joining..." : "Join Session"}
        </button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

