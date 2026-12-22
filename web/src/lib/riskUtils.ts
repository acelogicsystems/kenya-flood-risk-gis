import type { RiskLevel } from "@/types/gis";

export const RISK_COLORS: Record<RiskLevel, string> = {
    High: "dc2626",
    Medium: "#f59e0b",
    Low: "#16a34a",
}

export const RISK_ORDER: RiskLevel[] = ["High", "Medium", "Low"];

export const RISK_LABELS: Record<RiskLevel, string> = {
    High: "High Risk (≤ 150 m from river)",
    Medium: "Medium Risk (151-350 m)",
    Low: "Low Risk (> 350 m)",
};