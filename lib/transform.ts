import { ApiPatient } from "@/types/api";
import { Patient, PatientDetails, PatientProfile, TrendLabel } from "@/types/patient";

function toTrend(levels: string): TrendLabel {
  if (levels === "Higher than Average") return "Higher than Average";
  if (levels === "Lower than Average") return "Lower than Average";
  return "Normal";
}

function formatDate(raw: string): string {
  // Handles both "YYYY-MM-DD" and "MM/DD/YYYY" formats
  if (raw.includes("/")) {
    const [m, d, y] = raw.split("/");
    return new Date(`${y}-${m}-${d}`).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }
  return new Date(raw).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function transformPatients(data: ApiPatient[]): Patient[] {
  return data.map((p, i) => ({
    id: String(i + 1),
    name: p.name,
    gender: p.gender,
    age: p.age,
    avatar: p.profile_picture,
  }));
}

export function transformPatientDetails(
  apiPatient: ApiPatient,
  patientId: string
): PatientDetails {
  // Sort history oldest → newest and take last 6 for the chart
  const sorted = [...apiPatient.diagnosis_history].reverse();
  const chartData = sorted.slice(-6).map((entry) => ({
    month: `${entry.month.slice(0, 3)}, ${entry.year}`,
    systolic: entry.blood_pressure.systolic.value,
    diastolic: entry.blood_pressure.diastolic.value,
  }));

  // Most recent entry for current vitals (first in original = most recent)
  const latest = apiPatient.diagnosis_history[0];

  return {
    patientId,
    bpHistory: chartData,
    systolicTrend: toTrend(latest.blood_pressure.systolic.levels),
    diastolicTrend: toTrend(latest.blood_pressure.diastolic.levels),
    currentVitals: {
      respiratoryRate: {
        value: latest.respiratory_rate.value,
        unit: "bpm",
        trend: toTrend(latest.respiratory_rate.levels),
      },
      temperature: {
        value: latest.temperature.value,
        unit: "°F",
        trend: toTrend(latest.temperature.levels),
      },
      heartRate: {
        value: latest.heart_rate.value,
        unit: "bpm",
        trend: toTrend(latest.heart_rate.levels),
      },
    },
    diagnosticList: apiPatient.diagnostic_list.map((d) => ({
      problem: d.name,
      description: d.description,
      status: d.status,
    })),
  };
}

export function transformPatientProfile(
  apiPatient: ApiPatient,
  patientId: string
): PatientProfile {
  return {
    patientId,
    dateOfBirth: formatDate(apiPatient.date_of_birth),
    gender: apiPatient.gender,
    contactInfo: apiPatient.phone_number,
    emergencyContact: apiPatient.emergency_contact,
    insuranceProvider: apiPatient.insurance_type,
    labResults: apiPatient.lab_results,
  };
}
