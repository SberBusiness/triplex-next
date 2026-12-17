/** IDs belong to the MCP contract. Menu labels and reference layer names can change independently. */
export const systemEvents = [
    "incorrect",
    "expire",
    "bank-result",
    "signature-result",
    "qr-result",
    "technical-result",
    "invalid-result",
    "mobile-result",
    "validation",
];
export const steps = ["Создание", "Подписание и отправка"];
export const groups = {
    path: "Полный путь",
    creation: "Создание и черновик",
    signing: "Варианты подписи и полномочий",
    errors: "Ошибки подписания",
    delivery: "Отправка и исполнение",
};

export type TGroup = keyof typeof groups;
export type TScreen = "form" | "review" | "check" | "changes" | "unavailable";
export interface IAction {
    id: string;
    label: string;
    to?: string;
    /** A frame can show an action without showing its outcome. */
    evidence: "reference" | "demo" | "unresolved";
}
export interface IState {
    id: string;
    title: string;
    group: TGroup;
    frame: string;
    entry: string;
    screen: TScreen;
    status: string;
    message: string;
    actions: IAction[];
    notice?: string;
    signatures?: [string, string];
    qr?: boolean;
    sms?: "empty" | "filled" | "wrong" | "exhausted" | "expired" | "locked";
    mobile?: boolean;
    note?: string;
}
const action = (id: string, label: string, to?: string, evidence: IAction["evidence"] = "reference"): IAction => ({
    id,
    label,
    to,
    evidence,
});
const create = action("create", "Создать", "created");
const saveDraft = action("draft", "Сохранить как черновик", "saved-draft", "demo");
const edit = action("edit", "Внести правки", "draft-validation", "demo");
const requestSms = action("request-sms", "Подписать СМС-кодом", "sms-code");
const token = action("token", "Подписать", "signing", "demo");
const submit = action("submit", "Подтвердить код", "signing");
const wrong = action("incorrect", "Введён неверный код", "sms-code-wrong", "demo");
const refresh = action("refresh", "Запросить новый СМС-код", "sms-code");
const remove = action("remove", "Снять подпись", "created", "demo");
const send = action("send", "Отправить", "sent");
const smsPrompt = "Подпишите его с помощью СМС-кода. Мы пришлём код на ваш телефон.";
const qrPrompt = "Отсканируйте в приложении СберБизнес версий Android от 3.73 и iOS от 3.72 и выше.";
const tokenPrompt = "Подпишите документ с помощью электронного ключа (токена).";
const noRights = "Для отправки документа необходимы подписи лиц, обладающих соответствующими полномочиями.";
const partial = "Платёж частично подписан";
const created = "Платёж создан";
const second: [string, string] = ["нет", "Анна Примерова"];
function state(
    id: string,
    title: string,
    group: TGroup,
    frame: string,
    entry: string,
    status: string,
    message: string,
    actions: IAction[],
    options: Partial<Pick<IState, "screen" | "notice" | "qr" | "sms" | "signatures" | "mobile" | "note">> = {},
): IState {
    return { id, title, group, frame, entry, status, message, actions, screen: "review", ...options };
}
function form(id: string, title: string, frame: string, entry: string, actions = [create]) {
    return state(id, title, "creation", frame, entry, "Новый рублёвый платёж", "", actions, { screen: "form" });
}
function error(
    id: string,
    title: string,
    frame: string,
    entry: string,
    notice: string,
    sms: IState["sms"],
    actions: IAction[],
    note?: string,
) {
    return state(id, title, "errors", frame, entry, created, smsPrompt, actions, { sms, notice, note });
}
const unresolved = (id: string, label: string) => action(id, label, undefined, "unresolved");
const mobileActions = [
    action("repeat", "Повторить", "mobile-form", "demo"),
    unresolved("share", "Поделиться"),
    unresolved("template", "Создать шаблон"),
];
const mobile = { mobile: true };
const closeSheet = action("close", "Закрыть", "mobile-form", "demo");
const validation = action("validation", "Не заполнены обязательные поля", "draft-validation");
export const states: IState[] = [
    form(
        "empty-form",
        "Новая форма",
        "13536:514930",
        "Открыто создание поручения. НДС по умолчанию 22 %. Реквизиты и счёт из выбранных подсказок сохраняются до исполнения.",
    ),
    form("filled-form", "Заполненная форма", "13536:514862", "Выбран получатель, указаны сумма и НДС вручную."),
    form(
        "expanded-form",
        "Дополнительные реквизиты",
        "13536:514775",
        "Раскрыты реквизиты сторон и дополнительные поля.",
    ),
    form("draft-form", "Создание черновика", "13536:513419", "Пользователь приступил к созданию черновика.", [
        validation,
        create,
    ]),
    form("draft-validation", "Проверка полей", "13536:513368", "В форме отсутствуют обязательные реквизиты.", [
        saveDraft,
        create,
    ]),
    state(
        "saved-draft",
        "Черновик",
        "creation",
        "13536:513419",
        "Черновик сохранён локально.",
        "Черновик",
        "Продолжите заполнение поручения.",
        [edit],
        { note: "Фрейм показывает действие сохранения. Экран результата смоделирован." },
    ),
    state(
        "invalid-document",
        "Документ с ошибками",
        "creation",
        "13536:513270",
        "При проверке документа обнаружены ошибки.",
        "Платёж содержит ошибки",
        "Исправьте ошибки в документе перед отправкой в банк.",
        [edit],
    ),
    state(
        "created",
        "Просмотр и QR",
        "signing",
        "13536:514123",
        "Поручение создано.",
        created,
        qrPrompt,
        [requestSms, action("qr-result", "Подпись подтверждена в приложении", "signing", "demo")],
        { qr: true },
    ),
    state(
        "sms-code",
        "Ввод СМС-кода",
        "signing",
        "13536:514214",
        "Запрошен СМС-код.",
        created,
        qrPrompt,
        [submit, wrong, action("expire", "Срок кода истёк", "sms-code-expired", "demo")],
        { qr: true, sms: "empty" },
    ),
    state(
        "sms-filled",
        "Код введён",
        "signing",
        "13536:514305",
        "Пользователь ввёл пять цифр.",
        created,
        qrPrompt,
        [submit, wrong],
        { qr: true, sms: "filled" },
    ),
    state(
        "signing",
        "Ожидание подписи",
        "signing",
        "13536:514396",
        "Подтверждение передано на проверку.",
        created,
        "Идёт подписание…",
        [
            action("signature-result", "Подпись подтверждена", "signed"),
            action("technical-result", "Сервис вернул ошибку", "signing-error", "demo"),
            action("invalid-result", "Проверка отклонила подпись", "invalid-signature", "demo"),
        ],
    ),
    state(
        "signed",
        "Подписан",
        "delivery",
        "13536:514500",
        "Получены необходимые подписи.",
        "Платёж подписан",
        "Вы можете отправить его в банк прямо сейчас.",
        [send, remove],
    ),
    state(
        "sent",
        "Отправлен",
        "delivery",
        "13536:514591",
        "Подписанный документ отправлен в банк.",
        "Платёж отправлен",
        "После положительного ответа банка документ будет переведён в статус «Исполнен».",
        [action("bank-result", "Получен положительный ответ банка", "executed")],
    ),
    state("executed", "Исполнен", "delivery", "13536:514683", "Банк подтвердил исполнение.", "Платёж исполнен", "", []),
    state(
        "sms-signature",
        "Подписание по СМС",
        "signing",
        "13536:513177",
        "Для пользователя настроено подписание по СМС.",
        created,
        smsPrompt,
        [action("request-sms", "Подписать СМС-кодом", "sms-only-code", "demo")],
    ),
    state(
        "sms-only-code",
        "Ввод кода без QR",
        "signing",
        "13536:513177",
        "Запрошен код при подписании без QR.",
        created,
        smsPrompt,
        [submit, wrong],
        { sms: "empty", note: "Фрейм F.01 показывает запрос кода. Поле ввода восстановлено по секции G." },
    ),
    state(
        "partial-sms",
        "Частично подписан · СМС",
        "signing",
        "13536:513085",
        "Вторая подпись уже есть, пользователь вправе добавить первую.",
        partial,
        smsPrompt,
        [action("request-sms", "Подписать СМС-кодом", "partial-code", "demo")],
        { signatures: second },
    ),
    state(
        "partial-code",
        "СМС-код первого подписанта",
        "signing",
        "13536:513085",
        "Первый подписант запросил код.",
        partial,
        smsPrompt,
        [submit, wrong],
        { sms: "empty", signatures: second, note: "Промежуточный экран смоделирован по F.02." },
    ),
    state(
        "partial-sms-owner",
        "Своя подпись · СМС",
        "signing",
        "13536:512993",
        "Текущий пользователь уже поставил вторую подпись.",
        partial,
        "Необходимы подписи лиц, обладающих соответствующими полномочиями.",
        [action("remove", "Снять подпись", "sms-signature", "demo")],
        { signatures: second },
    ),
    state(
        "token-signature",
        "Подписание токеном",
        "signing",
        "13536:512717",
        "Для пользователя настроен электронный ключ.",
        created,
        tokenPrompt,
        [token],
    ),
    state(
        "partial-token",
        "Частично подписан · Токен",
        "signing",
        "13536:512809",
        "Первый подписант использует электронный ключ.",
        partial,
        tokenPrompt,
        [token],
        { signatures: second },
    ),
    state(
        "partial-token-owner",
        "Своя подпись · Токен",
        "signing",
        "13536:512901",
        "Второй подписант открыл документ снова.",
        partial,
        "Необходимы подписи лиц, обладающих соответствующими полномочиями.",
        [action("remove", "Снять подпись", "token-signature", "demo")],
        { signatures: second },
    ),
    state(
        "no-authority",
        "Нет права подписи",
        "signing",
        "13536:513836",
        "У пользователя нет права подписать документ.",
        created,
        noRights,
        [],
    ),
    state(
        "partial-no-authority",
        "Частичная подпись без полномочий",
        "signing",
        "13536:513745",
        "Первая подпись получена от другого пользователя.",
        partial,
        noRights,
        [],
        { signatures: ["Илья Примеров", "нет"] },
    ),
    state(
        "signature-check",
        "Проверка подписи",
        "signing",
        "13536:513625",
        "Открыт результат проверки.",
        "Проверка подписи документа",
        "Подпись верна",
        [],
        { screen: "check" },
    ),
    state(
        "changes",
        "Изменения в документе",
        "creation",
        "13536:513503",
        "Открыта история изменений.",
        "Изменения в документе",
        "",
        [],
        { screen: "changes" },
    ),
    state(
        "awaiting-payment",
        "Ожидает оплаты",
        "delivery",
        "13536:513927",
        "Банк присвоил статус ожидания оплаты.",
        "Ожидает оплаты",
        "",
        [],
    ),
    state(
        "load-error",
        "Ошибка загрузки",
        "creation",
        "13536:513488",
        "Данные формы загрузить не удалось.",
        "Новый рублёвый платёж",
        "При загрузке данных произошла ошибка. Мы уже работаем над её устранением. Повторите попытку позже. Код ошибки: 000-000.",
        [],
        { screen: "unavailable" },
    ),
    state(
        "maintenance",
        "Сервис недоступен",
        "creation",
        "13536:513473",
        "В сервисе идут технические работы.",
        "Новый рублёвый платёж",
        "В связи с проведением технических работ сервис «Рублёвые платежи» временно недоступен. Приносим извинения за неудобства. Работы займут 04:59.",
        [],
        { screen: "unavailable" },
    ),
    error(
        "sms-code-wrong",
        "Неверный код · одна попытка",
        "13536:512623",
        "Получен первый отказ проверки.",
        "Введён некорректный СМС-код подтверждения. Введите код ещё раз. Осталось попыток: 1",
        "wrong",
        [submit, action("incorrect", "Повторно введён неверный код", "sms-attempts-exhausted")],
    ),
    error(
        "sms-attempts-exhausted",
        "Попытки исчерпаны",
        "13536:512530",
        "Получен повторный отказ проверки.",
        "Количество попыток ввода кода подтверждения исчерпано. Запросите новый СМС-код.",
        "exhausted",
        [action("refresh", refresh.label, "sms-only-code")],
    ),
    error(
        "sms-code-expired",
        "Код истёк",
        "13536:512437",
        "Банк сообщил об истечении срока кода.",
        "Срок действия кода подтверждения истёк. Запросите новый СМС-код.",
        "expired",
        [action("refresh", refresh.label, "sms-only-code")],
    ),
    error(
        "signing-error",
        "Техническая ошибка",
        "13536:512344",
        "Сервис подписания вернул ошибку 000-5015.",
        "При подписании платёжного поручения произошла ошибка. Мы уже работаем над её устранением. Повторите попытку позже. Код ошибки: 000-5015.",
        "locked",
        [],
        "Макет предлагает повторить позже. Момент разблокировки не задан.",
    ),
    error(
        "invalid-signature",
        "Неверная подпись",
        "13536:512251",
        "Проверка подписи вернула ошибку 000-5020.",
        "Подпись неверна. Код ошибки: 000-5020.",
        "locked",
        [],
        "Восстановление в макете не показано.",
    ),
    state(
        "mobile-form",
        "Мобильная форма",
        "creation",
        "11569:264016",
        "Реквизиты в мобильном приложении заполнены.",
        "Платёж контрагенту",
        "",
        [
            action("mobile-sign", "Подписать", "mobile-code", "demo"),
            action("mobile-send", "Отправить", "mobile-send-code", "demo"),
        ],
        { screen: "form", mobile: true },
    ),
    state(
        "mobile-code",
        "Мобильная подпись · СМС",
        "signing",
        "11569:264026",
        "Открыта панель подтверждения подписи.",
        "Введите СМС-код",
        "Предварительная комиссия 10,00 ₽",
        [
            action("submit", "Подтвердить код", "mobile-signing"),
            closeSheet,
            action("refresh", refresh.label, "mobile-code", "demo"),
        ],
        { sms: "empty", mobile: true },
    ),
    state(
        "mobile-send-code",
        "Мобильная отправка · СМС",
        "signing",
        "11569:264024",
        "Открыта панель подтверждения отправки.",
        "Введите СМС-код",
        "Предварительная комиссия 10,00 ₽",
        [
            action("submit", "Подтвердить код", "mobile-sending", "demo"),
            closeSheet,
            action("refresh", refresh.label, "mobile-send-code", "demo"),
        ],
        { sms: "empty", mobile: true },
    ),
    state(
        "mobile-signing",
        "Мобильный · Ожидание подписи",
        "signing",
        "11569:264040",
        "Код подписи принят.",
        "Подождите",
        "Идёт подписание…",
        [action("mobile-result", "Подпись подтверждена", "mobile-signed")],
        mobile,
    ),
    state(
        "mobile-sending",
        "Мобильный · Ожидание отправки",
        "delivery",
        "11569:264041",
        "Код отправки принят.",
        "Подождите",
        "Поручение отправляется в банк.",
        [action("mobile-result", "Документ доставлен", "mobile-delivered", "demo")],
        mobile,
    ),
    state(
        "mobile-documents",
        "Мобильный · Документы",
        "delivery",
        "11569:264046",
        "Открыта вкладка документов исполненного платежа.",
        "Исполнен",
        "",
        [...mobileActions, action("details", "Детали", "mobile-executed")],
        mobile,
    ),
    state(
        "mobile-signed",
        "Мобильный · Подписан",
        "delivery",
        "11569:264027",
        "Мобильное подписание завершено.",
        "Подписан",
        "Документ подписан",
        [
            ...mobileActions,
            action("send", "Отправить", "mobile-delivered", "demo"),
            action("remove", "Снять подпись", "mobile-form", "demo"),
        ],
        mobile,
    ),
    state(
        "mobile-delivered",
        "Мобильный · Доставлен",
        "delivery",
        "11569:305625",
        "Документ доставлен в банк.",
        "Доставлен",
        "Документ отправлен в банк",
        [...mobileActions, unresolved("recall", "Отозвать")],
        mobile,
    ),
    state(
        "mobile-accepted",
        "Мобильный · Принят",
        "delivery",
        "11569:264043",
        "Документ принят банком.",
        "Принят",
        "",
        [...mobileActions, unresolved("recall", "Отозвать")],
        mobile,
    ),
    state(
        "mobile-executed",
        "Мобильный · Исполнен",
        "delivery",
        "11569:264045",
        "Банк исполнил документ.",
        "Исполнен",
        "",
        [...mobileActions, action("documents", "Документы", "mobile-documents")],
        mobile,
    ),
    state(
        "mobile-partial",
        "Мобильный · Требуется подпись",
        "signing",
        "11569:306526",
        "Пользователь вправе подписать документ.",
        "Частично подписан",
        "",
        [
            ...mobileActions,
            unresolved("delete", "Удалить"),
            action("mobile-sign", "Подписать", "mobile-code", "demo"),
            action("mobile-send", "Отправить", "mobile-send-code", "demo"),
        ],
        mobile,
    ),
    state(
        "mobile-owner",
        "Мобильный · Своя подпись",
        "signing",
        "11569:306523",
        "Пользователь уже подписал документ.",
        "Частично подписан",
        "",
        [...mobileActions, unresolved("delete", "Удалить"), action("remove", "Снять подпись", "mobile-form", "demo")],
        mobile,
    ),
    state(
        "mobile-awaiting",
        "Мобильный · Ожидает оплаты",
        "delivery",
        "11569:306524",
        "Банк ожидает оплаты.",
        "Ожидает оплаты",
        "",
        [...mobileActions, unresolved("recall", "Отозвать")],
        mobile,
    ),
    state(
        "mobile-rejected",
        "Мобильный · Отклонён",
        "delivery",
        "11569:306525",
        "Банк отклонил документ.",
        "Отклонён банком",
        "Вы указали неверный статус плательщика в поле 101 для указанного счёта получателя.",
        mobileActions.slice(0, 2),
        mobile,
    ),
];
export const scenario = {
    id: "payment-order",
    type: "scenario",
    title: "Платёжное поручение",
    when: "Создание рублёвого платежа, проверка реквизитов, подпись по СМС или токеном и отправка в банк.",
    keywords: ["форма", "СМС-подпись", "payment order", "sms", "перевод", "черновик", "ошибка", "QR"],
    related: ["document-form", "document-review", "signing-panel"],
    storyId: "payment-order-path--full-path",
};
export const patterns = [
    {
        id: "document-form",
        title: "Форма документа",
        when: "Форма документа в LightBox: ввод и исправление реквизитов, раскрытие дополнительных полей, сохранение черновика.",
        keywords: ["форма", "ввод", "document form"],
        initial: "expanded-form",
        file: "PaymentOrder.tsx",
    },
    {
        id: "document-review",
        title: "Просмотр документа",
        when: "Просмотр суммы, комиссии и реквизитов рядом с панелью подписания в LightBox.",
        keywords: ["карточка", "просмотр", "document details"],
        initial: "created",
        file: "DocumentView.tsx",
    },
    {
        id: "signing-panel",
        title: "Панель подписания",
        when: "Панель внутри LightBox документа: подписание по СМС, QR или токеном с учётом полномочий и ошибок кода.",
        keywords: ["СМС-подпись", "подпись", "sms", "token", "confirmation"],
        initial: "sms-code-expired",
        file: "SigningPanel.tsx",
    },
];
export const storyId = (s: IState) => `payment-order-${s.group}--${s.id}`;

