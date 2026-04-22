import type { ReactNode } from 'react';
import type { SwitchProps as DefaultSwitchProps } from 'react-aria-components';
import { Switch as DefaultSwitch } from 'react-aria-components';
import { twMerge } from 'tailwind-merge';

interface SwitchProps extends Omit<DefaultSwitchProps, 'children'> {
  children: ReactNode;
}

export function Switch({ children, ...props }: SwitchProps) {
  return (
    <DefaultSwitch
      className={twMerge('group flex cursor-pointer items-center gap-2 text-white select-none')}
      {...props}
    >
      <div
        className={twMerge(
          'flex h-[18px] w-8 rounded-full bg-gray-200 transition-all group-data-[selected]:bg-blue-200'
        )}
      >
        <span
          className={twMerge(
            'my-auto h-4 w-4 translate-x-[2px] rounded-full bg-white transition-all group-data-[selected]:translate-x-[calc(100%-2px)] group-data-[selected]:bg-blue-600'
          )}
        />
      </div>
      {children}
    </DefaultSwitch>
  );
}
