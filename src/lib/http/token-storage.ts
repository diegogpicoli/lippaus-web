import { deleteCookie, getCookie, setCookie } from "cookies-next/client";

import { SESSION_COOKIE } from "./session-cookie";

const MAX_AGE_SECONDS = 7 * 24 * 60 * 60;

export function getToken(): string | null {
  const value = getCookie(SESSION_COOKIE);
  return typeof value === "string" ? value : null;
}

export function setToken(token: string): void {
  setCookie(SESSION_COOKIE, token, {
    path: "/",
    maxAge: MAX_AGE_SECONDS,
    sameSite: "lax",
  });
}

export function clearToken(): void {
  deleteCookie(SESSION_COOKIE, { path: "/" });
}

export { SESSION_COOKIE };
