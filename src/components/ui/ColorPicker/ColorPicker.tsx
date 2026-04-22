import { ColorSlider } from './ColorSlider';
import { ColorSwatch } from './ColorSwatch';
import React from 'react';
import {
  ColorPicker as AriaColorPicker,
  type ColorPickerProps as AriaColorPickerProps,
  Button,
  Dialog,
  DialogTrigger,
} from 'react-aria-components';

import { ColorArea } from '@/components/ui/ColorPicker/ColorArea';
import { Popover } from '@/components/ui/Popover';

export interface ColorPickerProps extends AriaColorPickerProps {
  label?: string;
  children?: React.ReactNode;
}

export function ColorPicker({ ...props }: ColorPickerProps) {
  return (
    <AriaColorPicker {...props}>
      <DialogTrigger>
        <Button className="flex cursor-default items-center gap-2 rounded-xs text-sm text-gray-800 dark:text-gray-200">
          <ColorSwatch />
          <span className="text-white">{props?.value?.toString('hex')}</span>
        </Button>
        <Popover
          placement="bottom start"
          className="bg-gray-200 p-4 shadow-custom"
        >
          <Dialog className="flex flex-col gap-2">
            <ColorArea
              colorSpace="hsb"
              xChannel="saturation"
              yChannel="brightness"
            />
            <ColorSlider
              colorSpace="hsb"
              channel="hue"
            />
          </Dialog>
        </Popover>
      </DialogTrigger>
    </AriaColorPicker>
  );
}
