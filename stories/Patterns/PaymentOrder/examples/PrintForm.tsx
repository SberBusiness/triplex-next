import React from "react";
import { Button, EButtonTheme, EComponentSize, Island } from "@sberbusiness/triplex-next";
import { payer, type TDocument } from "./fixtures";
import styles from "./PaymentOrder.module.less";

/** Builds the downloadable office-compatible HTML document from the currently selected details. */
export function PrintForm({ value }: { value: TDocument }) {
    const download = (word: boolean) => {
        const doc = document.implementation.createHTMLDocument("Платёжное поручение № " + value.number);
        doc.head.appendChild(doc.createElement("meta")).setAttribute("charset", "utf-8");
        const table = doc.body.appendChild(doc.createElement("table"));
        const rows = [
            ["Платёжное поручение № " + value.number, value.date],
            ["Плательщик", payer.name],
            ["Счёт списания", value.debitAccount],
            ["Получатель", value.recipient],
            ["ИНН", value.inn],
            ["КПП", value.kpp],
            ["Счёт получателя", value.account],
            ["Банк", value.bank],
            ["БИК", value.bic],
            ["Корсчёт", value.correspondent],
            ["Сумма, ₽", value.amount],
            ["Назначение", value.purpose],
        ];
        for (const row of rows) {
            const tr = table.insertRow();
            for (const cell of row) tr.insertCell().textContent = cell;
        }
        const url = URL.createObjectURL(
            new Blob([doc.documentElement.outerHTML], {
                type: word ? "application/msword" : "application/vnd.ms-excel",
            }),
        );
        const a = document.createElement("a");
        a.href = url;
        a.download = "payment-" + value.number + (word ? ".doc" : ".xls");
        a.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
    return (
        <Island>
            <Island.Body className={styles.paymentStack}>
                <b>Скачать печатную форму</b>
                <div className={styles.paymentExports}>
                    {["PDF", "Word", "Excel"].map((format) => (
                        <Button
                            key={format}
                            size={EComponentSize.SM}
                            theme={EButtonTheme.SECONDARY}
                            onClick={() => (format === "PDF" ? window.print() : download(format === "Word"))}
                        >
                            {format}
                        </Button>
                    ))}
                </div>
            </Island.Body>
        </Island>
    );
}
