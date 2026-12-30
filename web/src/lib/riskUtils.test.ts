import { describe, expect, it } from "vitest";
import { RISK_COLORS, RISK_LABELS, RISK_ORDER } from "./riskUtils";

describe("riskUtils", () => {
    it("orders risk levels  from highest to lowest", () => {
        expect(RISK_ORDER).toEqual(["High", "Medium", "Low"]);
    });

    it("assigns a valid hex color to every risk level", () => {
        for (const level of RISK_ORDER) {
            expect(RISK_COLORS[level]).toMatch(/^#[0-9a-fA-F]{6}$/);
        }
    });

    it("provide  a readable label for every risk level", () => {
        for (const level of RISK_ORDER) {
            expect(RISK_LABELS[level].length).toBeGreaterThan(5); 
            
            
        }
    });
});