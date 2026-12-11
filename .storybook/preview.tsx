import moment from "moment";
import "moment/dist/locale/ru";
import type { Preview } from "@storybook/react";
import { withThemeByClassName } from "@storybook/addon-themes";
import { useRef } from "react";
import { ThemeProvider, ETriplexNextTheme } from "../src/components/ThemeProvider";
import { ThemeProvider as ThemeProviderIcons, EIconsTheme } from "@sberbusiness/icons-next";
import DocsContainer from "./DocsContainer";
import "@sberbusiness/icons-next/styles/icons.css";
import "../src/styles/style.less";
import "./storybook.css";

moment.locale("ru");

const customViewports = {
    XS: {
        name: "XS",
        styles: {
            width: "575px",
            height: "100%",
        },
    },
    SM: {
        name: "SM",
        styles: {
            width: "576px",
            height: "100%",
        },
    },
    MD: {
        name: "MD",
        styles: {
            width: "768px",
            height: "100%",
        },
    },
    LG: {
        name: "LG",
        styles: {
            width: "992px",
            height: "100%",
        },
    },
    XL: {
        name: "XL",
        styles: {
            width: "1200px",
            height: "100%",
        },
    },
};

const preview: Preview = {
    parameters: {
        backgrounds: {
            options: {
                white: { name: "white", value: "#FFFFFF" },
                // Совпадает с фоном LightBox.
                gray: { name: "gray", value: "#EAEDF1" },
                black: { name: "black", value: "#000000" },
            },
        },
        docs: {
            container: DocsContainer,
            codePanel: true,
        },
        options: {
            storySort: {
                method: "alphabetical",
                order: [
                    "Introduction",
                    "MCP",
                    ["Triplex Next", "Pixso to Triplex Next"],
                    "Паттерны и сценарии",
                    [
                        "Паттерны",
                        "Сценарии",
                        [
                            "Платёжное поручение",
                            [
                                "Полный путь",
                                "Создание и черновик",
                                "Варианты подписи и полномочий",
                                "Ошибки подписания",
                                "Отправка и исполнение",
                            ],
                        ],
                    ],
                    "release-notes",
                    "Components",
                    "*",
                ],
            },
            showPanel: true,
        },
        viewport: {
            options: {
                ...customViewports,
            },
        },
    },
    decorators: [
        (Story, context) => {
            const scopeRef = useRef<HTMLDivElement>(null);

            const isDark = context.globals.theme === "dark";

            return (
                <div ref={scopeRef}>
                    <ThemeProvider
                        theme={isDark ? ETriplexNextTheme.DARK : ETriplexNextTheme.LIGHT}
                        scopeRef={scopeRef}
                    >
                        <ThemeProviderIcons theme={isDark ? EIconsTheme.DARK : EIconsTheme.LIGHT}>
                            <Story />
                        </ThemeProviderIcons>
                    </ThemeProvider>
                </div>
            );
        },
        withThemeByClassName({
            themes: {
                light: "theme-light",
                dark: "theme-dark",
            },
            defaultTheme: "light",
        }),
    ],
};

export default preview;
