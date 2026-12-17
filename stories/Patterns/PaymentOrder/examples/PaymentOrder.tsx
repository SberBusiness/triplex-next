import React, { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import {
    LightBox,
    ELightBoxSize,
    DocumentNumberEdit,
    StepperStepIcon,
    EStepperStepIconType,
    Island,
    Page,
    Row,
    Col,
    EHeaderPageType,
    EBodyPageType,
    EBodyPageVerticalMargin,
    EmptyView,
    EEmptyViewSize,
    ETextSize,
    FocusTrapUtils,
    Text,
    Gap,
    Button,
    ButtonDropdown,
    EComponentSize,
    EButtonTheme,
    EStepperStepType,
    ETitleSize,
    Stepper,
    Title,
} from "@sberbusiness/triplex-next";
import { patterns, states, steps, signingContext } from "../references";
import { DocumentForm } from "./DocumentForm";
import { PrintForm } from "./PrintForm";
import { DocumentView } from "./DocumentView";
import { SigningPanel } from "./SigningPanel";
import { initialDocument } from "./fixtures";
import { usePaymentColors } from "./usePaymentColors";
import {
    ServicesetupSysIcon96,
    NointernetconnectionSysIcon96,
    DotshorizontalStrokeSrvIcon20,
    EditStrokeSrvIcon20,
} from "@sberbusiness/icons-next";
import styles from "./PaymentOrder.module.less";

type TPart = "document-form" | "document-review" | "signing-panel";
export function PaymentOrder({ initial, part }: { initial?: string; part?: TPart }) {
    const entry = initial ?? patterns.find((pattern) => pattern.id === part)?.initial ?? "empty-form";
    const [closed, setClosed] = useState(false);
    const [session, setSession] = useState(0);
    if (closed)
        return (
            <Button
                theme={EButtonTheme.GENERAL}
                onClick={() => {
                    setSession((n) => n + 1);
                    setClosed(false);
                }}
            >
                Новый платёж
            </Button>
        );
    return (
        <PaymentScreen
            key={session}
            initial={session ? (entry.startsWith("mobile-") ? "mobile-form" : "empty-form") : entry}
            close={() => setClosed(true)}
        />
    );
}
function PaymentScreen({ initial, close }: { initial: string; close: () => void }) {
    const colors = usePaymentColors();
    const [detail, setDetail] = useState(() =>
        states.find((s) => s.id === initial && (s.screen === "check" || s.screen === "changes")),
    );
    const detailPage = useRef<HTMLDivElement>(null);
    const [stateId, setStateId] = useState(() => {
        if (detail?.screen === "check") return "signed";
        if (detail?.screen === "changes") return "created";
        return initial;
    });
    const [value, setValue] = useState(() => initialDocument(initial));
    const [revision, setRevision] = useState(0);
    const [feedback, setFeedback] = useState("");
    const [origin, setOrigin] = useState(
        initial === "partial-code" ? "partial-sms" : initial === "sms-only-code" ? "sms-signature" : initial,
    );
    const state = useMemo(
        () =>
            signingContext(
                states.find((s) => s.id === stateId)!,
                states.find((s) => s.id === origin)!,
            ),
        [stateId, origin],
    );
    // Deep links stay on the selected frame. Only a user-initiated flow receives a simulated reply.
    useEffect(() => {
        if (!revision) return;
        const result = state.actions.find(
            (a) => a.id === "signature-result" || a.id === "bank-result" || a.id === "mobile-result",
        );
        if (!result?.to) return;
        const target = result.to;
        const timeout = window.setTimeout(() => setStateId(target), 1500);
        return () => window.clearTimeout(timeout);
    }, [state, revision]);
    const form = state.screen === "form";
    function act(id: string) {
        const action = state.actions.find((a) => a.id === id);
        if (!action) return;
        if (!action.to) {
            setFeedback(`«${action.label}»: следующий экран не указан в макете.`);
            return;
        }
        setFeedback("");
        if (id === "request-sms" || id === "token" || id === "qr-result") setOrigin(state.id);
        if (action.id === "create" && !value.number) setValue((v) => ({ ...v, number: "28071" }));
        setStateId(action.to);
        setRevision((r) => r + 1);
    }
    const panel = <SigningPanel key={revision} state={state} value={value} onAction={act} />;
    const view = <DocumentView state={state} value={value} onAction={act} />;
    const editor = (
        <DocumentForm key={state.id} state={state} value={value} onChange={setValue} onAction={act} onCancel={close} />
    );
    const mobileSheet = state.mobile && (Boolean(state.sms) || ["mobile-signing", "mobile-sending"].includes(state.id));
    const mobileBackground = states.find((s) => s.id === "mobile-form")!;
    const review = state.screen === "review" && !state.mobile;
    function repeat() {
        const target = value.vat === "Вручную" ? "filled-form" : "expanded-form";
        setValue((v) => ({ ...v, number: "" }));
        setStateId(target);
        setOrigin(target);
        setRevision(0);
    }
    function showDetails(id: "changes" | "signature-check") {
        setDetail(states.find((s) => s.id === id));
    }
    function closeDetails() {
        setDetail(undefined);
    }
    const nativeStatus = state.mobile && !form && !mobileSheet;
    const body = (
        <Page role="main">
            {!nativeStatus && (
                <Page.Header type={EHeaderPageType.FIRST}>
                    <div className={styles.paymentHeading}>
                        <Title
                            tabIndex={-1}
                            {...{ [FocusTrapUtils.firstInteractionElementDataAttr]: true }}
                            size={state.mobile ? ETitleSize.H3 : ETitleSize.H1}
                        >
                            {state.mobile
                                ? "Платёж контрагенту"
                                : state.screen === "review"
                                  ? "Платёжное поручение"
                                  : state.status}
                        </Title>
                        {form && !state.mobile && (
                            <Button
                                theme={EButtonTheme.SECONDARY}
                                onClick={() => setFeedback("Распознавание файла счёта в учебном примере недоступно.")}
                            >
                                Распознать файл счёта
                            </Button>
                        )}
                        {review && (
                            <div className={styles.paymentExports}>
                                <Button theme={EButtonTheme.SECONDARY} onClick={repeat}>
                                    Повторить платёж
                                </Button>
                                {state.actions.some((a) => a.id === "edit") && (
                                    <Button
                                        theme={EButtonTheme.SECONDARY}
                                        aria-label="Исправить документ"
                                        icon={<EditStrokeSrvIcon20 paletteIndex={0} />}
                                        onClick={() => act("edit")}
                                    />
                                )}
                                <ButtonDropdown
                                    buttonAttributes={{ "aria-label": "Ещё действия" }}
                                    theme={EButtonTheme.SECONDARY}
                                    size={EComponentSize.MD}
                                    options={[
                                        {
                                            id: "changes",
                                            label: "Изменения в документе",
                                            onSelect: () => showDetails("changes"),
                                        },
                                        ...(state.id === "signed" ||
                                        state.signatures ||
                                        ["sent", "executed"].includes(state.id)
                                            ? [
                                                  {
                                                      id: "signature-check",
                                                      label: "Проверка подписи",
                                                      onSelect: () => showDetails("signature-check"),
                                                  },
                                              ]
                                            : []),
                                    ]}
                                >
                                    <DotshorizontalStrokeSrvIcon20 paletteIndex={0} />
                                </ButtonDropdown>
                            </div>
                        )}
                    </div>
                    {form && !state.mobile && (
                        <DocumentNumberEdit
                            value={value.number}
                            onChange={(e) => setValue({ ...value, number: e.target.value })}
                            numberLabel="Документ №"
                            buttonLabel="Изменить"
                            emptyNumberButtonLabel="Задать номер"
                            aria-label="Номер документа"
                            emptyNumberLabel="Номер документа будет присвоен автоматически"
                        />
                    )}
                    {!form && state.screen === "review" && !mobileSheet && (
                        <Text tag="p" size={ETextSize.B3}>
                            {`Рублёвый платёж контрагенту № ${value.number || "—"} от ${value.date}`}
                        </Text>
                    )}
                    {!state.mobile && (form || state.screen === "review") && (
                        <>
                            <Gap size={12} />
                            <Stepper
                                size={EComponentSize.SM}
                                selectedStepId={steps[form ? 0 : 1]}
                                onSelectStep={() => {}}
                                steps={steps.map((label) => ({
                                    id: label,
                                    label,
                                    disabled: label !== steps[form ? 0 : 1],
                                    icon:
                                        !form && label === steps[0] ? (
                                            <StepperStepIcon type={EStepperStepIconType.FILLED} />
                                        ) : undefined,
                                    type:
                                        label === steps[1] &&
                                        ["awaiting-payment", "invalid-document"].includes(state.id)
                                            ? EStepperStepType.WARNING
                                            : EStepperStepType.NEUTRAL,
                                }))}
                            />
                        </>
                    )}
                </Page.Header>
            )}
            <Page.Body
                type={EBodyPageType.SECOND}
                verticalMargin={nativeStatus ? EBodyPageVerticalMargin.NONE : EBodyPageVerticalMargin.SMALL}
                style={colors}
            >
                {form && !state.mobile && (
                    <aside aria-label="Справочная информация" className={styles.paymentSidecards}>
                        <Island>
                            <Island.Body className={styles.paymentStack}>
                                <b>Шаблоны</b>
                                <Button
                                    theme={EButtonTheme.SECONDARY}
                                    onClick={() => setFeedback("Вы выбрали шаблоны платежей.")}
                                >
                                    Все шаблоны
                                </Button>
                            </Island.Body>
                        </Island>
                        <Island>
                            <Island.Body className={styles.paymentStack}>
                                <b>Остаток по тарифу</b>
                                <span>Платежи юрлицам</span>
                                <span>Остаток 34 из 100</span>
                                <Button
                                    theme={EButtonTheme.LINK}
                                    onClick={() => setFeedback("Вы выбрали информацию о тарифах.")}
                                >
                                    Подробнее о тарифах
                                </Button>
                            </Island.Body>
                        </Island>
                    </aside>
                )}
                {feedback && <p role="status">{feedback}</p>}
                {form ? (
                    editor
                ) : mobileSheet ? (
                    <>
                        <DocumentForm state={mobileBackground} value={value} onChange={setValue} onAction={act} />
                        {panel}
                    </>
                ) : state.screen === "unavailable" ? (
                    <section className={clsx(styles.paymentCard, styles.paymentUnavailable)} role="status">
                        <EmptyView
                            size={EEmptyViewSize.MD}
                            icon={
                                state.id === "maintenance" ? (
                                    <ServicesetupSysIcon96 />
                                ) : (
                                    <NointernetconnectionSysIcon96 />
                                )
                            }
                            description={state.message}
                        />
                    </section>
                ) : state.screen !== "review" ? (
                    view
                ) : (
                    <Row className={styles.paymentLayout} paddingBottom={false}>
                        <Col size={12} sizeMd={8}>
                            {view}
                        </Col>
                        <Col size={12} sizeMd={4}>
                            <div className={styles.paymentStack}>
                                {panel}
                                {!state.mobile && <PrintForm value={value} />}
                            </div>
                        </Col>
                    </Row>
                )}
                {state.id === "mobile-delivered" && (
                    <div className={styles.paymentMobileBar}>
                        <Button theme={EButtonTheme.GENERAL} onClick={close}>
                            Закрыть
                        </Button>
                    </div>
                )}
            </Page.Body>
        </Page>
    );
    if (state.mobile) return body;
    return (
        <LightBox
            aria-label={state.status}
            size={review ? ELightBoxSize.LG : ELightBoxSize.MD}
            isSideOverlayOpened={Boolean(detail)}
            focusTrapProps={detail ? { paused: true } : undefined}
        >
            <LightBox.Content aria-hidden={detail ? true : undefined}>{body}</LightBox.Content>
            <LightBox.Controls>
                <LightBox.Controls.Close title="Закрыть" onClick={close} />
            </LightBox.Controls>
            <>
                {detail && (
                    <LightBox.SideOverlay
                        opened
                        size={ELightBoxSize.LG}
                        aria-label={detail.status}
                        focusTrapProps={{ focusTrapOptions: { fallbackFocus: () => detailPage.current! } }}
                    >
                        <Page role="main" tabIndex={-1} ref={detailPage}>
                            <Page.Header type={EHeaderPageType.FIRST}>
                                <Page.Header.Title>
                                    <Page.Header.Title.Content>
                                        <Title
                                            size={ETitleSize.H1}
                                            tabIndex={-1}
                                            {...{ [FocusTrapUtils.firstInteractionElementDataAttr]: true }}
                                        >
                                            {detail.status}
                                        </Title>
                                    </Page.Header.Title.Content>
                                    <Page.Header.Title.Controls>
                                        <LightBox.SideOverlay.CloseMobile onClick={closeDetails} />
                                    </Page.Header.Title.Controls>
                                </Page.Header.Title>
                            </Page.Header>
                            <Page.Body
                                type={EBodyPageType.SECOND}
                                verticalMargin={EBodyPageVerticalMargin.SMALL}
                                style={colors}
                            >
                                <DocumentView state={detail} value={value} onAction={act} />
                            </Page.Body>
                        </Page>
                        <LightBox.SideOverlay.CloseDesktop clickByEsc onClick={closeDetails} />
                    </LightBox.SideOverlay>
                )}
            </>
        </LightBox>
    );
}
