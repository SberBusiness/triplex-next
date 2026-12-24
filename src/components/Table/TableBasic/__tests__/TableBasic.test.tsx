import React, { useContext } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { MasterTable } from "../../MasterTable";
import { MasterTableContext } from "../../MasterTableContext";
import { TableBasic } from "../TableBasic";
import { ECellType, EHorizontalAlign, EVerticalAlign } from "../enums";
import { ITableBasicColumn, ITableBasicRow } from "../types";

const buildColumns = (): ITableBasicColumn[] => [
    { fieldKey: "id", label: "ID", title: "ID", width: 80 },
    { fieldKey: "name", label: "Название", title: "Название", width: 200 },
];

const buildRows = (count = 3): ITableBasicRow[] =>
    Array.from({ length: count }).map((_, i) => ({
        rowKey: String(i + 1),
        rowData: { id: i + 1, name: `Элемент ${i + 1}` },
    }));

describe("TableBasic", () => {
    it("renders cells once per column update and reads the latest values on parent renders", () => {
        const data = buildRows(2);
        const renderCell = vi.fn((name: string) => name);
        const columns = [{ fieldKey: "name", label: "Название", renderCell }];
        const table = (fields: ITableBasicColumn[]) => (
            <MasterTable>
                <TableBasic columns={fields} data={data} renderNoData={() => <div />} />
            </MasterTable>
        );
        const { rerender } = render(table(columns));
        expect(renderCell).toHaveBeenCalledTimes(2);

        renderCell.mockClear();
        data[0].rowData.name = "Исправлен";
        rerender(table(columns));
        expect(screen.getByText("Исправлен")).toBeInTheDocument();
        expect(renderCell).toHaveBeenCalledTimes(2);

        renderCell.mockClear();
        rerender(table([{ ...columns[0], label: "Новое название" }]));
        expect(screen.getByRole("columnheader")).toHaveTextContent("Новое название");
        expect(renderCell).toHaveBeenCalledTimes(2);
    });

    it("keeps column styles aligned after reordering and changing columns in place", () => {
        const columns = buildColumns();
        const data = buildRows(2);
        const table = () => (
            <MasterTable>
                <TableBasic columns={columns} data={data} renderNoData={() => <div />} />
            </MasterTable>
        );
        const { rerender } = render(table());
        const name = screen.getByRole("cell", { name: "Элемент 1" });
        expect(name).toHaveStyle({ width: "200px" });

        columns.reverse();
        columns[0].width = "60%";
        columns[0].horizontalAlign = EHorizontalAlign.RIGHT;
        columns[0].verticalAlign = EVerticalAlign.MIDDLE;
        columns[0].cellType = ECellType.COMPONENTS;
        data[0].rowLayout = { name: { colSpan: 2 } };
        delete data[0].rowData.id;
        rerender(table());
        const cells = screen.getAllByRole("cell");
        expect(cells).toHaveLength(3);
        expect(cells[0]).toBe(name);
        expect(name).toHaveAttribute("colspan", "2");
        expect(cells[1]).not.toHaveAttribute("colspan");
        for (const cell of cells.slice(0, 2)) {
            expect(cell).toHaveStyle({ width: "60%" });
            expect(cell).toHaveClass("componentsType", "alignRight", "verticalAlignMiddle");
        }
        expect(cells[2]).toHaveStyle({ width: "80px" });
        expect(cells[2]).toHaveClass("textType", "alignLeft", "verticalAlignBaseline");

        delete columns[0].width;
        columns[1].hidden = true;
        rerender(table());
        expect(name.style.width).toBe("");
        expect(screen.getAllByRole("cell")).toHaveLength(2);
    });

    it("updates context consumers inside cells when the table publishes new columns", () => {
        const ColumnLabel = () => <span>{useContext(MasterTableContext).columns[0]?.label}</span>;
        const renderCell = vi.fn(() => <ColumnLabel />);
        const data = buildRows(1);
        const table = (label: string) => (
            <MasterTable>
                <TableBasic
                    columns={[{ fieldKey: "name", label, renderCell }]}
                    data={data}
                    renderNoData={() => <div />}
                />
            </MasterTable>
        );
        const { rerender } = render(table("До"));
        expect(screen.getByRole("cell")).toHaveTextContent("До");
        rerender(table("После"));
        expect(screen.getByRole("cell")).toHaveTextContent("После");
        expect(renderCell).toHaveBeenCalledTimes(2);
    });

    it("keeps cell state and focus while updating a stable renderer and the columns", () => {
        let suffix = "до";
        const data = buildRows(1);
        const columns = buildColumns();
        columns[1].renderCell = (name: string) => <input aria-label={`${name} ${suffix}`} />;
        const table = (fields: ITableBasicColumn[]) => (
            <MasterTable>
                <TableBasic columns={fields} data={data} renderNoData={() => <div />} />
            </MasterTable>
        );
        const { rerender } = render(table(columns));
        const input = screen.getByRole("textbox", { name: "Элемент 1 до" });
        input.focus();
        fireEvent.change(input, { target: { value: "Черновик" } });

        suffix = "после";
        rerender(table(columns));
        expect(screen.getByRole("textbox", { name: "Элемент 1 после" })).toBe(input);
        rerender(table([{ ...columns[0], hidden: true }, columns[1]]));
        expect(input).toHaveFocus();
        expect(input).toHaveValue("Черновик");
    });

    it("refreshes rows and the footer on loading changes even with the same table element", () => {
        const data = buildRows(1);
        const table = <TableBasic columns={buildColumns()} data={data} renderNoData={() => <div>Нет данных</div>} />;
        const { rerender } = render(<MasterTable>{table}</MasterTable>);

        data[0].rowData.name = "Оплачен";
        rerender(<MasterTable loading>{table}</MasterTable>);
        expect(screen.getByRole("status", { name: "loading" })).toBeInTheDocument();
        expect(screen.getByText("Оплачен")).toBeInTheDocument();

        data.length = 0;
        rerender(<MasterTable>{table}</MasterTable>);
        expect(screen.queryAllByRole("cell")).toHaveLength(0);
        expect(screen.getByText("Нет данных")).toBeInTheDocument();
    });

    it("updates a cell when a new array contains the same row changed in place", () => {
        const columns = [{ fieldKey: "status", label: "Статус" }];
        const row = { rowKey: "1", rowData: { status: "Новый" } };
        const table = () => (
            <MasterTable>
                <TableBasic columns={columns} data={[row]} renderNoData={() => <div />} />
            </MasterTable>
        );
        const { rerender } = render(table());
        expect(screen.getByRole("cell")).toHaveTextContent("Новый");

        row.rowData.status = "Оплачен";
        rerender(table());
        expect(screen.getByRole("cell")).toHaveTextContent("Оплачен");
    });

    it("removes stale rows when the data array is cleared in place", () => {
        const columns = buildColumns();
        const data = buildRows(1);
        const table = () => (
            <MasterTable>
                <TableBasic columns={columns} data={data} renderNoData={() => <div>Нет данных</div>} />
            </MasterTable>
        );
        const { rerender } = render(table());
        expect(screen.getByText("Элемент 1")).toBeInTheDocument();

        data.length = 0;
        rerender(table());
        expect(screen.getByText("Нет данных")).toBeInTheDocument();
        expect(screen.queryAllByRole("cell")).toHaveLength(0);
    });

    it("updates row attributes and preserves focused cells on reorder", () => {
        const columns = [{ fieldKey: "name", renderCell: (name: string) => <button>{name}</button> }];
        const data = buildRows(2);
        const table = (rows: ITableBasicRow[]) => (
            <MasterTable>
                <TableBasic columns={columns} data={rows} renderNoData={() => <div />} />
            </MasterTable>
        );
        const { rerender } = render(table(data));
        const button = screen.getByRole("button", { name: "Элемент 2" });
        button.focus();
        const updated = {
            ...data[0],
            rowData: { name: "Изменён" },
            selected: true,
            ariaAttributes: { label: "Платёж" },
            dataAttributes: { "test-id": "payment" },
        };
        rerender(table([updated, data[1]]));
        expect(screen.getByRole("button", { name: "Изменён" })).toBeInTheDocument();
        const row = screen.getByRole("row", { name: "Платёж" });
        expect(row).toHaveClass("selected");
        expect(row).toHaveAttribute("data-test-id", "payment");
        expect(button).toHaveFocus();

        rerender(table([data[1], updated]));
        expect(screen.getAllByRole("button")[0]).toBe(button);
        expect(button).toHaveFocus();
    });

    it("picks up a new cell renderer, visibility and click handler with the same rows", () => {
        const data = buildRows(1);
        const previousClick = vi.fn();
        const nextClick = vi.fn();
        const renderCell = (name: string) => name.toUpperCase();
        const columns = buildColumns();
        const ref = React.createRef<HTMLTableElement>();
        const table = (fields: ITableBasicColumn[], onClickRow: (key: string) => void) => (
            <MasterTable>
                <TableBasic
                    ref={ref}
                    columns={fields}
                    data={data}
                    onClickRow={onClickRow}
                    renderNoData={() => <div />}
                    renderNoColumns={() => <span>Нет колонок</span>}
                />
            </MasterTable>
        );
        const { rerender } = render(table(columns, previousClick));
        rerender(table(columns, nextClick));
        screen.getByText("Элемент 1").click();
        expect(nextClick).toHaveBeenCalledWith("1");
        expect(previousClick).not.toHaveBeenCalled();

        const visibleName = [
            { ...columns[0], hidden: true },
            { ...columns[1], renderCell },
        ];
        rerender(table(visibleName, nextClick));
        expect(screen.getByRole("cell")).toHaveTextContent("ЭЛЕМЕНТ 1");
        const hidden = columns.map((column) => ({ ...column, hidden: true }));
        rerender(table(hidden, nextClick));
        expect(ref.current).toBeNull();
        expect(screen.getByText("Нет колонок")).toBeInTheDocument();
        rerender(table(columns, nextClick));
        expect(ref.current).toBe(screen.getByRole("table"));
        expect(screen.getAllByRole("cell")).toHaveLength(2);
    });

    it("Should render table with header and body", () => {
        const columns = buildColumns();
        const data = buildRows(2);
        const { container } = render(
            <MasterTable>
                <TableBasic columns={columns} data={data} renderNoData={() => <div data-testid="no-data" />} />
            </MasterTable>,
        );

        expect(container.querySelector("table")).toBeInTheDocument();
        expect(container.querySelector("thead")).toBeInTheDocument();
        const tbody = container.querySelector("tbody");
        expect(tbody).toBeInTheDocument();
        expect(tbody?.querySelectorAll("tr").length).toBe(2);
    });

    it("Should forward ref to the table element", () => {
        const ref = React.createRef<HTMLTableElement>();
        render(
            <MasterTable>
                <TableBasic ref={ref} columns={buildColumns()} data={buildRows(1)} renderNoData={() => <div />} />
            </MasterTable>,
        );

        expect(ref.current).toBeInstanceOf(HTMLTableElement);
    });

    it("Should pass className and rest html attributes to the table element", () => {
        const { container } = render(
            <MasterTable>
                <TableBasic
                    className="custom-table"
                    id="payments"
                    aria-label="Платежи"
                    columns={buildColumns()}
                    data={buildRows(1)}
                    renderNoData={() => <div />}
                />
            </MasterTable>,
        );

        const table = container.querySelector("table");
        expect(table).toHaveClass("custom-table");
        expect(table).toHaveAttribute("id", "payments");
        expect(table).toHaveAttribute("aria-label", "Платежи");
    });

    it("Should not render header when headless is set", () => {
        const { container } = render(
            <MasterTable>
                <TableBasic headless columns={buildColumns()} data={buildRows(1)} renderNoData={() => <div />} />
            </MasterTable>,
        );

        expect(container.querySelector("thead")).toBeNull();
        expect(container.querySelector("tbody")).toBeInTheDocument();
    });

    it("Should render renderNoColumns when all columns are hidden", () => {
        const columns: ITableBasicColumn[] = [
            { fieldKey: "id", label: "ID", hidden: true },
            { fieldKey: "name", label: "Название", hidden: true },
        ];
        render(
            <MasterTable>
                <TableBasic
                    columns={columns}
                    data={[]}
                    renderNoData={() => <div />}
                    renderNoColumns={() => <div data-testid="no-cols">Нет колонок</div>}
                />
            </MasterTable>,
        );
        expect(screen.getByTestId("no-cols")).toBeInTheDocument();
    });

    it("Should still render the table when all columns are hidden but renderNoColumns is not passed", () => {
        const columns: ITableBasicColumn[] = [
            { fieldKey: "id", label: "ID", hidden: true },
            { fieldKey: "name", label: "Название", hidden: true },
        ];
        const { container } = render(
            <MasterTable>
                <TableBasic columns={columns} data={buildRows(1)} renderNoData={() => <div />} />
            </MasterTable>,
        );

        expect(container.querySelector("table")).toBeInTheDocument();
        // Все колонки скрыты, поэтому ни одной ячейки в шапке и теле нет.
        expect(container.querySelectorAll("th").length).toBe(0);
        expect(container.querySelectorAll("td").length).toBe(0);
    });

    it("Should render no-data footer when empty and not loading", () => {
        const columns = buildColumns();
        render(
            <MasterTable>
                <TableBasic
                    columns={columns}
                    data={[]}
                    renderNoData={() => <div data-testid="empty">Нет данных</div>}
                />
            </MasterTable>,
        );
        expect(screen.getByTestId("empty")).toBeInTheDocument();
    });

    it("Should render overlay and spinner when loading and empty", () => {
        const columns = buildColumns();
        const { container } = render(
            <MasterTable loading>
                <TableBasic columns={columns} data={[]} renderNoData={() => <div data-testid="empty" />} />
            </MasterTable>,
        );
        expect(container.querySelector(".overlayCover")).toBeInTheDocument();
        // LoaderMiddle inside footer
        expect(screen.getByRole("status", { name: "loading" })).toBeInTheDocument();
        // Заглушка renderNoData во время загрузки не показывается.
        expect(screen.queryByTestId("empty")).toBeNull();
    });

    it("shows and hides the loading overlay without replacing existing cells", () => {
        const columns = buildColumns();
        const data = buildRows(1);
        const table = (loading: boolean) => (
            <MasterTable loading={loading}>
                <TableBasic columns={columns} data={data} renderNoData={() => <div />} />
            </MasterTable>
        );
        const { container, rerender } = render(table(false));
        const cell = screen.getByRole("cell", { name: "Элемент 1" });

        rerender(table(true));
        expect(container.querySelector(".spinnerWrapper")).toBeInTheDocument();
        expect(screen.getByRole("status", { name: "loading" })).toBeInTheDocument();
        expect(container.querySelector(".overlayCover")).toBeNull();
        expect(cell).toBeInTheDocument();

        rerender(table(false));
        expect(screen.queryByRole("status")).toBeNull();
        expect(cell).toBeInTheDocument();
    });

    it("Should not render any footer when there is data and no loading", () => {
        const { container } = render(
            <MasterTable>
                <TableBasic columns={buildColumns()} data={buildRows(1)} renderNoData={() => <div />} />
            </MasterTable>,
        );

        expect(container.querySelector(".footerEmptyData")).toBeNull();
        expect(container.querySelector(".spinnerWrapper")).toBeNull();
    });

    it("Should publish columns into MasterTable context", () => {
        const ColumnsProbe = () => {
            const { columns } = useContext(MasterTableContext);

            return <div data-testid="context-columns">{columns.map((column) => column.fieldKey).join(",")}</div>;
        };

        render(
            <MasterTable>
                <TableBasic columns={buildColumns()} data={buildRows(1)} renderNoData={() => <div />} />
                <ColumnsProbe />
            </MasterTable>,
        );

        expect(screen.getByTestId("context-columns")).toHaveTextContent("id,name");
    });
});
