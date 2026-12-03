import { TDesignTokenValue } from "./DesignTokenTypes";
import {
    TDesignTokensComponentsAlertContext,
    TDesignTokensComponentsAlertProcess,
    TDesignTokensComponentsAvatar,
    TDesignTokensComponentsBadge,
    TDesignTokensComponentsButton,
    TDesignTokensComponentsCalendar,
    TDesignTokensComponentsCard,
    TDesignTokensComponentsCarousel,
    TDesignTokensComponentsCheckbox,
    TDesignTokensComponentsChip,
    TDesignTokensComponentsCollapsibleTree,
    TDesignTokensComponentsDivider,
    TDesignTokensComponentsDropdown,
    TDesignTokensComponentsDropdownList,
    TDesignTokensComponentsFooterPage,
    TDesignTokensComponentsFormField,
    TDesignTokensComponentsHeaderPage,
    TDesignTokensComponentsIsland,
    TDesignTokensComponentsIslandAccordion,
    TDesignTokensComponentsIslandWidget,
    TDesignTokensComponentsImageGallery,
    TDesignTokensComponentsLightBox,
    TDesignTokensComponentsLink,
    TDesignTokensComponentsListItem,
    TDesignTokensComponentsListItemControlsButton,
    TDesignTokensComponentsListMaster,
    TDesignTokensComponentsLoader,
    TDesignTokensComponentsLoaderScreen,
    TDesignTokensComponentsMarker,
    TDesignTokensComponentsMarkerStatus,
    TDesignTokensComponentsModalWindow,
    TDesignTokensComponentsMultiselectField,
    TDesignTokensComponentsNotification,
    TDesignTokensComponentsOverlay,
    TDesignTokensComponentsPageIndicators,
    TDesignTokensComponentsPagination,
    TDesignTokensComponentsPuller,
    TDesignTokensComponentsPullerList,
    TDesignTokensComponentsRadio,
    TDesignTokensComponentsSegmentedControl,
    TDesignTokensComponentsSegmentedControlSegment,
    TDesignTokensComponentsSkeleton,
    TDesignTokensComponentsSmallInput,
    TDesignTokensComponentsSmartSpot,
    TDesignTokensComponentsSMSField,
    TDesignTokensComponentsStatusTracker,
    TDesignTokensComponentsStep,
    TDesignTokensComponentsStepper,
    TDesignTokensComponentsTableBasic,
    TDesignTokensComponentsTabs,
    TDesignTokensComponentsTag,
    TDesignTokensComponentsTagColor,
    TDesignTokensComponentsTabsLine,
    TDesignTokensComponentsTooltip,
    TDesignTokensComponentsTopOverlay,
    TDesignTokensComponentsTypography,
    TDesignTokensComponentsUploadZone,
} from "../components";
import { TDesignTokensComponentsSlider } from "@sberbusiness/triplex-next/components/DesignTokens/components/Slider";

