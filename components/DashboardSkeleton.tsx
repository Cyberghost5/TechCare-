export default function DashboardSkeleton() {
  return (
    <main className="flex flex-1 gap-4 p-4 overflow-hidden min-h-0">
      {/* Left — Patient list skeleton */}
      <aside className="w-[260px] min-w-[260px] bg-white rounded-2xl shadow-sm flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="h-5 w-20 bg-gray-200 rounded-full animate-pulse" />
          <div className="h-5 w-5 bg-gray-200 rounded-full animate-pulse" />
        </div>
        <ul className="flex-1 overflow-hidden">
          {Array.from({ length: 10 }).map((_, i) => (
            <li key={i} className="flex items-center gap-3 px-4 py-3">
              <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse flex-shrink-0" />
              <div className="flex-1 flex flex-col gap-1.5">
                <div className="h-3.5 bg-gray-200 rounded-full animate-pulse w-3/4" />
                <div className="h-3 bg-gray-100 rounded-full animate-pulse w-1/2" />
              </div>
            </li>
          ))}
        </ul>
      </aside>

      {/* Center — Diagnosis history skeleton */}
      <section className="flex-1 flex flex-col gap-4 overflow-hidden min-w-0">
        {/* BP chart card */}
        <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4">
          <div className="h-5 w-36 bg-gray-200 rounded-full animate-pulse" />
          <div className="bg-gray-100 rounded-2xl p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="h-4 w-28 bg-gray-200 rounded-full animate-pulse" />
              <div className="h-7 w-32 bg-gray-200 rounded-full animate-pulse" />
            </div>
            <div className="h-[180px] bg-gray-200 rounded-xl animate-pulse" />
          </div>
          {/* Vitals row */}
          <div className="flex gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex-1 bg-gray-50 rounded-2xl p-5 flex flex-col gap-3 border border-gray-100">
                <div className="w-12 h-12 rounded-full bg-gray-200 animate-pulse" />
                <div className="flex flex-col gap-1.5">
                  <div className="h-3 w-24 bg-gray-200 rounded-full animate-pulse" />
                  <div className="h-6 w-16 bg-gray-200 rounded-full animate-pulse" />
                </div>
                <div className="h-3 w-28 bg-gray-100 rounded-full animate-pulse" />
              </div>
            ))}
          </div>
        </div>

        {/* Diagnostic list card */}
        <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4">
          <div className="h-5 w-32 bg-gray-200 rounded-full animate-pulse" />
          <div className="flex flex-col gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex gap-4 py-2">
                <div className="h-4 w-32 bg-gray-200 rounded-full animate-pulse" />
                <div className="h-4 flex-1 bg-gray-100 rounded-full animate-pulse" />
                <div className="h-6 w-24 bg-gray-200 rounded-full animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Right — Profile skeleton */}
      <aside className="w-[280px] min-w-[280px] bg-white rounded-2xl shadow-sm flex flex-col overflow-hidden">
        <div className="flex flex-col items-center pt-8 pb-5 px-5 border-b border-gray-100">
          <div className="w-24 h-24 rounded-full bg-gray-200 animate-pulse mb-3" />
          <div className="h-5 w-32 bg-gray-200 rounded-full animate-pulse" />
        </div>
        <div className="flex flex-col gap-4 px-5 py-5 border-b border-gray-100">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-4 h-4 bg-gray-200 rounded-full animate-pulse mt-0.5" />
              <div className="flex flex-col gap-1.5 flex-1">
                <div className="h-3 w-20 bg-gray-100 rounded-full animate-pulse" />
                <div className="h-3.5 w-32 bg-gray-200 rounded-full animate-pulse" />
              </div>
            </div>
          ))}
        </div>
        <div className="px-5 py-4 border-b border-gray-100">
          <div className="h-10 w-full bg-gray-200 rounded-full animate-pulse" />
        </div>
        <div className="px-5 py-5 flex flex-col gap-3">
          <div className="h-4 w-24 bg-gray-200 rounded-full animate-pulse" />
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between py-1">
              <div className="h-3.5 w-40 bg-gray-100 rounded-full animate-pulse" />
              <div className="h-4 w-4 bg-gray-200 rounded-full animate-pulse" />
            </div>
          ))}
        </div>
      </aside>
    </main>
  );
}