/** The same verification screen can be entered with an existing signature. */
export function signingContext(state: IState, origin: IState): IState {
    const partialSigner = origin.id === "partial-sms" || origin.id === "partial-token";
    const verifying = Boolean(state.sms) || state.id === "signing";
    if (!verifying && state.id !== "signed") return state;
    return {
        ...state,
        ...(verifying && partialSigner ? { status: origin.status, signatures: origin.signatures } : {}),
        actions: state.actions.map((a) => {
            if (
                a.id === "remove" &&
                ["sms-signature", "token-signature", "partial-token", "partial-sms"].includes(origin.id)
            )
                return { ...a, to: origin.id };
            if (a.id === "refresh" && partialSigner && !state.mobile) return { ...a, to: "partial-code" };
            if (a.id === "refresh" && origin.id === "sms-signature" && !state.mobile)
                return { ...a, to: "sms-only-code" };
            return a;
        }),
    };
}

/** Input changes and document disclosures keep the user on the same process step. */
export function controlsFor(state: IState) {
    const controls: { label: string; to?: string }[] = [];
    if (state.screen === "form") {
        controls.push(
            { label: "Выбрать контрагента и счёт списания, указать сумму и назначение" },
            { label: "Раскрыть реквизиты сторон и дополнительные поля" },
        );
        controls.push(
            {
                label: state.mobile
                    ? "Выбрать НДС: Без НДС, 22 %, 10 %, 7 %, 5 %"
                    : "Выбрать НДС: НДС не облагается, 22 %, 20 %, 10 %, 7 %, 5 %",
            },
            { label: "Выбрать очерёдность 1–5 и вид платежа" },
            { label: "Задать дату документа и отправку в течение следующих 10 дней" },
        );
        if (state.id === "filled-form") controls.push({ label: "Ввести сумму НДС вручную (C.02)" });
        if (!state.mobile) controls.push({ label: "Задать номер документа" }, { label: "Отменить создание" });
    }
    if (!state.mobile && state.screen === "review") {
        controls.push(
            { label: "Повторить платёж" },
            { label: "Скачать печатную форму (PDF, Word, Excel)" },
            { label: "Изменения в документе", to: "changes" },
        );
        if (state.signatures || ["signed", "sent", "executed"].includes(state.id))
            controls.push({ label: "Проверка подписи", to: "signature-check" });
    }
    if (state.screen === "check" || state.screen === "changes")
        controls.push({ label: "Закрыть и вернуться к документу" });
    if (state.id === "sms-code") controls.push({ label: "Ввести пять цифр", to: "sms-filled" });
    if (state.notice) controls.push({ label: "Закрыть уведомление" });
    return controls;
}
