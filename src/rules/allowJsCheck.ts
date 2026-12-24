import type { Rule, Finding, AnalysisContext } from "../types.js";

const ruleId = "ts.allowJs.check";

export const allowJsCheckRule: Rule = {
    id: ruleId,
    analyze(config: AnalysisContext): Finding[] {
        const compilerOptions = config.compilerOptions ?? {};
        const allowJs = compilerOptions.allowJs;
        const checkJs = compilerOptions.checkJs;

        if (!allowJs && !checkJs) {
            return [];
        }

        const findings: Finding[] = [];

        // TypeScript treats allowJs as enabled by default when checkJs is set.
        // Only an explicit false disables JavaScript inputs.
        if (checkJs && allowJs === false) {
            findings.push({
                ruleId: ruleId,
                severity: "warn",
                message: `Both "checkJs": true and "allowJs": false are set. JavaScript files will not be included for checking; remove "allowJs": false if you want TypeScript to check JavaScript files.`,
                category: "explanation"
            });
        }

        if (allowJs) findings.push({
            ruleId: ruleId,
            severity: "info",
            message: `The "allowJs" option is enabled, TypeScript will include .js files in compilation. Ensure this is intentional. Disable it if you are not mixing JS and TS.`,
            category: "explanation"
        });

        return findings;
    }
};
