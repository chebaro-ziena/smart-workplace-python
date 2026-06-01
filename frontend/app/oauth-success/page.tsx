"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { saveToken } from "@/lib/auth";

export default function OAuthSuccessPage() {
  const router = useRouter();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("access_token");
    const refresh = params.get("refresh_token");

    if (!token) {
      router.push("/login");
      return;
    }

    try {
      // Save token to localStorage + set cookie for middleware
      saveToken(token);
      if (refresh) {
        localStorage.setItem("refresh_token", refresh);
      }

      router.push("/dashboard");
    } catch (err) {
      console.error("OAuth error:", err);
      router.push("/login");
    }
  }, [router]);

  return <div className="text-white flex items-center justify-center h-screen">Logging in...</div>;
}


