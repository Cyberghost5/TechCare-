"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChevronDown, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { BPDataPoint, TrendLabel } from "@/types/patient";

interface BPChartProps {
  data: BPDataPoint[];
  systolicCurrent: number;
  diastolicCurrent: number;
  systolicTrend: TrendLabel;
  diastolicTrend: TrendLabel;
}

function TrendIndicator({ trend }: { trend: TrendLabel }) {
  if (trend === "Higher than Average")
    return (
      <span className="flex items-center gap-1 text-xs text-[#1A1A1A]">
        <TrendingUp size={13} className="text-red-400" /> Higher than Average
      </span>
    );
  if (trend === "Lower than Average")
    return (
      <span className="flex items-center gap-1 text-xs text-[#1A1A1A]">
        <TrendingDown size={13} className="text-blue-400" /> Lower than Average
      </span>
    );
  return (
    <span className="flex items-center gap-1 text-xs text-[#1A1A1A]">
      <Minus size={13} className="text-green-400" /> Normal
    </span>
  );
}

export default function BPChart({
  data,
  systolicCurrent,
  diastolicCurrent,
  systolicTrend,
  diastolicTrend,
}: BPChartProps) {
  const [period] = useState("Last 6 months");

  return (
    <div className="bg-[#F4F0FE] rounded-2xl p-4">
      {/* Sub-header */}
      <div className="flex items-center justify-between mb-4">
        <span className="font-semibold text-[#1A1A1A] text-sm">Blood Pressure</span>
        <button className="flex items-center gap-1 text-xs text-[#6B7280] bg-white border border-gray-200 rounded-full px-3 py-1.5 hover:bg-gray-50 transition-colors">
          {period} <ChevronDown size={13} />
        </button>
      </div>

      <div className="flex gap-4">
        {/* Chart */}
        <div className="flex-1 min-w-0">
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E0F8" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "#6B7280" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[60, 180]}
                tick={{ fontSize: 11, fill: "#6B7280" }}
                axisLine={false}
                tickLine={false}
                ticks={[60, 80, 100, 120, 140, 160, 180]}
              />
              <Tooltip
                contentStyle={{
                  background: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: 10,
                  fontSize: 12,
                }}
                labelStyle={{ color: "#1A1A1A", fontWeight: 600 }}
              />
              <Line
                type="monotone"
                dataKey="systolic"
                stroke="#E66FD2"
                strokeWidth={2.5}
                dot={{ fill: "#E66FD2", r: 4, strokeWidth: 0 }}
                activeDot={{ r: 6 }}
                name="Systolic"
              />
              <Line
                type="monotone"
                dataKey="diastolic"
                stroke="#8C6FE6"
                strokeWidth={2.5}
                dot={{ fill: "#8C6FE6", r: 4, strokeWidth: 0 }}
                activeDot={{ r: 6 }}
                name="Diastolic"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Current readings */}
        <div className="flex flex-col justify-center gap-5 min-w-[130px]">
          {/* Systolic */}
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="w-3 h-3 rounded-full bg-[#E66FD2] inline-block" />
              <span className="text-xs text-[#6B7280]">Systolic</span>
            </div>
            <p className="text-3xl font-bold text-[#1A1A1A] leading-tight">{systolicCurrent}</p>
            <TrendIndicator trend={systolicTrend} />
          </div>

          <div className="border-t border-[#E5E0F8]" />

          {/* Diastolic */}
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="w-3 h-3 rounded-full bg-[#8C6FE6] inline-block" />
              <span className="text-xs text-[#6B7280]">Diastolic</span>
            </div>
            <p className="text-3xl font-bold text-[#1A1A1A] leading-tight">{diastolicCurrent}</p>
            <TrendIndicator trend={diastolicTrend} />
          </div>
        </div>
      </div>
    </div>
  );
}
