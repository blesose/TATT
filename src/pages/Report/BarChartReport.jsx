import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import { formatTime } from "./helpers";

export default function BarChartReport({ data, colors }) {
  return (
    <div className="bg-olive p-4 rounded">
      <h3 className="text-lg text-deepgreen font-bold mb-2">
        📊 Bar Chart: Time per Task (Custom Range)
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="name" stroke="#ccc" />
          <YAxis stroke="#ccc" />
          <Tooltip formatter={(val) => formatTime(val)} />
          <Bar dataKey="value">
            {data.map((_, i) => (
              <Cell key={i} fill={colors[i % colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}