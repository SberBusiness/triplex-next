import React, { useContext } from "react";
import clsx from "clsx";
import { CalendarStrokeSrvIcon16, CalendarStrokeSrvIcon20, CalendarStrokeSrvIcon24 } from "@sberbusiness/icons-next";
import { DatePickerExtendedContext } from "../DatePickerExtended/DatePickerExtendedContext";
import { DateFieldContext } from "./DateFieldContext";
import { MaskedField } from "../MaskedField/MaskedField";
import { FormFieldClear } from "../FormField/components/FormFieldClear";
import { ButtonIcon } from "../Button/ButtonIcon";
import { useMobileView } from "../MobileView";
import { isKey } from "../../utils/keyboard";
import { EComponentSize } from "../../enums";
import { EFormFieldStatus } from "../FormField/enums";
import { IDateFieldTargetProps } from "./types";
import styles from "./styles/DateFieldTarget.module.less";

/** Соответствие размера имени класса поля ввода. */
const SIZE_TO_INPUT_CLASS_NAME_MAP = {
    [EComponentSize.SM]: styles.minWidthSM,
    [EComponentSize.MD]: styles.minWidthMD,
    [EComponentSize.LG]: styles.minWidthLG,
};

/** Соответствие размера иконке календаря. */
const SIZE_TO_CALENDAR_ICON_MAP = {
    [EComponentSize.SM]: <CalendarStrokeSrvIcon16 paletteIndex={5} />,
    [EComponentSize.MD]: <CalendarStrokeSrvIcon20 paletteIndex={5} />,
    [EComponentSize.LG]: <CalendarStrokeSrvIcon24 paletteIndex={5} />,
};

/**
 * Управляющий элемент DateField — поле ввода даты с маской.
 * Кнопка-иконка календаря и клавиши Enter/Space открывают и закрывают выпадающий календарь,
 * потеря фокуса при закрытом календаре фиксирует введённое значение.
 */
export const DateFieldTarget = React.forwardRef<HTMLDivElement, IDateFieldTargetProps>(
    ({ className, size = EComponentSize.MD, postfix, maskedInputProps, onClear, active, ...restProps }, ref) => {
        const { dropdownOpen, setDropdownOpen } = useContext(DatePickerExtendedContext);
        const { inputFocusedRef, triggerChangeFromInput } = useContext(DateFieldContext);
        const { status } = restProps;
        const {
            className: inputClassName,
            onFocus: onInputFocus,
            onBlur: onInputBlur,
            onKeyDown: onInputKeyDown,
            onClick: onInputClick,
            ...restInputProps
        } = maskedInputProps;
        const adaptive = useMobileView();
        const disabled = status === EFormFieldStatus.DISABLED;

        const handleInputFocus: React.FocusEventHandler<HTMLInputElement> = (event) => {
            inputFocusedRef.current = true;
            onInputFocus?.(event);
        };

        const handleInputBlur: React.FocusEventHandler<HTMLInputElement> = (event) => {
            inputFocusedRef.current = false;

            if (!dropdownOpen) {
                triggerChangeFromInput();
            }

            onInputBlur?.(event);
        };

        // Открытие по click, а не по mousedown: к click поле уже в фокусе, и ловушка шторки вернёт его туда.
        // Клик только открывает календарь: поле редактируемое, и клик для установки курсора не должен его закрывать.
        const handleInputClick: React.MouseEventHandler<HTMLInputElement> = (event) => {
            setDropdownOpen(true);
            onInputClick?.(event);
        };

        const handleInputKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
            if (isKey(event.code, "ENTER")) {
                setDropdownOpen(!dropdownOpen);
            } else if (isKey(event.code, "SPACE")) {
                event.preventDefault();
                setDropdownOpen(!dropdownOpen);
            }

            onInputKeyDown?.(event);
        };

        const handleButtonClick: React.MouseEventHandler<HTMLButtonElement> = () => setDropdownOpen(!dropdownOpen);

        const renderPostfixContent = () => (
            <>
                {onClear && <FormFieldClear onClick={onClear} />}
                <ButtonIcon active={dropdownOpen} disabled={disabled} onClick={handleButtonClick}>
                    {SIZE_TO_CALENDAR_ICON_MAP[size]}
                </ButtonIcon>
                {postfix}
            </>
        );

        return (
            <MaskedField
                className={clsx(styles.dateFieldTarget, className)}
                size={size}
                maskedInputProps={{
                    ...restInputProps,
                    className: clsx(SIZE_TO_INPUT_CLASS_NAME_MAP[size], inputClassName),
                    // На мобильных дату вводят в поле шторки, а это поле только открывает её:
                    // без readOnly тап по нему поднимал бы экранную клавиатуру.
                    readOnly: adaptive || restInputProps.readOnly,
                    onFocus: handleInputFocus,
                    onBlur: handleInputBlur,
                    onClick: handleInputClick,
                    onKeyDown: handleInputKeyDown,
                }}
                postfix={renderPostfixContent()}
                {...restProps}
                // Поле активно, пока открыт календарь: фокус в это время может быть в календаре или в шторке,
                // и без этого лейбл опускался бы.
                active={active || dropdownOpen}
                ref={ref}
            />
        );
    },
);

DateFieldTarget.displayName = "DateFieldTarget";
