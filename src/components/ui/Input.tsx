import type { ReactNode } from 'react';
import { Input as DefaultInput, type InputProps as DefaultInputProps, Label, TextField } from 'react-aria-components';
import { twMerge } from 'tailwind-merge';

interface InputProps extends DefaultInputProps {
  label?: ReactNode;
}

export function Input({ className, ...props }: InputProps) {
  return (
    <TextField className="flex flex-col gap-1">
      <Label className="text-left text-white">{props.label}</Label>
      <DefaultInput
        className={(state) =>
          twMerge(
            'rounded-md border border-neutral-600 bg-neutral-700 px-3 py-1.5 text-neutral-50 outline-none placeholder:text-neutral-500',
            (state.isFocusVisible || state.isFocused) && 'border-neutral-400',
            typeof className === 'function' ? className(state) : className
          )
        }
        {...props}
      />
    </TextField>
  );
}
