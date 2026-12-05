import React, { useMemo, useRef, useState } from "react";
import clsx from "clsx";
import {
    Button,
    Checkbox,
    CheckboxYGroup,
    EButtonTheme,
    EComponentSize,
    FormField,
    FormFieldClear,
    FormFieldInput,
    FormFieldLabel,
    FormFieldPostfix,
    MultiselectField,
    PullerBody,
    PullerClose,
    PullerFooter,
    PullerHeader,
    PullerInput,
    Text,
    ETextSize,
    Tag,
    TagGroup,
} from "@sberbusiness/triplex-next";
import "../MultiselectField.less";

interface IOption {
    id: string;
    label: string;
}

/** Набор размеров для демонстрации вариативности компонента. */
const SIZES = [EComponentSize.SM, EComponentSize.MD, EComponentSize.LG];

export const SizesExample = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "320px" }}>
        {SIZES.map((size) => (
            <div key={size}>
                <div style={{ marginBottom: "8px", fontSize: "16px", fontWeight: 700 }}>{size.toUpperCase()}</div>
                <SizeItem size={size} />
            </div>
        ))}
    </div>
);

/** Плоский список опций с уникальным префиксом id для каждого размера. */
const createOptions = (prefix: string): IOption[] => [
    { id: `${prefix}-option-1`, label: "Значение 1" },
    { id: `${prefix}-option-2`, label: "Значение 2" },
    { id: `${prefix}-option-3`, label: "Значение 3" },
];

/** Нормализация размера кнопок для footer в зависимости от размера поля. */
const getButtonSize = (size: EComponentSize) => (size === EComponentSize.LG ? EComponentSize.MD : EComponentSize.SM);

interface ISizeItemProps {
    size: EComponentSize;
}

const SizeItem = ({ size }: ISizeItemProps) => {
    /** Ref на target для привязки dropdown. */
    const targetRef = useRef<HTMLDivElement>(null);
    /** Опции для текущего размера. */
    const options = useMemo(() => createOptions(size), [size]);
    /** Id выбранных чекбоксов. */
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    /** Значение фильтра в input dropdown. */
    const [filter, setFilter] = useState("");
    /** Set для быстрых проверок выбранности по id. */
    const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);
    const visibleOptions = useMemo(() => {
        const lower = filter.trim().toLowerCase();
        if (!lower.length) {
            return options;
        }

        return options.filter((opt) => opt.label.toLowerCase().includes(lower));
    }, [filter, options]);

    const selectedOptions = useMemo(() => options.filter((opt) => selectedSet.has(opt.id)), [options, selectedSet]);

    const handleToggle = (option: IOption, checked: boolean) => {
        setSelectedIds((prev) => {
            if (checked) {
                if (prev.includes(option.id)) {
                    return prev;
                }

                return [...prev, option.id];
            }

            return prev.filter((id) => id !== option.id);
        });
    };

    const handleClearAll = () => {
        setSelectedIds([]);
        setFilter("");
    };

    const renderCheckboxList = () => (
        <CheckboxYGroup aria-label="Options">
            {visibleOptions.map((opt) => (
                <Checkbox
                    key={opt.id}
                    id={opt.id}
                    size={size === EComponentSize.LG ? EComponentSize.MD : size}
                    checked={selectedSet.has(opt.id)}
                    onChange={(event) => handleToggle(opt, event.target.checked)}
                >
                    {opt.label}
                </Checkbox>
            ))}
        </CheckboxYGroup>
    );

    /** Список опций или сообщение о пустом результате фильтра — общий для шторки и десктопного блока. */
    const renderOptions = (notFoundClassName: string) =>
        visibleOptions.length ? (
            renderCheckboxList()
        ) : (
            <div className={notFoundClassName}>
                <Text size={ETextSize.B3}>Nothing was found.</Text>
            </div>
        );

    /** Кнопки футера — общие для шторки и десктопного блока. */
    const renderFooterButtons = (buttonSize: EComponentSize, setOpened: (opened: boolean) => void) => (
        <>
            <Button theme={EButtonTheme.SECONDARY} size={buttonSize} onClick={() => setOpened(false)}>
                Button text
            </Button>
            <Button theme={EButtonTheme.LINK} size={buttonSize} onClick={handleClearAll}>
                Button link text
            </Button>
        </>
    );

    /** Рендер тегов выбранных значений в target. */
    const renderTags = () => {
        const handleTagFocus = (event: React.FocusEvent<HTMLSpanElement>) => event.stopPropagation();
        const handleTagBlur = (event: React.FocusEvent<HTMLSpanElement>) => event.stopPropagation();
        const handleTagClick = (event: React.MouseEvent<HTMLSpanElement>) => event.stopPropagation();

        if (!selectedOptions.length) return null;

        return (
            <TagGroup size={EComponentSize.SM}>
                {selectedOptions.map((opt) => (
                    <Tag
                        key={opt.id}
                        id={`tag-${opt.id}`}
                        size={EComponentSize.SM}
                        onFocus={handleTagFocus}
                        onBlur={handleTagBlur}
                        onClick={handleTagClick}
                        onRemove={() => handleToggle(opt, false)}
                    >
                        {opt.label}
                    </Tag>
                ))}
            </TagGroup>
        );
    };

    return (
        <MultiselectField
            size={size}
            renderTarget={(props) => (
                <MultiselectField.Target
                    {...props}
                    ref={targetRef}
                    size={size}
                    fieldLabel="Label"
                    placeholder="Select to proceed"
                    label={renderTags()}
                />
            )}
        >
            {({ opened, setOpened, targetRef: dropdownTargetRef, dropdownRef }) => (
                <MultiselectField.Dropdown
                    opened={opened}
                    setOpened={setOpened}
                    targetRef={dropdownTargetRef}
                    ref={dropdownRef}
                    focusTrapProps={{ focusTrapOptions: { initialFocus: false } }}
                    pullerProps={{
                        children: (
                            <>
                                <PullerHeader
                                    controlButtons={<PullerClose aria-label="Close" onClick={() => setOpened(false)} />}
                                >
                                    <PullerInput
                                        autoFocus={true}
                                        placeholder="Type to proceed"
                                        value={filter}
                                        onChange={(event) => setFilter(event.target.value)}
                                    />
                                </PullerHeader>
                                <PullerBody>{renderOptions("not-found")}</PullerBody>
                                <PullerFooter>{renderFooterButtons(EComponentSize.MD, setOpened)}</PullerFooter>
                            </>
                        ),
                    }}
                >
                    <MultiselectField.Dropdown.Header>
                        <FormField size={getButtonSize(size)}>
                            <FormFieldLabel>Type to proceed</FormFieldLabel>
                            <FormFieldInput value={filter} onChange={(event) => setFilter(event.target.value)} />
                            <FormFieldPostfix>
                                <FormFieldClear onClick={() => setFilter("")} />
                            </FormFieldPostfix>
                        </FormField>
                    </MultiselectField.Dropdown.Header>
                    <MultiselectField.Dropdown.Content>
                        {renderOptions(clsx("not-found", size))}
                    </MultiselectField.Dropdown.Content>
                    <MultiselectField.Dropdown.Footer>
                        {renderFooterButtons(getButtonSize(size), setOpened)}
                    </MultiselectField.Dropdown.Footer>
                </MultiselectField.Dropdown>
            )}
        </MultiselectField>
    );
};
