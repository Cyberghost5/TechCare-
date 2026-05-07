import Dashboard from "@/components/Dashboard";
import { fetchPatients } from "@/lib/api";
import { transformPatients, transformPatientDetails, transformPatientProfile } from "@/lib/transform";
import { PatientDetails, PatientProfile } from "@/types/patient";

export default async function DashboardLoader() {
  const apiData = await fetchPatients();

  const patients = transformPatients(apiData);

  const detailsMap: Record<string, PatientDetails> = {};
  const profilesMap: Record<string, PatientProfile> = {};

  apiData.forEach((apiPatient, i) => {
    const id = String(i + 1);
    detailsMap[id] = transformPatientDetails(apiPatient, id);
    profilesMap[id] = transformPatientProfile(apiPatient, id);
  });

  // Default to the first patient returned by the API
  const defaultId = patients[0]?.id ?? "1";

  return (
    <Dashboard
      patients={patients}
      detailsMap={detailsMap}
      profilesMap={profilesMap}
      defaultSelectedId={defaultId}
    />
  );
}
