import React, { useState } from "react";
import { DesignTokensCore } from "../../src/components/DesignTokens/DesignTokensCore";
import { TDesignTokensCore } from "../../src/components/DesignTokens/types/DesignTokensTypes";
import styles from "./DesignTokensVisualizer.module.css";

type DesignTokensGroupName = keyof TDesignTokensCore;
type TokenGroup = Record<string, { value: string }>;

const colorGroupNames = Object.keys(DesignTokensCore).filter((groupName) =>
    groupName.startsWith("Color"),
) as DesignTokensGroupName[];
const INFOGRAPHIC_PREFIX = "ColorInfographic";
const GROUPS_BY_PALETTE = {
    Color: colorGroupNames.filter((groupName) => !groupName.startsWith(INFOGRAPHIC_PREFIX)),
    [INFOGRAPHIC_PREFIX]: colorGroupNames.filter((groupName) => groupName.startsWith(INFOGRAPHIC_PREFIX)),
};

interface IDesignTokensVisualizerProps {
    palette?: keyof typeof GROUPS_BY_PALETTE;
}

export const DesignTokensVisualizer = ({ palette = "Color" }: IDesignTokensVisualizerProps) => {
    const groupNames = GROUPS_BY_PALETTE[palette];
    const [selectedGroup, setSelectedGroup] = useState<DesignTokensGroupName>();
    const activeTab = selectedGroup && groupNames.includes(selectedGroup) ? selectedGroup : groupNames[0];

    return (
        <div className={styles.container}>
            <div className={styles.tabs}>
                {groupNames.map((groupName) => (
                    <button
                        type="button"
                        key={groupName}
                        onClick={() => setSelectedGroup(groupName)}
                        className={styles.tab}
                        style={{
                            borderBottom: activeTab === groupName ? "3px solid #005e7f" : "4px solid transparent",
                        }}
                        aria-selected={activeTab === groupName}
                        role="tab"
                        tabIndex={activeTab === groupName ? 0 : -1}
                    >
                        {groupName.slice(palette.length)}
                    </button>
                ))}
            </div>

            <div role="tabpanel" aria-labelledby={activeTab}>
                {activeTab && (
                    <div className={styles.tokenList}>
                        {Object.entries(DesignTokensCore[activeTab] as TokenGroup).map(([tokenName, token]) => {
                            return (
                                <div key={tokenName} className={styles.token}>
                                    <div
                                        className={styles.tokenColor}
                                        style={{
                                            backgroundColor: token.value,
                                        }}
                                    />

                                    <div className={styles.tokenValue}>
                                        <span>{token.value}</span>
                                    </div>

                                    <div className={styles.variable}>
                                        <span>{`${activeTab}.${tokenName}`}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};