// Название токенов группы ColorBrand.
export const designTokensCoreGroupColorBrandKeys = [
    "100",
    "95",
    "90",
    "80",
    "70",
    "60",
    "50",
    "40",
    "30",
    "20",
    "10",
    "0",
] as const;
// Название токенов группы ColorDarkNeutralAlpha.
export const designTokensCoreGroupColorDarkNeutralAlphaKeys = [
    "100",
    "90",
    "80",
    "70",
    "60",
    "50",
    "40",
    "30",
    "20",
    "10",
    "0",
] as const;
// Название токенов группы ColorDarkNeutral.
export const designTokensCoreGroupColorDarkNeutralKeys = [
    "100",
    "90",
    "80",
    "70",
    "60",
    "50",
    "40",
    "30",
    "20",
    "10",
    "0",
] as const;
// Название токенов группы ColorError.
export const designTokensCoreGroupColorErrorKeys = [
    "100",
    "90",
    "80",
    "70",
    "60",
    "50",
    "40",
    "30",
    "20",
    "10",
    "0",
] as const;
// Название токенов группы ColorInfo.
export const designTokensCoreGroupColorInfoKeys = [
    "100",
    "90",
    "80",
    "70",
    "60",
    "50",
    "40",
    "30",
    "20",
    "10",
    "0",
] as const;
// Название токенов группы ColorInfographic.
export const designTokensCoreGroupColorInfographicKeys = [
    "100",
    "95",
    "90",
    "80",
    "70",
    "60",
    "50",
    "40",
    "30",
    "20",
    "10",
    "5",
    "0",
] as const;
// Название токенов группы ColorNeutralAlpha.
export const designTokensCoreGroupColorNeutralAlphaKeys = [
    "100",
    "90",
    "80",
    "70",
    "60",
    "50",
    "40",
    "30",
    "20",
    "10",
    "0",
] as const;
// Название токенов группы ColorNeutral.
export const designTokensCoreGroupColorNeutralKeys = [
    "100",
    "90",
    "80",
    "70",
    "60",
    "50",
    "40",
    "30",
    "20",
    "10",
    "0",
] as const;
// Название токенов группы ColorSuccess.
export const designTokensCoreGroupColorSuccessKeys = [
    "100",
    "90",
    "80",
    "70",
    "60",
    "50",
    "40",
    "30",
    "20",
    "10",
    "0",
] as const;
// Название токенов группы ColorSystem.
export const designTokensCoreGroupColorSystemKeys = [
    "100",
    "95",
    "90",
    "80",
    "70",
    "60",
    "50",
    "40",
    "30",
    "20",
    "10",
    "0",
] as const;
// Название токенов группы Shadow.
export const designTokensCoreGroupShadowKeys = ["01", "02", "03", "04", "05", "06", "07"] as const;
// Название токенов группы DarkShadow.
export const designTokensCoreGroupDarkShadowKeys = ["01", "02", "03", "04", "05", "06", "07"] as const;
// Название токенов группы ColorWarning.
export const designTokensCoreGroupColorWarningKeys = [
    "100",
    "90",
    "80",
    "70",
    "60",
    "50",
    "40",
    "30",
    "20",
    "10",
    "0",
] as const;

// Тип, содержащий названия токенов группы ColorBrand.
export type TDesignTokensCoreGroupColorBrandKeys = (typeof designTokensCoreGroupColorBrandKeys)[number];
// Тип, содержащий названия токенов группы ColorDarkNeutralAlpha.
export type TDesignTokensCoreGroupColorDarkNeutralAlphaKeys =
    (typeof designTokensCoreGroupColorDarkNeutralAlphaKeys)[number];
// Тип, содержащий названия токенов группы DarkNeutral.
export type TDesignTokensCoreGroupColorDarkNeutralKeys = (typeof designTokensCoreGroupColorDarkNeutralKeys)[number];
// Тип, содержащий названия токенов группы ColorError.
export type TDesignTokensCoreGroupColorErrorKeys = (typeof designTokensCoreGroupColorErrorKeys)[number];
// Тип, содержащий названия токенов группы ColorInfo.
export type TDesignTokensCoreGroupColorInfoKeys = (typeof designTokensCoreGroupColorInfoKeys)[number];
// Тип, содержащий названия токенов группы ColorInfographic.
export type TDesignTokensCoreGroupColorInfographicKeys = (typeof designTokensCoreGroupColorInfographicKeys)[number];
// Тип, содержащий названия токенов группы ColorNeutralAlpha.
export type TDesignTokensCoreGroupColorNeutralAlphaKeys = (typeof designTokensCoreGroupColorNeutralAlphaKeys)[number];
// Тип, содержащий названия токенов группы ColorNeutral.
export type TDesignTokensCoreGroupColorNeutralKeys = (typeof designTokensCoreGroupColorNeutralKeys)[number];
// Тип, содержащий названия токенов группы ColorSuccess.
export type TDesignTokensCoreGroupColorSuccessKeys = (typeof designTokensCoreGroupColorSuccessKeys)[number];
// Тип, содержащий названия токенов группы ColorSystem.
export type TDesignTokensCoreGroupColorSystemKeys = (typeof designTokensCoreGroupColorSystemKeys)[number];
// Тип, содержащий названия токенов группы Shadow.
export type TDesignTokensCoreGroupShadowKeys = (typeof designTokensCoreGroupShadowKeys)[number];
// Тип, содержащий названия токенов группы DarkShadow.
export type TDesignTokensCoreGroupDarkShadowKeys = (typeof designTokensCoreGroupDarkShadowKeys)[number];
// Тип, содержащий названия токенов группы ColorWarning.
export type TDesignTokensCoreGroupColorWarningKeys = (typeof designTokensCoreGroupColorWarningKeys)[number];

