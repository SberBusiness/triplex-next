import { useMatchMedia } from "../MediaWidth/useMatchMedia";
import { MOBILE_QUERY } from "./constants";

/**
 * Хук для проверки, является ли устройство мобильным (экран <= SM_MAX).
 * Условие совпадает с условием компонента MobileView.
 * @returns true, если ширина экрана соответствует мобильному устройству
 */
export const useMobileView = (): boolean => useMatchMedia(MOBILE_QUERY);
