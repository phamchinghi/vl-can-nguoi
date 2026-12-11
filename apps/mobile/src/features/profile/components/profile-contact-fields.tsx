import type { Control } from 'react-hook-form';
import { MESSAGES, type UpdateProfileInput } from '@can-nguoi/shared';
import { ProfileTextField } from './profile-text-field';

// Zalo và Facebook ở hồ sơ chỉ là mặc định cho tin mới, không đổi tin đã đăng.
export function ProfileContactFields({ control }: { control: Control<UpdateProfileInput> }) {
  return (
    <>
      <ProfileTextField
        control={control}
        name="zaloPhone"
        label={MESSAGES.profile.zaloLabel}
        helpText={MESSAGES.profile.zaloHelp}
      />
      <ProfileTextField
        control={control}
        name="facebookUrl"
        label={MESSAGES.profile.facebookLabel}
        helpText={MESSAGES.profile.facebookHelp}
      />
    </>
  );
}