// Тип, содержащий названия токенов группы ColorBrand и их значения.
export type TDesignTokensCoreGroupColorBrandValue = Record<TDesignTokensCoreGroupColorBrandKeys, TDesignTokenValue>;
// Тип, содержащий названия токенов группы ColorDarkNeutralAlpha и их значения.
export type TDesignTokensCoreGroupColorDarkNeutralAlphaValue = Record<
    TDesignTokensCoreGroupColorDarkNeutralAlphaKeys,
    TDesignTokenValue
>;
// Тип, содержащий названия токенов группы ColorDarkNeutral и их значения.
export type TDesignTokensCoreGroupColorDarkNeutralValue = Record<
    TDesignTokensCoreGroupColorDarkNeutralKeys,
    TDesignTokenValue
>;
// Тип, содержащий названия токенов группы ColorError и их значения.
export type TDesignTokensCoreGroupColorErrorValue = Record<TDesignTokensCoreGroupColorErrorKeys, TDesignTokenValue>;
// Тип, содержащий названия токенов группы ColorInfo и их значения.
export type TDesignTokensCoreGroupColorInfoValue = Record<TDesignTokensCoreGroupColorInfoKeys, TDesignTokenValue>;
// Тип, содержащий названия токенов группы ColorInfographic и их значения.
export type TDesignTokensCoreGroupColorInfographicValue = Record<
    TDesignTokensCoreGroupColorInfographicKeys,
    TDesignTokenValue
>;
// Тип, содержащий названия токенов группы ColorNeutralAlpha и их значения.
export type TDesignTokensCoreGroupColorNeutralAlphaValue = Record<
    TDesignTokensCoreGroupColorNeutralAlphaKeys,
    TDesignTokenValue
>;
// Тип, содержащий названия токенов группы ColorNeutral и их значения.
export type TDesignTokensCoreGroupColorNeutralValue = Record<TDesignTokensCoreGroupColorNeutralKeys, TDesignTokenValue>;
// Тип, содержащий названия токенов группы ColorSuccess и их значения.
export type TDesignTokensCoreGroupColorSuccessValue = Record<TDesignTokensCoreGroupColorSuccessKeys, TDesignTokenValue>;
// Тип, содержащий названия токенов группы ColorSystem и их значения.
export type TDesignTokensCoreGroupColorSystemValue = Record<TDesignTokensCoreGroupColorSystemKeys, TDesignTokenValue>;
// Тип, содержащий названия токенов группы Shadow и их значения.
export type TDesignTokensCoreGroupShadowValue = Record<TDesignTokensCoreGroupShadowKeys, TDesignTokenValue>;
// Тип, содержащий названия токенов группы DarkShadow и их значения.
export type TDesignTokensCoreGroupDarkShadowValue = Record<TDesignTokensCoreGroupDarkShadowKeys, TDesignTokenValue>;
// Тип, содержащий названия токенов группы Warning и их значения.
export type TDesignTokensCoreGroupColorWarningValue = Record<TDesignTokensCoreGroupColorWarningKeys, TDesignTokenValue>;

