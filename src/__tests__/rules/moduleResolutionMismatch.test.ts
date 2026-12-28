import { describe, expect, it } from "vitest";
import { ModuleKind, ModuleResolutionKind } from "typescript/sync";
import { moduleResolutionMismatchRule } from "../../rules/moduleResolutionMismatch.js";

describe("moduleResolutionMismatch", () => {
    it("accepts the implicit resolution default for NodeNext", () => {
        const findings = moduleResolutionMismatchRule.analyze({
            compilerOptions: { module: ModuleKind.NodeNext },
            rawConfig: {},
        });
        expect(findings).toHaveLength(0);
    });

    it("accepts Node18 with Node16 resolution", () => {
        const findings = moduleResolutionMismatchRule.analyze({
            compilerOptions: {
                module: ModuleKind.Node18,
                moduleResolution: ModuleResolutionKind.Node16,
            },
            rawConfig: {},
        });
        expect(findings).toHaveLength(0);
    });

    it("rejects Node resolution paired with a non-Node module kind", () => {
        const findings = moduleResolutionMismatchRule.analyze({
            compilerOptions: {
                module: ModuleKind.ESNext,
                moduleResolution: ModuleResolutionKind.NodeNext,
            },
            rawConfig: {},
        });
        expect(findings).toHaveLength(1);
    });
});
