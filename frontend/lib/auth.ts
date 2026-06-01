import api from "@/services/api";
import { ADMIN_EMAILS } from "@/config/admin";


/** Read a cookie value by name from document.cookie */
function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  // Parse cookies manually for reliability with JWT tokens
  const cookies = document.cookie.split(";");
  for (const cookie of cookies) {
    const trimmed = cookie.trim();
    if (trimmed.startsWith(name + "=")) {
      return trimmed.substring(name.length + 1);
    }
  }
  return null;
}

export const getToken = (): string | null => {
  if (typeof window !== "undefined") {
    // Prefer localStorage, fallback to cookie
    return localStorage.getItem("token") || getCookie("token");
  }

  return null;
};

export const saveToken = (
  token: string
) => {
  localStorage.setItem("token", token);
  // Set cookie so middleware can detect the token on protected routes
  document.cookie = `token=${token}; path=/; max-age=86400; SameSite=Lax`;
};

export const removeToken = async () => {

  try {

    await api.post("/auth/logout");

  } catch (error) {
    console.error(error);
  }

  localStorage.removeItem("token");

  document.cookie =
    "token=; path=/; max-age=0";
};

export const getDecodedToken = (): { sub: string; role: string } | null => {
  const token = getToken();
  if (!token) return null;
  try {
    // JWT payload is base64url-encoded, but atob() expects standard base64.
    // Convert base64url -> base64 by replacing URL-safe chars.
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    // If the user's email is in the admin list, override to admin role
    const role = ADMIN_EMAILS.includes(payload.sub) ? "admin" : (payload.role || "employee");
    return { sub: payload.sub, role };
  } catch (e) {
    console.error("Failed to decode token:", e);
    return null;
  }
};
