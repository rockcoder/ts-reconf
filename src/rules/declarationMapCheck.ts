import type { Rule, Finding, AnalysisContext } from "../types.js";

const ruleId = "ts.declarationMap.noDeclaration";

export const declarationMapCheckRule: Rule = {
    id: ruleId,
    analyze(config: AnalysisContext): Finding[] {
        const compilerOptions = config.compilerOptions ?? {};
        const findings: Finding[] = [];

        if (compilerOptions.declarationMap &&
            compilerOptions.declaration !== true &&
            compilerOptions.composite !== true) {
            findings.push({
                ruleId: ruleId,
                category: "redundant",
                severity: "warn",
                message: `"declarationMap" has no effect unless declaration files are emitted. Enable "declaration" or "composite" to generate the corresponding ".d.ts.map" files.`,
            });
        }

        return findings;
    }
}
