"use client";

import { useEffect, useRef } from "react";
import L, { LatLng } from "leaflet";
import "leaflet/dist/leaflet.css";
import type { FacilityProperties, FloodZoneProperties, RiskLevel } from "@/types/gis";
import { RISK_COLORS } from "@/lib/riskUtils";
import type { RiskFilter } from "./FilterBar";


export default function MapView({ riskFilter}: { riskFilter: RiskFilter}) {
    const containerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        let isCancelled = false;

        const map = L.map(containerRef.current).setView([-0.0917, 34.7617], 13);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{
            attribution: "&copy; OpenStretMap contributors",
        }).addTo(map);


        Promise.all([
            fetch("/data/flood_zones.geojson").then((res) => res.json()),
            fetch("/data/facilities.geojson").then((res) => res.json()),
        ])
        .then(([zonesData, facilitiesData]) => {
            if (isCancelled) return;

            const zonesLayer = L.geoJSON(zonesData, {
                filter: (feature) => {
                    if (riskFilter === "All") return true;
                    const props = feature.properties as FloodZoneProperties;
                    return props.risklevel === riskFilter;
                },
                style: (feature) => {
                    const props = feature?.properties as FloodZoneProperties;
                    const color = RISK_COLORS[props.risklevel];
                    return {
                        color,
                        weight: 2,
                        fillColor: color,
                        fillOpacity: 0.25,
                };
            },
        
                onEachFeature: (feature, layer) => {
                    const props = feature.properties as FloodZoneProperties;
                    layer.bindPopup(
                        `<strong>${props.zoneName}</strong><br/>` +
                        `Risk: <b>${props.risklevel}</b><br/>` +
                        `Buffer: ${props.bufferMeters} m`
                    );
                },
            }).addTo(map);

            const facilitiesLayer = L.geoJSON(facilitiesData, {
                filter: (feature) => {
                    if (riskFilter === "All") return true;
                    const props = feature.properties as FacilityProperties;
                    return props.riskLevel === riskFilter;
                },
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
                        `Ward: ${props.ward}<br/>`+
                        `Rsik: <b>${props.riskLevel}</b><br/>` +
                        `Distance to river: ${props.distanceToRiverM} m`
                    );
                },
            }).addTo(map);

            zonesLayer.bringToBack();

            L.control 
               .layers(undefined, {
                "Flood zones": zonesLayer,
                "Critical Facilities": facilitiesLayer,
               })
               .addTo(map);
        })
        .catch((err) => console.error("Failed to load GIS layers:", err));

        return () => {
            isCancelled = true;
            map.remove();
        };
    }, [riskFilter]);

    return <div ref={containerRef} className="h-[520px] w-full rounded-xl border border-slate-300"/>;

    
}