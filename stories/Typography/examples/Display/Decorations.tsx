import React from "react";
import { Display, EDisplaySize } from "@sberbusiness/triplex-next";

export const Decorations = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <Display size={EDisplaySize.D1}>Текст без декораций</Display>
        <Display size={EDisplaySize.D1} underline>
            Текст с подчеркиванием
        </Display>
        <Display size={EDisplaySize.D1} strikethrough>
            Текст с зачеркиванием
        </Display>
        <Display size={EDisplaySize.D1} underline strikethrough>
            Текст с подчеркиванием и зачеркиванием
        </Display>
    </div>
);
