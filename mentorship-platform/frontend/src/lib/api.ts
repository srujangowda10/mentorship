"use client";

import { AuthPayload, SessionDto } from "@/lib/types";
import { getToken } from "@/lib/auth";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = typeof window !== "undefined" ? getToken() : null;
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {})
    }
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `Request failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function signup(payload: AuthPayload) {
  return request<{ token: string }>("/api/auth/signup", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function login(payload: AuthPayload) {
  return request<{ token: string }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function createSession() {
  return request<SessionDto>("/api/sessions/create", { method: "POST" });
}

export async function joinSession(sessionId: string) {
  return request<SessionDto>("/api/sessions/join", {
    method: "POST",
    body: JSON.stringify({ sessionId })
  });
}

export async function endSession(sessionId: string) {
  return request<SessionDto>("/api/sessions/end", {
    method: "POST",
    body: JSON.stringify({ sessionId })
  });
}

export async function getSession(sessionId: string) {
  return request<SessionDto>(`/api/sessions/${sessionId}`);
}

export async function getMessages(sessionId: string) {
  return request<Array<{ senderId: string; message: string }>>(`/api/messages/${sessionId}`);
}