// Тип токенов группы Brand.
export type TDesignTokensCoreGroupColorBrand = { ColorBrand: TDesignTokensCoreGroupColorBrandValue };
// Тип токенов группы DarkNeutralAlpha.
export type TDesignTokensCoreGroupColorDarkNeutralAlpha = {
    ColorDarkNeutralAlpha: TDesignTokensCoreGroupColorDarkNeutralAlphaValue;
};
// Тип токенов группы DarkNeutral.
export type TDesignTokensCoreGroupColorDarkNeutral = { ColorDarkNeutral: TDesignTokensCoreGroupColorDarkNeutralValue };
// Тип токенов группы Error.
export type TDesignTokensCoreGroupColorError = { ColorError: TDesignTokensCoreGroupColorErrorValue };
// Тип токенов группы Info.
export type TDesignTokensCoreGroupColorInfo = { ColorInfo: TDesignTokensCoreGroupColorInfoValue };
// Тип групп токенов палитры инфографики.
export type TDesignTokensCoreGroupColorInfographic = {
    ColorInfographicAloe: TDesignTokensCoreGroupColorInfographicValue;
    ColorInfographicAster: TDesignTokensCoreGroupColorInfographicValue;
    ColorInfographicGerbera: TDesignTokensCoreGroupColorInfographicValue;
    ColorInfographicIris: TDesignTokensCoreGroupColorInfographicValue;
    ColorInfographicLavender: TDesignTokensCoreGroupColorInfographicValue;
    ColorInfographicLilac: TDesignTokensCoreGroupColorInfographicValue;
    ColorInfographicMimosa: TDesignTokensCoreGroupColorInfographicValue;
    ColorInfographicSage: TDesignTokensCoreGroupColorInfographicValue;
    ColorInfographicRose: TDesignTokensCoreGroupColorInfographicValue;
};
// Тип токенов группы NeutralAlpha.
export type TDesignTokensCoreGroupColorNeutralAlpha = {
    ColorNeutralAlpha: TDesignTokensCoreGroupColorNeutralAlphaValue;
};
// Тип токенов группы Neutral.
export type TDesignTokensCoreGroupColorNeutral = { ColorNeutral: TDesignTokensCoreGroupColorNeutralValue };
// Тип токенов группы Success.
export type TDesignTokensCoreGroupColorSuccess = { ColorSuccess: TDesignTokensCoreGroupColorSuccessValue };
// Тип токенов группы ColorSystem.
export type TDesignTokensCoreGroupColorSystem = { ColorSystem: TDesignTokensCoreGroupColorSystemValue };
// Тип токенов группы Shadow.
export type TDesignTokensCoreGroupShadow = { Shadow: TDesignTokensCoreGroupShadowValue };
// Тип токенов группы DarkShadow.
export type TDesignTokensCoreGroupDarkShadow = { DarkShadow: TDesignTokensCoreGroupDarkShadowValue };
// Тип токенов группы Warning.
export type TDesignTokensCoreGroupColorWarning = { ColorWarning: TDesignTokensCoreGroupColorWarningValue };

// Тип глобальных токенов.
export type TDesignTokensCore = TDesignTokensCoreGroupColorBrand &
    TDesignTokensCoreGroupColorDarkNeutralAlpha &
    TDesignTokensCoreGroupColorDarkNeutral &
    TDesignTokensCoreGroupColorError &
    TDesignTokensCoreGroupColorInfo &
    TDesignTokensCoreGroupColorInfographic &
    TDesignTokensCoreGroupColorNeutralAlpha &
    TDesignTokensCoreGroupColorNeutral &
    TDesignTokensCoreGroupColorSuccess &
    TDesignTokensCoreGroupColorSystem &
    TDesignTokensCoreGroupColorWarning &
    TDesignTokensCoreGroupShadow &
    TDesignTokensCoreGroupDarkShadow;

