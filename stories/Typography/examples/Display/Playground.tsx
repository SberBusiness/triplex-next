import React from "react";
import { Display } from "@sberbusiness/triplex-next";

export const Playground = (args: React.ComponentProps<typeof Display>) => (
    <Display {...args}>Интерактивный текст с controls</Display>
);
