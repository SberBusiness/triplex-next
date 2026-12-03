import React, { useState, useRef } from "react";
import { ISuggestFieldMobileProps } from "./types";
import { ISuggestFieldOption } from "../types";
import { EComponentSize } from "../../../enums";
import { SuggestFieldMobileDropdown } from "./SuggestFieldMobileDropdown";
import { TextFieldBase } from "../../TextField/TextFieldBase";
import { DataTestId } from "../../../consts/DataTestId";
import { FormFieldInput, FormFieldClear } from "../../FormField";
import { LoaderSmall, ELoaderSmallTheme } from "../../Loader";
import { useDropdownOpenCallbacks } from "../../Dropdown/useDropdownOpenCallbacks";
import { isKey } from "../../../utils/keyboard";

/**
 * Мобильный SuggestField.
 * Отображает поле ввода (target). По тапу или ArrowDown / ArrowUp на поле ввода
 * отображает мобильный Dropdown; фокус поля его не открывает.
 */
export const SuggestFieldMobile = <T extends ISuggestFieldOption = ISuggestFieldOption>({
    value,
    options,
    size = EComponentSize.LG,
    placeholder,
    "data-test-id": dataTestId,
    postfix,
    tooltipHint,
    loading,
    tooltipOpen,
    dropdownListLoading,
    clearInputOnFocus,
    onFilter,
    onSelect,
    onClear,
    onScrollEnd,
    renderInput,
    inputProps,
    active,
    // Из настроек выпадающего списка мобильному варианту нужны только pullerProps и колбэки открытия,
    // остальное в restProps ушло бы в DOM.
    dropdownProps: { pullerProps, onOpen: onDropdownOpen, onClose: onDropdownClose } = {},
    ...restProps
}: ISuggestFieldMobileProps<T>) => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const ref = useRef<HTMLInputElement>(null);
    const Input = renderInput ?? FormFieldInput;

    // Стабильность не нужна: useDropdownOpenCallbacks вызывает колбэки только на смену opened.
    const handleDropdownClose = () => {
        // Обратный скролл к инпуту т.к. при открытии дропдауна в iOS страница скроллится вверх.
        ref.current?.scrollIntoView({ block: "center" });
        onDropdownClose?.();
    };

    useDropdownOpenCallbacks(dropdownOpen, onDropdownOpen, handleDropdownClose);

    // Обработчики ниже без useCallback: Input и FormFieldClear не мемоизированы и перерисовываются вместе с полем.

    // Шторка открывается тапом, а не фокусом: модальное окно по фокусу нарушает WCAG 3.2.1.
    // Тап фокусирует поле, поэтому ловушка шторки при закрытии сама возвращает фокус в него.
    const handleInputClick: React.MouseEventHandler<HTMLInputElement> = (event) => {
        setDropdownOpen(true);
        inputProps.onClick?.(event);
    };

    // Клавиатурный аналог handleInputClick. preventDefault — чтобы стрелки не прокручивали страницу.
    const handleInputKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
        if (isKey(event.key, "ARROW_DOWN") || isKey(event.key, "ARROW_UP")) {
            event.preventDefault();
            setDropdownOpen(true);
        }

        inputProps.onKeyDown?.(event);
    };

    const handleClear: React.MouseEventHandler<HTMLButtonElement> = (event) => {
        if (value !== undefined) {
            onSelect(undefined);

            // Поле-триггер показывает label значения, поэтому «поле не пустое» здесь равно «label не пустой».
            if (value.label.length !== 0) {
                onFilter("");
            }
        }

        onClear?.(event);
    };

    return (
        <TextFieldBase
            data-test-id={dataTestId}
            size={size}
            postfix={
                <React.Fragment>
                    {onClear !== undefined && <FormFieldClear onClick={handleClear} />}
                    {loading && <LoaderSmall theme={ELoaderSmallTheme.BRAND} size={size} />}
                    {postfix}
                </React.Fragment>
            }
            {...restProps}
            // Поле активно, пока открыта шторка, как SelectExtendedField.Target: фокус в это время в шторке.
            // Иначе после открытия со стрелок лейбл опускался бы, когда ловушка уводит фокус из поля.
            active={active || dropdownOpen}
            ref={ref}
        >
            <Input
                value={value?.label ?? ""}
                placeholder={placeholder}
                role="combobox"
                aria-haspopup="dialog"
                aria-expanded={dropdownOpen}
                data-test-id={dataTestId && `${dataTestId}${DataTestId.Suggest.input}`}
                {...inputProps}
                readOnly={true}
                onClick={handleInputClick}
                onKeyDown={handleInputKeyDown}
            />
            <SuggestFieldMobileDropdown
                {...pullerProps}
                value={value}
                options={options}
                placeholder={placeholder}
                tooltipHint={tooltipHint}
                opened={dropdownOpen}
                loading={loading}
                tooltipOpen={tooltipOpen}
                dropdownListLoading={dropdownListLoading}
                clearInputOnFocus={clearInputOnFocus}
                setOpened={setDropdownOpen}
                onFilter={onFilter}
                onSelect={onSelect}
                onScrollEnd={onScrollEnd}
            />
        </TextFieldBase>
    );
};
