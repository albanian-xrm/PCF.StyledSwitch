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

import type { ArgTypes } from '@storybook/html';
import type { StoryArgs } from './StoryArgs';
import { getFromResource } from './getFromResource';

const parameter = (key: string, control: ArgTypes<StoryArgs>[string]['control'], options?: string[]) => ({
  name: getFromResource(`${key}_Name`),
  description: getFromResource(`${key}_Desc`),
  control,
  options,
  table: { category: 'Parameters' },
});

export const argTypes: Partial<ArgTypes<StoryArgs>> = {
  isDisabled: {
    name: 'Disabled',
    control: 'boolean',
    table: {
      category: 'Mode',
      defaultValue: { summary: 'false' },
    },
  },
  isVisible: {
    name: 'Visible',
    control: 'boolean',
    table: {
      category: 'Mode',
      defaultValue: { summary: 'true' },
    },
  },
  Value: parameter('Value', 'boolean'),
  OnText: parameter('OnText', { type: 'text' }),
  OffText: parameter('OffText', { type: 'text' }),
  LabelPosition: parameter('LabelPosition', { type: 'radio' }, ['after', 'before', 'above', 'none']),
  Size: parameter('Size', { type: 'radio' }, ['medium', 'small']),
  ThumbIcons: parameter('ThumbIcons', { type: 'radio' }, ['none', 'check', 'sunmoon']),
  FalseHandleFill: parameter('FalseHandleFill', { type: 'color' }),
  FalseHandleImage: parameter('FalseHandleImage', { type: 'text' }),
  FalseTrackFill: parameter('FalseTrackFill', { type: 'color' }),
  TrueHandleFill: parameter('TrueHandleFill', { type: 'color' }),
  TrueHandleImage: parameter('TrueHandleImage', { type: 'text' }),
  TrueTrackFill: parameter('TrueTrackFill', { type: 'color' }),
};
