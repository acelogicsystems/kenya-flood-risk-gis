"use client";

import type { RiskLevel } from "@/types/gis";
import { RISK_COLORS, RISK_ORDER } from "@/lib/riskUtils";

export type RiskFilter = "All" | RiskLevel;

interface FilterBarProps {
    selected: RiskFilter;
    onChange: (value: RiskFilter) => void;
}

export default function FilterBar({selected, onChange }: FilterBarProps) {
    const options: RiskFilter[] = ["All", ...RISK_ORDER];

    return (
        <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                Filter by risk:
            </span>
            {options.map((option) => {
                const isActive = selected === option;
                const dotColor = option === "All" ? "64748b" : RISK_COLORS[option];

                return (
                    <button
                       key={option}
                       type="button"
                       onClick={() => onChange(option)}
                       className={`flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium transition ${
                        isActive
                          ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900"
                          : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                       }`}
                    >
                        <span className="inline-block h-2.5 w-2.5 rounded-full"
                        style={{backgroundColor: dotColor}}/>
                        {option}
                    </button>
                );
            })}
        </div>
    );
}