/*
   Copyright 2022 Betim Beja, AlbanianXrm
   Copyright 2026 PCF Revamp contributors (Fluent UI v9 revamp)

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/

import * as React from "react";
import { FluentProvider, makeStyles, Switch, Theme, tokens } from "@fluentui/react-components";
import { ThumbIcons } from "./switch";

export type LabelPosition = "after" | "before" | "above" | "none";

export interface StateColors {
    track?: string;
    handle?: string;
    image?: string;
}

export interface StyledSwitchProps {
    checked: boolean;
    label: string;
    labelPosition: LabelPosition;
    size: "small" | "medium";
    icons: ThumbIcons;
    on: StateColors;
    off: StateColors;
    disabled: boolean;
    masked: boolean;
    theme: Theme;
    onChange: (checked: boolean) => void;
}

const useStyles = makeStyles({
    root: { backgroundColor: "transparent", display: "flex", alignItems: "center", minHeight: "32px" },
    thumb: { display: "block", width: "1em", height: "1em", overflow: "visible" },
});

// Icons from the original control (Apache-2.0), drawn in a 20x20 box.
const SUN =
    "M9.305 1.667V3.75h1.389V1.667h-1.39zm-4.707 1.95l-.982.982L5.09 6.072l.982-.982-1.473-1.473zm10.802 0L13.927 5.09l.982.982 1.473-1.473-.982-.982zM10 5.139a4.872 4.872 0 00-4.862 4.86A4.872 4.872 0 0010 14.862 4.872 4.872 0 0014.86 10 4.872 4.872 0 0010 5.139zm0 1.389A3.462 3.462 0 0113.471 10a3.462 3.462 0 01-3.473 3.472A3.462 3.462 0 016.527 10 3.462 3.462 0 0110 6.528zM1.665 9.305v1.39h2.083v-1.39H1.666zm14.583 0v1.39h2.084v-1.39h-2.084zM5.09 13.928L3.616 15.4l.982.982 1.473-1.473-.982-.982zm9.82 0l-.982.982 1.473 1.473.982-.982-1.473-1.473zM9.305 16.25v2.083h1.389V16.25h-1.39z";
const SUN_YELLOW = "#fde300";
const MOON = "M4.2 2.5l-.7 1.8-1.8.7 1.8.7.7 1.8.6-1.8L6.7 5l-1.9-.7-.6-1.8zm15 8.3a6.7 6.7 0 11-6.6-6.6 5.8 5.8 0 006.6 6.6z";

/**
 * The round handle. Fluent's own handle is a 20x20 circle of radius 8 drawn in currentColor;
 * this keeps that and adds a glyph or image on top, in the colour of the track behind it.
 */
const Thumb: React.FC<{ className: string; checked: boolean; icons: ThumbIcons; image?: string; glyphColor: string; customHandle: boolean }> = (p) => {
    let glyph: React.ReactNode = null;
    if (p.image) {
        glyph = <image href={p.image} x={4.5} y={4.5} width={11} height={11} preserveAspectRatio="xMidYMid meet" />;
    } else if (p.icons === "check") {
        glyph = (
            <path
                d={p.checked ? "M6.6 10.2l2.3 2.3 4.5-4.8" : "M7.3 7.3l5.4 5.4M12.7 7.3l-5.4 5.4"}
                fill="none"
                stroke={p.glyphColor}
                strokeWidth={1.7}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        );
    } else if (p.icons === "sunmoon") {
        // As in the original: a yellow sun when off, a white moon when on (on the theme's white handle,
        // the moon takes the track colour instead so it stays visible).
        glyph = <path d={p.checked ? MOON : SUN} fill={p.checked ? (p.customHandle ? "#ffffff" : p.glyphColor) : SUN_YELLOW} transform="translate(3.5 3.5) scale(0.65)" />;
    }
    return (
        <svg className={p.className} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <circle cx={10} cy={10} r={8} fill="currentColor" />
            {glyph}
        </svg>
    );
};

export const StyledSwitch: React.FC<StyledSwitchProps> = (p) => {
    const styles = useStyles();
    const locked = p.disabled || p.masked;
    const checked = p.masked ? false : p.checked;
    const state = checked ? p.on : p.off;

    // Custom colours go on the track ("indicator") as inline styles, over the theme's.
    // Disabled switches keep the theme's disabled look so they still read as read-only.
    const indicatorStyle: React.CSSProperties = {};
    if (!locked) {
        if (checked) {
            if (state.track) Object.assign(indicatorStyle, { backgroundColor: state.track, borderColor: "transparent" });
        } else if (state.track) {
            Object.assign(indicatorStyle, { backgroundColor: state.track, borderColor: state.track });
        }
        if (state.handle) indicatorStyle.color = state.handle;
    }

    // The glyph is cut out of the handle in the colour behind it.
    const glyphColor = locked
        ? checked
            ? tokens.colorNeutralBackgroundDisabled
            : tokens.colorNeutralBackground1
        : state.track ?? (checked ? tokens.colorCompoundBrandBackground : tokens.colorNeutralBackground1);

    const showLabel = p.labelPosition !== "none";
    const label = p.masked ? "****" : p.label;

    return (
        <FluentProvider theme={p.theme} className={styles.root}>
            <Switch
                checked={checked}
                disabled={locked}
                size={p.size}
                label={showLabel ? label : undefined}
                aria-label={showLabel ? undefined : label}
                labelPosition={showLabel ? p.labelPosition as "after" | "before" | "above" : undefined}
                indicator={{
                    style: indicatorStyle,
                    children: <Thumb className={styles.thumb} checked={checked} icons={p.icons} image={state.image} glyphColor={glyphColor} customHandle={!locked && !!state.handle} />,
                }}
                onChange={(_, d) => p.onChange(d.checked)}
            />
        </FluentProvider>
    );
};
