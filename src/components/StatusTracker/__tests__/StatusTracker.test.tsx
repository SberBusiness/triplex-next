import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { StatusTracker } from "@sberbusiness/triplex-next/components/StatusTracker";
import { StatusTrackerMedia } from "@sberbusiness/triplex-next/components/StatusTracker/components/StatusTrackerMedia";
import { StatusTrackerHeader } from "@sberbusiness/triplex-next/components/StatusTracker/components/StatusTrackerHeader";
import { StatusTrackerBody } from "@sberbusiness/triplex-next/components/StatusTracker/components/StatusTrackerBody";
import { StatusTrackerFooter } from "@sberbusiness/triplex-next/components/StatusTracker/components/StatusTrackerFooter";
import { StatusTrackerButton } from "@sberbusiness/triplex-next/components/StatusTracker/components/StatusTrackerButton";
import { StatusTrackerAlert } from "@sberbusiness/triplex-next/components/StatusTracker/components/StatusTrackerAlert";
import { StatusTrackerStatus } from "@sberbusiness/triplex-next/components/StatusTracker/components/StatusTrackerStatus";
import { StatusTrackerStatusGroup } from "@sberbusiness/triplex-next/components/StatusTracker/components/StatusTrackerStatusGroup";
import { StatusTrackerDescription } from "@sberbusiness/triplex-next/components/StatusTracker/components/StatusTrackerDescription";
import { StatusTrackerTitle } from "@sberbusiness/triplex-next/components/StatusTracker/components/StatusTrackerTitle";
import { StatusTrackerSum } from "@sberbusiness/triplex-next/components/StatusTracker/components/StatusTrackerSum";
import {
    EStatusTrackerType,
    EStatusTrackerVerticalAlign,
} from "@sberbusiness/triplex-next/components/StatusTracker/enums";
import { EMarkerStatus } from "@sberbusiness/triplex-next/components/Marker/enums";
import { EComponentSize } from "@sberbusiness/triplex-next/enums/EComponentSize";
import { EStatusType } from "@sberbusiness/triplex-next/enums/EStatusType";
import { EAlertType } from "@sberbusiness/triplex-next/components/Alert/EAlertType";
import { EButtonTheme } from "@sberbusiness/triplex-next/components/Button/enums";
import { IButtonGeneralProps } from "@sberbusiness/triplex-next/components/Button/Button";
import { DesignTokensCore } from "../../DesignTokens";
import { ETriplexNextTheme, IThemeProviderProps, ThemeProvider, ThemeProviderContext } from "../../ThemeProvider";

const getStatusTracker = () => screen.getByTestId("status-tracker");

const renderThemedTrackers = (tokens: IThemeProviderProps["tokens"], theme?: ETriplexNextTheme) => {
    const scopeRef = React.createRef<HTMLDivElement>();

    render(
        <ThemeProvider scopeRef={scopeRef} theme={theme} tokens={tokens}>
            <div ref={scopeRef}>
                {Object.values(EStatusTrackerType).map((type) => (
                    <StatusTracker key={type} type={type} data-testid={type} />
                ))}
            </div>
        </ThemeProvider>,
    );

    return scopeRef;
};

const expectSpotColor = (type: EStatusTrackerType, color: string) => {
    const colors = Array.from(screen.getByTestId(type).querySelectorAll<HTMLDivElement>(".smartSpot"), (spot) =>
        spot.style.getPropertyValue("--triplex-next-runtime-SmartSpot-Color"),
    );
    expect(colors).toEqual([color, color, color]);
};

