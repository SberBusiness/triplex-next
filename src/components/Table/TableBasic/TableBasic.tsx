import React, { useContext, useEffect } from "react";
import isEqual from "lodash-es/isEqual";
import { MasterTableContext } from "@sberbusiness/triplex-next/components/Table/MasterTableContext";
import styles from "./styles/TableBasic.module.less";
import { TableBasicHeader } from "@sberbusiness/triplex-next/components/Table/TableBasic/components/TableBasicHeader";
import { TableBasicBody } from "@sberbusiness/triplex-next/components/Table/TableBasic/components/TableBasicBody";
import { ITableBasicProps } from "@sberbusiness/triplex-next/components/Table/TableBasic/types";
import { LoaderMiddle } from "@sberbusiness/triplex-next/components/Loader/LoaderMiddle/LoaderMiddle";
import { LoaderScreen } from "@sberbusiness/triplex-next/components/LoaderScreen/LoaderScreen";

const TableLoadingContext = React.createContext(false);

interface ITableBasicFrameProps extends Pick<ITableBasicProps, "columns"> {
    children: React.ReactNode;
}

/** При публикации колонок children остаются прежними. Изменение loading должно обновить и строки, и подвал. */
const TableBasicFrame = React.forwardRef<HTMLDivElement, ITableBasicFrameProps>(({ columns, children }, ref) => {
    const { columns: contextColumns, loading, setColumns } = useContext(MasterTableContext);

    useEffect(() => {
        if (!isEqual(columns, contextColumns)) {
            setColumns(columns);
        }
    }, [columns, contextColumns, setColumns]);

    return (
        <div className={styles.tableBasic} ref={ref}>
            <TableLoadingContext.Provider value={loading}>{children}</TableLoadingContext.Provider>
        </div>
    );
});

TableBasicFrame.displayName = "TableBasicFrame";

const TableBasicContent = React.forwardRef<HTMLTableElement, ITableBasicProps>(
    (
        {
            columns,
            data,
            highlightRowOnHover,
            onOrderBy,
            onClickRow,
            renderNoColumns,
            renderNoData,
            headless,
            ...htmlTableAttributes
        },
        ref,
    ) => {
        const loading = useContext(TableLoadingContext);
        const isEmptyData = data.length === 0;

        /** Рендер таблицы или заглушки, если пользователь скрыл все колонки. */
        const renderTable = () => {
            if (columns.every((column) => column.hidden) && renderNoColumns) {
                return renderNoColumns();
            }

            return (
                <table {...htmlTableAttributes} ref={ref}>
                    {headless || <TableBasicHeader columns={columns} onOrderBy={onOrderBy} />}
                    <TableBasicBody
                        columns={columns}
                        data={data}
                        onClickRow={onClickRow}
                        highlightRowOnHover={highlightRowOnHover}
                    />
                </table>
            );
        };

        /** Рендер подвала: заглушка при отсутствии данных и индикаторы загрузки. */
        const renderFooter = () => {
            if (loading && isEmptyData) {
                return (
                    <div className={styles.footerEmptyData}>
                        <div className={styles.overlayCover} />
                        <LoaderMiddle />
                    </div>
                );
            }

            if (isEmptyData) {
                return <div className={styles.footerEmptyData}>{renderNoData()}</div>;
            }

            if (loading) {
                return (
                    <div className={styles.spinnerWrapper}>
                        <LoaderScreen type="middle" className={styles.tableLoaderScreen} />
                    </div>
                );
            }

            return null;
        };

        return (
            <>
                {renderTable()}
                {renderFooter()}
            </>
        );
    },
);

TableBasicContent.displayName = "TableBasicContent";

/**
 * Компонент обычной таблицы.
 * Состояние загрузки и общий для таблицы набор колонок берутся из контекста MasterTable.
 * Ref пробрасывается на элемент table — туда же, куда попадают остальные HTML-атрибуты.
 * Если все колонки скрыты и задан renderNoColumns, вместо таблицы рендерится заглушка,
 * и ref остаётся пустым — элемента table в этот момент нет.
 */
export const TableBasic = React.forwardRef<HTMLTableElement, ITableBasicProps>((props, ref) => (
    <TableBasicFrame columns={props.columns}>
        <TableBasicContent {...props} ref={ref} />
    </TableBasicFrame>
));

TableBasic.displayName = "TableBasic";
