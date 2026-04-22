import type { ComponentPropsWithRef, ReactNode } from 'react';
import {
  Dialog as DefaultDialog,
  DialogTrigger as DefaultDialogTrigger,
  Modal as DefaultModal,
  Heading,
  ModalOverlay,
} from 'react-aria-components';
import { twJoin, twMerge } from 'tailwind-merge';

import Close from '@/components/icons/Close';
import { Button } from '@/components/ui/Button';

export interface DialogProps extends ComponentPropsWithRef<typeof ModalOverlay> {
  children: ReactNode;
  className?: string;
  title: string;
  onClose: () => void;
}

export const Dialog = ({ children, title, className, onClose, ...props }: DialogProps) => {
  return (
    <ModalOverlay
      className={({ isEntering, isExiting }) =>
        twJoin(
          'fixed inset-0 z-50 flex min-h-dvh items-center justify-center bg-black/25 p-0 text-center xl:p-16',
          isEntering && 'animate-fade-in',
          isExiting && 'animate-fade-out'
        )
      }
      {...props}
    >
      <DefaultModal
        className={({ isEntering, isExiting }) =>
          twMerge(
            'm-4 max-h-dvh w-full overflow-y-auto rounded-md bg-neutral-800 px-4 pb-4 xl:m-0',
            isEntering && 'animate-fade-in',
            isExiting && 'animate-fade-out',
            className
          )
        }
      >
        <DefaultDialog className="flex flex-col outline-none">
          <div className="flex min-h-16 items-center justify-between">
            <Heading
              slot="title"
              className="text-lg font-bold text-white"
            >
              {title}
            </Heading>
            {onClose && (
              <Button
                variant="icon"
                onPress={onClose}
                className="h-8 w-8"
              >
                <Close />
              </Button>
            )}
          </div>
          {children}
        </DefaultDialog>
      </DefaultModal>
    </ModalOverlay>
  );
};

export const DialogTrigger = DefaultDialogTrigger;
