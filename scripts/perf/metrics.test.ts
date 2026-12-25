import { describe, expect, it } from "vitest";
import { stats, summarize, ISample } from "./metrics";
import { families } from "./scenarios";

describe("performance review", () => {
    it("использует медиану и ближайший ранг p95 без изменения выборки", () => {
        const values = Array.from({ length: 20 }, (_, i) => 20 - i);
        expect(stats(values)).toEqual({ median: 10.5, p95: 19, n: 20 });
        expect(values[0]).toBe(20);
        expect(stats([2, 10, 1])).toEqual({ median: 2, p95: 10, n: 3 });
    });
    it("не заменяет пропущенные события нулями", () => {
        const sample: ISample = {
            scriptMs: 1,
            layoutMs: 0,
            styleMs: 0,
            layouts: 0,
            dom: 10,
            longTasks: 0,
            eventMs: null,
            reactMs: 0,
            commits: 0,
            treeRenderCalls: null,
            tableCellCalls: null,
        };
        expect(summarize([sample]).eventMs).toBeNull();
        const result = summarize([sample, { ...sample, eventMs: 24 }]);
        expect(result.eventMs).toEqual({ median: 24, p95: 24, n: 1 });
        expect(result.layouts).toEqual({ median: 0, p95: 0, n: 2 });
    });
    it("различает семейство, все сценарии и неизвестный запрос", () => {
        expect(families("Button")).toEqual(["Button"]);
        expect(families("--all")).toEqual(
            expect.arrayContaining(["Button", "ThemeProvider", "SuggestField", "Tooltip", "TreeView", "MasterTable"]),
        );
        expect(families("Missing")).toEqual([]);
    });
});
