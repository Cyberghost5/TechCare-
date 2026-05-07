"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, MoreHorizontal } from "lucide-react";
import { Patient } from "@/types/patient";

interface PatientListProps {
  patients: Patient[];
  selectedId: string;
  onSelect: (patient: Patient) => void;
}

export default function PatientList({ patients, selectedId, onSelect }: PatientListProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  return (
    <aside className="w-[260px] min-w-[260px] bg-white rounded-2xl shadow-sm flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <h2 className="text-base font-bold text-[#1A1A1A]">Patients</h2>
        <button className="text-[#6B7280] hover:text-[#1A1A1A] transition-colors p-1 rounded-full hover:bg-gray-100">
          <Search size={18} />
        </button>
      </div>

      {/* Patient rows */}
      <ul className="flex-1 overflow-y-auto">
        {patients.map((patient) => {
          const isSelected = patient.id === selectedId;
          return (
            <li
              key={patient.id}
              onClick={() => {
                onSelect(patient);
                setOpenMenuId(null);
              }}
              className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-all duration-150 ${
                isSelected
                  ? "bg-[#D8FCF7]"
                  : "hover:bg-gray-50"
              }`}
            >
              {/* Avatar */}
              <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
                <Image
                  src={patient.avatar}
                  alt={patient.name}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>

              {/* Name + meta */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#1A1A1A] truncate">{patient.name}</p>
                <p className="text-xs text-[#6B7280]">
                  {patient.gender}, {patient.age}
                </p>
              </div>

              {/* More menu */}
              <div className="relative flex-shrink-0">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenMenuId(openMenuId === patient.id ? null : patient.id);
                  }}
                  className="p-1 rounded-full text-[#6B7280] hover:text-[#1A1A1A] hover:bg-gray-100 transition-colors"
                >
                  <MoreHorizontal size={16} />
                </button>
                {openMenuId === patient.id && (
                  <div className="absolute right-0 top-7 z-10 bg-white border border-gray-100 rounded-xl shadow-lg py-1 w-36">
                    <button className="w-full text-left text-sm px-4 py-2 hover:bg-gray-50 text-[#1A1A1A]">
                      View Profile
                    </button>
                    <button className="w-full text-left text-sm px-4 py-2 hover:bg-gray-50 text-[#1A1A1A]">
                      Edit
                    </button>
                    <button className="w-full text-left text-sm px-4 py-2 hover:bg-gray-50 text-red-500">
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
