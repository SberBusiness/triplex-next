import { expect, it } from "vitest";
import { createTableData } from "./masterTable";
import { SIZES } from "./scenarios";

it.each(SIZES.MasterTable)("сохраняет ссылки на неизменённые строки и разворачивает те же %i объектов", (size) => {
    const { initial, edited, selected, reversed, all, next } = createTableData(size, (value) => value);
    expect(initial.rows[0].rowData.status).toBe("New");
    expect(edited.rows[0].rowData.status).toBe("Paid");
    expect(edited.rows[0].selected).toBe(false);
    expect(selected.rows[0].selected).toBe(true);
    expect(selected.rows[0].rowData).toBe(edited.rows[0].rowData);
    expect(edited.rows.filter((row, i) => row !== initial.rows[i])).toEqual([edited.rows[0]]);
    expect(selected.rows.filter((row, i) => row !== edited.rows[i])).toEqual([selected.rows[0]]);
    expect(reversed.rows.every((row, i) => row === selected.rows[size - i - 1])).toBe(true);
    expect(all.rows.every((row) => row.selected)).toBe(true);
    expect(new Set([...initial.rows, ...next.rows].map((row) => row.rowKey)).size).toBe(2 * size);
});

it("отражает выбор строки в тяжёлых ячейках и сбрасывает его на следующей странице", () => {
    const { edited, selected, reversed, all, next } = createTableData(2, (value) => value, true);
    expect(edited.rows[0].rowData.name).toEqual({ name: "A1", checked: false });
    expect(selected.rows[0].rowData.name).toEqual({ name: "A1", checked: true });
    expect(selected.rows[0].rowData.status).toBe("Paid");
    expect(selected.rows[1]).toBe(edited.rows[1]);
    expect(reversed.rows[1]).toBe(selected.rows[0]);
    expect(all.rows.map((row) => row.rowData.name)).toEqual([
        { name: "A1", checked: true },
        { name: "A2", checked: true },
    ]);
    expect(next.rows[0].rowData.name).toEqual({ name: "A3", checked: false });
});
