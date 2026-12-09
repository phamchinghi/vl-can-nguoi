import { useCallback, useState } from 'react';
import { useRouter } from 'expo-router';
import { UserRole } from '@can-nguoi/shared';
import { ROUTES } from '@/constants/routes';
import { useAuthFlowStore } from '../state/auth-flow-store';

export interface RoleStep {
  selected: UserRole;
  onSelect: (role: UserRole) => void;
  onContinue: () => void;
}

export function useRoleStep(): RoleStep {
  const router = useRouter();
  const setRole = useAuthFlowStore((state) => state.setRole);
  const [selected, setSelected] = useState<UserRole>(UserRole.Employer);
  const onContinue = useCallback(() => {
    setRole(selected);
    router.push(ROUTES.profile as never);
  }, [selected, setRole, router]);
  return { selected, onSelect: setSelected, onContinue };
}
