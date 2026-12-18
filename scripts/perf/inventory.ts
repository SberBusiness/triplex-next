import { readFileSync } from "node:fs";
import { relative } from "node:path";
import ts from "typescript";

// The AI roadmap deliberately omits small wrappers. Walk callable exports and
// React classes, including nested compound members and their public aliases.
const config = ts.getParsedCommandLineOfConfigFile(
    "tsconfig.build.json",
    {},
    {
        ...ts.sys,
        onUnRecoverableConfigFileDiagnostic: (diagnostic) => {
            throw new Error(String(diagnostic.messageText));
        },
    },
);
if (!config) throw new Error("Missing tsconfig");
const entry = "src/components/index.ts";
const program = ts.createProgram([entry], config.options);
const checker = program.getTypeChecker();
const source = program.getSourceFile(entry);
const barrel = source && checker.getSymbolAtLocation(source);
if (!barrel) throw new Error("Missing components barrel");
const paths = new Map<string, string>();

function visit(symbol: ts.Symbol, path: string, family: string, ancestors: ts.Type[]) {
    if (!/^[A-Z]/.test(symbol.name)) return;
    const type = checker.getTypeOfSymbol(symbol);
    const variants = type.isUnion() ? type.types : [type];
    const isComponent = variants.some(
        (variant) =>
            variant.getCallSignatures().length ||
            variant.getConstructSignatures().some((signature) => signature.getReturnType().getProperty("render")),
    );
    if (!isComponent) return;
    paths.set(path, family);
    if (!ancestors.includes(type)) {
        for (const child of type.getProperties()) visit(child, path + "." + child.name, family, [...ancestors, type]);
    }
}

for (const item of checker.getExportsOfModule(barrel)) {
    const target = item.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(item) : item;
    const declaration = target.valueDeclaration;
    if (!declaration) continue;
    const family = relative("src/components", declaration.getSourceFile().fileName).split(/[\\/]/)[0];
    visit(target, item.name, family, []);
}

if (process.argv.includes("--list")) {
    for (const [path, family] of paths) console.log(family, path);
} else {
    const registry = readFileSync("docs/ai/PERFORMANCE.md", "utf8");
    const seen = new Set<string>();
    const errors: string[] = [];
    for (const line of registry.split("\n")) {
        const [, family, names, status, report] = line.split("|").map((part) => part.trim());
        if (!status || !["Не проверен", "В работе", "Проверен"].includes(status)) continue;
        if (status === "Проверен" && !report?.includes("](")) errors.push("Нет отчёта: " + family);
        for (const name of names.split(", ")) {
            if (paths.get(name) !== family || seen.has(name)) errors.push("Лишний путь или неверная группа: " + name);
            seen.add(name);
        }
    }
    for (const [path, family] of paths) if (!seen.has(path)) errors.push("Пропущен: " + family + " " + path);
    if (errors.length) throw new Error(errors.join("\n"));
    console.log("Проверены публичные пути:", paths.size);
}
