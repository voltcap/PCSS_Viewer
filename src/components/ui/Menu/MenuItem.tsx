import type { ReactNode } from 'react';
import { type ClassNameValue, twMerge } from 'tailwind-merge';

interface MenuItemProps {
  children: ReactNode;
  className?: ClassNameValue;
}

export function MenuItem({ children, className }: MenuItemProps) {
  return <div className={twMerge('flex min-h-[42px] items-center px-3', className)}>{children}</div>;
}
