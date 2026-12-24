import { EDateTimeUnit } from "./enums";

/**
 * Интервал времени для добавления/вычитания.
 */
export interface IDateMutationDelta {
    /** Количество. */
    count: number;
    /** Единица измерения. */
    format: EDateTimeUnit;
}