describe("StatusTracker", () => {
    it("Preserves the public status values and their order", () => {
        expect(Object.values(EStatusTrackerType)).toEqual(["draft", "waiting", "warning", "rejected", "approved"]);
        expect(EStatusType).toBe(EStatusTrackerType);
    });

    it("Should render with default props", () => {
        render(
            <StatusTracker type={EStatusTrackerType.WAITING} data-testid="status-tracker">
                <StatusTracker.Media>Media</StatusTracker.Media>
            </StatusTracker>,
        );
        const tracker = getStatusTracker();
        expect(tracker).toBeInTheDocument();
        expect(tracker).toHaveClass("statusTrackerWrapper");
    });

    it("Should apply type classes correctly", () => {
        const { rerender } = render(
            <StatusTracker type={EStatusTrackerType.DRAFT} data-testid="status-tracker">
                Content
            </StatusTracker>,
        );
        let tracker = getStatusTracker();
        let background = tracker.querySelector('[class*="statusTrackerBackground"]');
        expect(background).toHaveClass("draft");

        rerender(
            <StatusTracker type={EStatusTrackerType.WAITING} data-testid="status-tracker">
                Content
            </StatusTracker>,
        );
        tracker = getStatusTracker();
        background = tracker.querySelector('[class*="statusTrackerBackground"]');
        expect(background).toHaveClass("waiting");

        rerender(
            <StatusTracker type={EStatusTrackerType.REJECTED} data-testid="status-tracker">
                Content
            </StatusTracker>,
        );
        tracker = getStatusTracker();
        background = tracker.querySelector('[class*="statusTrackerBackground"]');
        expect(background).toHaveClass("rejected");

        rerender(
            <StatusTracker type={EStatusTrackerType.WARNING} data-testid="status-tracker">
                Content
            </StatusTracker>,
        );
        tracker = getStatusTracker();
        background = tracker.querySelector('[class*="statusTrackerBackground"]');
        expect(background).toHaveClass("warning");

        rerender(
            <StatusTracker type={EStatusTrackerType.APPROVED} data-testid="status-tracker">
                Content
            </StatusTracker>,
        );
        tracker = getStatusTracker();
        background = tracker.querySelector('[class*="statusTrackerBackground"]');
        expect(background).toHaveClass("approved");
    });

    it("Should render three decorative spots and restart them when the type changes", () => {
        const { rerender } = render(<StatusTracker type={EStatusTrackerType.WAITING} data-testid="status-tracker" />);
        const background = getStatusTracker().querySelector(".statusTrackerBackground");

        expect(background).toHaveAttribute("aria-hidden", "true");
        expect(background?.querySelectorAll(".smartSpot")).toHaveLength(3);

        rerender(<StatusTracker type={EStatusTrackerType.WARNING} data-testid="status-tracker" />);

        expect(background).not.toBeInTheDocument();
        const updatedBackground = getStatusTracker().querySelector(".statusTrackerBackground");
        expect(updatedBackground).toHaveClass("warning");
        expect(updatedBackground?.querySelectorAll(".smartSpot")).toHaveLength(3);
    });

    it.each([
        { theme: ETriplexNextTheme.LIGHT, neutral: "gray", warning: "yellow", success: "blue", error: "red" },
        { theme: ETriplexNextTheme.DARK, neutral: "silver", warning: "gold", success: "navy", error: "maroon" },
    ])("Should use custom palette colors in the $theme theme", ({ theme, neutral, warning, success, error }) => {
        renderThemedTrackers(
            {
                ColorSystem: { 70: { value: "gray" } },
                ColorNeutralAlpha: { 60: { value: "silver" } },
                ColorWarning: { 40: { value: "gold" }, 50: { value: "orange" }, 60: { value: "yellow" } },
                ColorError: { 30: { value: "maroon" }, 70: { value: "red" } },
                ColorSuccess: { 50: { value: "navy" }, 60: { value: "blue" } },
            },
            theme,
        );

        expectSpotColor(EStatusTrackerType.DRAFT, neutral);
        expectSpotColor(EStatusTrackerType.WAITING, neutral);
        expectSpotColor(EStatusTrackerType.WARNING, warning);
        expectSpotColor(EStatusTrackerType.APPROVED, success);
        expectSpotColor(
            EStatusTrackerType.REJECTED,
            `radial-gradient(orange, color-mix(in srgb, ${error} 80%, transparent))`,
        );
    });

    it("Should prefer component color overrides over the palette", () => {
        renderThemedTrackers({
            StatusTracker: {
                Background: { value: "white" },
                Draft_Color: { value: "gray" },
                Waiting_Color: { value: "silver" },
                Warning_Color: { value: "gold" },
                Rejected_Color: { value: "purple" },
                Approved_Color: { value: "red" },
            },
            ColorSuccess: { 60: { value: "blue" } },
            ColorWarning: { 60: { value: "yellow" } },
            ColorError: { 70: { value: "pink" } },
        });

        expectSpotColor(EStatusTrackerType.DRAFT, "gray");
        expectSpotColor(EStatusTrackerType.WAITING, "silver");
        expectSpotColor(EStatusTrackerType.WARNING, "gold");
        expectSpotColor(EStatusTrackerType.APPROVED, "red");
        expectSpotColor(EStatusTrackerType.REJECTED, "purple");
    });

    it.each([
        [ETriplexNextTheme.LIGHT, "Background"],
        [ETriplexNextTheme.DARK, "Background"],
        [ETriplexNextTheme.DARK, "Approved_Background"],
    ] as const)("Should resolve a background reference in the %s theme (%s)", (theme, token) => {
        const scopeRef = renderThemedTrackers({ StatusTracker: { [token]: { ref: "ColorBrand.50" } } }, theme);
        const version = (process.env.npm_package_version || "0.0.0").replace(/\./g, "-");
        const property = `--triplex-next-StatusTracker-${token}-${version}`;
        const scope = scopeRef.current;

        expect(scope && getComputedStyle(scope).getPropertyValue(property)).toBe("#21A19A");
    });

    it("Should use a Rejected_Color reference for the whole spot", () => {
        renderThemedTrackers({
            StatusTracker: { Rejected_Color: { ref: "ColorWarning.50" } },
            ColorWarning: { 50: { value: "orange" } },
        });

        expectSpotColor(EStatusTrackerType.REJECTED, "orange");
    });

    it("Should use the theme fallback for a missing token in a directly provided context", () => {
        const tokens = {
            ...DesignTokensCore,
            ColorWarning: { ...DesignTokensCore.ColorWarning, 40: { value: "gold" } },
            SmartSpot: { Background: { value: "gray" } },
            StatusTracker: { Approved_Color: { value: "red" }, Rejected_Color: { value: "purple" } },
        };

        render(
            <ThemeProviderContext.Provider value={{ theme: ETriplexNextTheme.DARK, scopeClassName: "", tokens }}>
                <StatusTracker type={EStatusTrackerType.WARNING} data-testid={EStatusTrackerType.WARNING} />
                <StatusTracker type={EStatusTrackerType.APPROVED} data-testid={EStatusTrackerType.APPROVED} />
                <StatusTracker type={EStatusTrackerType.REJECTED} data-testid={EStatusTrackerType.REJECTED} />
            </ThemeProviderContext.Provider>,
        );

        expectSpotColor(EStatusTrackerType.WARNING, "gold");
        expectSpotColor(EStatusTrackerType.APPROVED, "red");
        expectSpotColor(EStatusTrackerType.REJECTED, "purple");
    });

    it("Should apply verticalAlign classes correctly", () => {
        const { rerender } = render(
            <StatusTracker
                type={EStatusTrackerType.WAITING}
                verticalAlign={EStatusTrackerVerticalAlign.TOP}
                data-testid="status-tracker"
            >
                Content
            </StatusTracker>,
        );
        const tracker = getStatusTracker();
        const content = tracker.querySelector(
            '[class*="statusTracker"]:not([class*="Wrapper"]):not([class*="Background"]):not([class*="Color"])',
        );
        expect(content).not.toHaveClass("verticalAlignMiddle");
        expect(content).not.toHaveClass("verticalAlignBottom");

        rerender(
            <StatusTracker
                type={EStatusTrackerType.WAITING}
                verticalAlign={EStatusTrackerVerticalAlign.MIDDLE}
                data-testid="status-tracker"
            >
                Content
            </StatusTracker>,
        );
        expect(content).toHaveClass("verticalAlignMiddle");

        rerender(
            <StatusTracker
                type={EStatusTrackerType.WAITING}
                verticalAlign={EStatusTrackerVerticalAlign.BOTTOM}
                data-testid="status-tracker"
            >
                Content
            </StatusTracker>,
        );
        expect(content).toHaveClass("verticalAlignBottom");
    });

    it("Should merge custom className and pass through attributes", () => {
        render(
            <StatusTracker
                type={EStatusTrackerType.WAITING}
                className="custom-class"
                id="tracker-id"
                data-testid="status-tracker"
            >
                Content
            </StatusTracker>,
        );
        const tracker = getStatusTracker();
        expect(tracker).toHaveClass("custom-class");
        expect(tracker).toHaveAttribute("id", "tracker-id");
    });

    it("Should forward ref correctly", () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <StatusTracker type={EStatusTrackerType.WAITING} ref={ref} data-testid="status-tracker">
                Content
            </StatusTracker>,
        );
        expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it("Should use vertical align TOP by default", () => {
        render(
            <StatusTracker type={EStatusTrackerType.WAITING} data-testid="status-tracker">
                Content
            </StatusTracker>,
        );
        // Контент — последний ребёнок обёртки, после декоративного фона.
        const content = getStatusTracker().lastElementChild;
        expect(content).not.toHaveClass("verticalAlignMiddle");
        expect(content).not.toHaveClass("verticalAlignBottom");
    });

    it("Should render composition: Media, Header, Body, Footer", () => {
        render(
            <StatusTracker type={EStatusTrackerType.WAITING} data-testid="status-tracker">
                <StatusTracker.Media>
                    <div data-testid="media">Media</div>
                </StatusTracker.Media>
                <StatusTracker.Header>
                    <div data-testid="header">Header</div>
                </StatusTracker.Header>
                <StatusTracker.Body>
                    <div data-testid="body">Body</div>
                </StatusTracker.Body>
                <StatusTracker.Footer>
                    <div data-testid="footer">Footer</div>
                </StatusTracker.Footer>
            </StatusTracker>,
        );
        expect(screen.getByTestId("media")).toBeInTheDocument();
        expect(screen.getByTestId("header")).toBeInTheDocument();
        expect(screen.getByTestId("body")).toBeInTheDocument();
        expect(screen.getByTestId("footer")).toBeInTheDocument();
    });
});

