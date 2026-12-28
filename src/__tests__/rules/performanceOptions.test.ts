import { describe, expect, it } from "vitest";
import { performanceOptionsRule } from "../../rules/performanceOptions.js";

describe("performanceOptions", () => {
    it("reports ineffective watch output without duplicating the input-scope finding", () => {
        const findings = performanceOptionsRule.analyze({
            compilerOptions: { preserveWatchOutput: true },
            rawConfig: {},
        });
        expect(findings).toHaveLength(1);
        expect(findings[0]?.message).toContain("preserveWatchOutput");
    });
});
