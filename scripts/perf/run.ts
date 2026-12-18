import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { arch, cpus, platform, release } from "node:os";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { build, preview } from "vite";
import { bundleSize } from "./bundle";
import { buttonIdle, cycle } from "./driver";
import { stats, summarize, ISample } from "./metrics";
import { families, SIZES, TMode } from "./scenarios";

const selected = families(process.argv[2]);
if (!selected.length) {
    console.error("Сценарий отсутствует. Доступны:", ...families("--all"), "--all");
    process.exit(1);
}
if (!existsSync("dist/package.json")) throw new Error("Сначала выполните npm run build");
const smoke = process.argv.includes("--smoke");
const warmups = smoke ? 0 : 3;
const runs = smoke ? 1 : 20;
const folder = resolve(".cache/perf", new Date().toISOString().replaceAll(":", "-"));
mkdirSync(folder, { recursive: true });
console.log(folder);
const git = (...args: string[]) => execFileSync("git", args, { encoding: "utf8" }).trim();
const browser = await chromium.launch();
const meta = {
    library: JSON.parse(readFileSync("dist/package.json", "utf8")).version,
    revision: git("rev-parse", "HEAD"),
    dirty: !!git("status", "--porcelain"),
    time: new Date().toISOString(),
    system: [platform(), release(), arch(), cpus()[0].model],
    chromium: browser.version(),
    node: process.version,
    warmups,
    runs,
};

async function measure(mode: TMode) {
    const root = resolve("scripts/perf");
    const outDir = resolve(folder, mode);
    const config = { root, configFile: false, logLevel: "error", build: { outDir } } as const;
    await build({
        ...config,
        define: { "import.meta.env.VITE_PROFILE_TREE": JSON.stringify(String(mode === "profiling")) },
        resolve: {
            alias: [
                { find: "@sberbusiness/triplex-next", replacement: resolve("dist") },
                ...(mode === "profiling"
                    ? [
                          { find: /^react-dom$/, replacement: "react-dom/profiling" },
                          { find: /^scheduler\/tracing$/, replacement: "scheduler/tracing-profiling" },
                      ]
                    : []),
            ],
        },
    });
    const server = await preview({ ...config, preview: { host: "127.0.0.1", port: 0 } });
    try {
        const url = server.resolvedUrls?.local[0];
        if (!url) throw new Error("Missing Vite URL");
        for (const family of selected) {
            for (const width of family === "Tooltip" || family === "SuggestField" ? [1280, 390] : [1280]) {
                for (const size of SIZES[family]) {
                    const id = [mode, family, width, size].join("-");
                    console.log(id);
                    const viewport = { width, height: 800 };
                    const page = await browser.newPage({ viewport });
                    page.setDefaultTimeout(5000);
                    const errors: Error[] = [];
                    page.on("pageerror", (err) => errors.push(err));
                    await page.goto(url);
                    await page.evaluate(
                        async ({ family, size }) => {
                            await document.fonts.ready;
                            window.bench.prepare(family, size);
                        },
                        { family, size },
                    );
                    const cdp = await page.context().newCDPSession(page);
                    await cdp.send("Performance.enable");
                    const memory = async () => {
                        await cdp.send("HeapProfiler.collectGarbage");
                        return cdp.send("Memory.getDOMCounters");
                    };
                    const samples: Record<string, ISample[]> = {};
                    for (let i = 0; i < warmups; i++) await cycle(page, cdp, mode, family, width === 390);
                    const before = await memory();
                    for (let i = 0; i < runs; i++) {
                        const row = await cycle(page, cdp, mode, family, width === 390);
                        for (const [step, value] of Object.entries(row)) (samples[step] ??= []).push(value);
                        if (errors.length) throw errors[0];
                    }
                    const after = await memory();
                    if (mode === "production" && family === "Button") {
                        const idle = await buttonIdle(page, cdp, warmups, runs);
                        const comparisons = [false, true].map((disabled) => {
                            const rows = idle.filter((row) => row.disabled === disabled);
                            return {
                                disabled,
                                animations: stats(rows.map((row) => row.animations)),
                                taskMs: stats(rows.map((row) => row.taskMs)),
                                styleMs: stats(rows.map((row) => row.styleMs)),
                            };
                        });
                        writeFileSync(
                            resolve(folder, id + "-idle.json"),
                            JSON.stringify({ meta, viewport, size, comparisons, idle }, null, 2),
                        );
                        if (errors.length) throw errors[0];
                    }
                    await page.close();
                    const summary = Object.fromEntries(
                        Object.entries(samples).map(([key, values]) => [key, summarize(values)]),
                    );
                    const metric = mode === "production" ? "scriptMs" : "reactMs";
                    console.log(
                        metric,
                        Object.entries(summary)
                            .map(([step, values]) => step + "=" + values[metric]?.median.toFixed(2))
                            .join(" "),
                    );
                    writeFileSync(
                        resolve(folder, id + ".json"),
                        JSON.stringify(
                            { meta, mode, family, viewport, size, before, after, summary, samples },
                            null,
                            2,
                        ),
                    );
                }
            }
        }
    } finally {
        await server.close();
    }
}

try {
    const bundles = {};
    for (const family of selected) {
        const sizes = await bundleSize(family);
        Object.assign(bundles, { [family]: sizes });
        console.log(family, sizes);
    }
    writeFileSync(resolve(folder, "bundles.json"), JSON.stringify(bundles, null, 2));
    await measure("production");
    await measure("profiling");
} finally {
    await browser.close();
}
