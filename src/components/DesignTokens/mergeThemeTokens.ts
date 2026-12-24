import { mergeWith } from "lodash-es";
import { ETriplexNextTheme } from "../ThemeProvider/ETriplexNextTheme";
import { DesignTokensCore } from "./DesignTokensCore";
import { DesignTokensCoreThemeDark } from "./DesignTokensCoreThemeDark";
import { DesignTokensComponents } from "./DesignTokensComponents";
import { DesignTokensComponentsThemeDark } from "./DesignTokensComponentsThemeDark";
import { TDesignTokenValue } from "./types/DesignTokenTypes";
import { TDesignTokens, TDesignTokensPartial } from "./types/DesignTokensTypes";

/** Объединяет группы токенов, заменяя отдельные токены с заданным ref или value целиком. */
export const mergeThemeTokens = (theme: ETriplexNextTheme, overrides?: TDesignTokensPartial): TDesignTokens =>
    mergeWith(
        {},
        theme === ETriplexNextTheme.LIGHT ? DesignTokensCore : DesignTokensCoreThemeDark,
        theme === ETriplexNextTheme.LIGHT ? DesignTokensComponents : DesignTokensComponentsThemeDark,
        overrides,
        (current, source: Partial<TDesignTokenValue> | undefined) => {
            if (typeof source?.ref === "string" || typeof source?.value === "string") {
                return { ...source };
            }

            return undefined;
        },
    );
