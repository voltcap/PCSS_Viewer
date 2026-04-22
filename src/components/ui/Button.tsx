import {
  type ButtonRenderProps,
  Button as DefaultButton,
  type ButtonProps as DefaultButtonProps,
} from 'react-aria-components';
import { type ClassNameValue, twMerge } from 'tailwind-merge';

export interface ButtonProps extends Omit<DefaultButtonProps, 'className'> {
  className?: ((args: ButtonRenderProps) => ClassNameValue) | string;
  variant?: 'primary' | 'text' | 'icon';
}

export function Button({ children, variant = 'primary', className, ...props }: ButtonProps) {
  return (
    <DefaultButton
      className={(state) =>
        twMerge(
          'flex min-w-fit cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-1 select-none',
          variant === 'primary' && 'bg-white text-black',
          variant === 'text' && 'bg-transparent text-white',
          variant === 'icon' && 'bg-transparent',
          typeof className === 'function' ? className?.(state) : className
        )
      }
      {...props}
    >
      {children}
    </DefaultButton>
  );
}
