import { useCallback, useState } from 'react';

export interface SelectState {
  open: () => void;
  sheet: { isVisible: boolean; onSelect: (id: string) => void; onClose: () => void };
}

export function useSelectState(onChange: (id: string) => void): SelectState {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const choose = useCallback(
    (id: string) => {
      onChange(id);
      setIsOpen(false);
    },
    [onChange],
  );
  return { open, sheet: { isVisible: isOpen, onSelect: choose, onClose: close } };
}
