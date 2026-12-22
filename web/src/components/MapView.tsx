"use client";

import { useEffect, useRef } from "react";
import L, { latLng } from "leaflet";
import "leaflet/dist/leaflet.css";
import type { FacilityProperties, RiskLevel } from "@/types/gis";

const RISK_COLORS: Record<RiskLevel, string> = {
    High: "#dc2626",
    Medium: "#f59e0b",
    Low: "#16a34a",
};

export default function MapView() {
    const containerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        let isCancelled = false;

        const map = L.map(containerRef.current).setView([-0.0917, 34.7617], 13);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{
            attribution: "&copy; OpenStretMap contributors",
        }).addTo(map);

        fetch("/data/facilities.geojson")
        .then((res) => res.json())
        .then((geojson) => {
            if (isCancelled) return;
            L.geoJSON(geojson, {
                pointToLayer: (feature, latLng) => {
                    const props = feature.properties as FacilityProperties;
                    return L.circleMarker(latLng, {
                        radius: 9,
                        fillColor: RISK_COLORS[props.riskLevel],
                        color: "ffffff",
                        weight: 2,
                        opacity: 1,
                        fillOpacity: 0.9,
                    });
                },
                onEachFeature: (feature, layer) => {
                    const props = feature.properties as FacilityProperties;
                    layer.bindPopup(
                        `<strong>${props.name}</strong><br/>` +
                        `Type: ${props.type}<br/>` +
                        `Ward: ${props.ward}<br/>` +
                        `Risk: <b>${props.riskLevel}</b><br/>` +
                        `Distance to river: ${props.distanceToRiverM} m`
                    );
                },
            }).addTo(map);
        })
        .catch((err) => console.error("Failed to load GeoJSON:", err));

        return () => {
            isCancelled = true;
            map.remove();
        };
    }, []);

    return <div ref={containerRef} className="h-[520px] w-full rounded-xl border border-slate-300"/>;

    
}