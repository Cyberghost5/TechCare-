import { Suspense } from "react";
import TopNav from "@/components/TopNav";
import DashboardLoader from "@/components/DashboardLoader";
import DashboardSkeleton from "@/components/DashboardSkeleton";

export default function Home() {
  return (
    <div className="h-screen flex flex-col bg-[#F6F7FB] overflow-hidden">
      <TopNav />
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardLoader />
      </Suspense>
    </div>
  );
}
