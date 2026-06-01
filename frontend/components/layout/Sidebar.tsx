"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  FaTachometerAlt,
  FaUsers,
  FaDoorOpen,
  FaMicrochip,
  FaSignOutAlt,
} from "react-icons/fa";
import { removeToken, getDecodedToken } from "@/lib/auth";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: FaTachometerAlt },
  { href: "/rooms", label: "Rooms", icon: FaDoorOpen },
  { href: "/devices", label: "Devices", icon: FaMicrochip },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [role, setRole] = useState("employee");
  const [name, setName] = useState("User");

useEffect(() => {
  const token = localStorage.getItem("access_token");

  console.log("🪪 raw token:", token);

  const decoded = getDecodedToken();

  console.log("🔓 decoded:", decoded);

  if (decoded) {
    console.log("🎭 role:", decoded.role);
    setRole(decoded.role || "employee");
  }
}, []);

  const handleLogout = () => {
    removeToken();
    router.push("/login");
  };

  return (
    <div className="w-64 h-screen bg-slate-900 p-5 flex flex-col border-r border-slate-800">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-cyan-400">Smart Workplace</h1>
        <div className="mt-4 flex items-center gap-2 text-sm">
          <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center text-white font-bold text-xs">
            {name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-white font-medium truncate max-w-[140px]">{name}</p>
            <p className="text-slate-500 capitalize text-xs">{role}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 flex-1">
        {/* Dashboard - visible to all */}
        {(() => {
          const item = navItems.find(i => i.href === "/dashboard")!;
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <Icon className="text-lg" />
              {item.label}
            </Link>
          );
        })()}

        {/* Employees - admin only */}
        {role === "admin" && (() => {
          const item = { href: "/employees", label: "Employees", icon: FaUsers };
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <Icon className="text-lg" />
              {item.label}
            </Link>
          );
        })()}

        {/* Rooms - visible to all */}
        {(() => {
          const item = navItems.find(i => i.href === "/rooms")!;
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <Icon className="text-lg" />
              {item.label}
            </Link>
          );
        })()}

        {/* Devices - visible to all */}
        {(() => {
          const item = navItems.find(i => i.href === "/devices")!;
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <Icon className="text-lg" />
              {item.label}
            </Link>
          );
        })()}
      </nav>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition"
      >
        <FaSignOutAlt />
        Logout
      </button>
    </div>
  );
}