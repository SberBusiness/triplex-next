import React, { useState } from "react";
import {
    Amount,
    AmountField,
    Chip,
    ChipGroup,
    Button,
    EButtonTheme,
    EComponentSize,
    EFormFieldStatus,
    ETooltipSize,
    ETextSize,
    EFontType,
    HelpBox,
    Island,
    SelectField,
    Spoiler,
    SuggestField,
    Text,
    TextField,
    TextareaField,
} from "@sberbusiness/triplex-next";
import { ProfilecircleStrokeNavIcon32 } from "@sberbusiness/icons-next";
import {
    payer,
    recipients,
    debitAccounts,
    emptyRecipient,
    sessionDate,
    dateOffset,
    vatRates,
    type TDocument,
} from "./fixtures";
import type { IState } from "../references";
import styles from "./PaymentOrder.module.less";

interface IFormProps {
    state: IState;
    value: TDocument;
    onChange: (value: TDocument) => void;
    onAction: (id: string) => void;
    onCancel?: () => void;
}
function hint(label: string, text: string) {
    return (
        <HelpBox aria-label={label} tooltipSize={ETooltipSize.SM} mobileHeaderContent={label}>
            {text}
        </HelpBox>
    );
}
const partyOptions = recipients.map((party) => ({
    id: party.inn,
    label: party.recipient,
    content: (
        <div className={styles.paymentPartyOption}>
            <ProfilecircleStrokeNavIcon32 paletteIndex={0} />
            <div>
                <b>{party.recipient}</b>
                <br />
                ИНН {party.inn} · КПП {party.kpp}
                <br />
                {party.account} · {party.bank}
                <br />
                Корсчёт {party.correspondent}
            </div>
        </div>
    ),
}));
const accountOptions = debitAccounts.map((a) => ({
    id: a.account,
    label: a.label,
    content: (
        <span className={styles.paymentAccountOption}>
            {a.label}
            <Amount value={a.balance} currency="₽" />
        </span>
    ),
}));
export function DocumentForm({ state, value, onChange, onAction, onCancel }: IFormProps) {
    const [validate, setValidate] = useState(state.id === "draft-validation");
    const [partyOpen, setPartyOpen] = useState(
        state.id === "expanded-form" || (state.id === "draft-validation" && !!value.account && !value.bic),
    );
    const [payerOpen, setPayerOpen] = useState(state.id === "expanded-form");
    const [extraOpen, setExtraOpen] = useState(state.id === "expanded-form" || !!state.mobile);
    const [partyFilter, setPartyFilter] = useState("");
    const [accountFilter, setAccountFilter] = useState("");
    const debit = debitAccounts.find((a) => a.account === value.debitAccount);
    const validUin = value.uin === "0" || /^(?!0+$)(?:\d{4}|\d{20}|\d{25})$/.test(value.uin);
    const change = (key: keyof TDocument, next: string) => onChange({ ...value, [key]: next });
    const partyMatches = partyOptions.filter((o) =>
        (o.label + " " + o.id).toLocaleLowerCase("ru").includes(partyFilter.toLocaleLowerCase("ru")),
    );
    const accountMatches = accountOptions.filter((o) =>
        (o.label + " " + o.id).toLocaleLowerCase("ru").includes(accountFilter.toLocaleLowerCase("ru")),
    );
    function submit(id: string) {
        if (
            id !== "draft" &&
            (!value.recipient ||
                !debit ||
                !value.bic ||
                !(Number(value.amount) > 0) ||
                !value.purpose.trim() ||
                !validUin)
        ) {
            if (state.actions.some((a) => a.id === "validation")) onAction("validation");
            setValidate(true);
            if (!validUin) setExtraOpen(true);
            if (value.recipient && !value.bic) setPartyOpen(true);
            return;
        }
        onAction(id);
    }
    function field(key: keyof TDocument, label: string) {
        return (
            <TextField
                label={label}
                inputProps={{ "aria-label": label, value: value[key], onChange: (e) => change(key, e.target.value) }}
            />
        );
    }
    function readonly(label: string, content: string) {
        return <TextField label={label} inputProps={{ "aria-label": label, value: content, readOnly: true }} />;
    }
    function select(
        label: string,
        selected: string,
        items: string[],
        onSelect: (item: string) => void,
        help?: string,
        display = (item: string) => item,
    ) {
        const options = items.map((item) => ({ id: item, value: display(item), label: display(item) }));
        return (
            <SelectField
                size={EComponentSize.LG}
                value={options.find((o) => o.id === selected)}
                options={options}
                onChange={(o) => onSelect(o.id)}
                mobileTitle={label}
                targetProps={{ fieldLabel: label, postfix: help && hint(label, help) }}
            />
        );
    }
    const dates = (start: string, direction: number) =>
        Array.from({ length: 11 }, (_, i) => dateOffset(start, i * direction));
    const amountError = validate && !(Number(value.amount) > 0);
    const purposeError = validate && !value.purpose.trim();
    const recipientError = validate && !value.recipient;
    const manual = state.id === "filled-form";
    const recipientInput = (
        <SuggestField
            label={state.mobile ? "Получатель" : "ИНН, наименование, Ф. И. О. контрагента"}
            inputProps={{ "aria-label": "Получатель", onFocus: () => setPartyFilter("") }}
            value={partyOptions.find((o) => o.label === value.recipient)}
            options={partyMatches}
            onFilter={setPartyFilter}
            prefix={value.recipient && <ProfilecircleStrokeNavIcon32 paletteIndex={0} />}
            tooltipHint="Контрагент не найден"
            tooltipOpen={!!partyFilter && !partyMatches.length}
            status={recipientError ? EFormFieldStatus.ERROR : undefined}
            description={recipientError ? "Введите наименование получателя." : undefined}
            onSelect={(o) => {
                onChange({ ...value, ...(recipients.find((p) => p.inn === o?.id) ?? emptyRecipient) });
                setPartyFilter("");
            }}
        />
    );
    const accountInput = (
        <SuggestField
            label="Счёт списания"
            inputProps={{ "aria-label": "Счёт списания", onFocus: () => setAccountFilter("") }}
            value={accountOptions.find((o) => o.id === value.debitAccount)}
            options={accountMatches}
            onFilter={setAccountFilter}
            onSelect={(o) => {
                change("debitAccount", o?.id ?? "");
                setAccountFilter("");
            }}
            postfix={debit && <Amount value={debit.balance} currency="₽" />}
            tooltipOpen={false}
            tooltipHint="Счёт не найден"
            status={validate && !debit ? EFormFieldStatus.ERROR : undefined}
        />
    );
    if (state.mobile)
        return (
            <form
                className={styles.paymentNativeForm}
                onSubmit={(e) => {
                    e.preventDefault();
                    submit("mobile-sign");
                }}
            >
                <Island>
                    <Island.Body className={styles.paymentStack}>
                        {recipientInput}
                        <Text tag="p" size={ETextSize.B3}>
                            ИНН {value.inn}
                            <br />
                            Счёт {value.account}
                            <br />
                            {value.bank}
                        </Text>
                        <Spoiler
                            labelExpand="Все реквизиты"
                            labelCollapse="Скрыть реквизиты"
                            expanded={partyOpen}
                            toggle={setPartyOpen}
                        >
                            {readonly("КПП", value.kpp)}
                            {readonly("БИК", value.bic)}
                            {readonly("Корсчёт", value.correspondent)}
                        </Spoiler>
                        <div>
                            <b>Рейтинг компании</b>
                            <br />
                            Рисков не выявлено
                        </div>
                    </Island.Body>
                </Island>
                <Island>
                    <Island.Body className={styles.paymentStack}>
                        {accountInput}
                        <AmountField
                            label="Сумма"
                            currency="₽"
                            description={amountError ? "Введите сумму больше нуля." : undefined}
                            inputProps={{
                                "aria-label": "Сумма",
                                value: value.amount,
                                onChange: (v) => change("amount", v),
                            }}
                        />
                        <div>
                            <Text tag="div" size={ETextSize.B3} type={EFontType.SECONDARY}>
                                Сумма НДС
                            </Text>
                            {value.vat === vatRates[0] ? (
                                "Без НДС"
                            ) : (
                                <Amount
                                    value={(
                                        (Number(value.amount) * parseFloat(value.vat)) /
                                        (100 + parseFloat(value.vat))
                                    ).toFixed(2)}
                                    currency="₽"
                                />
                            )}
                        </div>
                        <ChipGroup size={EComponentSize.SM} aria-label="Ставка НДС">
                            {[vatRates[0], "22 %", "10 %", "7 %", "5 %"].map((rate) => (
                                <Chip
                                    key={rate}
                                    size={EComponentSize.SM}
                                    selected={value.vat === rate}
                                    aria-pressed={value.vat === rate}
                                    onKeyUp={(e) => {
                                        if (e.key === "Enter" || e.key === " ") change("vat", rate);
                                    }}
                                    onClick={() => change("vat", rate)}
                                >
                                    {rate === vatRates[0] ? "Без НДС" : rate}
                                </Chip>
                            ))}
                        </ChipGroup>
                        <TextareaField
                            label="Назначение платежа"
                            description={purposeError ? "Укажите назначение." : undefined}
                            textareaProps={{
                                "aria-label": "Назначение",
                                rows: 3,
                                value: value.purpose,
                                onChange: (e) => change("purpose", e.target.value),
                            }}
                        />
                        {field("number", "Номер документа")}
                        <Spoiler
                            labelExpand="Дополнительно"
                            labelCollapse="Дополнительно"
                            expanded={extraOpen}
                            toggle={setExtraOpen}
                        >
                            <div className={styles.paymentStack}>
                                {select("Дата отправки", value.sendDate, dates(value.date, 1), (v) =>
                                    onChange({
                                        ...value,
                                        sendMode: v === value.date ? "В дату документа" : "В указанную дату",
                                        sendDate: v,
                                    }),
                                )}
                                {select("Дата документа", value.date, dates(sessionDate, -1), (date) =>
                                    onChange({ ...value, date, sendDate: date, sendMode: "В дату документа" }),
                                )}
                                {readonly("КПП плательщика", payer.kpp)}
                                {field("email", "Сообщить о платеже по эл. почте")}
                                {select("Очерёдность", value.priority, ["1", "2", "3", "4", "5"], (v) =>
                                    change("priority", v),
                                )}
                                {select(
                                    "Срочность",
                                    value.kind,
                                    ["Электронно", "Срочно"],
                                    (v) => change("kind", v),
                                    undefined,
                                    (v) => (v === "Электронно" ? "Обычный" : v),
                                )}
                                {field("uin", "Код УИН (22)")}
                                {validate && !validUin && <span role="alert">Проверьте УИН.</span>}
                            </div>
                        </Spoiler>
                    </Island.Body>
                </Island>
                <div className={styles.paymentMobileBar}>
                    {["mobile-send", "mobile-sign"].map((id, i) => (
                        <Button
                            key={id}
                            type="button"
                            theme={i ? EButtonTheme.SECONDARY : EButtonTheme.GENERAL}
                            onClick={() => submit(id)}
                        >
                            {i ? "Подписать" : "Отправить"}
                        </Button>
                    ))}
                </div>
            </form>
        );
    return (
        <form
            className={styles.paymentWebForm}
            data-state={state.id}
            onSubmit={(e) => {
                e.preventDefault();
                submit(state.mobile ? "mobile-sign" : "create");
            }}
        >
            <Island>
                <Island.Body className={styles.paymentStack}>
                    {recipientInput}
                    {value.recipient && (
                        <>
                            <Spoiler
                                labelExpand="Показать реквизиты"
                                labelCollapse="Скрыть реквизиты"
                                expanded={partyOpen}
                                toggle={setPartyOpen}
                            >
                                <div className={styles.paymentPair}>
                                    {field("inn", "ИНН или КИО")}
                                    {field("kpp", "КПП")}
                                    {field("account", "Счёт получателя")}
                                    {field("correspondent", "Корсчёт")}
                                    {field("bic", "БИК")}
                                    {field("bank", "Банк")}
                                </div>
                            </Spoiler>
                            {!partyOpen && readonly("Счёт получателя", value.account)}
                        </>
                    )}
                </Island.Body>
            </Island>
            <Island>
                <Island.Body className={styles.paymentStack}>
                    {accountInput}
                    <Spoiler
                        labelExpand="Показать реквизиты"
                        labelCollapse="Скрыть реквизиты"
                        expanded={payerOpen}
                        toggle={setPayerOpen}
                    >
                        <div className={styles.paymentPayerDetails}>
                            {readonly("Наименование плательщика", payer.name)}
                            <div className={styles.paymentPair}>
                                {readonly("ИНН", payer.inn)}
                                {readonly("КПП", payer.kpp)}
                            </div>
                            <div className={styles.paymentPair}>
                                <div>
                                    <Text tag="div" size={ETextSize.B3} type={EFontType.SECONDARY}>
                                        БИК и наименование банка
                                    </Text>
                                    {payer.bic}
                                    <Text tag="div" size={ETextSize.B4} type={EFontType.SECONDARY}>
                                        {payer.bank}
                                    </Text>
                                </div>
                                <div>
                                    <Text tag="div" size={ETextSize.B3} type={EFontType.SECONDARY}>
                                        Корсчёт
                                    </Text>
                                    {payer.correspondent}
                                </div>
                            </div>
                        </div>
                    </Spoiler>
                    <div className={styles.paymentAmounts}>
                        <AmountField
                            label="Сумма"
                            currency="₽"
                            status={amountError ? EFormFieldStatus.ERROR : undefined}
                            description={amountError ? "Введите сумму больше нуля." : undefined}
                            inputProps={{
                                "aria-label": "Сумма",
                                value: value.amount,
                                onChange: (v) => change("amount", v),
                            }}
                        />
                        {select(
                            "В том числе НДС",
                            value.vat,
                            manual ? [...vatRates, "Вручную"] : vatRates,
                            (v) => change("vat", v),
                            "Укажите ставку НДС. При платеже физическому лицу или в бюджет выберите «НДС не облагается».",
                        )}
                        <div>
                            <Text tag="div" size={ETextSize.B3} type={EFontType.SECONDARY}>
                                Сумма с НДС
                            </Text>
                            <Amount value={value.amount || "0"} currency="₽" />
                        </div>
                    </div>
                    {Number(value.amount) > 0 && (
                        <Text size={ETextSize.B3}>
                            Предварительная комиссия: <Amount value={value.estimatedFee} currency="₽" />
                        </Text>
                    )}
                    {value.vat === "Вручную" && (
                        <div className={styles.paymentManual}>
                            <AmountField
                                label="НДС"
                                currency="₽"
                                inputProps={{
                                    "aria-label": "НДС",
                                    value: value.taxAmount,
                                    onChange: (v) => change("taxAmount", v),
                                }}
                            />
                        </div>
                    )}
                    <TextareaField
                        label="Назначение"
                        status={purposeError ? EFormFieldStatus.ERROR : undefined}
                        description={purposeError ? "Введите назначение платежа." : undefined}
                        postfix={hint(
                            "Назначение",
                            "Кратко укажите товары или услуги, номер и дату договора или счёта и НДС. При едином налоговом платеже укажите «ЕНП».",
                        )}
                        counter={value.purpose.length + "/201"}
                        textareaProps={{
                            "aria-label": "Назначение",
                            rows: 2,
                            maxLength: 201,
                            value: value.purpose,
                            onChange: (e) => change("purpose", e.target.value),
                        }}
                    />
                    {field("email", "Сообщить о платеже на эл. почту")}
                    <Spoiler
                        labelExpand="Дополнительная информация"
                        labelCollapse="Скрыть дополнительную информацию"
                        expanded={extraOpen}
                        toggle={setExtraOpen}
                    >
                        <div className={styles.paymentExtra}>
                            <TextField
                                label="Код (УИН) (22)"
                                postfix={hint(
                                    "Код УИН",
                                    "Введите 4, 20 или 25 цифр. Все цифры одновременно не могут быть нулями. При отсутствии УИН укажите 0.",
                                )}
                                status={validate && !validUin ? EFormFieldStatus.ERROR : undefined}
                                description={validate && !validUin ? "Проверьте УИН." : undefined}
                                inputProps={{
                                    "aria-label": "Код (УИН) (22)",
                                    inputMode: "numeric",
                                    maxLength: 25,
                                    value: value.uin,
                                    onChange: (e) => change("uin", e.target.value),
                                }}
                            />
                            {select(
                                "Очерёдность",
                                value.priority,
                                ["1", "2", "3", "4", "5"],
                                (v) => change("priority", v),
                                "Определяет приоритет исполнения при недостатке денег на счёте (ст. 855 ГК РФ).",
                            )}
                            {select(
                                "Вид платежа",
                                value.kind,
                                ["Электронно", "Срочно"],
                                (v) => change("kind", v),
                                "За срочные платежи взимается дополнительная комиссия.",
                            )}
                        </div>
                        <div className={styles.paymentPair}>
                            {select(
                                "Дата документа",
                                value.date,
                                dates(sessionDate, -1),
                                (date) => onChange({ ...value, date, sendDate: date }),
                                "Дата составления документа. Можно выбрать дату до 10 дней назад.",
                                (d) => (d === sessionDate ? "Сегодня" : d),
                            )}
                            {select(
                                "Дата отправки",
                                value.sendMode,
                                ["В дату документа", "В указанную дату"],
                                (sendMode) => onChange({ ...value, sendMode, sendDate: value.date }),
                                "Планируемая отправка — в течение 10 дней от даты документа.",
                            )}
                            {value.sendMode === "В указанную дату" &&
                                select("Отправить в банк", value.sendDate, dates(value.date, 1), (date) =>
                                    change("sendDate", date),
                                )}
                        </div>
                    </Spoiler>
                </Island.Body>
            </Island>
            <footer className={styles.paymentButtons}>
                {onCancel && !state.mobile && (
                    <Button type="button" theme={EButtonTheme.SECONDARY} onClick={onCancel}>
                        Отмена
                    </Button>
                )}
                {state.actions
                    .filter((a) => a.id !== "validation")
                    .map((a) => (
                        <Button
                            key={a.id}
                            type={a.id === "create" ? "submit" : "button"}
                            theme={a.id === "draft" ? EButtonTheme.SECONDARY : EButtonTheme.GENERAL}
                            onClick={a.id === "create" ? undefined : () => submit(a.id)}
                        >
                            {a.label}
                        </Button>
                    ))}
            </footer>
        </form>
    );
}
