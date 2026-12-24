import { ModuleKind, ModuleResolutionKind } from "typescript/sync";
import type { Rule, Finding, AnalysisContext } from "../types.js";

const ruleId = "ts.module-resolution.mismatch";

export const moduleResolutionMismatchRule: Rule = {
    id: ruleId,

    analyze(config: AnalysisContext): Finding[] {
        const options = config.compilerOptions ?? {};

        const module = options.module;
        const moduleResolution = options.moduleResolution;

        if (!module) return [];

        const findings: Finding[] = [];

        function expect(expected: string, expectedResolution: number) {
            const moduleName = ModuleKind[module as ModuleKind];

            if (!moduleResolution) {
                // TypeScript chooses the matching moduleResolution default for
                // Node module kinds, so an omitted option is already aligned.
                return;
            }

            if (moduleResolution !== expectedResolution) {
                findings.push({
                    ruleId: ruleId,
                    category: "conflict",
                    severity: "warn",
                    message: `module is "${moduleName}" but moduleResolution is "${ModuleResolutionKind[moduleResolution]}". Expected moduleResolution: "${expected}". This mismatch may cause incorrect module resolution. Consider aligning them.`
                });
            }
        }

        if (module === ModuleKind.NodeNext) {
            expect("NodeNext", ModuleResolutionKind.NodeNext);
        }

        if ([ModuleKind.Node16, ModuleKind.Node18, ModuleKind.Node20].includes(module)) {
            expect("Node16", ModuleResolutionKind.Node16);
        }

        if (moduleResolution &&
            [ModuleResolutionKind.Node16, ModuleResolutionKind.NodeNext].includes(moduleResolution) &&
            ![ModuleKind.Node16, ModuleKind.Node18, ModuleKind.Node20, ModuleKind.NodeNext].includes(module)) {
            findings.push({
                ruleId,
                category: "conflict",
                severity: "warn",
                message: `"moduleResolution": "${ModuleResolutionKind[moduleResolution]}" requires a matching Node module kind (Node16, Node18, Node20, or NodeNext).`,
            });
        }

        return findings;
    }
};
