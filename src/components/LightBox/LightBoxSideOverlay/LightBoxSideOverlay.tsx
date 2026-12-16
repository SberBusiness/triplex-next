import React, { useImperativeHandle, useRef, useState } from "react";
import clsx from "clsx";
import { FocusTrapExtended, IFocusTrapExtendedProps } from "../../FocusTrapExtended";
import { IOverlayBaseProps } from "../../Overlay/OverlayBase";
import { OverlayMask } from "../../Overlay/OverlayMask";
import { ILoaderScreenMiddleProps } from "../../LoaderScreen/LoaderScreen";
import { LightBoxSideOverlayLoader } from "./LightBoxSideOverlayLoader";
import { FocusTrapUtils } from "../../../utils/focus/FocusTrapUtils";
import { LightBoxSideOverlayCloseMobile } from "./LightBoxSideOverlayCloseMobile";
import { LightBoxSideOverlayCloseDesktop } from "./LightBoxSideOverlayCloseDesktop";
import { ELightBoxSize } from "../enums";
import styles from "./styles/LightBoxSideOverlay.module.less";

/** Свойства компонента LightBoxSideOverlay. */
export interface ILightBoxSideOverlayProps
    extends React.HTMLAttributes<HTMLDivElement>, Pick<IOverlayBaseProps, "opened" | "onClose" | "onOpen"> {
    /** Свойства компонента FocusTrapExtended. */
    focusTrapProps?: IFocusTrapExtendedProps;
    /** Состояние загрузки. */
    isLoading?: boolean;
    /** Свойства компонента LoaderScreen. */
    loaderScreenProps?: ILoaderScreenMiddleProps;
    /** Открыт другой SideOverlay поверх текущего. */
    isTopLevelSideOverlayOpened?: boolean;
    /** Открыт TopOverlay в текущем SideOverlay. */
    isTopOverlayOpened?: boolean;
    /** Размер компонента. */
    size?: ELightBoxSize;
}

/** Соответствие размера имени CSS-класса. */
const SIZE_TO_CLASS_NAME_MAP: Record<ELightBoxSize, string> = {
    [ELightBoxSize.SM]: styles.sm,
    [ELightBoxSize.MD]: styles.md,
    [ELightBoxSize.LG]: styles.lg,
    [ELightBoxSize.XL]: styles.xl,
};

const LightBoxSideOverlayBase = React.forwardRef<HTMLDivElement, ILightBoxSideOverlayProps>(
    (
        {
            children,
            className,
            focusTrapProps,
            isLoading,
            loaderScreenProps,
            isTopLevelSideOverlayOpened,
            isTopOverlayOpened,
            onClose,
            onOpen,
            opened,
            size = ELightBoxSize.MD,
            ...htmlDivAttributes
        },
        ref,
    ) => {
        // Флаг, в текущий момент оверлей закрывается.
        const [closing, setClosing] = useState(false);
        // Флаг, в текущий момент оверлей открывается.
        const [opening, setOpening] = useState(false);
        // Предыдущее состояние открыт/закрыт.
        const [prevOpened, setPrevOpened] = useState(opened);
        const wrapperRef = useRef<HTMLDivElement>(null);
        const contentRef = useRef<HTMLDivElement>(null);

        // FocusTrap записывает узел до layout-хуков, но теряет возвращённую callback-ref функцию очистки.
        useImperativeHandle(ref, () => wrapperRef.current!, []);

        // Флаги обновляются в рендере, а не в эффекте: иначе на один рендер при открытии активируется ловушка фокуса,
        // а при закрытии скрывается обёртка. Противоположный флаг сбрасывается: opened может смениться посреди другой
        // анимации.
        if (prevOpened !== opened) {
            setPrevOpened(opened);
            setClosing(!opened);
            setOpening(opened);
        }

        const handleTransitionEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
            const { target, currentTarget } = event;

            if (target === currentTarget) {
                if (closing) {
                    setClosing(false);
                    onClose?.();
                } else if (opening) {
                    setOpening(false);
                    onOpen?.();
                }
            }
        };

        const classNameOverlayWrapper = clsx(
            className,
            styles.lightBoxSideOverlayWrapper,
            SIZE_TO_CLASS_NAME_MAP[size],
            {
                [styles.closing]: closing,
                [styles.opened]: opened,
                [styles.overflowXHidden]: Boolean(isTopLevelSideOverlayOpened) || Boolean(isLoading),
                [styles.overflowYHidden]:
                    Boolean(isTopLevelSideOverlayOpened) || Boolean(isLoading) || Boolean(isTopOverlayOpened),
            },
        );

        return (
            <FocusTrapExtended
                active={opened && !opening && !closing}
                {...focusTrapProps}
                focusTrapOptions={{
                    initialFocus: () => FocusTrapUtils.getFirstInteractionElementByDataAttr(contentRef.current),
                    preventScroll: true,
                    ...focusTrapProps?.focusTrapOptions,
                }}
            >
                <div
                    className={classNameOverlayWrapper}
                    role="dialog"
                    aria-modal="true"
                    {...htmlDivAttributes}
                    ref={wrapperRef}
                >
                    <div
                        className={clsx(styles.lightBoxSideOverlay, {
                            [styles.closing]: closing,
                            [styles.opening]: opening,
                        })}
                    >
                        <OverlayMask opened={opened} className={styles.lightBoxSideOverlayMask} />
                        <div
                            className={clsx(styles.lightBoxSideOverlayContent, {
                                [styles.closing]: closing,
                                [styles.opening]: opening,
                                [styles.opened]: opened,
                            })}
                            onTransitionEnd={handleTransitionEnd}
                            ref={contentRef}
                        >
                            {children}

                            {isLoading && <LightBoxSideOverlayLoader loaderScreenProps={loaderScreenProps} />}
                        </div>
                    </div>
                </div>
            </FocusTrapExtended>
        );
    },
);

LightBoxSideOverlayBase.displayName = "LightBoxSideOverlay";

/** Боковая панель LightBox, выезжающая с правой стороны. */
export const LightBoxSideOverlay = Object.assign(LightBoxSideOverlayBase, {
    CloseDesktop: LightBoxSideOverlayCloseDesktop,
    CloseMobile: LightBoxSideOverlayCloseMobile,
});
