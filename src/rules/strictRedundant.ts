import type { CompilerOptions } from "../types.js";

import type { Rule, Finding, AnalysisContext } from "../types.js";

const ruleId = "ts.strict.redundant";

export const strictRedundantRule: Rule = {
    id: ruleId,

    analyze(config: AnalysisContext): Finding[] {
        const compilerOptions = config.compilerOptions ?? {};

        // TypeScript 6 defaults strict to true unless explicitly disabled.
        if (compilerOptions.strict === false) return [];

        const setByStrictOptions: (keyof CompilerOptions)[] = [
            "alwaysStrict",
            "noImplicitAny",
            "noImplicitThis",
            "strictBindCallApply",
            "strictBuiltinIteratorReturn",
            "strictFunctionTypes",
            "strictNullChecks",
            "strictPropertyInitialization",
            "useUnknownInCatchVariables"
        ];

        return setByStrictOptions
            .filter(opt => compilerOptions[opt])
            .map(opt => ({
                ruleId: ruleId,
                severity: "info",
                message: `${opt} is redundant because strict=true enables it`,
                category: "redundant"
            }));
    }
};
