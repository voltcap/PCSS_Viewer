import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

import { Popover, type PopoverProps } from '@/components/ui/Popover';

interface MenuProps extends PopoverProps {
  children: ReactNode;
}

export function Menu({ children, className, ...props }: MenuProps) {
  return (
    <Popover
      offset={0}
      containerPadding={8}
      className={(state) =>
        twMerge('w-[280px] rounded-lg bg-gray-900 px-2 py-1.5', typeof className === 'function' ? className(state) : className)
      }
      isNonModal
      {...props}
    >
      {children}
    </Popover>
  );
}
