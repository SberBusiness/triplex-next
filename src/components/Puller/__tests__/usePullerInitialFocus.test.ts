import React from "react";
import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { IFocusTrapExtendedProps } from "../../FocusTrapExtended";
import { usePullerInitialFocus } from "../usePullerInitialFocus";

const callInitialFocus = (props: IFocusTrapExtendedProps) => (props.focusTrapOptions?.initialFocus as () => unknown)();

describe("usePullerInitialFocus", () => {
    const element = document.createElement("input");
    const ref: React.RefObject<HTMLInputElement> = { current: element };

    it("sets initialFocus to the element from the ref", () => {
        const { result } = renderHook(() => usePullerInitialFocus(ref));

        expect(callInitialFocus(result.current)).toBe(element);
    });

    it("returns undefined from initialFocus when the ref is empty", () => {
        const emptyRef: React.RefObject<HTMLInputElement> = { current: null };
        const { result } = renderHook(() => usePullerInitialFocus(emptyRef));

        expect(callInitialFocus(result.current)).toBeUndefined();
    });

    it("keeps consumer props and options, and consumer initialFocus takes precedence", () => {
        const focusTrapProps: IFocusTrapExtendedProps = {
            active: false,
            focusTrapOptions: { initialFocus: false, preventScroll: false },
        };
        const { result } = renderHook(() => usePullerInitialFocus(ref, focusTrapProps));

        expect(result.current.active).toBe(false);
        expect(result.current.focusTrapOptions).toEqual({ initialFocus: false, preventScroll: false });
    });
});
