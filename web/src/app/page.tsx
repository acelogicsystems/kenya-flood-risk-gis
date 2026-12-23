"use client";

import {useEffect, useState} from "react";
import dynamic from "next/dynamic";
import FilterBar, {type RiskFilter} from "@/components/FilterBar";
import RiskLegend from "@/components/RiskLegend";
import SummaryCards from "@/components/SummaryCards";
import type { FacilityProperties } from "@/types/gis";
import RiskChart from "@/components/RiskChart";


const MapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[520px] w-full items-center justify-center rounded-xl border border-slate-300 bg-slate-100 text-slate-600">
      Loading map...
    </div>
  ),
});

export default function HomePage() {
  const [riskFilter, setRiskFilter] = useState<RiskFilter>("All");
  const [facilities, setFacilities] = useState<FacilityProperties[]>([]);

  useEffect(() => {
    fetch("/data/facilities.geojson")
     .then((res) => res.json())
     .then((geojson) => {
       const rows = geojson.features.map(
        (f: { properties: FacilityProperties }) => f.properties
       );
       setFacilities(rows);
     })
     .catch((err) => console.error("Failed to load summary data:", err));
  }, [])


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

      <SummaryCards facilities={facilities}/>
      <FilterBar selected={riskFilter} onChange={setRiskFilter}/>
      <MapView riskFilter={riskFilter}/>
      <RiskLegend/>
      <RiskChart facilities={facilities} />
    </main>
  );
}