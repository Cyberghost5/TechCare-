"use client";

import { Settings, MoreVertical } from "lucide-react";
import Image from "next/image";

const navItems = [
  { label: "Overview", href: "#" },
  { label: "Patients", href: "#", active: true },
  { label: "Schedule", href: "#" },
  { label: "Message", href: "#" },
  { label: "Transactions", href: "#" },
];

export default function TopNav() {
  return (
    <header className="h-16 bg-white rounded-[70px] flex items-center justify-between px-6 shadow-sm mx-4 mt-4">
      {/* Logo */}
      <div className="flex items-center gap-2 min-w-[140px]">
        <svg width="40" height="32" viewBox="0 0 40 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 4L22 10L16 16L10 10L16 4Z" fill="#01F0D0" />
          <path d="M10 10L16 16L10 22L4 16L10 10Z" fill="#088B8B" />
          <path d="M22 10L28 16L22 22L16 16L22 10Z" fill="#088B8B" />
          <path d="M16 16L22 22L16 28L10 22L16 16Z" fill="#01F0D0" opacity="0.6" />
        </svg>
        <span className="text-[#1A1A1A] font-bold text-lg tracking-tight">Tech.Care</span>
      </div>

      {/* Nav Items */}
      <nav className="flex items-center gap-1">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              item.active
                ? "bg-[#01F0D0] text-[#1A1A1A]"
                : "text-[#6B7280] hover:text-[#1A1A1A] hover:bg-gray-100"
            }`}
          >
            {item.label === "Overview" && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
            )}
            {item.label === "Patients" && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            )}
            {item.label === "Schedule" && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            )}
            {item.label === "Message" && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            )}
            {item.label === "Transactions" && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
            )}
            {item.label}
          </a>
        ))}
      </nav>

      {/* Doctor Profile */}
      <div className="flex items-center gap-3 min-w-[180px] justify-end">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-200 ring-2 ring-[#01F0D0]/30">
            <Image
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="Dr. Jose Simmons"
              width={36}
              height={36}
              className="object-cover"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[#1A1A1A] text-sm font-semibold">Dr. Jose Simmons</span>
            <span className="text-[#6B7280] text-xs">General Practitioner</span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-[#6B7280]">
          <button className="p-1.5 hover:bg-gray-100 rounded-full transition-colors">
            <Settings size={18} />
          </button>
          <button className="p-1.5 hover:bg-gray-100 rounded-full transition-colors">
            <MoreVertical size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
