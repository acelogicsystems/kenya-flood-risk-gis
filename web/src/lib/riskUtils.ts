import type { FacilityProperties, RiskLevel } from "@/types/gis";

export const RISK_COLORS: Record<RiskLevel, string> = {
    High: "#dc2626",
    Medium: "#f59e0b",
    Low: "#16a34a",
}

export const RISK_ORDER: RiskLevel[] = ["High", "Medium", "Low"];

export const RISK_LABELS: Record<RiskLevel, string> = {
    High: "High Risk (≤ 150 m from river)",
    Medium: "Medium Risk (151-350 m)",
    Low: "Low Risk (> 350 m)",
};

export  function exportFacilitiesToCsv(
    facilities: FacilityProperties[],
    filename: string = "flood-risk-report.csv"
) {
    const headers = [
        "ID",
        "Name",
        "Type",
        "Ward",
        "Risk Level",
        "Distance to River (m)",
    ];

    const rows = facilities.map((f) =>
    [f.id, f.name, f.type, f.ward, f.riskLevel, f.distanceToRiverM]
    .map((value) => `"${String(value).replace(/"/g, '""')}"`)
    .join(",")
);

const csvContent = [headers.join(","), ...rows].join("\n");
const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;"});
const url = URL.createObjectURL(blob);

const link = document.createElement("a");
link.href = url;
link.download = __filename;
link.click();

URL.revokeObjectURL(url)
}