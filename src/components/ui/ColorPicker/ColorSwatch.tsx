import {
  ColorSwatch as DefaultColorSwatch,
  type ColorSwatchProps as DefaultColorSwatchProps,
} from 'react-aria-components';

import { composeTailwindRenderProps } from '@/components/ui/ColorPicker/colorPickerUtils';

export function ColorSwatch(props: DefaultColorSwatchProps) {
  return (
    <div className="flex h-8 w-full grow">
      <DefaultColorSwatch
        {...props}
        className={composeTailwindRenderProps(props.className, 'flex h-8 w-44 rounded-[4px] border border-black/10')}
        style={({ color }) => ({
          background: `linear-gradient(${color}, ${color}),
            repeating-conic-gradient(#CCC 0% 25%, white 0% 50%) 50% / 16px 16px`,
        })}
      />
    </div>
  );
}
