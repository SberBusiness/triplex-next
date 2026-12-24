import React from "react";
import { EComponentSize, EStatusType, IslandStatus } from "@sberbusiness/triplex-next";

export const Sizes = () => (
    <div style={{ display: "grid", gap: 24, maxWidth: 800, marginInline: "auto" }}>
        {Object.values(EComponentSize).map((size) => (
            <div key={size}>
                <div style={{ marginBottom: "8px", fontSize: "16px", fontWeight: "700" }}>{size.toUpperCase()}</div>
                <IslandStatus type={EStatusType.WAITING} size={size}>
                    <IslandStatus.Header>Header content</IslandStatus.Header>
                    <IslandStatus.Body>Body content</IslandStatus.Body>
                    <IslandStatus.Footer>Footer content</IslandStatus.Footer>
                </IslandStatus>
            </div>
        ))}
    </div>
);
