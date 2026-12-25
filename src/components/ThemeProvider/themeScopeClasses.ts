/** Кодирует имя класса для HTML-атрибута, сохраняя различия в регистре. */
const encodeScopeClassName = (scopeClassName: string) => {
    let encoded = "";

    for (let index = 0; index < scopeClassName.length; index++) {
        encoded += scopeClassName.charCodeAt(index).toString(16).padStart(4, "0");
    }

    return encoded;
};

/** Имя data-атрибута, которым Tooltip помечает добавленный им класс темы. */
export const getTemporaryThemeClassAttrName = (scopeClassName: string) =>
    `data-triplex-next-theme-${encodeScopeClassName(scopeClassName)}-temporary`;

/** Имя data-атрибута со счётчиком подсказок, использующих класс темы. */
export const getTooltipThemeUsageCounterAttrName = (scopeClassName: string) =>
    `data-tooltip-theme-${encodeScopeClassName(scopeClassName)}-counter`;
