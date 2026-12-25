export const SIZES = {
    Button: [1, 100, 500],
    TreeView: [10, 100, 1000],
    MasterTable: [10, 100, 1000],
    SuggestField: [10, 100, 1000],
    Tooltip: [100],
    ThemeProvider: [1],
};

export type TFamily = keyof typeof SIZES;
export type TMode = "production" | "profiling";
export type TUpdate = "mount" | "parent" | "loading" | "open" | "close" | "tokens" | "dark" | "unmount";

export function families(name: string): TFamily[] {
    return Object.keys(SIZES).filter((key): key is TFamily => name === "--all" || key === name);
}
