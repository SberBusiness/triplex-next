import React from "react";
import type { StoryObj } from "@storybook/react-vite";
import { PaymentOrder } from "./examples/PaymentOrder";
import screenSource from "./examples/PaymentOrder?raw";
import formSource from "./examples/DocumentForm?raw";
import viewSource from "./examples/DocumentView?raw";
import panelSource from "./examples/SigningPanel?raw";
import { patterns, states } from "./references";

export function example(initial: string, part?: React.ComponentProps<typeof PaymentOrder>["part"]): StoryObj {
    const state = states.find((s) => s.id === initial)!;
    const source =
        part === "document-form" || state.screen === "form"
            ? formSource
            : part === "document-review" || state.screen !== "review"
              ? viewSource
              : panelSource;
    return {
        name: part ? patterns.find((p) => p.id === part)!.title : state.title,
        globals: state.mobile ? { viewport: { value: "XS" } } : {},
        render: () => <PaymentOrder key={initial} initial={initial} part={part} />,
        parameters: {
            layout: "fullscreen",
            controls: { disable: true },
            ...(state.mobile && { testRunner: { skipViewports: ["xl"] } }),
            docs: {
                description: { story: [state.entry, state.note].filter(Boolean).join(" ") },
                source: {
                    code: screenSource + "\n\n" + source,
                    language: "tsx",
                },
            },
        },
    };
}
