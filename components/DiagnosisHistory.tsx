"use client";

import BPChart from "@/components/BPChart";
import VitalsCard from "@/components/VitalsCard";
import { PatientDetails } from "@/types/patient";

// Inline SVG icons for the vitals (matching the design)
const LungsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M12 3v11M6 8c-2 1-4 3-4 6a4 4 0 0 0 4 4c1 0 2-.3 2.8-.8M18 8c2 1 4 3 4 6a4 4 0 0 1-4 4c-1 0-2-.3-2.8-.8" stroke="#5BA4CF" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M9.2 17.2C8.4 18.4 7 19 5.5 19" stroke="#5BA4CF" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M14.8 17.2C15.6 18.4 17 19 18.5 19" stroke="#5BA4CF" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

const ThermometerIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" stroke="#FF6B8A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="11.5" cy="18.5" r="1" fill="#FF6B8A"/>
  </svg>
);

const HeartRateIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="#FF6B8A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

interface DiagnosisHistoryProps {
  details: PatientDetails;
}

export default function DiagnosisHistory({ details }: DiagnosisHistoryProps) {
  const { bpHistory, currentVitals } = details;
  const latest = bpHistory[bpHistory.length - 1];

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-5">
      <h2 className="text-base font-bold text-[#1A1A1A]">Diagnosis History</h2>

      {/* BP Chart */}
      <BPChart
        data={bpHistory}
        systolicCurrent={latest.systolic}
        diastolicCurrent={latest.diastolic}
        systolicTrend={details.systolicTrend}
        diastolicTrend={details.diastolicTrend}
      />

      {/* Vitals row */}
      <div className="flex gap-4">
        <VitalsCard
          icon={<LungsIcon />}
          iconBg="#E8F4FD"
          label="Respiratory Rate"
          value={`${currentVitals.respiratoryRate.value} ${currentVitals.respiratoryRate.unit}`}
          trend={currentVitals.respiratoryRate.trend}
        />
        <VitalsCard
          icon={<ThermometerIcon />}
          iconBg="#FFF0F3"
          label="Temperature"
          value={`${currentVitals.temperature.value}${currentVitals.temperature.unit}`}
          trend={currentVitals.temperature.trend}
        />
        <VitalsCard
          icon={<HeartRateIcon />}
          iconBg="#FFF0F3"
          label="Heart Rate"
          value={`${currentVitals.heartRate.value} ${currentVitals.heartRate.unit}`}
          trend={currentVitals.heartRate.trend}
        />
      </div>
    </div>
  );
}
