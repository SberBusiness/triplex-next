import { resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { build } from "vite";
import type { TFamily } from "./scenarios";

// Independent consumer build: only one named import survives tree shaking.
export async function bundleSize(family: TFamily) {
    const entry = "virtual:consumer";
    const result = await build({
        configFile: false,
        logLevel: "error",
        plugins: [
            {
                name: "perf-consumer",
                resolveId(id) {
                    if (id === entry) return id;
                },
                load(id) {
                    if (id === entry)
                        return `import { ${family} } from "@sberbusiness/triplex-next"; window.component = ${family};`;
                },
            },
        ],
        resolve: { alias: { "@sberbusiness/triplex-next": resolve("dist") } },
        build: {
            write: false,
            rollupOptions: {
                input: entry,
                external: [/^react(-dom)?(\/|$)/, /^moment(\/|$)/, /^@sberbusiness\/icons-next(\/|$)/],
                output: { inlineDynamicImports: true },
            },
        },
    });
    if (Array.isArray(result) || !("output" in result)) throw new Error("Expected one build");
    const chunk = result.output.find((item) => item.type === "chunk");
    if (!chunk) throw new Error("Missing consumer chunk");
    return { bytes: Buffer.byteLength(chunk.code), gzipBytes: gzipSync(chunk.code).length };
}
