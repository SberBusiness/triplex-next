import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { IslandWidget } from "../IslandWidget";
import { IslandWidgetExtraFooter } from "../components/IslandWidgetExtraFooter";
import { IslandWidgetWrapper } from "../components/IslandWidgetWrapper";
import { IIslandWidgetBodyProps } from "../components/IslandWidgetBody";
import { IIslandWidgetHeaderProps } from "../components/IslandWidgetHeader";

const renderBody = (props: IIslandWidgetBodyProps) => <IslandWidget.Body {...props}>Body content</IslandWidget.Body>;
const renderHeader = (props: IIslandWidgetHeaderProps) => (
    <IslandWidget.Header {...props}>Header content</IslandWidget.Header>
);

const renderWithWidget = (open: boolean) =>
    render(
        <IslandWidgetWrapper>
            <IslandWidget data-testid="widget" renderBody={renderBody} renderHeader={renderHeader} />
            <IslandWidgetExtraFooter data-testid="extra-footer" open={open}>
                Extra footer content
            </IslandWidgetExtraFooter>
        </IslandWidgetWrapper>,
    );

const getExtraFooter = () => screen.getByTestId("extra-footer");
const getWidget = () => screen.getByTestId("widget");

describe("IslandWidgetExtraFooter", () => {
    it("Should render children", () => {
        render(<IslandWidgetExtraFooter data-testid="extra-footer">Extra footer content</IslandWidgetExtraFooter>);

        expect(screen.getByText("Extra footer content")).toBeInTheDocument();
    });

    it("Should pass custom className to the root element", () => {
        render(<IslandWidgetExtraFooter data-testid="extra-footer" className="custom-class" />);

        expect(getExtraFooter()).toHaveClass("custom-class");
    });

    it("Should spread rest attributes to the root element", () => {
        render(<IslandWidgetExtraFooter data-testid="extra-footer" aria-label="Extra footer" title="title-attr" />);

        expect(getExtraFooter()).toHaveAttribute("aria-label", "Extra footer");
        expect(getExtraFooter()).toHaveAttribute("title", "title-attr");
    });

    it("Should keep content collapsed by default", () => {
        render(<IslandWidgetExtraFooter data-testid="extra-footer">Extra footer content</IslandWidgetExtraFooter>);

        expect(screen.getByText("Extra footer content")).not.toBeVisible();
    });

    it("Should expand content when open is true", () => {
        render(
            <IslandWidgetExtraFooter data-testid="extra-footer" open={true}>
                Extra footer content
            </IslandWidgetExtraFooter>,
        );

        expect(screen.getByText("Extra footer content")).toBeVisible();
    });

    it("Should render without IslandWidgetWrapper, silently ignoring the layout context", () => {
        expect(() =>
            render(
                <IslandWidgetExtraFooter open={true} data-testid="extra-footer">
                    Extra footer content
                </IslandWidgetExtraFooter>,
            ),
        ).not.toThrow();

        expect(screen.getByText("Extra footer content")).toBeVisible();
    });

    it("Should not mark the widget with the extra footer shadow when closed", () => {
        renderWithWidget(false);

        expect(getWidget()).not.toHaveClass("islandWidgetWithExtraFooter");
    });

    it("Should mark the widget with the extra footer shadow when open", () => {
        renderWithWidget(true);

        expect(getWidget()).toHaveClass("islandWidgetWithExtraFooter");
    });

    it("Should update the widget shadow when open changes", () => {
        const { rerender } = renderWithWidget(false);

        expect(getWidget()).not.toHaveClass("islandWidgetWithExtraFooter");

        rerender(
            <IslandWidgetWrapper>
                <IslandWidget data-testid="widget" renderBody={renderBody} renderHeader={renderHeader} />
                <IslandWidgetExtraFooter data-testid="extra-footer" open={true}>
                    Extra footer content
                </IslandWidgetExtraFooter>
            </IslandWidgetWrapper>,
        );

        expect(getWidget()).toHaveClass("islandWidgetWithExtraFooter");
    });

    it("Should keep the widget shadow while another extra footer stays open after one unmounts", () => {
        const { rerender } = render(
            <IslandWidgetWrapper>
                <IslandWidget data-testid="widget" renderBody={renderBody} renderHeader={renderHeader} />
                <IslandWidgetExtraFooter open={true}>First extra footer</IslandWidgetExtraFooter>
                <IslandWidgetExtraFooter open={true}>Second extra footer</IslandWidgetExtraFooter>
            </IslandWidgetWrapper>,
        );

        expect(getWidget()).toHaveClass("islandWidgetWithExtraFooter");

        rerender(
            <IslandWidgetWrapper>
                <IslandWidget data-testid="widget" renderBody={renderBody} renderHeader={renderHeader} />
                <IslandWidgetExtraFooter open={true}>First extra footer</IslandWidgetExtraFooter>
            </IslandWidgetWrapper>,
        );

        expect(getWidget()).toHaveClass("islandWidgetWithExtraFooter");
    });

    it("Should keep the widget shadow until the last extra footer closes", () => {
        const widget = (firstOpen: boolean, secondOpen: boolean) => (
            <IslandWidgetWrapper>
                <IslandWidget data-testid="widget" renderBody={renderBody} renderHeader={renderHeader} />
                <IslandWidget.ExtraFooter open={firstOpen}>First extra footer</IslandWidget.ExtraFooter>
                <IslandWidget.ExtraFooter open={secondOpen}>Second extra footer</IslandWidget.ExtraFooter>
            </IslandWidgetWrapper>
        );
        const { rerender } = render(widget(true, true));

        rerender(widget(true, false));
        expect(getWidget()).toHaveClass("islandWidgetWithExtraFooter");

        rerender(widget(false, false));
        expect(getWidget()).not.toHaveClass("islandWidgetWithExtraFooter");
    });

    it("Should clear the widget shadow when an open extra footer unmounts", () => {
        const { rerender } = renderWithWidget(true);

        expect(getWidget()).toHaveClass("islandWidgetWithExtraFooter");

        rerender(
            <IslandWidgetWrapper>
                <IslandWidget data-testid="widget" renderBody={renderBody} renderHeader={renderHeader} />
            </IslandWidgetWrapper>,
        );

        expect(getWidget()).not.toHaveClass("islandWidgetWithExtraFooter");
    });
});
