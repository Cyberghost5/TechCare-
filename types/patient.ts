export interface Patient {
  id: string;
  name: string;
  gender: "Male" | "Female";
  age: number;
  avatar: string;
}

export interface PatientProfile {
  patientId: string;
  dateOfBirth: string;
  gender: "Male" | "Female";
  contactInfo: string;
  emergencyContact: string;
  insuranceProvider: string;
  labResults: string[];
}

export interface BPDataPoint {
  month: string;
  systolic: number;
  diastolic: number;
}

export type TrendLabel = "Higher than Average" | "Lower than Average" | "Normal";

export interface DiagnosticItem {
  problem: string;
  description: string;
  status: string;
}

export interface PatientDetails {
  patientId: string;
  bpHistory: BPDataPoint[];
  currentVitals: {
    respiratoryRate: { value: number; unit: string; trend: TrendLabel };
    temperature: { value: number; unit: string; trend: TrendLabel };
    heartRate: { value: number; unit: string; trend: TrendLabel };
  };
  systolicTrend: TrendLabel;
  diastolicTrend: TrendLabel;
  diagnosticList: DiagnosticItem[];
}
