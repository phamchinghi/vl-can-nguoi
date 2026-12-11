import { UserRole, type ProfileView } from '@can-nguoi/shared';
import { Button } from '@/components/button';
import { useRoleSwitch } from '../hooks/use-role-switch';
import { buildRoleChangeCopy, switchLabel } from '../lib/role-change-copy';
import { RoleChangeSheet } from './role-change-sheet';

export function RoleSwitch({ profile }: { profile: ProfileView }) {
  const state = useRoleSwitch();
  if (profile.role === UserRole.Admin) return null;
  return (
    <>
      <Button label={switchLabel(profile.role)} variant="secondary" onPress={state.open} />
      <RoleChangeSheet
        isVisible={state.isOpen}
        copy={buildRoleChangeCopy(profile)}
        isBusy={state.isBusy}
        onChoose={state.choose}
        onCancel={state.close}
      />
    </>
  );
}
