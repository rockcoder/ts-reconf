import { describe, expect, it } from "vitest";
import { allowJsCheckRule } from "../../rules/allowJsCheck.js";

describe("allowJsCheck", () => {
    it("does not warn when checkJs enables the allowJs default", () => {
        const findings = allowJsCheckRule.analyze({
            compilerOptions: { checkJs: true },
            rawConfig: {},
        });
        expect(findings).toHaveLength(0);
    });

    it("warns when allowJs is explicitly disabled with checkJs", () => {
        const findings = allowJsCheckRule.analyze({
            compilerOptions: { checkJs: true, allowJs: false },
            rawConfig: {},
        });
        expect(findings[0]?.message).toContain('"allowJs": false');
    });
});
