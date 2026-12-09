import { MESSAGES, UserRole } from '@can-nguoi/shared';
import { GLYPH } from '@/constants/glyphs';
import type { RoleStep } from '../hooks/use-role-step';
import { RoleOptionCard } from './role-option-card';

export function RoleOptions({ step }: { step: RoleStep }) {
  return (
    <>
      <RoleOptionCard
        emoji={GLYPH.employer}
        title={MESSAGES.auth.roleEmployer}
        hint={MESSAGES.auth.roleEmployerHint}
        isSelected={step.selected === UserRole.Employer}
        onPress={() => step.onSelect(UserRole.Employer)}
      />
      <RoleOptionCard
        emoji={GLYPH.seeker}
        title={MESSAGES.auth.roleSeeker}
        hint={MESSAGES.auth.roleSeekerHint}
        isSelected={step.selected === UserRole.Seeker}
        onPress={() => step.onSelect(UserRole.Seeker)}
      />
    </>
  );
}
