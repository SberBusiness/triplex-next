import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
    groups,
    patterns,
    scenario,
    states,
    steps,
    storyId,
    systemEvents,
    controlsFor,
    signingContext,
} from "../stories/Patterns/PaymentOrder/references";
import { initialDocument } from "../stories/Patterns/PaymentOrder/examples/fixtures";

const base = "stories/Patterns/PaymentOrder";
export function collectPatterns(root: string) {
    const files = [
        "references.ts",
        ...[
            "PaymentOrder.tsx",
            "DocumentForm.tsx",
            "DocumentView.tsx",
            "PrintForm.tsx",
            "SigningPanel.tsx",
            "fixtures.ts",
            "usePaymentColors.ts",
            "PaymentOrder.module.less",
            "demo-qr.svg",
        ].map((name) => "examples/" + name),
    ];
    const sources = Object.fromEntries(files.map((file) => [file, readFileSync(resolve(root, base, file), "utf8")]));
    const ids = new Set(states.map((s) => s.id));
    if (ids.size !== states.length) throw new Error("Duplicate payment-order state ID");
    const details = states.map((s) => {
        for (const a of s.actions)
            if (a.to && !ids.has(a.to)) throw new Error(`Unknown target ${s.id}/${a.id}: ${a.to}`);
        const file =
            s.screen === "form" ? "DocumentForm.tsx" : s.screen === "review" ? "SigningPanel.tsx" : "PaymentOrder.tsx";
        const components =
            s.screen === "form"
                ? [
                      "Island",
                      "SuggestField",
                      "Spoiler",
                      "HelpBox",
                      "TextField",
                      "SelectField",
                      "AmountField",
                      "TextareaField",
                      "Amount",
                      "Button",
                  ]
                : s.screen === "unavailable"
                  ? ["EmptyView"]
                  : ["Island", "Amount", "Divider"];
        if (s.screen === "check" || s.screen === "changes") components.push("LightBox.SideOverlay");
        if (s.screen === "review") {
            components.push("Title");
            if (!s.mobile) components.push("ButtonDropdown");
            if (["no-authority", "partial-no-authority", "mobile-rejected"].includes(s.id))
                components.push("AlertProcess");
            if (s.actions.some((a) => !systemEvents.includes(a.id) && !["submit", "refresh"].includes(a.id)))
                components.push("Button");
            if (s.sms) components.push("SMSField");
            if (s.notice) components.push("Notification");
            if (["signing", "mobile-signing", "mobile-sending"].includes(s.id)) components.push("LoaderMiddle");
        }
        if (s.mobile && (s.sms || ["mobile-signing", "mobile-sending", "mobile-signed"].includes(s.id)))
            components.push("Puller");
        if (s.mobile && (s.sms || ["mobile-signing", "mobile-sending"].includes(s.id)))
            components.push(
                "SuggestField",
                "Spoiler",
                "HelpBox",
                "TextField",
                "AmountField",
                "TextareaField",
                "SelectField",
            );
        if (["mobile-documents", "mobile-executed"].includes(s.id)) components.push("Tabs");
        if (s.mobile && (s.screen === "form" || s.sms || ["mobile-signing", "mobile-sending"].includes(s.id)))
            components.push("Chip", "ChipGroup");
        return {
            ...s,
            storyId: storyId(s),
            file: "examples/" + file,
            components: [
                ...new Set([
                    "Page",
                    "Text",
                    "Title",
                    "Gap",
                    ...((s.screen === "review" && !s.sms) || (s.sms && !s.mobile) ? ["Row", "Col"] : []),
                    ...(!s.mobile ? ["LightBox"] : []),
                    ...(!s.mobile && s.screen === "form" ? ["DocumentNumberEdit", "SmallInput"] : []),
                    ...(!s.mobile && (s.screen === "form" || s.screen === "review") ? ["Stepper"] : []),
                    ...components,
                ]),
            ],
            actions: s.actions.map((a) => ({ ...a, kind: systemEvents.includes(a.id) ? "event" : "user" })),
            controls: controlsFor(s),
            // A second signer must keep the existing signature when restarting verification.
            conditionalActions: ["sms-signature", "token-signature", "partial-token", "partial-sms"].flatMap(
                (originId) => {
                    const contextual = signingContext(
                        s,
                        states.find((origin) => origin.id === originId)!,
                    );
                    return contextual.actions
                        .filter((a, i) => a.to !== s.actions[i].to)
                        .map((a) => ({ origin: originId, ...a }));
                },
            ),
            fixture: initialDocument(s.id),
        };
    });
    return {
        entries: [
            { ...scenario, steps, branches: groups, states: details },
            ...patterns.map((p) => ({
                ...p,
                type: "pattern",
                file: "examples/" + p.file,
                storyId: p.id + "--default",
                scenarioId: scenario.id,
            })),
        ],
        sources,
    };
}
