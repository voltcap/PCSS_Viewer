'use client';

import { type ColorThumbProps, ColorThumb as DefaultColorThumb } from 'react-aria-components';
import { twMerge } from 'tailwind-merge';

export function ColorThumb(props: ColorThumbProps) {
  return (
    <DefaultColorThumb
      {...props}
      style={({ defaultStyle, isDisabled }) => ({
        ...defaultStyle,
        backgroundColor: isDisabled ? undefined : defaultStyle.backgroundColor,
        boxShadow: '0 0 0 1px black, inset 0 0 0 1px black',
      })}
      className={({ isFocusVisible, isDisabled, isDragging }) =>
        twMerge(
          'top-[50%] left-[50%] h-6 w-6 rounded-full border-2 border-white',
          isFocusVisible && 'h-8 w-8',
          isDragging && 'bg-gray-700 dark:bg-gray-300',
          isDisabled && 'border-gray-300'
        )
      }
    />
  );
}
