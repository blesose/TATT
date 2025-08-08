import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";
import { formatTime } from "./helpers";

export default function PieChartReport({ data, colors }) {
  return (
    <div className="bg-olive p-4 rounded">
      <h3 className="text-lg text-deepgreen font-bold mb-2">
        🥧 Pie Chart: Task Distribution
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={colors[i % colors.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(val) => formatTime(val)} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}