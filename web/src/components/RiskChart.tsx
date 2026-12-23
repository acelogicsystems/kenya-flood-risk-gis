"use client"

import {
    BarChart,
    Bar,
    Cell,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

import type { FacilityProperties } from "@/types/gis";
import { RISK_COLORS, RISK_ORDER } from "@/lib/riskUtils";

interface RiskChartProps {
    facilities:FacilityProperties[];
}

export default function RiskChart ({ facilities } : RiskChartProps) {
    const data = RISK_ORDER.map((level) => ({
        level,
        count: facilities.filter((f) => f.riskLevel === level).length,
        color: RISK_COLORS[level],
    }));

    return (
        <section className="rounded-xl border border-slate-300 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h2 className="mb-3 text-base font-semibold text-slate-900 dark:text-slate-100">
                Facilities by Flood Risk Level
            </h2>

            <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <XAxis dataKey="level" stroke="#94a3b8"/>
                        <YAxis allowDecimals={false} stroke="#94a3b8"/>
                        <Tooltip />
                        <Bar dataKey="count" radius={[6,6, 0, 0]}>
                            {data.map((entry) => (
                                <Cell key={entry.level} fill={entry.color}/>
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
}