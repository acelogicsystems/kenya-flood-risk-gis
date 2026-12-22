import { RISK_COLORS, RISK_LABELS, RISK_ORDER } from "@/lib/riskUtils";

export default function RiskLegend() {
    return (
        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <span className="font font-semibold">Flood Risk Legend:</span>
            {RISK_ORDER.map((level) => (
                <div key={level} className="flex items-center gap-2">
                    <span
                      className="inline-block h-3.5 w-3.5 rounded-full border border-white shadow-sm"
                      style={{ backgroundColor: RISK_COLORS[level] }}
                      />
                      <span>{RISK_LABELS[level]}</span>
                </div>
            ))}
        </div>
    )
}