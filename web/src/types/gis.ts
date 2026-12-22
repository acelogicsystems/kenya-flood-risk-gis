export type RiskLevel = "Low" | "Medium" | "High";

export type FacilityType = "Hospital" | "School" | "Market" | "Bridge";

export interface FacilityProperties {
    id: string;
    name: string;
    type: FacilityType;
    ward: string;
    riskLevel: RiskLevel;
    distanceToRiverM: number;
}

export interface FloodZoneProperties {
    id: string;
    zoneName: string;
    risklevel: RiskLevel;
    bufferMeters: number;
}