describe("StatusTrackerMedia", () => {
    it("Should render correctly", () => {
        render(
            <StatusTrackerMedia data-testid="media">
                <div>Icon</div>
            </StatusTrackerMedia>,
        );
        const media = screen.getByTestId("media");
        expect(media).toBeInTheDocument();
        expect(media).toHaveClass("statusTrackerChild");
    });

    it("Should merge custom className and pass through attributes", () => {
        render(
            <StatusTrackerMedia className="custom-class" id="media-id" data-testid="media">
                Icon
            </StatusTrackerMedia>,
        );
        const media = screen.getByTestId("media");
        expect(media).toHaveClass("custom-class");
        expect(media).toHaveAttribute("id", "media-id");
    });

    it("Should forward ref correctly", () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <StatusTrackerMedia ref={ref} data-testid="media">
                Icon
            </StatusTrackerMedia>,
        );
        expect(ref.current).toBeInstanceOf(HTMLDivElement);
        expect(ref.current).toBe(screen.getByTestId("media"));
    });
});

describe("StatusTrackerHeader", () => {
    it("Should render correctly", () => {
        render(
            <StatusTrackerHeader data-testid="header">
                <div>Header Content</div>
            </StatusTrackerHeader>,
        );
        const header = screen.getByTestId("header");
        expect(header).toBeInTheDocument();
        expect(header).toHaveClass("statusTrackerChild");
    });

    it("Should merge custom className and pass through attributes", () => {
        render(
            <StatusTrackerHeader className="custom-class" id="header-id" data-testid="header">
                Header
            </StatusTrackerHeader>,
        );
        const header = screen.getByTestId("header");
        expect(header).toHaveClass("custom-class");
        expect(header).toHaveAttribute("id", "header-id");
    });

    it("Should forward ref correctly", () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <StatusTrackerHeader ref={ref} data-testid="header">
                Header
            </StatusTrackerHeader>,
        );
        expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it("Should render composition: Title, Sum, Description", () => {
        render(
            <StatusTrackerHeader>
                <StatusTrackerHeader.Title data-testid="title">Title</StatusTrackerHeader.Title>
                <StatusTrackerHeader.Sum amountProps={{ value: "1000", currency: "₽" }} data-testid="sum" />
                <StatusTrackerHeader.Description data-testid="description">Description</StatusTrackerHeader.Description>
            </StatusTrackerHeader>,
        );
        expect(screen.getByTestId("title")).toBeInTheDocument();
        expect(screen.getAllByTestId("sum")[0]).toBeInTheDocument();
        expect(screen.getByTestId("description")).toBeInTheDocument();
    });
});

