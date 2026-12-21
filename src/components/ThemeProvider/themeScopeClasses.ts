/** Имя data-атрибута, которым Tooltip помечает добавленный им класс темы. */
export const getTemporaryThemeClassAttrName = (scopeClassName: string) =>
    `data-triplex-next-theme-${scopeClassName}-temporary`;
