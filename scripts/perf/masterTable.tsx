import React, { useCallback, useState } from "react";
import {
    Amount,
    Checkbox,
    ColumnSettings,
    ECellType,
    EMarkerStatus,
    EOrderDirection,
    ISortOrder,
    ITableBasicColumn,
    MarkerStatus,
    MasterTable,
} from "@sberbusiness/triplex-next";

// Prepare all page versions before measuring. Only the first row changes on edit and selection.
export function createTableData(size: number, renderCell: (value: string) => string, heavy = false) {
    const columns: ITableBasicColumn[] = [
        { fieldKey: "number", label: "No.", orderDirection: EOrderDirection.NONE, renderCell },
        { fieldKey: "name", label: "Name", renderCell },
        { fieldKey: "status", label: "Status", renderCell },
        { fieldKey: "sum", label: "Sum", renderCell },
    ];
    if (heavy) {
        columns[1] = {
            fieldKey: "name",
            label: "Name",
            cellType: ECellType.CHECKBOX,
            renderCell: ({ name, checked }: { name: string; checked: boolean }) => (
                <Checkbox readOnly checked={checked}>
                    {renderCell(name)}
                </Checkbox>
            ),
        };
        columns[2].cellType = ECellType.COMPONENTS;
        columns[2].renderCell = (status: string) => (
            <MarkerStatus status={status === "Paid" ? EMarkerStatus.SUCCESS : EMarkerStatus.WAITING}>
                {renderCell(status)}
            </MarkerStatus>
        );
        columns[3].renderCell = (sum: string) => <Amount value={renderCell(sum)} currency="RUB" />;
    }
    const customer = (number: string, checked: boolean) => {
        const name = "A" + number;
        return heavy ? { name, checked } : name;
    };
    const page = (offset: number) =>
        Array.from({ length: size }, (_, i) => {
            const number = String(i + offset + 1);
            return {
                rowKey: number,
                rowData: { number, name: customer(number, false), status: "New", sum: "1" },
                selected: false,
            };
        });
    const initial = page(0);
    const selectRow = (row: (typeof initial)[number]) => ({
        ...row,
        selected: true,
        rowData: heavy ? { ...row.rowData, name: customer(row.rowKey, true) } : row.rowData,
    });
    const edited = initial.slice();
    edited[0] = { ...initial[0], rowData: { ...initial[0].rowData, status: "Paid" } };
    const selected = edited.slice();
    selected[0] = selectRow(edited[0]);
    return {
        columns,
        initial: { rows: initial, count: 0 },
        edited: { rows: edited, count: 0 },
        selected: { rows: selected, count: 1 },
        reversed: { rows: selected.slice().reverse(), count: 1 },
        all: { rows: selected.map(selectRow), count: size },
        next: { rows: page(size), count: 0 },
    };
}

const Settings = MasterTable.TableBasicSettings;
const Footer = MasterTable.TableFooter;
const renderNoData = () => <span>Empty</span>;
const EXTRA = (
    <ColumnSettings.StaticList depth={1}>
        <ColumnSettings.StaticList.Item>In RUB</ColumnSettings.StaticList.Item>
    </ColumnSettings.StaticList>
);

export const Documents = ({ data }: { data: ReturnType<typeof createTableData> }) => {
    const [{ rows, count }, setPage] = useState(data.initial);
    const [columns, setColumns] = useState(data.columns);
    const select = useCallback(
        (key: string) => {
            if (key === data.selected.rows[0].rowKey) setPage(data.selected);
        },
        [data],
    );
    const sort = useCallback(
        ({ fieldKey, direction }: ISortOrder) => {
            if (fieldKey === "number" && direction === EOrderDirection.ASC) {
                setColumns((current) =>
                    current.map((col) => (col.fieldKey === fieldKey ? { ...col, orderDirection: direction } : col)),
                );
                setPage(data.selected);
            }
        },
        [data],
    );
    const toggle = (key: string) =>
        setColumns((current) => current.map((col) => (col.fieldKey === key ? { ...col, hidden: !col.hidden } : col)));
    const noColumns = useCallback(
        () => (
            <MasterTable.NoColumns>
                <button id="restore" onClick={() => setColumns(data.columns)}>
                    Restore columns
                </button>
            </MasterTable.NoColumns>
        ),
        [data],
    );

    return (
        <MasterTable>
            <MasterTable.FilterPanel>
                <button id="edit" onClick={() => setPage(data.edited)}>
                    Update status
                </button>
                <button id="reverse" onClick={() => setPage(data.reversed)}>
                    Reverse order
                </button>
            </MasterTable.FilterPanel>
            <MasterTable.ChipPanel>
                <MasterTable.ChipPanel.Links>
                    <Settings linkTitle="Settings">
                        <Settings.Header>Columns</Settings.Header>
                        <Settings.Body id="columns">
                            <ColumnSettings>
                                {({ columns }) => (
                                    <ColumnSettings.SortableList columns={columns} onColumnsChange={setColumns}>
                                        {columns.map(({ fieldKey, label, hidden }) => (
                                            <ColumnSettings.SortableList.Item
                                                id={fieldKey}
                                                key={fieldKey}
                                                staticContent={fieldKey === "sum" ? EXTRA : undefined}
                                            >
                                                <Checkbox checked={!hidden} onChange={() => toggle(fieldKey)}>
                                                    {label}
                                                </Checkbox>
                                            </ColumnSettings.SortableList.Item>
                                        ))}
                                    </ColumnSettings.SortableList>
                                )}
                            </ColumnSettings>
                        </Settings.Body>
                        <Settings.Footer>
                            <button
                                id="hide"
                                onClick={() =>
                                    setColumns((current) => current.map((col) => ({ ...col, hidden: true })))
                                }
                            >
                                Hide all
                            </button>
                        </Settings.Footer>
                    </Settings>
                </MasterTable.ChipPanel.Links>
            </MasterTable.ChipPanel>
            <MasterTable.TableBasic
                aria-label="Documents"
                columns={columns}
                data={rows}
                onClickRow={select}
                onOrderBy={sort}
                renderNoData={renderNoData}
                renderNoColumns={noColumns}
            />
            <Footer>
                <Footer.Summary id="summary">
                    <Footer.Summary.SelectedCount>Selected {count}</Footer.Summary.SelectedCount>
                    <Footer.Summary.SelectAllButton onClick={() => setPage(data.all)}>
                        All
                    </Footer.Summary.SelectAllButton>
                    <Footer.Summary.Amount label="Total" sum={String(count)} currency="RUB" />
                </Footer.Summary>
                <Footer.Controls>
                    <button disabled={!count}>Sign</button>
                </Footer.Controls>
            </Footer>
            <MasterTable.PaginationPanel>
                <button id="next" onClick={() => setPage(data.next)}>
                    Next page
                </button>
            </MasterTable.PaginationPanel>
        </MasterTable>
    );
};
