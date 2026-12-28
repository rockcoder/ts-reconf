import { ModuleResolutionKind } from "typescript/sync";
import type { Rule, Finding, AnalysisContext } from "../types.js";

const ruleId = "ts.moduleResolution.outdated";

export const moduleResolutionOutdatedRule: Rule = {
    id: ruleId,

    analyze(config: AnalysisContext): Finding[] {
        const options = config.compilerOptions ?? {};

        const moduleResolution = options.moduleResolution;

        const findings: Finding[] = [];

        if (moduleResolution === ModuleResolutionKind.Node10) {
            findings.push({
                ruleId: ruleId,
                category: "legacy",
                severity: "warn",
                message: `"moduleResolution" is set to "node" (Node10), which is the legacy CommonJS resolution algorithm. It does not support package.json "exports", self-references via "imports", or ESM resolution rules. Consider upgrading to "node16", "nodenext" (for Node.js), or "bundler" (for Vite/Webpack/esbuild).`
            });
        }

        const target = options.target;
        if (target === 0 || target === 1) {
            findings.push({
                ruleId: ruleId,
                category: "suggestion",
                severity: "warn",
                message: `"target": "${target === 0 ? "ES3" : "ES5"}" is deprecated. Choose a target supported by your runtime, or use another compiler if you need legacy output.`,
            });
        }

        return findings;
    }
};
