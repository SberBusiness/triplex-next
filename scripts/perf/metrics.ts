export interface ISample {
    scriptMs: number;
    layoutMs: number;
    styleMs: number;
    layouts: number;
    dom: number;
    longTasks: number;
    eventMs: number | null;
    reactMs: number;
    commits: number;
    treeRenderCalls: number | null;
    tableCellCalls: number | null;
}

export function stats(values: number[]) {
    const sorted = [...values].sort((a, b) => a - b);
    const n = sorted.length;
    if (!n) return null;
    const middle = Math.floor(n / 2);
    return {
        median: n % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2,
        p95: sorted[Math.ceil(n * 0.95) - 1],
        n,
    };
}

export function summarize(samples: ISample[]) {
    const metrics = Object.keys(samples[0]) as (keyof ISample)[];
    return Object.fromEntries(metrics.map((key) => [key, stats(samples.map((s) => s[key]).filter((v) => v !== null))]));
}
