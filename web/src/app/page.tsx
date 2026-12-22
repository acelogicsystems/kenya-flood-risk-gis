"use client";

import dynamic from "next/dynamic";
import RiskLegend from "@/components/RiskLegend";

const MapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[520px] w-full items-center justify-center rounded-xl border border-slate-300 bg-slate-100 text-slate-600">
      Loading map...
    </div>
  ),
});

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl space-y-4 p-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Kenya Flood Risk &amp; Infrastructure Web-GIS
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Sample critical facilities colored by flood risk level. Click any dot for details.
        </p>
      </header>

      <MapView/>
      <RiskLegend/>
    </main>
  );
}