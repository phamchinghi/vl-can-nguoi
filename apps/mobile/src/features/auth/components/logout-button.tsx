import { useCallback, useState } from 'react';
import { MESSAGES } from '@can-nguoi/shared';
import { Button } from '@/components/button';
import { useLogout } from '../hooks/use-logout';
import { LogoutSheet } from './logout-sheet';

export function LogoutButton() {
  const [isOpen, setIsOpen] = useState(false);
  const logout = useLogout();
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  return (
    <>
      <Button label={MESSAGES.auth.logout} variant="danger" onPress={open} />
      <LogoutSheet isVisible={isOpen} onConfirm={logout} onCancel={close} />
    </>
  );
}
