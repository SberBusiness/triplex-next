import React from "react";
import { StatusTracker, EStatusTrackerType, EStatusTrackerVerticalAlign } from "@sberbusiness/triplex-next";
import { WarningStsIcon84 } from "@sberbusiness/icons-next";

export const WithMediaOnly = () => (
    <div className="status-tracker-example" style={{ maxWidth: 372, padding: 24 }}>
        <StatusTracker type={EStatusTrackerType.WARNING} verticalAlign={EStatusTrackerVerticalAlign.MIDDLE}>
            <StatusTracker.Media>
                <WarningStsIcon84 />
            </StatusTracker.Media>
        </StatusTracker>
    </div>
);