describe("StatusTrackerTitle", () => {
    it("Should render correctly", () => {
        render(<StatusTrackerTitle data-testid="title">Test Title</StatusTrackerTitle>);
        const title = screen.getByTestId("title");
        expect(title).toBeInTheDocument();
        expect(title).toHaveClass("statusTrackerTitle");
        expect(title).toHaveTextContent("Test Title");
    });

    it("Should merge custom className and pass through attributes", () => {
        render(
            <StatusTrackerTitle className="custom-class" id="title-id" data-testid="title">
                Title
            </StatusTrackerTitle>,
        );
        const title = screen.getByTestId("title");
        expect(title).toHaveClass("custom-class");
        expect(title).toHaveAttribute("id", "title-id");
    });

    it("Should forward ref to the h3 element", () => {
        const ref = React.createRef<HTMLHeadingElement>();
        render(
            <StatusTrackerTitle ref={ref} data-testid="title">
                Title
            </StatusTrackerTitle>,
        );
        expect(ref.current).toBeInstanceOf(HTMLHeadingElement);
        expect(ref.current?.tagName).toBe("H3");
    });
});

describe("StatusTrackerSum", () => {
    it("Should render correctly with amount", () => {
        render(<StatusTrackerSum amountProps={{ value: "1000", currency: "₽" }} data-testid="sum" />);
        const sums = screen.getAllByTestId("sum");
        const sum = sums[0]; // Get the outer Title element
        expect(sum).toBeInTheDocument();
        expect(sum).toHaveClass("statusTrackerSum");
    });

    it("Should merge custom className and pass through attributes", () => {
        render(
            <StatusTrackerSum
                amountProps={{ value: "1000", currency: "₽" }}
                className="custom-class"
                id="sum-id"
                data-testid="sum"
            />,
        );
        const sums = screen.getAllByTestId("sum");
        const sum = sums[0]; // Get the outer Title element
        expect(sum).toHaveClass("custom-class");
        expect(sum).toHaveAttribute("id", "sum-id");
    });

    it("Should forward ref to the h1 element", () => {
        const ref = React.createRef<HTMLHeadingElement>();
        render(<StatusTrackerSum ref={ref} amountProps={{ value: "1000", currency: "₽" }} />);
        expect(ref.current).toBeInstanceOf(HTMLHeadingElement);
        expect(ref.current?.tagName).toBe("H1");
    });
});

