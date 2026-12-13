import { EScreenWidth } from "../../helpers/breakpoints";

/** Медиа-запрос мобильного экрана (ширина <= SM_MAX). Внутренняя константа: в barrel не экспортируется. */
export const MOBILE_QUERY = `(max-width: ${EScreenWidth.SM_MAX})`;
