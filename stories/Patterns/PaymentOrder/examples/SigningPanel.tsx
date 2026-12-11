import React, { useState } from "react";
import { uniqueId } from "lodash-es";
import {
    Amount,
    AlertProcess,
    EAlertType,
    Button,
    EButtonTheme,
    EComponentSize,
    EFormFieldStatus,
    ETitleSize,
    LoaderMiddle,
    Notification,
    Puller,
    PullerHeader,
    PullerBody,
    PullerClose,
    SMSField,
    Text,
    ETextSize,
    EFontType,
    Title,
} from "@sberbusiness/triplex-next";
import {
    ErrorStrokeStsIcon20,
    ClockStrokeSrvIcon32,
    SuccessStrokeStsIcon20,
    WarningStrokeStsIcon20,
} from "@sberbusiness/icons-next";
import { systemEvents, type IState } from "../references";
import { demoCode, type TDocument } from "./fixtures";

import styles from "./PaymentOrder.module.less";

interface IPanelProps {
    state: IState;
    value: TDocument;
    onAction: (id: string) => void;
}
export function SigningPanel({ state, value, onAction }: IPanelProps) {
    const [descriptionId] = useState(() => uniqueId("payment-sms-description-"));
    const [code, setCode] = useState(["filled", "expired", "locked"].includes(state.sms || "") ? demoCode : "");
    const [noticeVisible, setNoticeVisible] = useState(true);
    const [mobileError, setMobileError] = useState(false);
    const [resultVisible, setResultVisible] = useState(true);
    const canSubmit = state.actions.some((a) => a.id === "submit");
    const canRefresh = state.actions.some((a) => a.id === "refresh");
    const fieldError = state.sms === "wrong" || state.sms === "exhausted" || mobileError;
    function checkCode(input: string) {
        if (!canSubmit || input.length !== demoCode.length) return;
        if (input === demoCode) onAction("submit");
        else if (state.mobile) {
            setMobileError(true);
            setCode("");
        } else onAction("incorrect");
    }
    const codeField = (
        <SMSField
            code={code}
            onChangeCode={setCode}
            onSubmitCode={checkCode}
            size={EComponentSize.MD}
            status={
                state.sms === "locked" ? EFormFieldStatus.DISABLED : fieldError ? EFormFieldStatus.ERROR : undefined
            }
        >
            <SMSField.Refresh
                aria-label="Запросить новый СМС-код"
                countdownTime={180}
                countdownTimeLeft={0}
                disabled={!canRefresh}
                onRefresh={() => onAction("refresh")}
            />
            <SMSField.Input
                aria-label="СМС-код"
                aria-describedby={descriptionId}
                placeholder="Введите код"
                errorText="Неверный код"
                description={
                    <span id={descriptionId}>
                        {fieldError && (
                            <Text tag="span" size={ETextSize.B4} type={EFontType.ERROR}>
                                Введён неверный СМС-код.{" "}
                            </Text>
                        )}
                        Учебный СМС-код — {demoCode}.
                    </span>
                }
                readOnly={!canSubmit}
                maxLength={5}
                inputMode="numeric"
                autoComplete="one-time-code"
            />
            <SMSField.Submit aria-label="Подтвердить код" disabled={!canSubmit || code.length !== 5} />
        </SMSField>
    );
    const waiting = state.id === "mobile-signing" || state.id === "mobile-sending";
    if (waiting || (state.id === "mobile-signed" && resultVisible)) {
        return (
            <Puller
                opened
                setOpened={(open) => {
                    if (!open && !waiting) setResultVisible(false);
                }}
                role="dialog"
                aria-label={waiting ? "Подождите" : "Документ подписан"}
            >
                <PullerBody>
                    <div className={styles.paymentResultSheet}>
                        {waiting ? <LoaderMiddle /> : <SuccessStrokeStsIcon20 paletteIndex={0} />}
                        <Title size={ETitleSize.H3}>{waiting ? "Подождите" : "Документ подписан"}</Title>
                        {!waiting && (
                            <Button theme={EButtonTheme.SECONDARY} onClick={() => setResultVisible(false)}>
                                Закрыть
                            </Button>
                        )}
                    </div>
                </PullerBody>
            </Puller>
        );
    }
    if (state.mobile && state.sms) {
        return (
            <Puller
                opened
                setOpened={(open) => {
                    if (!open) onAction("close");
                }}
                role="dialog"
                aria-label="Введите СМС-код"
            >
                <PullerHeader controlButtons={<PullerClose aria-label="Закрыть" onClick={() => onAction("close")} />}>
                    {state.status}
                </PullerHeader>
                <PullerBody>
                    <div className={styles.paymentMobileCode}>
                        <p>{state.message}</p>
                        {codeField}
                    </div>
                </PullerBody>
            </Puller>
        );
    }
    const buttons = state.actions.filter(
        (a) => !systemEvents.includes(a.id) && !["submit", "refresh", "documents", "details"].includes(a.id),
    );
    return (
        <aside className={styles.paymentPanel} data-state={state.id} aria-label="Действия с документом">
            {state.mobile && (
                <div className={styles.paymentNativeTitle}>
                    Платёж контрагенту
                    <br />
                    <small>
                        № {value.number} от {value.date}
                    </small>
                </div>
            )}
            {[
                "executed",
                "mobile-executed",
                "mobile-documents",
                "sent",
                "mobile-delivered",
                "mobile-accepted",
                "awaiting-payment",
                "mobile-awaiting",
                "mobile-rejected",
                "invalid-document",
            ].includes(state.id) && (
                <span className={styles.paymentStatusIcon}>
                    {["invalid-document", "awaiting-payment", "mobile-awaiting", "mobile-rejected"].includes(
                        state.id,
                    ) ? (
                        <WarningStrokeStsIcon20 paletteIndex={0} />
                    ) : ["sent", "mobile-delivered", "mobile-accepted"].includes(state.id) ? (
                        <ClockStrokeSrvIcon32 paletteIndex={0} />
                    ) : (
                        <SuccessStrokeStsIcon20 paletteIndex={0} />
                    )}
                </span>
            )}
            <Title tag="h2" size={ETitleSize.H3}>
                {state.status}
            </Title>
            <Title tag="div" size={ETitleSize.H2}>
                <Amount value={value.amount || "0"} currency="₽" />
            </Title>
            {state.mobile && <p>{value.recipient}</p>}
            {state.id === "signing" && (
                <div className={styles.paymentLoader}>
                    <LoaderMiddle />
                </div>
            )}
            {state.message &&
                (["no-authority", "partial-no-authority", "mobile-rejected"].includes(state.id) ? (
                    <AlertProcess
                        className={styles.paymentAlert}
                        type={state.id === "mobile-rejected" ? EAlertType.ERROR : EAlertType.WARNING}
                    >
                        {state.message}
                    </AlertProcess>
                ) : (
                    <Text tag="p" size={ETextSize.B3} type={EFontType.SECONDARY}>
                        {state.message}
                    </Text>
                ))}
            {state.signatures && (
                <ul className={styles.paymentSignatures}>
                    <li>Первая подпись: {state.signatures[0]}</li>
                    <li>Вторая подпись: {state.signatures[1]}</li>
                </ul>
            )}
            {state.qr && (
                <>
                    <img
                        src={new URL("./demo-qr.svg", import.meta.url).href}
                        alt="Учебный QR-код поручения"
                        width={120}
                        height={120}
                    />
                    <small>Истечёт через 3:00</small>
                </>
            )}
            {state.sms && codeField}
            <div className={styles.paymentPanelActions}>
                {buttons
                    .filter((a) => !state.mobile || !["mobile-send", "mobile-sign", "send", "remove"].includes(a.id))
                    .map((a, i) => (
                        <Button
                            key={a.id}
                            block
                            theme={!state.mobile && i === 0 ? EButtonTheme.GENERAL : EButtonTheme.SECONDARY}
                            onClick={() => onAction(a.id)}
                        >
                            {a.label}
                        </Button>
                    ))}
            </div>
            {state.mobile && buttons.some((a) => ["mobile-send", "mobile-sign", "send", "remove"].includes(a.id)) && (
                <div className={styles.paymentMobileBar}>
                    {buttons
                        .filter((a) => ["mobile-send", "mobile-sign", "send", "remove"].includes(a.id))
                        .sort((a, b) => Number(b.id.includes("send")) - Number(a.id.includes("send")))
                        .map((a, i) => (
                            <Button
                                block
                                key={a.id}
                                theme={i ? EButtonTheme.SECONDARY : EButtonTheme.GENERAL}
                                onClick={() => onAction(a.id)}
                            >
                                {a.label}
                            </Button>
                        ))}
                </div>
            )}
            {!state.mobile &&
                (state.sms ||
                    state.qr ||
                    state.actions.some((a) => ["send", "token", "request-sms", "signature-result"].includes(a.id))) && (
                    <small>
                        Предварительная комиссия: <b>0,00 ₽</b>
                    </small>
                )}
            {state.notice && noticeVisible && (
                <div className={styles.paymentNotice} role="alert">
                    <Notification>
                        <Notification.Icon>
                            <ErrorStrokeStsIcon20 paletteIndex={1} />
                        </Notification.Icon>
                        <Notification.Body>
                            <Notification.Body.Content>{state.notice}</Notification.Body.Content>
                        </Notification.Body>
                        <Notification.Close aria-label="Закрыть уведомление" onClick={() => setNoticeVisible(false)} />
                    </Notification>
                </div>
            )}
        </aside>
    );
}
