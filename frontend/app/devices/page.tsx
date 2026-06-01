"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";

export default function DevicesPage() {

  const devices = [
    {
      id: 1,
      name: "Sensor A",
      status: "Online",
    },
    {
      id: 2,
      name: "Door Controller",
      status: "Offline",
    },
  ];

  return (
    <DashboardLayout>

      <h1 className="text-4xl font-bold mb-6">
        Devices
      </h1>

      <div className="grid grid-cols-3 gap-6">

        {devices.map((device) => (

          <div
            key={device.id}
            className="bg-slate-800 p-6 rounded-xl"
          >

            <h2 className="text-xl font-bold">
              {device.name}
            </h2>

            <p className="mt-4">
              Status: {device.status}
            </p>

          </div>
        ))}

      </div>

    </DashboardLayout>
  );
}