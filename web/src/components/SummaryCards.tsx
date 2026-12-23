import type { FacilityProperties } from "@/types/gis";
import { RISK_COLORS } from "@/lib/riskUtils";
import { Label } from "recharts";

interface SummaryCardsProps {
    facilities: FacilityProperties[];
}

export default function SummaryCards({ facilities }: SummaryCardsProps) {
    const total = facilities.length;
    const high = facilities.filter((f) => f.riskLevel === "High").length;
    const medium = facilities.filter((f) => f.riskLevel === "Medium").length;
    const low = facilities.filter((f) => f.riskLevel === "Low").length;

    const cards = [
        { label: "Total Facilities", value: total, color: "#475569" },
        { label: "High Risk", value: high, color: RISK_COLORS.High },
        { label: "Medium Risk", value: medium, color: RISK_COLORS.Medium },
        { label: "Low RIsk", value: low, color: RISK_COLORS.Low},

    ];

    return (
        <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {cards.map((card) => (
                <div
                  key={card.label}
                  className="rounded-xl border border-slate-300 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900"
                  >
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {card.label}
                    </p>
                    <p 
                    className="mt-1 text-3xl fojnt-bold"
                    style={{ color: card.color}}
                    >
                        {card.value}
                    </p>
                  </div>
            ))}
        </section>
    );
}