"use client";

const TOKEN_KEY = "mentor_platform_token";
const EMAIL_KEY = "mentor_platform_email";
const ROLE_KEY = "mentor_platform_role";

export function setAuth(token: string, email: string, role: string) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(EMAIL_KEY, email);
  localStorage.setItem(ROLE_KEY, role);
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(EMAIL_KEY);
  localStorage.removeItem(ROLE_KEY);
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getCurrentUser() {
  return {
    email: localStorage.getItem(EMAIL_KEY) ?? "",
    role: localStorage.getItem(ROLE_KEY) ?? ""
  };
}

export function readRoleFromToken(token: string): string {
  try {
    const payload = token.split(".")[1];
    const json = JSON.parse(atob(payload));
    return json.role ?? "STUDENT";
  } catch {
    return "STUDENT";
  }
}