describe("StatusTrackerDescription", () => {
    it("Should render correctly", () => {
        render(<StatusTrackerDescription data-testid="description">Test Description</StatusTrackerDescription>);
        const description = screen.getByTestId("description");
        expect(description).toBeInTheDocument();
        expect(description).toHaveClass("statusTrackerDescription");
        expect(description).toHaveTextContent("Test Description");
    });

    it("Should merge custom className and pass through attributes", () => {
        render(
            <StatusTrackerDescription className="custom-class" id="desc-id" data-testid="description">
                Description
            </StatusTrackerDescription>,
        );
        const description = screen.getByTestId("description");
        expect(description).toHaveClass("custom-class");
        expect(description).toHaveAttribute("id", "desc-id");
    });

    it("Should forward ref to the span element", () => {
        const ref = React.createRef<HTMLSpanElement>();
        render(
            <StatusTrackerDescription ref={ref} data-testid="description">
                Description
            </StatusTrackerDescription>,
        );
        expect(ref.current).toBeInstanceOf(HTMLSpanElement);
        expect(ref.current).toBe(screen.getByTestId("description"));
    });
});

describe("StatusTrackerBody", () => {
    it("Should render correctly", () => {
        render(
            <StatusTrackerBody data-testid="body">
                <div>Body Content</div>
            </StatusTrackerBody>,
        );
        const body = screen.getByTestId("body");
        expect(body).toBeInTheDocument();
        expect(body).toHaveClass("statusTrackerChild");
    });

    it("Should merge custom className and pass through attributes", () => {
        render(
            <StatusTrackerBody className="custom-class" id="body-id" data-testid="body">
                Body
            </StatusTrackerBody>,
        );
        const body = screen.getByTestId("body");
        expect(body).toHaveClass("custom-class");
        expect(body).toHaveAttribute("id", "body-id");
    });

    it("Should forward ref correctly", () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <StatusTrackerBody ref={ref} data-testid="body">
                Body
            </StatusTrackerBody>,
        );
        expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it("Should render composition: Alert, Status", () => {
        render(
            <StatusTrackerBody>
                <StatusTrackerBody.Alert type={EAlertType.INFO} data-testid="alert">
                    Alert message
                </StatusTrackerBody.Alert>
                <StatusTrackerBody.Status status={EMarkerStatus.SUCCESS} data-testid="status">
                    Status
                </StatusTrackerBody.Status>
            </StatusTrackerBody>,
        );
        expect(screen.getByTestId("alert")).toBeInTheDocument();
        expect(screen.getByTestId("status")).toBeInTheDocument();
    });
});

