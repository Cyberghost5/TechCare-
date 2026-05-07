import { DiagnosticItem } from "@/types/patient";

function statusStyle(status: string): string {
  const s = status.toLowerCase();
  if (s.includes("actively") || s === "active") return "text-green-700 bg-green-50";
  if (s.includes("observation")) return "text-orange-600 bg-orange-50";
  if (s === "cured") return "text-blue-600 bg-blue-50";
  if (s === "inactive") return "text-gray-500 bg-gray-100";
  if (s === "untreated") return "text-red-500 bg-red-50";
  return "text-gray-600 bg-gray-100";
}

interface DiagnosticListProps {
  items: DiagnosticItem[];
}

export default function DiagnosticList({ items }: DiagnosticListProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-base font-bold text-[#1A1A1A] mb-4">Diagnostic List</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left text-xs font-semibold text-[#6B7280] pb-3 pr-4">Problem / Diagnosis</th>
              <th className="text-left text-xs font-semibold text-[#6B7280] pb-3 pr-4">Description</th>
              <th className="text-left text-xs font-semibold text-[#6B7280] pb-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr
                key={i}
                className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60 transition-colors"
              >
                <td className="py-3 pr-4 font-medium text-[#1A1A1A]">{item.problem}</td>
                <td className="py-3 pr-4 text-[#6B7280]">{item.description}</td>
                <td className="py-3">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyle(item.status)}`}
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
