"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import UsageChart from "@/components/charts/UsageChart";
import { FaUsers, FaDoorOpen, FaMicrochip, FaBuilding } from "react-icons/fa";

export default function DashboardPage() {
  const [stats, setStats] = useState([
    { label: "Employees", value: 120, icon: FaUsers, color: "from-cyan-500 to-blue-500" },
    { label: "Rooms", value: 18, icon: FaDoorOpen, color: "from-green-500 to-emerald-500" },
    { label: "Devices", value: 42, icon: FaMicrochip, color: "from-purple-500 to-pink-500" },
    { label: "Departments", value: 6, icon: FaBuilding, color: "from-orange-500 to-red-500" },
  ]);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8000/ws");
    ws.onmessage = (event) => {
      console.log(event.data);
    };
    return () => ws.close();
  }, []);

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Dashboard</h1>
        <p className="text-slate-400 mt-2">Overview of your workplace</p>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-slate-600 transition"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color}`}>
                  <Icon className="text-xl text-white" />
                </div>
                <span className="text-4xl font-bold text-white">{stat.value}</span>
              </div>
              <p className="text-slate-400 text-sm">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* CHART */}
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
        <h2 className="text-xl font-bold mb-4">Weekly Usage</h2>
        <UsageChart />
      </div>
    </DashboardLayout>
  );
}