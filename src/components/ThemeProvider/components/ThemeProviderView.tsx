import React, { useEffect, useMemo } from "react";
import { TDesignTokensPartial } from "../../DesignTokens/types/DesignTokensTypes";
import { mergeThemeTokens } from "../../DesignTokens/mergeThemeTokens";
import { ThemeProviderContext } from "../ThemeProviderContext";
import { getTemporaryThemeClassAttrName } from "../themeScopeClasses";
import { ETriplexNextTheme } from "../ETriplexNextTheme";

interface IThemeProviderViewProps {
    /** Дизайн-тема Triplex Next. */
    theme: ETriplexNextTheme;
    /** Переопределяемые токены. */
    tokens?: TDesignTokensPartial;
    /** Classname, который добавлен к элементу из scopeRef для создания области видимости css-переменных. */
    scopeClassName: string;
    /** Ref на HTML элемент, внутри которого будет действовать текущий конфиг. */
    scopeRef: React.RefObject<HTMLElement>;
    /** Контент, внутри которого действуют тема и токены. */
    children?: React.ReactNode;
}

/**
 * Создаёт провайдер темы: навешивает scopeClassName на элемент из scopeRef (область видимости
 * css-переменных) и отдаёт тему вместе с итоговыми токенами в контекст.
 */
export const ThemeProviderView: React.FC<IThemeProviderViewProps> = ({
    children,
    scopeClassName,
    scopeRef,
    theme,
    tokens: tokensProps,
}) => {
    useEffect(() => {
        const scopeElement = scopeRef.current;

        if (!scopeElement || !scopeClassName) {
            return;
        }

        scopeElement.classList.add(scopeClassName);
        // Атрибут удаляется, чтобы Tooltip сохранил класс темы при закрытии.
        scopeElement.removeAttribute(getTemporaryThemeClassAttrName(scopeClassName));

        return () => {
            scopeElement.classList.remove(scopeClassName);
        };
    }, [scopeClassName, scopeRef]);

    const value = useMemo(() => {
        const tokens = mergeThemeTokens(theme, tokensProps);

        return { scopeClassName, theme, tokens };
    }, [scopeClassName, theme, tokensProps]);

    return <ThemeProviderContext.Provider value={value}>{children}</ThemeProviderContext.Provider>;
};
