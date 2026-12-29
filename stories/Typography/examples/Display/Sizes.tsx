import React from "react";
import { Display, EDisplaySize } from "@sberbusiness/triplex-next";

export const Sizes = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <Display size={EDisplaySize.D0}>D0 - Текст (60px)</Display>
        <Display size={EDisplaySize.D05}>D05 - Текст (42px)</Display>
        <Display size={EDisplaySize.D1}>D1 - Текст (32px)</Display>
    </div>
);
