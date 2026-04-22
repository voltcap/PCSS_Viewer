import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

import { ArrowDown } from '@/components/icons/ArrowDown';
import { Button, type ButtonProps } from '@/components/ui/Button';

interface MenuButtonProps extends ButtonProps {
  children: ReactNode;
}

export function MenuButton({ className, children, ...props }: MenuButtonProps) {
  return (
    <Button
      className={(state) =>
        twMerge(
          'group z-50 flex w-full max-w-[280px] justify-between bg-gray-900 px-[16px] py-[14px] text-white shadow-custom aria-expanded:bg-gray-800',
          typeof className === 'function' ? className(state) : className
        )
      }
      {...props}
    >
      {children}
      <ArrowDown className="group-aria-expanded:rotate-180" />
    </Button>
  );
}
