import React from "react";
import { StatusTracker, EStatusTrackerType, EStatusTrackerVerticalAlign } from "@sberbusiness/triplex-next";
import { WaitStsIcon84 } from "@sberbusiness/icons-next";
import "../StatusTracker.less";

export const WithMediaOnly = () => (
    <div className="status-tracker-example" style={{ maxWidth: 372 }}>
        <StatusTracker type={EStatusTrackerType.WARNING} verticalAlign={EStatusTrackerVerticalAlign.MIDDLE}>
            <StatusTracker.Media>
                <WaitStsIcon84 />
            </StatusTracker.Media>
        </StatusTracker>
    </div>
);
