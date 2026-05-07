"use client";

import { useState, useTransition } from "react";
import PatientList from "@/components/PatientList";
import DiagnosisHistory from "@/components/DiagnosisHistory";
import DiagnosticList from "@/components/DiagnosticList";
import PatientProfilePanel from "@/components/PatientProfilePanel";
import { Patient, PatientDetails, PatientProfile } from "@/types/patient";

interface DashboardProps {
  patients: Patient[];
  detailsMap: Record<string, PatientDetails>;
  profilesMap: Record<string, PatientProfile>;
  defaultSelectedId: string;
}

export default function Dashboard({
  patients,
  detailsMap,
  profilesMap,
  defaultSelectedId,
}: DashboardProps) {
  const [selectedPatient, setSelectedPatient] = useState<Patient>(
    patients.find((p) => p.id === defaultSelectedId) ?? patients[0]
  );
  const [fading, setFading] = useState(false);
  const [, startTransition] = useTransition();

  function handleSelect(patient: Patient) {
    if (patient.id === selectedPatient.id) return;
    setFading(true);
    setTimeout(() => {
      startTransition(() => {
        setSelectedPatient(patient);
        setFading(false);
      });
    }, 150);
  }

  const details = detailsMap[selectedPatient.id];
  const profile = profilesMap[selectedPatient.id];

  return (
    <main className="flex flex-1 gap-4 p-4 overflow-hidden min-h-0">
      {/* Left — Patient List */}
      <PatientList
        patients={patients}
        selectedId={selectedPatient.id}
        onSelect={handleSelect}
      />

      {/* Center — Diagnosis History + Diagnostic List */}
      <section
        className="flex-1 flex flex-col gap-4 overflow-y-auto min-w-0 transition-opacity duration-150"
        style={{ opacity: fading ? 0 : 1 }}
      >
        {details && <DiagnosisHistory details={details} />}
        {details && <DiagnosticList items={details.diagnosticList} />}
      </section>

      {/* Right — Patient Profile */}
      <div
        className="transition-opacity duration-150"
        style={{ opacity: fading ? 0 : 1 }}
      >
        {profile && (
          <PatientProfilePanel patient={selectedPatient} profile={profile} />
        )}
      </div>
    </main>
  );
}
