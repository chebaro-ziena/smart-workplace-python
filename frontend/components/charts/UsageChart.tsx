"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { day: "Mon", usage: 30 },
  { day: "Tue", usage: 50 },
  { day: "Wed", usage: 70 },
];

export default function UsageChart() {
  return (
    <LineChart
      width={500}
      height={300}
      data={data}
    >
      <XAxis dataKey="day" />
      <YAxis />
      <Tooltip />

      <Line
        type="monotone"
        dataKey="usage"
      />
    </LineChart>
  );
}