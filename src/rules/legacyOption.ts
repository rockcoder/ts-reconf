import type { CompilerOptions } from "../types.js";

import type { Rule, Finding, AnalysisContext } from "../types.js";

const ruleId = "ts.legacy.option";

const legacyOptions: (keyof CompilerOptions)[] = [
    "charset",
    "out",
    "importsNotUsedAsValues",
    "keyofStringsOnly",
    "noStrictGenericChecks",
    "noImplicitUseStrict",
    "preserveValueImports",
    "suppressExcessPropertyErrors",
    "suppressImplicitAnyIndexErrors",
];


export const legacyOptionRule: Rule = {
    id: ruleId,

    analyze(config: AnalysisContext): Finding[] {
        const compilerOptions = config.compilerOptions;
        const rawCompilerOptions = config.rawConfig.compilerOptions ?? {};
        return legacyOptions
            .filter(opt => opt in compilerOptions || opt in rawCompilerOptions)
            .map(opt => ({
                ruleId: ruleId,
                severity: "warn",
                message: `${opt} is a legacy TypeScript option and should be removed${getAdditionalInfo(opt)}`,
                category: "legacy"
            }));
    }
};

function getAdditionalInfo(opt: keyof CompilerOptions): string {
    switch (opt) {
        case "out": return " (use an external bundler for bundling; TypeScript 6.0 removed 'outFile')";
        case "suppressExcessPropertyErrors":
        case "suppressImplicitAnyIndexErrors":
            return " (consider using @ts-ignore comment instead)";
        case "importsNotUsedAsValues":
            return " (Deprecated in favor of verbatimModuleSyntax)";
        default:
            return "";
    }
}
