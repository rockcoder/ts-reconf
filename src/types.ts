// TypeScript 7 exposes a narrower option type than the full set of options
// this analyzer intentionally inspects (including deprecated options).
export type CompilerOptions = Record<string, any>;

export type Severity = "info" | "warn" | "error";

export type Category =
    | "conflict"
    | "legacy"
    | "redundant"
    | "suggestion"
    | "explanation";

export interface Finding {
    ruleId: string;
    message: string;
    severity: Severity;
    category: Category;
}

export interface AnalysisContext {
    compilerOptions: CompilerOptions;
    rawConfig: {
        compilerOptions?: Record<string, unknown>;
        include?: string[];
        exclude?: string[];
        files?: string[];
        extends?: string;
        compileOnSave?: boolean;
        references?: Array<{ path: string }>;
    };
    configPath?: string;
    fileNames?: string[];
}

export interface Rule {
    id: string;
    analyze(config: AnalysisContext): Finding[];
}
