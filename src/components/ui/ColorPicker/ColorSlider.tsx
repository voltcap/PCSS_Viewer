'use client';

import { ColorThumb } from './ColorThumb';
import {
  ColorSlider as DefaultColorSlider,
  type ColorSliderProps as DefaultColorSliderProps,
  SliderOutput,
  SliderTrack,
} from 'react-aria-components';

import { composeTailwindRenderProps } from '@/components/ui/ColorPicker/colorPickerUtils';

interface ColorSliderProps extends DefaultColorSliderProps {
  label?: string;
}

export function ColorSlider({ ...props }: ColorSliderProps) {
  return (
    <DefaultColorSlider
      {...props}
      className={composeTailwindRenderProps(
        props.className,
        'orientation-horizontal:grid orientation-vertical:flex orientation-horizontal:w-56 grid-cols-[1fr_auto] flex-col items-center gap-2'
      )}
    >
      <SliderOutput className="orientation-vertical:hidden text-sm font-medium text-gray-500 dark:text-zinc-400" />
      <SliderTrack
        className={() => 'group orientation-horizontal:h-6 col-span-2 h-6 w-full rounded-lg'}
        style={({ defaultStyle, isDisabled }) => ({
          ...defaultStyle,
          background: isDisabled
            ? undefined
            : `${defaultStyle.background}, repeating-conic-gradient(#CCC 0% 25%, white 0% 50%) 50% / 16px 16px`,
        })}
      >
        <ColorThumb />
      </SliderTrack>
    </DefaultColorSlider>
  );
}
