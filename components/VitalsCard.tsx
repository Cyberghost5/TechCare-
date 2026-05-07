import { TrendLabel } from "@/types/patient";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { ReactNode } from "react";

interface VitalsCardProps {
  icon: ReactNode;
  iconBg: string;
  label: string;
  value: string;
  trend: TrendLabel;
}

function TrendBadge({ trend }: { trend: TrendLabel }) {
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
      <Minus size={13} className="text-green-500" /> Normal
    </span>
  );
}

export default function VitalsCard({ icon, iconBg, label, value, trend }: VitalsCardProps) {
  return (
    <div className="flex-1 bg-white rounded-2xl p-5 flex flex-col gap-3 shadow-sm border border-gray-50 transition-transform duration-150 hover:scale-[1.02] hover:shadow-md">
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center"
        style={{ backgroundColor: iconBg }}
      >
        {icon}
      </div>
      <div>
        <p className="text-xs text-[#6B7280] font-medium mb-0.5">{label}</p>
        <p className="text-2xl font-bold text-[#1A1A1A]">{value}</p>
      </div>
      <TrendBadge trend={trend} />
    </div>
  );
}
