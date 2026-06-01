"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";

export default function RoomsPage() {

  const rooms = [
    {
      id: 1,
      name: "Conference Room A",
      available: true,
    },
    {
      id: 2,
      name: "Meeting Room B",
      available: false,
    },
  ];

  return (
    <DashboardLayout>

      <h1 className="text-4xl font-bold mb-6">
        Rooms
      </h1>

      <div className="grid grid-cols-2 gap-6">

        {rooms.map((room) => (

          <div
            key={room.id}
            className="bg-slate-800 p-6 rounded-xl"
          >

            <h2 className="text-2xl font-bold">
              {room.name}
            </h2>

            <p className="mt-4">

              {room.available
                ? "Available"
                : "Booked"}

            </p>

            <button
              className="mt-4 bg-cyan-500 px-4 py-2 rounded"
            >
              Book Room
            </button>

          </div>
        ))}

      </div>

    </DashboardLayout>
  );
}