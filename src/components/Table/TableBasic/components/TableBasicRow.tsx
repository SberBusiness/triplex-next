import React from "react";
import { getAriaHTMLAttributes } from "@sberbusiness/triplex-next/utils/html/AriaAttributes";
import { getDataHTMLAttributes } from "@sberbusiness/triplex-next/utils/html/DataAttributes";
import { DataTestId } from "@sberbusiness/triplex-next/consts/DataTestId";
import { clsx } from "clsx";
import styles from "../styles/TableBasic.module.less";
import {
    mapCellTypeToClassName,
    mapHorizontalAlignToClassName,
    mapVerticalAlignToClassName,
} from "@sberbusiness/triplex-next/components/Table/utils";
import { ITableBasicColumn, ITableBasicRow } from "@sberbusiness/triplex-next/components/Table/TableBasic/types";
import { ECellType, EVerticalAlign } from "@sberbusiness/triplex-next/components/Table/TableBasic/enums";
import { ETextSize } from "@sberbusiness/triplex-next/components/Typography/enums";
import { Text } from "@sberbusiness/triplex-next/components/Typography/Text";

/** Общие для всех строк параметры ячейки в текущем рендере таблицы. */
export const getCellPresentation = (column: ITableBasicColumn) => {
    const { width } = column;
    const cellType = column.cellType ?? ECellType.TEXT;
    // Текст выравнивается по базовой линии, произвольная разметка — по верхнему краю ячейки.
    const verticalAlign =
        column.verticalAlign ?? (cellType === ECellType.TEXT ? EVerticalAlign.BASELINE : EVerticalAlign.TOP);
    const classNames = clsx(
        mapCellTypeToClassName(cellType),
        mapHorizontalAlignToClassName(column.horizontalAlign),
        mapVerticalAlignToClassName(verticalAlign),
    );
    return { cellType, classNames, style: width ? { width } : undefined };
};

type TCellPresentation = ReturnType<typeof getCellPresentation>;

/** Свойства компонента TableBasicRow. */
interface ITableBasicRowProps {
    /** Структура заголовков таблицы. */
    columns: ITableBasicColumn[];
    /** Параметры ячеек в том же порядке, что и columns. */
    presentations?: TCellPresentation[];
    /** Значение для вывода в строке. */
    data: ITableBasicRow;
    /** Функция обработки клика по строке таблицы. */
    onClickRow?: (rowKey: string) => void;
}

/** Рендер содержимого ячейки: типы CHECKBOX и COMPONENTS выводятся как есть, остальные оборачиваются в Text. */
const renderCellContent = (cellNode: React.ReactNode, cellType: ECellType) => {
    if (!cellNode) {
        return (
            <Text size={ETextSize.B3} tag="div">
                ---
            </Text>
        );
    }

    if (cellType === ECellType.CHECKBOX || cellType === ECellType.COMPONENTS) {
        return cellNode;
    }

    return (
        <Text size={ETextSize.B3} tag="div">
            {cellNode}
        </Text>
    );
};

/** Компонент строки в теле таблицы. */
export const TableBasicRow = ({
    columns,
    presentations = columns.map(getCellPresentation),
    data,
    onClickRow,
}: ITableBasicRowProps) => {
    const { rowKey, rowData, rowLayout, ariaAttributes, dataAttributes, selected = false } = data;

    const classNameTr = clsx({ [styles.selected]: selected, selected });
    const dataTestId = dataAttributes?.["test-id"];

    const renderTd = (column: ITableBasicColumn, index: number) => {
        const { fieldKey } = column;
        // Как и Object.keys, учитываем только собственные перечисляемые поля строки.
        if (column.hidden || !Object.prototype.propertyIsEnumerable.call(rowData, fieldKey)) {
            return null;
        }

        const value: React.ReactNode = rowData[fieldKey];
        const cellNode: React.ReactNode = column.renderCell ? column.renderCell(value) : value;
        const { cellType, classNames, style } = presentations[index];
        return (
            <td
                key={fieldKey}
                className={classNames}
                {...rowLayout?.[fieldKey]}
                data-test-id={dataTestId && `${dataTestId}__${fieldKey}${DataTestId.Table.TableBasic.td}`}
                style={style}
            >
                {renderCellContent(cellNode, cellType)}
            </td>
        );
    };

    return (
        <tr
            className={classNameTr}
            onClick={onClickRow ? () => onClickRow(rowKey) : undefined}
            {...(ariaAttributes && getAriaHTMLAttributes(ariaAttributes))}
            {...(dataAttributes && getDataHTMLAttributes(dataAttributes))}
        >
            {columns.map(renderTd)}
        </tr>
    );
};

TableBasicRow.displayName = "TableBasicRow";
