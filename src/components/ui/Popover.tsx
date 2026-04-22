import type { ReactNode } from 'react';
import { Popover as DefaultPopover, type PopoverProps as DefaultPopoverProps, Dialog } from 'react-aria-components';

export interface PopoverProps extends Omit<DefaultPopoverProps, 'children'> {
  children: ReactNode;
}

export function Popover({ children, ...props }: PopoverProps) {
  return (
    <DefaultPopover {...props}>
      <Dialog>{children}</Dialog>
    </DefaultPopover>
  );
}
