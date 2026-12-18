import React from "react";
import { EComponentSize, Island } from "@sberbusiness/triplex-next";

export const WithTitle = () => (
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
        {Object.values(EComponentSize).map((size) => (
            <div key={size}>
                <div style={{ marginBottom: 8, fontSize: 16, fontWeight: 700 }}>{size.toUpperCase()}</div>
                <Island size={size}>
                    <Island.Header>
                        <Island.Header.Title>Title</Island.Header.Title>
                        <Island.Header.Description>Description</Island.Header.Description>
                    </Island.Header>
                    <Island.Body>Body content</Island.Body>
                    <Island.Footer>Footer content</Island.Footer>
                </Island>
            </div>
        ))}
    </div>
);
