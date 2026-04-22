import type { ReactNode } from 'react';
import { Dialog, DialogTrigger, Heading, Modal } from 'react-aria-components';

import Close from '@/components/icons/Close';
import LeftClick from '@/components/icons/LeftClick';
import Plus from '@/components/icons/Plus';
import QuestionMark from '@/components/icons/QuestionMark';
import Scroll from '@/components/icons/Scroll';
import Shift from '@/components/icons/Shift';
import { Button } from '@/components/ui/Button';

export function Instruction() {
  return (
    <DialogTrigger>
      <Button className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full bg-white p-0 shadow-custom">
        <QuestionMark className="fill-gray-600" />
      </Button>
      <Modal isDismissable>
        <Dialog className="absolute inset-0 m-auto flex h-fit w-fit flex-col rounded-2xl bg-gray-900 p-8 shadow-custom">
          <div className="mb-20 flex justify-between">
            <Heading
              slot="title"
              className="text-[26px] font-bold text-white"
            >
              Controls
            </Heading>
            <Button
              slot="close"
              className="rounded-full bg-base-white p-3"
            >
              <Close />
            </Button>
          </div>
          <div className="flex flex-col gap-6">
            <InstructionRow>
              <Scroll /> <InstructionActionName>Zoom</InstructionActionName>
            </InstructionRow>
            <InstructionRow>
              <div className="flex items-center gap-6">
                <Shift />
                <Plus />
                <LeftClick />
              </div>
              <InstructionActionName>Pan</InstructionActionName>
            </InstructionRow>
            <InstructionRow>
              <div className="flex items-center gap-6">
                <LeftClick />
              </div>
              <InstructionActionName>Rotate</InstructionActionName>
            </InstructionRow>
          </div>
        </Dialog>
      </Modal>
    </DialogTrigger>
  );
}

function InstructionActionName({ children }: { children: ReactNode }) {
  return <p className="w-16 font-bold text-blue-200">{children}</p>;
}

function InstructionRow({ children }: { children: ReactNode }) {
  return <div className="flex items-center justify-end gap-12">{children}</div>;
}
