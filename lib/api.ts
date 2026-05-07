import { ApiPatient } from "@/types/api";

export async function fetchPatients(): Promise<ApiPatient[]> {
  const url = process.env.COALITION_API_URL;
  const token = process.env.COALITION_API_TOKEN;

  if (!url || !token) {
    throw new Error("API environment variables are not configured.");
  }

  const res = await fetch(url, {
    headers: {
      Authorization: `Basic ${token}`,
    },
    // Revalidate every 60 seconds (ISR)
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`API request failed: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<ApiPatient[]>;
}
