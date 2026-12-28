import type { Rule, Finding, AnalysisContext } from "../types.js";
import { ScriptTarget } from "typescript/sync";

const ruleId = "ts.target-lib.conflict";

function normalize(value: string): string {
    return value
        .toLowerCase()
        .replace(/^lib\./, "")
        .replace(/\.d\.ts$/, "");
}

function getTargetIndex(target?: string): number {
    if (!target) {
        return -1;
    }

    const normalized = normalize(target);
    if (normalized === "esnext" || normalized === "latest") return 99;
    if (normalized === "es3") return 0;
    if (normalized === "es5") return 1;
    if (normalized === "es6" || normalized === "es2015") return 2;

    // ES2016 is index 3, ES2017 is 4, and future annual targets follow the
    // same sequence. This avoids falling out of date each January.
    const year = /^es(20\d{2})(?:\.|$)/.exec(normalized)?.[1];
    return year ? Number(year) - 2013 : -1;
}

function extractLibVersions(libs: string[]): string[] {
    if (!Array.isArray(libs) || libs.length === 0) {
        return [];
    }

    return libs
        .map(normalize)
        .filter(lib => lib.startsWith("es"));
}

function getHighestLib(libVersions: string[]): string | null {
    let maxIndex = -1;
    let highest: string | null = null;

    for (const lib of libVersions) {
        const index = getTargetIndex(lib);
        if (index > maxIndex) {
            maxIndex = index;
            highest = lib;
        }
    }

    return highest;
}

export const targetLibConflictRule: Rule = {
    id: ruleId,

    analyze(config: AnalysisContext): Finding[] {
        const options = config.compilerOptions ?? {};

        const target = options.target;
        const libs = options.lib;

        if (target === undefined || !libs) {
            return [];
        }

        const targetOrder = getTargetIndex(ScriptTarget[target]);

        const libVersions = extractLibVersions(libs);

        const highestLib = getHighestLib(libVersions);

        if (!highestLib) {
            return [];
        }

        const libIndex = getTargetIndex(highestLib);

        if (targetOrder === -1 || libIndex === -1) return [];

        if (libIndex > targetOrder) {
            return [
                {
                    ruleId: ruleId,
                    severity: "info",
                    message: `"lib" includes ${highestLib}, while "target" is ${target}. "lib" controls available type declarations but does not add runtime APIs or polyfills; verify that your runtime provides or polyfills the APIs your code uses.`,
                    category: "explanation"
                }
            ];
        }

        return [];
    }
};
