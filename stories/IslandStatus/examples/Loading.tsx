import React from "react";
import { EComponentSize, EStatusType, IslandStatus } from "@sberbusiness/triplex-next";

export const Loading = () => (
    <IslandStatus
        type={EStatusType.WAITING}
        size={EComponentSize.MD}
        loading
        style={{ boxSizing: "border-box", width: "100%", maxWidth: 800, marginInline: "auto" }}
    >
        <IslandStatus.Header>Island Header</IslandStatus.Header>
        <IslandStatus.Body>Island Body</IslandStatus.Body>
        <IslandStatus.Footer>Island Footer</IslandStatus.Footer>
    </IslandStatus>
);