// Тип локальных токенов(токенов компонентов).
export type TDesignTokensComponents =
    | TDesignTokensComponentsAlertContext
    | TDesignTokensComponentsAlertProcess
    | TDesignTokensComponentsAvatar
    | TDesignTokensComponentsBadge
    | TDesignTokensComponentsButton
    | TDesignTokensComponentsCalendar
    | TDesignTokensComponentsCard
    | TDesignTokensComponentsCarousel
    | TDesignTokensComponentsCheckbox
    | TDesignTokensComponentsChip
    | TDesignTokensComponentsCollapsibleTree
    | TDesignTokensComponentsDivider
    | TDesignTokensComponentsDropdown
    | TDesignTokensComponentsDropdownList
    | TDesignTokensComponentsFooterPage
    | TDesignTokensComponentsFormField
    | TDesignTokensComponentsHeaderPage
    | TDesignTokensComponentsIsland
    | TDesignTokensComponentsIslandAccordion
    | TDesignTokensComponentsIslandWidget
    | TDesignTokensComponentsImageGallery
    | TDesignTokensComponentsLightBox
    | TDesignTokensComponentsLink
    | TDesignTokensComponentsListItem
    | TDesignTokensComponentsListItemControlsButton
    | TDesignTokensComponentsListMaster
    | TDesignTokensComponentsLoader
    | TDesignTokensComponentsLoaderScreen
    | TDesignTokensComponentsMarker
    | TDesignTokensComponentsMarkerStatus
    | TDesignTokensComponentsModalWindow
    | TDesignTokensComponentsMultiselectField
    | TDesignTokensComponentsNotification
    | TDesignTokensComponentsOverlay
    | TDesignTokensComponentsPageIndicators
    | TDesignTokensComponentsPagination
    | TDesignTokensComponentsPuller
    | TDesignTokensComponentsPullerList
    | TDesignTokensComponentsRadio
    | TDesignTokensComponentsSegmentedControl
    | TDesignTokensComponentsSegmentedControlSegment
    | TDesignTokensComponentsSkeleton
    | TDesignTokensComponentsSmallInput
    | TDesignTokensComponentsSmartSpot
    | TDesignTokensComponentsSMSField
    | TDesignTokensComponentsSlider
    | TDesignTokensComponentsStep
    | TDesignTokensComponentsStepper
    | TDesignTokensComponentsTableBasic
    | TDesignTokensComponentsTabs
    | TDesignTokensComponentsTag
    | TDesignTokensComponentsTagColor
    | TDesignTokensComponentsTabsLine
    | TDesignTokensComponentsTooltip
    | TDesignTokensComponentsTopOverlay
    | TDesignTokensComponentsTypography
    | TDesignTokensComponentsStatusTracker
    | TDesignTokensComponentsUploadZone;

// Тип токенов, включающий core токены и токены компонентов.
export type TDesignTokens = TDesignTokensCore & TDesignTokensComponents;

type TCreatePartialTokens<Type> = {
    [Property in keyof Type]?: TCreatePartialTokens<Type[Property]>;
};

// Тип токенов, включающий core токены и токены компонентов со всеми не обязательными свойствами.
export type TDesignTokensPartial = TCreatePartialTokens<TDesignTokens>;

// Тип, чтобы можно было итерировать объекты типа TDesignTokensCore;
export type TDesignTokensCoreWithIndex = TDesignTokensCore & {
    [key: string]: {
        [key: string]: TDesignTokenValue;
    };
};

// Тип, чтобы можно было итерировать объекты типа TDesignTokensComponents;
export type TDesignTokensComponentsWithIndex = TDesignTokensComponents & {
    [key: string]: {
        [key: string]: TDesignTokenValue;
    };
};

// Абстрактный тип группы токенов, не привязанный к названиям токенов.
export type TDesignTokensGroupAbstract = {
    [tokenGroup: string]: {
        [tokenTitle: string]: TDesignTokenValue;
    };
};
