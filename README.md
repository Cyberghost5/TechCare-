# TechCare — Patient Management Dashboard

A pixel-perfect healthcare patient management dashboard built with Next.js 16 App Router, React 19, Tailwind CSS v4, and Recharts. Patient data is fetched server-side from the Coalition Technologies API and rendered with ISR (Incremental Static Regeneration).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.2.5 (App Router, Turbopack) |
| UI Library | React 19 |
| Styling | Tailwind CSS v4 |
| Components | shadcn/ui (New York style) |
| Charts | Recharts 3 |
| Icons | Lucide React |
| Font | Inter (via `next/font/google`) |
| Language | TypeScript 5 (strict) |

---

## Project Structure

```
techcare/
├── app/
│   ├── layout.tsx             # Root layout — Inter font, background color
│   ├── page.tsx               # Entry point — Suspense wrapper with skeleton fallback
│   └── globals.css            # Tailwind + shadcn CSS imports
├── components/
│   ├── TopNav.tsx             # Top navigation bar with logo, nav links, user profile
│   ├── Dashboard.tsx          # Client wrapper — patient selection + fade transition
│   ├── DashboardLoader.tsx    # Async server component — fetches API data, builds maps
│   ├── DashboardSkeleton.tsx  # Animated pulse skeleton for initial load
│   ├── PatientList.tsx        # Left column — scrollable patient list
│   ├── DiagnosisHistory.tsx   # Center column top — BP chart + vitals cards
│   ├── BPChart.tsx            # Recharts dual-line blood pressure chart
│   ├── VitalsCard.tsx         # Individual vital sign card
│   ├── DiagnosticList.tsx     # Center column bottom — diagnosis table
│   └── PatientProfilePanel.tsx  # Right column — patient details + lab results
├── lib/
│   ├── api.ts                 # Server-side API fetch with Basic auth + ISR
│   ├── transform.ts           # Maps raw API response → UI types
│   └── utils.ts               # shadcn cn() utility
├── types/
│   ├── api.ts                 # TypeScript interfaces for raw API response shape
│   └── patient.ts             # TypeScript interfaces for UI layer
├── .env.local                 # API credentials (never committed)
└── next.config.ts             # Image remote patterns allowlist
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
cd techcare
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
COALITION_API_URL=https://fedskillstest.coalitiontechnologies.workers.dev
COALITION_API_TOKEN=<base64-encoded-credentials>
```

> These variables are server-only and never exposed to the browser. The app throws at build/runtime if either is missing.

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

---

## Data Flow

```
page.tsx (sync)
  └── <Suspense fallback={<DashboardSkeleton />}>
        └── DashboardLoader (async server component)
              ├── fetchPatients()              → lib/api.ts (server-side, Basic auth, ISR 60s)
              ├── transformPatients()          → Patient[]
              ├── transformPatientDetails()    → PatientDetails (per patient)
              ├── transformPatientProfile()    → PatientProfile (per patient)
              └── <Dashboard>                  (client component)
                    ├── PatientList            (left column)
                    ├── DiagnosisHistory       (center — BPChart + VitalsCards)
                    ├── DiagnosticList         (center — diagnosis table)
                    └── PatientProfilePanel    (right column)
```

### API

- **Endpoint:** `GET https://fedskillstest.coalitiontechnologies.workers.dev/`
- **Auth:** HTTP Basic (`Authorization: Basic <token>`)
- **Caching:** ISR — revalidates every 60 seconds (`next: { revalidate: 60 }`)
- **Response:** Array of `ApiPatient` objects (see `types/api.ts`)

---

## Key Features

### Loading Skeleton
On first load, while the server fetches API data, a full-layout animated skeleton renders via `<Suspense>`. Each placeholder mirrors the shape of the real content (avatar circles, text lines, chart area, vitals cards, profile rows).

### Patient Switch Fade
Clicking a different patient in the left panel fades the center and right columns out (150 ms), swaps the data, then fades back in. Implemented with `useState` + `useTransition` + `setTimeout`.

### Blood Pressure Chart
The last 6 months of diagnosis history are plotted as a dual-line chart:
- Systolic — pink (`#E66FD2`)
- Diastolic — purple (`#8C6FE6`)

Built with Recharts `LineChart`, Y-axis domain 60–180. The most recent reading and trend (Higher / Lower / Normal) are shown in a sidebar next to the chart.

### Diagnostic Status Badges
Diagnosis statuses from the API are normalised case-insensitively and colour-coded:

| Status | Colour |
|---|---|
| Active / Actively | Green |
| Under Observation | Orange |
| Cured | Blue |
| Inactive | Gray |
| Untreated | Red |

---

## Types Reference

### UI Types (`types/patient.ts`)

| Type | Description |
|---|---|
| `Patient` | Slim list-item shape — id, name, gender, age, avatar |
| `PatientProfile` | Right-panel details — DOB, contact, insurance, lab results |
| `PatientDetails` | Center-panel data — BP history, current vitals, diagnostic list |
| `BPDataPoint` | Single chart data point — month label, systolic, diastolic |
| `TrendLabel` | `"Higher than Average"` \| `"Lower than Average"` \| `"Normal"` |
| `DiagnosticItem` | Problem, description, status |

### API Types (`types/api.ts`)

Mirrors the raw Coalition Technologies API response shape. See `types/api.ts` for the full interface tree: `ApiPatient`, `ApiDiagnosisEntry`, `ApiBloodPressure`, `ApiVital`, `ApiDiagnosticItem`.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with Turbopack (hot reload) |
| `npm run build` | Create optimised production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

---

## Environment Variables Reference

| Variable | Required | Description |
|---|---|---|
| `COALITION_API_URL` | Yes | Base URL of the patient data API |
| `COALITION_API_TOKEN` | Yes | Base64-encoded Basic auth token |

---

## Image Domains

External images are allowed from:

- `randomuser.me` — doctor avatar in the top nav
- `fedskillstest.ct.digital` — patient profile pictures served by the API
