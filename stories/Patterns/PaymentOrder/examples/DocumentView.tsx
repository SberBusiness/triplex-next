import React from "react";
import { Amount, Divider, Tabs, Text, ETextSize, EFontType, Island } from "@sberbusiness/triplex-next";
import { payer, type TDocument } from "./fixtures";
import type { IState } from "../references";
import styles from "./PaymentOrder.module.less";

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className={styles.paymentFact}>
            <Text tag="dt" size={ETextSize.B3} type={EFontType.SECONDARY}>
                {label}
            </Text>
            <Text tag="dd" size={ETextSize.B3}>
                {children}
            </Text>
        </div>
    );
}
function Party({ role, party }: { role: string; party: typeof payer & { account: string } }) {
    return (
        <dl className={styles.paymentFacts}>
            <Fact label={`Наименование ${role}`}>
                {party.name}
                {!party.name && <span className={styles.paymentError}>Укажите наименование получателя.</span>}
            </Fact>
            <div className={styles.paymentColumns}>
                <Fact label="ИНН или КИО">{party.inn}</Fact>
                <Fact label="КПП">{party.kpp}</Fact>
                <Fact label="Счёт">{party.account}</Fact>
            </div>
            <Fact label="Банк">{party.bank}</Fact>
            <div className={styles.paymentColumns}>
                <Fact label="БИК">
                    {party.bic || <span className={styles.paymentError}>Укажите БИК банка получателя.</span>}
                </Fact>
                <Fact label="Корсчёт">{party.correspondent}</Fact>
            </div>
        </dl>
    );
}
export function DocumentView({
    value,
    state,
    onAction,
}: {
    value: TDocument;
    state: IState;
    onAction: (action: string) => void;
}) {
    const recipient = { ...value, name: value.recipient };
    if (state.mobile) {
        const tabs = state.id === "mobile-executed" || state.id === "mobile-documents";
        return (
            <div className={styles.paymentStack}>
                {tabs && (
                    <Tabs
                        tabs={[
                            { id: "details", label: "Детали" },
                            { id: "documents", label: "Документы" },
                        ]}
                        selectedId={state.id === "mobile-documents" ? "documents" : "details"}
                        onSelectTab={onAction}
                    />
                )}
                {state.id === "mobile-documents" ? (
                    <Island>
                        <Island.Body className={styles.paymentStack}>
                            <b>Счёт на оплату № 12</b>
                            <p>{value.recipient}</p>
                            <Amount value={value.amount} currency="₽" />
                            <p>Отправлен</p>
                        </Island.Body>
                    </Island>
                ) : (
                    <>
                        <Island>
                            <Island.Body className={styles.paymentStack}>
                                <dl className={styles.paymentFacts}>
                                    <Fact label="Назначение платежа">{value.purpose}</Fact>
                                    <Fact label="Счёт списания">{value.debitAccount}</Fact>
                                </dl>
                            </Island.Body>
                        </Island>
                        <details className={styles.paymentCard} open={state.id === "mobile-accepted" || undefined}>
                            <summary>Реквизиты получателя</summary>
                            <Party role="получателя" party={recipient} />
                        </details>
                        <details className={styles.paymentCard}>
                            <summary>Дополнительно</summary>
                            <dl>
                                <Fact label="Дата отправки">{value.sendDate}</Fact>
                                <Fact label="Очерёдность">{value.priority}</Fact>
                                <Fact label="Код УИН (22)">{value.uin}</Fact>
                            </dl>
                        </details>
                    </>
                )}
            </div>
        );
    }
    if (state.screen === "check") {
        return (
            <Island>
                <Island.Body className={styles.paymentPayerDetails}>
                    <h3>Документ</h3>
                    <Fact label="Тип">Платёжное поручение</Fact>
                    <dl className={styles.paymentColumns}>
                        <Fact label="Номер">{value.number}</Fact>
                        <Fact label="Дата">{value.date}</Fact>
                        <Fact label="Сумма">
                            <Amount value={value.amount} currency="₽" />
                        </Fact>
                    </dl>
                    {[
                        {
                            label: "Плательщик",
                            name: payer.name,
                            account: value.debitAccount,
                            bank: payer.bank,
                            bic: payer.bic,
                        },
                        {
                            label: "Получатель",
                            name: value.recipient,
                            account: value.account,
                            bank: value.bank,
                            bic: value.bic,
                        },
                    ].map((party) => (
                        <section key={party.label}>
                            <h3>{party.label}</h3>
                            <dl className={styles.paymentFacts}>
                                <Fact label="Наименование">{party.name}</Fact>
                                <div className={styles.paymentColumns}>
                                    <Fact label="Счёт">{party.account}</Fact>
                                    <Fact label="БИК">{party.bic}</Fact>
                                    <Fact label="Банк">{party.bank}</Fact>
                                </div>
                            </dl>
                        </section>
                    ))}
                    <div className={styles.paymentTableScroll}>
                        <table className={styles.paymentTable}>
                            <thead>
                                <tr>
                                    {["Тип", "Ф. И. О.", "Организация", "Дата подписи", "Результат"].map((label) => (
                                        <th key={label}>{label}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Единственная подпись</td>
                                    <td>Анна Примерова</td>
                                    <td>{payer.name}</td>
                                    <td>{value.date}</td>
                                    <td>{state.message}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </Island.Body>
            </Island>
        );
    }
    if (state.screen === "changes") {
        const changes = [
            ["К оплате", "124 000,00 ₽", "125 000,00 ₽"],
            ["Счёт получателя", "•••• 2019", value.account],
            ["Уведомление по эл. почте", "mail@example.test", value.email],
            ["Назначение", "Оплата бумаги", value.purpose],
        ];
        return (
            <Island>
                <Island.Body className={styles.paymentPayerDetails}>
                    {changes.map(([title, before, after]) => (
                        <section key={title} className={styles.paymentStack}>
                            <h3>{title}</h3>
                            <dl className={styles.paymentColumns}>
                                <Fact label="Дата">{value.date} · 14:35</Fact>
                                <Fact label="Сотрудник">Анна Примерова</Fact>
                            </dl>
                            <dl className={styles.paymentColumns}>
                                <Fact label="Было">{before}</Fact>
                                <Fact label="Стало">{after}</Fact>
                            </dl>
                        </section>
                    ))}
                </Island.Body>
            </Island>
        );
    }
    return (
        <div className={styles.paymentStack}>
            <Island>
                <Island.Body className={styles.paymentStack}>
                    <dl className={styles.paymentFacts}>
                        <div className={styles.paymentColumns}>
                            <Fact label="Сумма">
                                <b>
                                    <Amount value={value.amount || "0"} currency="₽" />
                                </b>
                                <br />
                                {value.vat}
                            </Fact>
                            <Fact label="Комиссия">
                                <b>0,00 ₽</b>
                                <br />
                                Комиссия рассчитана предварительно и может измениться после проведения операции.
                            </Fact>
                        </div>
                        <Fact label="Назначение">{value.purpose}</Fact>
                    </dl>
                </Island.Body>
            </Island>
            <Island>
                <Island.Body className={styles.paymentStack}>
                    <Party role="плательщика" party={{ ...payer, account: value.debitAccount }} />
                    <Divider />
                    <Party role="получателя" party={recipient} />
                </Island.Body>
            </Island>
            <Island>
                <Island.Body className={styles.paymentStack}>
                    <dl className={styles.paymentFacts}>
                        <Fact label="Уведомление по эл. почте">
                            {value.email
                                ? "Банк отправит письмо об исполнении платежа на указанную вами эл. почту " +
                                  value.email
                                : "Не задано"}
                        </Fact>
                        <div className={styles.paymentColumns}>
                            <Fact label="Код (УИН) (22)">{value.uin}</Fact>
                            <Fact label="Очерёдность">{value.priority}</Fact>
                            <Fact label="Вид платежа">{value.kind}</Fact>
                        </div>
                        <div className={styles.paymentColumns}>
                            <Fact label="Дата документа">{value.date}</Fact>
                            <Fact label="Дата отправки">{value.sendDate}</Fact>
                        </div>
                    </dl>
                </Island.Body>
            </Island>
        </div>
    );
}
