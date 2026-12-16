import React, { createRef, version } from "react";
import { render } from "@testing-library/react";
import { useMergedElementRef } from "../useMergedElementRef";

describe("useMergedElementRef", () => {
    it("keeps the node attached across renders and detaches the old ref when replaced", () => {
        const localRef = createRef<HTMLDivElement>();
        const cleanup = vi.fn();
        const callback = vi.fn((node: HTMLDivElement | null) => (node ? cleanup : undefined));

        function Probe({ forwarded }: { forwarded: React.RefCallback<HTMLDivElement> }) {
            const merged = useMergedElementRef(localRef, forwarded);
            return <div ref={merged} />;
        }

        const { container, rerender, unmount } = render(<Probe forwarded={callback} />);
        const element = container.firstElementChild;
        rerender(<Probe forwarded={callback} />);
        expect(localRef.current).toBe(element);
        expect(callback).toHaveBeenCalledExactlyOnceWith(element);
        expect(cleanup).not.toHaveBeenCalled();

        const nextCallback = vi.fn();
        rerender(<Probe forwarded={nextCallback} />);
        if (version.startsWith("19.")) {
            expect(callback).toHaveBeenCalledTimes(1);
            expect(cleanup).toHaveBeenCalledTimes(1);
        } else {
            expect(callback.mock.calls).toEqual([[element], [null]]);
            expect(cleanup).not.toHaveBeenCalled();
        }
        expect(nextCallback).toHaveBeenCalledExactlyOnceWith(element);
        expect(localRef.current).toBe(element);

        unmount();
        expect(localRef.current).toBeNull();
        expect(nextCallback.mock.calls).toEqual([[element], [null]]);
    });
});
