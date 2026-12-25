import React, { Profiler, useRef, useState } from "react";
import { render, unmountComponentAtNode } from "react-dom";
import {
    Button,
    EButtonTheme,
    EComponentSize,
    ETooltipSize,
    ETriplexNextTheme,
    ISuggestFieldOption,
    SuggestField,
    ThemeProvider,
    Tooltip,
    TreeView,
} from "@sberbusiness/triplex-next";
import "@sberbusiness/triplex-next/styles/triplex-next.css";
import "@sberbusiness/icons-next/styles/icons.css";
import { createTableData, Documents } from "./masterTable";
import type { TFamily, TUpdate } from "./scenarios";

const Tip = ({ open }: { open: boolean }) => {
    const targetRef = useRef<HTMLButtonElement>(null);
    return (
        <Tooltip targetRef={targetRef} size={ETooltipSize.SM} isOpen={open}>
            <Tooltip.Target>
                <button ref={targetRef}>Target</button>
            </Tooltip.Target>
            <Tooltip.Body>
                <span id="tip">Hint</span>
            </Tooltip.Body>
        </Tooltip>
    );
};

const INPUT = { "aria-label": "Search" };
const ignoreFilter = () => undefined;
const Search = ({ options }: { options: ISuggestFieldOption[] }) => {
    const [value, setValue] = useState<ISuggestFieldOption>();
    return (
        <SuggestField
            value={value}
            inputProps={INPUT}
            options={options}
            size={EComponentSize.MD}
            tooltipHint=""
            tooltipOpen={false}
            onFilter={ignoreFilter}
            onSelect={setValue}
        />
    );
};

const TOKENS = {};
const NEW_TOKENS = {};
const Themed = ({ action }: { action: TUpdate }) => {
    const scope = useRef<HTMLDivElement>(null);
    return (
        <ThemeProvider
            scopeRef={scope}
            scopeClassName="benchmark-theme"
            tokens={action === "tokens" || action === "dark" ? NEW_TOKENS : TOKENS}
            theme={action === "dark" ? ETriplexNextTheme.DARK : ETriplexNextTheme.LIGHT}
        >
            <div ref={scope}>
                <Button theme={EButtonTheme.GENERAL}>Theme</Button>
            </div>
        </ThemeProvider>
    );
};

// Count render props only in profiling builds.
const PROFILING = import.meta.env.VITE_PROFILING === "true";
let treeRenderCalls = 0;
let tableCellCalls = 0;
const renderCell = (value: string) => {
    if (PROFILING) tableCellCalls++;
    return value;
};
let commits: number[] = [];
const onRender: React.ProfilerOnRenderCallback = (_id, _phase, duration) => commits.push(duration);
let events: PerformanceEntry[] = [];
const observer = new PerformanceObserver((list) => events.push(...list.getEntries()));
const eventOptions = { type: "event", durationThreshold: 16 };
observer.observe(eventOptions);
observer.observe({ type: "longtask" });

function fixture(family: TFamily, size: number, heavy: boolean) {
    const main = document.querySelector("main");
    if (!main) throw new Error("Missing benchmark root");
    const table = family === "MasterTable" ? createTableData(size, renderCell, heavy) : null;
    const rows = Array.from({ length: size }, (_, i) => ({ id: "item-" + i, label: "Item " + i }));
    const nodes = rows.map(({ id, label }, i) => (
        <TreeView.Node id={id} key={id}>
            {({ activeNode, openedNode, setOpenedNode }) => {
                if (PROFILING) treeRenderCalls++;
                return (
                    <>
                        <span data-active={activeNode} onClick={() => setOpenedNode(!openedNode)}>
                            {label}
                        </span>
                        {i === 0 && openedNode && (
                            <TreeView.Group>
                                <TreeView.Node id="child">{() => <span>Child</span>}</TreeView.Node>
                            </TreeView.Group>
                        )}
                    </>
                );
            }}
        </TreeView.Node>
    ));
    const content = (action: TUpdate) => {
        switch (family) {
            case "Button":
                return rows.map(({ id }) => (
                    <Button key={id} theme={EButtonTheme.GENERAL} loading={action === "loading"}>
                        OK
                    </Button>
                ));
            case "TreeView":
                return <TreeView>{nodes}</TreeView>;
            case "MasterTable":
                return table && <Documents data={table} />;
            case "SuggestField":
                return <Search options={rows} />;
            case "Tooltip":
                return rows.map(({ id }, i) => <Tip key={id} open={i === 0 && action === "open"} />);
            case "ThemeProvider":
                return <Themed action={action} />;
        }
    };
    return (action: TUpdate) => {
        if (action === "unmount") {
            unmountComponentAtNode(main);
            return;
        }
        render(
            <Profiler id={family} onRender={onRender}>
                {content(action)}
            </Profiler>,
            main,
        );
    };
}

let update: (action: TUpdate) => void;
let start = 0;
const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));
const bench = {
    prepare(family: TFamily, size: number, heavy = false) {
        update = fixture(family, size, heavy);
    },
    begin() {
        treeRenderCalls = 0;
        tableCellCalls = 0;
        commits = [];
        events = [];
        start = performance.now();
    },
    update(action: TUpdate) {
        update(action);
    },
    async end() {
        await frame();
        await frame();
        // Let observers deliver entries from the last presentation.
        await new Promise((resolve) => setTimeout(resolve, 0));
        const entries = events.concat(observer.takeRecords()).filter((e) => e.startTime >= start);
        const durations = entries.filter((e) => e.entryType === "event").map((e) => e.duration);
        return {
            treeRenderCalls: PROFILING ? treeRenderCalls : null,
            tableCellCalls: PROFILING ? tableCellCalls : null,
            commits: commits.length,
            reactMs: commits.reduce((a, b) => a + b, 0),
            dom: document.body.querySelectorAll("*").length,
            eventMs: durations.length ? Math.max(...durations) : null,
            longTasks: entries.filter((e) => e.entryType === "longtask").length,
        };
    },
};
declare global {
    interface Window {
        bench: typeof bench;
    }
}
window.bench = bench;
