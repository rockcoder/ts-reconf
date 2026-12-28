import { API } from "typescript/sync";
import path from "path";

import type { AnalysisContext } from "./types.js";

export function loadTsConfig(tsconfigPath: string): AnalysisContext {
    const ts = new API();
    const parsedTSConfig = ts.parseConfigFile(path.resolve(tsconfigPath));

    const diagnostics = parsedTSConfig.errors.filter(error => error.code !== 18003);

    if (diagnostics.length > 0) {
        const messages = diagnostics
            .map(error => error.text)
            .join("\n");

        throw new Error(`Invalid tsconfig: ${messages}`);
    }

    return {
        compilerOptions: parsedTSConfig.options,
        rawConfig: parsedTSConfig.raw ?? {},
        configPath: path.resolve(tsconfigPath),
        fileNames: parsedTSConfig.fileNames,
    };
}
