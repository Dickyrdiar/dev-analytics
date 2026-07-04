"use client";

import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { BarChartProps } from "@/types";

export default function BarChart({ data, grouped, legend, height = 200 }: BarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsBarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
        <XAxis
          dataKey="label"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#64748B", fontSize: 11 }}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#64748B", fontSize: 11 }}
        />
        <Tooltip
          contentStyle={{
            background: "#1E293B",
            border: "1px solid #334155",
            borderRadius: "8px",
            fontSize: "12px",
          }}
          labelStyle={{ color: "#F8FAFC" }}
        />
        {legend && (
          <Legend
            wrapperStyle={{ fontSize: "11px", color: "#94A3B8" }}
          />
        )}
        {grouped && legend ? (
          legend.map((l) => (
            <Bar
              key={l.label}
              dataKey={l.label}
              fill={l.color}
              radius={[4, 4, 0, 0]}
              barSize={24}
            />
          ))
        ) : (
          <Bar dataKey="value" fill="#6366F1" radius={[4, 4, 0, 0]} barSize={32} />
        )}
      </RechartsBarChart>
    </ResponsiveContainer>
  );
}
