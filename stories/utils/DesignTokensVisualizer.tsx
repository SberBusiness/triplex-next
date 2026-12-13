import React, { useState } from "react";
import { DesignTokensCore } from "../../src/components/DesignTokens/DesignTokensCore";
import { TDesignTokensCore } from "../../src/components/DesignTokens/types/DesignTokensTypes";
import styles from "./DesignTokensVisualizer.module.css";

type DesignTokensGroupName = keyof TDesignTokensCore;
type TokenGroup = Record<string, { value: string }>;

const colorGroupNames = Object.keys(DesignTokensCore).filter((groupName) =>
    groupName.startsWith("Color"),
) as DesignTokensGroupName[];

export const DesignTokensVisualizer = () => {
    const [activeTab, setActiveTab] = useState<DesignTokensGroupName>("ColorBrand");

    return (
        <div className={styles.container}>
            <div className={styles.tabs}>
                {colorGroupNames.map((groupName) => (
                    <button
                        type="button"
                        key={groupName}
                        onClick={() => setActiveTab(groupName)}
                        className={styles.tab}
                        style={{
                            borderBottom: activeTab === groupName ? "3px solid #005e7f" : "4px solid transparent",
                        }}
                        aria-pressed={activeTab === groupName}
                    >
                        {groupName.slice("Color".length)}
                    </button>
                ))}
            </div>

            <div>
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
