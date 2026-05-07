import Image from "next/image";
import { Calendar, MapPin, Phone, Shield, Download } from "lucide-react";
import { Patient, PatientProfile } from "@/types/patient";

interface PatientProfilePanelProps {
  patient: Patient;
  profile: PatientProfile;
}

export default function PatientProfilePanel({ patient, profile }: PatientProfilePanelProps) {
  return (
    <aside className="w-[280px] min-w-[280px] bg-white rounded-2xl shadow-sm flex flex-col overflow-y-auto">
      {/* Avatar + name */}
      <div className="flex flex-col items-center pt-8 pb-5 px-5 border-b border-gray-100">
        <div className="relative w-24 h-24 rounded-full overflow-hidden mb-3 ring-4 ring-[#F6F7FB]">
          <Image
            src={patient.avatar}
            alt={patient.name}
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>
        <h3 className="text-base font-bold text-[#1A1A1A] text-center">{patient.name}</h3>
      </div>

      {/* Info rows */}
      <div className="flex flex-col gap-3 px-5 py-5 border-b border-gray-100">
        <InfoRow
          icon={<Calendar size={15} className="text-[#6B7280]" />}
          label="Date Of Birth"
          value={profile.dateOfBirth}
        />
        <InfoRow
          icon={<MapPin size={15} className="text-[#6B7280]" />}
          label="Gender"
          value={profile.gender}
        />
        <InfoRow
          icon={<Phone size={15} className="text-[#6B7280]" />}
          label="Contact Info."
          value={profile.contactInfo}
        />
        <InfoRow
          icon={<Phone size={15} className="text-[#6B7280]" />}
          label="Emergency Contacts"
          value={profile.emergencyContact}
        />
        <InfoRow
          icon={<Shield size={15} className="text-[#6B7280]" />}
          label="Insurance Provider"
          value={profile.insuranceProvider}
        />
      </div>

      {/* Show All Information button */}
      <div className="px-5 py-4 border-b border-gray-100">
        <button className="w-full bg-[#01F0D0] hover:bg-[#00d9bb] active:bg-[#00c4a8] text-[#1A1A1A] font-semibold text-sm rounded-full py-2.5 transition-colors">
          Show All Information
        </button>
      </div>

      {/* Lab Results */}
      <div className="px-5 py-5">
        <h4 className="text-sm font-bold text-[#1A1A1A] mb-3">Lab Results</h4>
        <ul className="flex flex-col gap-1">
          {profile.labResults.map((result, i) => (
            <li
              key={i}
              className="flex items-center justify-between py-2 px-1 hover:bg-gray-50 rounded-lg transition-colors group"
            >
              <span className="text-sm text-[#1A1A1A]">{result}</span>
              <button className="text-[#6B7280] group-hover:text-[#1A1A1A] transition-colors p-1 rounded hover:bg-gray-100">
                <Download size={15} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex-shrink-0">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs text-[#6B7280] leading-tight">{label}</p>
        <p className="text-sm font-semibold text-[#1A1A1A] leading-snug">{value}</p>
      </div>
    </div>
  );
}