describe("StatusTrackerAlert", () => {
    it("Should render correctly", () => {
        render(
            <StatusTrackerAlert type={EAlertType.INFO} data-testid="alert">
                Alert message
            </StatusTrackerAlert>,
        );
        const alert = screen.getByTestId("alert");
        expect(alert).toBeInTheDocument();
        expect(alert).toHaveClass("statusTrackerAlert");
        expect(alert).toHaveTextContent("Alert message");
    });

    it("Should merge custom className and pass through attributes", () => {
        render(
            <StatusTrackerAlert type={EAlertType.WARNING} className="custom-class" id="alert-id" data-testid="alert">
                Alert
            </StatusTrackerAlert>,
        );
        const alert = screen.getByTestId("alert");
        expect(alert).toHaveClass("custom-class");
        expect(alert).toHaveAttribute("id", "alert-id");
    });

    it("Should forward ref correctly", () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <StatusTrackerAlert ref={ref} type={EAlertType.INFO} data-testid="alert">
                Alert
            </StatusTrackerAlert>,
        );
        expect(ref.current).toBeInstanceOf(HTMLDivElement);
        expect(ref.current).toBe(screen.getByTestId("alert"));
    });
});

describe("StatusTrackerStatus", () => {
    it("Should render correctly", () => {
        render(
            <StatusTrackerStatus status={EMarkerStatus.SUCCESS} data-testid="status">
                Status text
            </StatusTrackerStatus>,
        );
        const status = screen.getByTestId("status");
        expect(status).toBeInTheDocument();
        expect(status).toHaveClass("statusTrackerStatus");
        expect(status).toHaveTextContent("Status text");
    });

    it("Should merge custom className and pass through attributes", () => {
        render(
            <StatusTrackerStatus
                status={EMarkerStatus.SUCCESS}
                className="custom-class"
                id="status-id"
                data-testid="status"
            >
                Status
            </StatusTrackerStatus>,
        );
        const status = screen.getByTestId("status");
        expect(status).toHaveClass("custom-class");
        expect(status).toHaveAttribute("id", "status-id");
    });

    it("Should pass status prop to MarkerStatus", () => {
        const { rerender } = render(
            <StatusTrackerStatus status={EMarkerStatus.SUCCESS} data-testid="status">
                Status
            </StatusTrackerStatus>,
        );
        const status = screen.getByTestId("status");
        expect(status).toHaveClass("success");

        rerender(
            <StatusTrackerStatus status={EMarkerStatus.ERROR} data-testid="status">
                Status
            </StatusTrackerStatus>,
        );
        expect(status).toHaveClass("error");

        rerender(
            <StatusTrackerStatus status={EMarkerStatus.WARNING} data-testid="status">
                Status
            </StatusTrackerStatus>,
        );
        expect(status).toHaveClass("warning");

        rerender(
            <StatusTrackerStatus status={EMarkerStatus.WAITING} data-testid="status">
                Status
            </StatusTrackerStatus>,
        );
        expect(status).toHaveClass("waiting");
    });

    it("Should pass size prop to MarkerStatus", () => {
        render(
            <StatusTrackerStatus status={EMarkerStatus.SUCCESS} size={EComponentSize.LG} data-testid="status">
                Status
            </StatusTrackerStatus>,
        );
        const status = screen.getByTestId("status");
        expect(status).toHaveClass("lg");
    });

    it("Should forward ref correctly", () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <StatusTrackerStatus ref={ref} status={EMarkerStatus.SUCCESS} data-testid="status">
                Status
            </StatusTrackerStatus>,
        );
        expect(ref.current).toBeInstanceOf(HTMLDivElement);
        expect(ref.current).toBe(screen.getByTestId("status"));
    });
});

