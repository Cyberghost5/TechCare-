export type ApiLevels =
  | "Higher than Average"
  | "Lower than Average"
  | "Normal";

export interface ApiVital {
  value: number;
  levels: ApiLevels;
}

export interface ApiBloodPressure {
  systolic: ApiVital;
  diastolic: ApiVital;
}

export interface ApiDiagnosisEntry {
  month: string;
  year: number;
  blood_pressure: ApiBloodPressure;
  heart_rate: ApiVital;
  respiratory_rate: ApiVital;
  temperature: ApiVital;
}

export interface ApiDiagnosticItem {
  name: string;
  description: string;
  status: string;
}

export interface ApiPatient {
  name: string;
  gender: "Male" | "Female";
  age: number;
  profile_picture: string;
  date_of_birth: string;
  phone_number: string;
  emergency_contact: string;
  insurance_type: string;
  diagnosis_history: ApiDiagnosisEntry[];
  diagnostic_list: ApiDiagnosticItem[];
  lab_results: string[];
}
