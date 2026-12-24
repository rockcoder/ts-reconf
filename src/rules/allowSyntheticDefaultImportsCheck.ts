import type { Rule, Finding, AnalysisContext } from "../types.js";

const ruleId = "ts.allowSyntheticDefaultImports.check";

export const allowSyntheticDefaultImportsRule: Rule = {
    id: ruleId,

    analyze(config: AnalysisContext): Finding[] {
        const compilerOptions = config.compilerOptions ?? {};
        const findings: Finding[] = [];

        if (compilerOptions.allowSyntheticDefaultImports) {
            findings.push({
                ruleId: ruleId,
                severity: "info",
                message: `"allowSyntheticDefaultImports": true is redundant because TypeScript 6.0 and later always enable synthetic default imports.`,
                category: "redundant"
            });
        }

        return findings;
    }
};