describe("StatusTrackerFooter", () => {
    it("Should render correctly", () => {
        render(
            <StatusTrackerFooter data-testid="footer">
                <div>Footer Content</div>
            </StatusTrackerFooter>,
        );
        const footer = screen.getByTestId("footer");
        expect(footer).toBeInTheDocument();
        expect(footer).toHaveClass("statusTrackerChild");
        expect(footer).toHaveClass("statusTrackerFooterWrapper");
    });

    it("Should merge custom className and pass through attributes", () => {
        render(
            <StatusTrackerFooter className="custom-class" id="footer-id" data-testid="footer">
                Footer
            </StatusTrackerFooter>,
        );
        const footer = screen.getByTestId("footer");
        expect(footer).toHaveClass("custom-class");
        expect(footer).toHaveAttribute("id", "footer-id");
    });

    it("Should forward ref correctly", () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <StatusTrackerFooter ref={ref} data-testid="footer">
                Footer
            </StatusTrackerFooter>,
        );
        expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it("Should render composition: Button, Description", () => {
        render(
            <StatusTrackerFooter>
                <StatusTrackerFooter.Button data-testid="button" size={EComponentSize.MD} theme={EButtonTheme.GENERAL}>
                    Button
                </StatusTrackerFooter.Button>
                <StatusTrackerFooter.Description data-testid="description">Description</StatusTrackerFooter.Description>
            </StatusTrackerFooter>,
        );
        expect(screen.getByTestId("button")).toBeInTheDocument();
        expect(screen.getByTestId("description")).toBeInTheDocument();
    });
});

describe("StatusTrackerButton", () => {
    it("Should render correctly", () => {
        const buttonProps = {
            theme: EButtonTheme.GENERAL,
            size: EComponentSize.MD,
        } as IButtonGeneralProps;
        render(
            <StatusTrackerButton
                {...(buttonProps as unknown as React.ComponentProps<typeof StatusTrackerButton>)}
                data-testid="button"
            >
                Button text
            </StatusTrackerButton>,
        );
        const button = screen.getByTestId("button");
        expect(button).toBeInTheDocument();
        expect(button).toHaveClass("statusTrackerButton");
        expect(button).toHaveTextContent("Button text");
    });

    it("Should merge custom className and pass through attributes", () => {
        const buttonProps = {
            theme: EButtonTheme.GENERAL,
            size: EComponentSize.MD,
        } as IButtonGeneralProps;
        render(
            <StatusTrackerButton
                {...(buttonProps as unknown as React.ComponentProps<typeof StatusTrackerButton>)}
                className="custom-class"
                id="button-id"
                data-testid="button"
            >
                Button
            </StatusTrackerButton>,
        );
        const button = screen.getByTestId("button");
        expect(button).toHaveClass("custom-class");
        expect(button).toHaveAttribute("id", "button-id");
    });

    it("Should pass Button props correctly", () => {
        const buttonProps = {
            theme: EButtonTheme.GENERAL,
            size: EComponentSize.MD,
            disabled: true,
        } as IButtonGeneralProps;
        render(
            <StatusTrackerButton
                {...(buttonProps as unknown as React.ComponentProps<typeof StatusTrackerButton>)}
                data-testid="button"
            >
                Disabled
            </StatusTrackerButton>,
        );
        const button = screen.getByTestId("button");
        expect(button).toBeDisabled();
    });

    it("Should forward ref correctly", () => {
        const ref = React.createRef<HTMLButtonElement>();
        render(
            <StatusTrackerButton theme={EButtonTheme.GENERAL} size={EComponentSize.MD} ref={ref} data-testid="button">
                Button
            </StatusTrackerButton>,
        );
        expect(ref.current).toBeInstanceOf(HTMLButtonElement);
        expect(ref.current).toBe(screen.getByTestId("button"));
    });

    it("Should apply block mode by default and let it be overridden", () => {
        const { rerender } = render(
            <StatusTrackerButton theme={EButtonTheme.GENERAL} size={EComponentSize.MD} data-testid="button">
                Button
            </StatusTrackerButton>,
        );
        expect(screen.getByTestId("button")).toHaveClass("block");

        rerender(
            <StatusTrackerButton
                theme={EButtonTheme.GENERAL}
                size={EComponentSize.MD}
                block={false}
                data-testid="button"
            >
                Button
            </StatusTrackerButton>,
        );
        expect(screen.getByTestId("button")).not.toHaveClass("block");
    });
});

