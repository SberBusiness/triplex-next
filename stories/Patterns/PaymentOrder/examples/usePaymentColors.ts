import type { CSSProperties } from "react";
import { ETriplexNextTheme, useToken } from "@sberbusiness/triplex-next";

/** Local CSS properties keep the example independent of the package's versioned variable names. */
export function usePaymentColors(): CSSProperties {
    const { tokens, theme } = useToken();
    type TToken = (typeof tokens.ColorSystem)[80];
    const groups: Record<string, Record<string, TToken>> = tokens;
    function color(token: TToken) {
        const visited = new Set<string>();
        while (token.ref && !visited.has(token.ref)) {
            visited.add(token.ref);
            const [group, name] = token.ref.split(".");
            token = groups[group][name];
        }
        return token.value;
    }
    return {
        "--payment-surface": color(groups.Island.Type1_Background),
        "--payment-surface-muted": color(groups.Island.Type3_Background),
        "--payment-secondary": color(groups.Typography.Secondary_Color),
        "--payment-link": color(groups.Typography.Brand_Color),
        "--payment-error": color(groups.Typography.Error_Color),
        "--payment-status": color(tokens.ColorSystem[theme === ETriplexNextTheme.DARK ? 20 : 80]),
        "--payment-success": color(tokens.ColorSuccess[theme === ETriplexNextTheme.DARK ? 20 : 60]),
        "--payment-warning": color(tokens.ColorWarning[theme === ETriplexNextTheme.DARK ? 20 : 60]),
    } as CSSProperties;
}
