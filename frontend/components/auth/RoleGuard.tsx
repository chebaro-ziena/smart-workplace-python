"use client";

import { getDecodedToken } from "@/lib/auth";

interface RoleGuardProps {
  allowedRoles: string[];
  children: React.ReactNode;
}

export default function RoleGuard({
  allowedRoles,
  children,
}: RoleGuardProps) {
  const decoded = getDecodedToken();
  const role = decoded?.role || "employee";

  if (!allowedRoles.includes(role)) {
    return <p className="text-slate-500 text-sm">Access denied</p>;
  }

  return <>{children}</>;
}