import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { formatTime } from "./helpers";

export default function LineChartReport({ data, colors }) {
  return (
    <div className="bg-olive p-4 rounded lg:col-span-2">
      <h3 className="text-lg text-deepgreen font-bold mb-2">
        📈 Line Chart: Daily Time Trend
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart>
          <CartesianGrid strokeDasharray="3 3" stroke="#444" />
          <XAxis dataKey="date" stroke="#ccc" />
          <YAxis stroke="#ccc" />
          <Tooltip formatter={(val) => formatTime(val)} />
          {data.map((task, i) => (
            <Line
              key={task.name}
              type="monotone"
              dataKey="value"
              name={task.name}
              stroke={colors[i % colors.length]}
              strokeWidth={2}
              data={task.logs.map((log) => ({
                date: new Date(log.end).toLocaleDateString(),
                value: log.duration,
              }))}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}