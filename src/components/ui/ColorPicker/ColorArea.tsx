import { ColorArea as AriaColorArea, type ColorAreaProps as DefaultColorAreaProps } from 'react-aria-components';

import { ColorThumb } from '@/components/ui/ColorPicker/ColorThumb';
import { composeTailwindRenderProps } from '@/components/ui/ColorPicker/colorPickerUtils';

export function ColorArea(props: DefaultColorAreaProps) {
  return (
    <AriaColorArea
      {...props}
      className={composeTailwindRenderProps(
        props.className,
        'h-56 w-56 rounded-lg bg-gray-300 dark:bg-zinc-800 forced-colors:bg-[GrayText]'
      )}
      style={({ defaultStyle, isDisabled }) => ({
        ...defaultStyle,
        background: isDisabled ? undefined : defaultStyle.background,
      })}
    >
      <ColorThumb />
    </AriaColorArea>
  );
}
