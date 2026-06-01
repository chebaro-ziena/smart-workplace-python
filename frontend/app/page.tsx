"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FaUsers,
  FaDoorOpen,
  FaMicrochip,
  FaChartLine,
  FaSignOutAlt,
  FaTachometerAlt,
  FaMicrosoft,
} from "react-icons/fa";
import { getToken, removeToken } from "@/lib/auth";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!getToken());
  }, []);

  const handleLogout = () => {
    removeToken();
    window.location.reload();
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* TOP NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <Link href="/" className="text-2xl font-bold text-cyan-400">
          Smart Workplace
        </Link>

        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <>
              <Link
                href="/dashboard"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 transition"
              >
                <FaTachometerAlt />
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 hover:bg-slate-800 transition"
              >
                <FaSignOutAlt />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="http://localhost:8000/login"
                className="px-4 py-2 rounded-lg border border-slate-700 hover:bg-slate-800 transition"
              >
                Login
              </Link>
              <Link
                href="http://localhost:8000/microsoft/login"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 transition font-semibold"
              >
                <FaMicrosoft />
                Sign in with Microsoft
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center px-6 py-24 text-center">
        <div className="mb-6 rounded-full bg-cyan-500/20 px-4 py-2 text-cyan-400 text-sm">
          Smart Workplace Management System
        </div>

        <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
          Intelligent Workplace
          <span className="text-cyan-400"> Infrastructure</span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg text-slate-400 md:text-xl">
          Monitor devices, manage employees, book rooms,
          analyze real-time workplace metrics, and automate
          operations through a modern enterprise platform.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          {isLoggedIn ? (
            <Link
              href="/dashboard"
              className="rounded-xl bg-cyan-500 px-8 py-4 font-semibold transition hover:bg-cyan-400"
            >
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="http://localhost:8000/microsoft/login"
                className="rounded-xl bg-cyan-500 px-8 py-4 font-semibold transition hover:bg-cyan-400"
              >
                Get Started with Microsoft
              </Link>
              <Link
                href="http://localhost:8000/login"
                className="rounded-xl border border-slate-700 px-8 py-4 font-semibold transition hover:bg-slate-800"
              >
                Login
              </Link>
            </>
          )}
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 pb-32 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl bg-slate-900 p-8 shadow-lg hover:border hover:border-cyan-500/30 transition">
          <FaUsers className="mb-5 text-4xl text-cyan-400" />
          <h2 className="mb-3 text-2xl font-bold">Employee Management</h2>
          <p className="text-slate-400">
            Manage employees, permissions, departments,
            and workplace activity in one platform.
          </p>
        </div>

        <div className="rounded-2xl bg-slate-900 p-8 shadow-lg hover:border hover:border-cyan-500/30 transition">
          <FaDoorOpen className="mb-5 text-4xl text-cyan-400" />
          <h2 className="mb-3 text-2xl font-bold">Room Booking</h2>
          <p className="text-slate-400">
            Book meeting rooms, track availability,
            and optimize office utilization.
          </p>
        </div>

        <div className="rounded-2xl bg-slate-900 p-8 shadow-lg hover:border hover:border-cyan-500/30 transition">
          <FaMicrochip className="mb-5 text-4xl text-cyan-400" />
          <h2 className="mb-3 text-2xl font-bold">Device Monitoring</h2>
          <p className="text-slate-400">
            Monitor IoT devices, smart sensors,
            controllers, and operational systems.
          </p>
        </div>

        <div className="rounded-2xl bg-slate-900 p-8 shadow-lg hover:border hover:border-cyan-500/30 transition">
          <FaChartLine className="mb-5 text-4xl text-cyan-400" />
          <h2 className="mb-3 text-2xl font-bold">Real-Time Analytics</h2>
          <p className="text-slate-400">
            Analyze metrics, workplace activity,
            and operational insights in real-time.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-500">
        Smart Workplace Management System &copy; 2026
      </footer>
    </main>
  );
}