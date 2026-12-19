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

import type { IInputs, IOutputs } from '../StyledSwitch/generated/ManifestTypes';
import type { StoryArgs } from './StoryArgs';

import * as ReactDOM from 'react-dom';
import { useArgs } from '@storybook/preview-api';
import {
  ComponentFrameworkMockGeneratorReact,
  EnumPropertyMock,
  StringPropertyMock,
  TwoOptionsPropertyMock,
} from '@shko.online/componentframework-mock';


import { StyledSwitch as Component } from '../StyledSwitch';
import resource from 'raw-loader!!../StyledSwitch/strings/StyledSwitch.1033.resx';

const renderGenerator = () => {
  let container: HTMLDivElement;
  let mockGenerator: ComponentFrameworkMockGeneratorReact<IInputs, IOutputs>;

  return function () {
    const [args, updateArgs] = useArgs<StoryArgs>();
    if (!container) {
      container = document.createElement('div');
      container.style.height = '100%';
      container.style.width = '100%';
      mockGenerator = new ComponentFrameworkMockGeneratorReact(
        Component,
        {
          Value: TwoOptionsPropertyMock,
          OnText: StringPropertyMock,
          OffText: StringPropertyMock,
          LabelPosition: EnumPropertyMock,
          Size: EnumPropertyMock,
          ThumbIcons: EnumPropertyMock,
          FalseHandleFill: StringPropertyMock,
          FalseHandleImage: StringPropertyMock,
          FalseTrackFill: StringPropertyMock,
          TrueHandleFill: StringPropertyMock,
          TrueHandleImage: StringPropertyMock,
          TrueTrackFill: StringPropertyMock,
        },
      );
      mockGenerator.SetControlResource(resource);

      mockGenerator.context.mode.isControlDisabled = args.isDisabled;
      mockGenerator.context.mode.isVisible = args.isVisible;
      mockGenerator.context._SetCanvasItems({
        Value: args.Value,
        OnText: args.OnText,
        OffText: args.OffText,
        LabelPosition: args.LabelPosition,
        Size: args.Size,
        ThumbIcons: args.ThumbIcons,
        FalseHandleFill: args.FalseHandleFill,
        FalseHandleImage: args.FalseHandleImage,
        FalseTrackFill: args.FalseTrackFill,
        TrueHandleFill: args.TrueHandleFill,
        TrueHandleImage: args.TrueHandleImage,
        TrueTrackFill: args.TrueTrackFill,
      });

      mockGenerator.onOutputChanged.callsFake(() => {
        mockGenerator.context._parameters.Value._Refresh();
        updateArgs({ Value: mockGenerator.context._parameters.Value.raw });
      });

      mockGenerator.ExecuteInit();
    }

    if (mockGenerator) {
      mockGenerator.context.mode.isVisible = args.isVisible;
      mockGenerator.context.mode.isControlDisabled = args.isDisabled;
      mockGenerator.context._parameters.Value._SetValue(args.Value);
      mockGenerator.context._parameters.OnText._SetValue(args.OnText);
      mockGenerator.context._parameters.OffText._SetValue(args.OffText);
      mockGenerator.context._parameters.LabelPosition._SetValue(args.LabelPosition);
      mockGenerator.context._parameters.Size._SetValue(args.Size);
      mockGenerator.context._parameters.ThumbIcons._SetValue(args.ThumbIcons);
      mockGenerator.context._parameters.FalseHandleFill._SetValue(args.FalseHandleFill);
      mockGenerator.context._parameters.FalseHandleImage._SetValue(args.FalseHandleImage);
      mockGenerator.context._parameters.FalseTrackFill._SetValue(args.FalseTrackFill);
      mockGenerator.context._parameters.TrueHandleFill._SetValue(args.TrueHandleFill);
      mockGenerator.context._parameters.TrueHandleImage._SetValue(args.TrueHandleImage);
      mockGenerator.context._parameters.TrueTrackFill._SetValue(args.TrueTrackFill);
    
      ReactDOM.render(mockGenerator.ExecuteUpdateView(), container);
    }

    return container;
  };
};

export default renderGenerator;