describe("StatusTrackerStatusGroup", () => {
    it("Should render correctly", () => {
        render(
            <StatusTrackerStatusGroup data-testid="status-group">
                <div>Status</div>
            </StatusTrackerStatusGroup>,
        );
        const statusGroup = screen.getByTestId("status-group");
        expect(statusGroup).toBeInTheDocument();
        expect(statusGroup).toHaveClass("statusTrackerStatusGroup");
    });

    it("Should merge custom className and pass through attributes", () => {
        render(
            <StatusTrackerStatusGroup className="custom-class" id="status-group-id" data-testid="status-group">
                Statuses
            </StatusTrackerStatusGroup>,
        );
        const statusGroup = screen.getByTestId("status-group");
        expect(statusGroup).toHaveClass("statusTrackerStatusGroup");
        expect(statusGroup).toHaveClass("custom-class");
        expect(statusGroup).toHaveAttribute("id", "status-group-id");
    });

    it("Should forward ref correctly", () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <StatusTrackerStatusGroup ref={ref} data-testid="status-group">
                Statuses
            </StatusTrackerStatusGroup>,
        );
        expect(ref.current).toBeInstanceOf(HTMLDivElement);
        expect(ref.current).toBe(screen.getByTestId("status-group"));
    });

    it("Should render nested statuses", () => {
        render(
            <StatusTrackerStatusGroup data-testid="status-group">
                <StatusTrackerStatus status={EMarkerStatus.WARNING}>Первый</StatusTrackerStatus>
                <StatusTrackerStatus status={EMarkerStatus.WARNING}>Второй</StatusTrackerStatus>
            </StatusTrackerStatusGroup>,
        );
        const statusGroup = screen.getByTestId("status-group");
        expect(statusGroup.querySelectorAll('[class*="statusTrackerStatus"]')).toHaveLength(2);
    });
});

describe("StatusTracker displayName", () => {
    it.each([
        [StatusTracker, "StatusTracker"],
        [StatusTrackerMedia, "StatusTrackerMedia"],
        [StatusTrackerHeader, "StatusTrackerHeader"],
        [StatusTrackerTitle, "StatusTrackerTitle"],
        [StatusTrackerSum, "StatusTrackerSum"],
        [StatusTrackerDescription, "StatusTrackerDescription"],
        [StatusTrackerBody, "StatusTrackerBody"],
        [StatusTrackerAlert, "StatusTrackerAlert"],
        [StatusTrackerStatus, "StatusTrackerStatus"],
        [StatusTrackerStatusGroup, "StatusTrackerStatusGroup"],
        [StatusTrackerFooter, "StatusTrackerFooter"],
        [StatusTrackerButton, "StatusTrackerButton"],
    ])("Should be set on %s", (component, expected) => {
        expect(component.displayName).toBe(expected);
    });
});
