import React, { useImperativeHandle, useRef } from "react";
import { useMergedElementRef } from "../../helpers/useMergedElementRef";

interface IFocusTrapContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    elementRef: React.ForwardedRef<HTMLDivElement>;
}

/** Передаёт внешний ref прямо в DOM, так как focus-trap-react теряет очистку callback-ref. */
export const FocusTrapContainer = React.forwardRef<HTMLDivElement, IFocusTrapContainerProps>(
    ({ elementRef, ...props }, trapRef) => {
        const nodeRef = useRef<HTMLDivElement>(null);
        const setRef = useMergedElementRef(nodeRef, elementRef);

        // DOM-узел уже подключён, а родительский FocusTrap ещё не активировал ловушку.
        useImperativeHandle(trapRef, () => nodeRef.current!, []);

        return <div {...props} ref={setRef} />;
    },
);

FocusTrapContainer.displayName = "FocusTrapContainer";
