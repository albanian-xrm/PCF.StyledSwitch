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
import { webLightTheme } from "@fluentui/react-components";
import { IInputs, IOutputs } from "./generated/ManifestTypes";
import { LabelPosition, StyledSwitch as StyledSwitchView } from "./StyledSwitch";
import { fieldOptionLabels, labelFor, readColor, readImage, readThumbIcons } from "./switch";

export class StyledSwitch implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private value = false;

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        this.notifyOutputChanged = notifyOutputChanged;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        const p = context.parameters;
        const field = p.Value;
        this.value = field.raw === true;

        // Dataverse gives the column's own labels (Yes/No, Active/Inactive...). Canvas apps don't.
        const meta = field.attributes as ComponentFramework.PropertyHelper.FieldPropertyMetadata.TwoOptionMetadata | undefined;
        const fieldLabels = fieldOptionLabels(meta?.Options as { Label?: string; Value?: number }[] | undefined);
        const fallback = { on: context.resources.getString("Fallback_On"), off: context.resources.getString("Fallback_Off") };
        const custom = { on: p.OnText.raw ?? undefined, off: p.OffText.raw ?? undefined };

        const position = (["after", "before", "above", "none"] as const).find((x) => x === p.LabelPosition.raw) ?? "after";

        return React.createElement(StyledSwitchView, {
            checked: this.value,
            label: labelFor(this.value, custom, fieldLabels, fallback),
            labelPosition: position as LabelPosition,
            size: p.Size.raw === "small" ? "small" : "medium",
            icons: readThumbIcons(p.ThumbIcons.raw),
            on: { track: readColor(p.TrueTrackFill.raw), handle: readColor(p.TrueHandleFill.raw), image: readImage(p.TrueHandleImage.raw) },
            off: { track: readColor(p.FalseTrackFill.raw), handle: readColor(p.FalseHandleFill.raw), image: readImage(p.FalseHandleImage.raw) },
            disabled: context.mode.isControlDisabled || field.security?.editable === false,
            masked: field.security?.readable === false,
            theme: context.fluentDesignLanguage?.tokenTheme ?? webLightTheme,
            onChange: (checked: boolean) => {
                this.value = checked;
                this.notifyOutputChanged();
            },
        });
    }

    public getOutputs(): IOutputs {
        return { Value: this.value };
    }

    public destroy(): void {
        // Nothing to clean up: the platform unmounts the React tree.
    }
}
