/*
   Copyright 2022 Betim Beja, AlbanianXrm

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

import { createElement, Fragment, ReactElement } from 'react';
import { webLightTheme } from '@fluentui/react-components';

import { IInputs, IOutputs } from './generated/ManifestTypes';
import { StyledSwitch as StyledSwitchView } from './StyledSwitch';
import { fieldOptionLabels, labelFor, readColor, readImage, readThumbIcons } from './switch';
import { showBanner } from './banner';

export class StyledSwitch implements ComponentFramework.ReactControl<IInputs, IOutputs> {
  private _notifyOutputChanged: () => void;
  private _value: boolean;

  /**
   * Empty constructor.
   */
  constructor() {}

  /**
   * Used to initialize the control instance. Controls can kick off remote server calls and other initialization actions here.
   * Data-set values are not initialized here, use updateView.
   * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to property names defined in the manifest, as well as utility functions.
   * @param notifyOutputChanged A callback method to alert the framework that the control has new outputs ready to be retrieved asynchronously.
   */
  public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
    showBanner();
    this._notifyOutputChanged = notifyOutputChanged;
  }

  /**
   * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
   * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
   * @returns the React element to render
   */
  public updateView(context: ComponentFramework.Context<IInputs>): ReactElement {
    const parameters = context.parameters;
    const field = parameters.Value;
    this._value = field.raw;

    if (!context.mode.isVisible) {
      return createElement(Fragment);
    }

    // Dataverse gives the column's own labels (Yes/No, Active/Inactive...). Canvas apps don't.
    const metadata = field.attributes as
      | ComponentFramework.PropertyHelper.FieldPropertyMetadata.TwoOptionMetadata
      | undefined;
    const checked = field.raw === true;

    return createElement(StyledSwitchView, {
      checked,
      label: labelFor(
        checked,
        { on: parameters.OnText.raw ?? undefined, off: parameters.OffText.raw ?? undefined },
        fieldOptionLabels(metadata?.Options as { Label?: string; Value?: number }[] | undefined),
        { on: context.resources.getString('Fallback_On'), off: context.resources.getString('Fallback_Off') },
      ),
      labelPosition: parameters.LabelPosition.raw ?? 'after',
      size: parameters.Size.raw ?? 'medium',
      icons: readThumbIcons(parameters.ThumbIcons.raw),
      on: {
        track: readColor(parameters.TrueTrackFill.raw),
        handle: readColor(parameters.TrueHandleFill.raw),
        image: readImage(parameters.TrueHandleImage.raw),
      },
      off: {
        track: readColor(parameters.FalseTrackFill.raw),
        handle: readColor(parameters.FalseHandleFill.raw),
        image: readImage(parameters.FalseHandleImage.raw),
      },
      disabled: context.mode.isControlDisabled || field.security?.editable === false,
      masked: field.security?.readable === false,
      theme: context.fluentDesignLanguage?.tokenTheme ?? webLightTheme,
      onChange: (value: boolean) => {
        this._value = value;
        this._notifyOutputChanged();
      },
    });
  }

  /**
   * It is called by the framework prior to a control receiving new data.
   * @returns an object based on nomenclature defined in manifest, expecting object[s] for property marked as “bound” or “output”
   */
  public getOutputs(): IOutputs {
    return {
      Value: this._value,
    };
  }

  /**
   * Called when the control is to be removed from the DOM tree. Controls should use this call for cleanup.
   * i.e. cancelling any pending remote calls, removing listeners, etc.
   */
  public destroy(): void {
    // Nothing to clean up: the platform unmounts the React tree.
  }
}
