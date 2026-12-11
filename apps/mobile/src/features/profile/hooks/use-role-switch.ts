import { useCallback, useState } from 'react';
import type { ChangeRoleInput } from '@can-nguoi/shared';
import { useChangeRole } from './use-change-role';

export interface RoleSwitchState {
  isOpen: boolean;
  isBusy: boolean;
  open: () => void;
  close: () => void;
  choose: (input: ChangeRoleInput) => Promise<void>;
}

export function useRoleSwitch(): RoleSwitchState {
  const [isOpen, setIsOpen] = useState(false);
  const { change, isBusy } = useChangeRole();
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const choose = useCallback(
    async (input: ChangeRoleInput) => {
      await change(input);
      setIsOpen(false);
    },
    [change],
  );
  return { isOpen, isBusy, open, close, choose };
}
