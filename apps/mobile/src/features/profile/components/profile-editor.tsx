import { useForm } from 'react-hook-form';
import { MESSAGES, type ProfileView, type UpdateProfileInput } from '@can-nguoi/shared';
import { Button } from '@/components/button';
import { PageTitle } from '@/components/page-title';
import { Screen } from '@/components/screen';
import { useSaveProfile } from '../hooks/use-save-profile';
import { toFormValues } from '../lib/profile-form';
import { profileResolver } from '../lib/profile-resolver';
import { ProfileFormFields } from './profile-form-fields';
import { ProfileInfo } from './profile-info';
import { ProfileTopBar } from './profile-top-bar';
import { RoleSwitch } from './role-switch';

function useProfileForm(profile: ProfileView) {
  return useForm<UpdateProfileInput>({
    resolver: profileResolver,
    defaultValues: toFormValues(profile),
    mode: 'onChange',
  });
}

// FN-03: sửa hồ sơ; nút Lưu chỉ bật khi dữ liệu hợp lệ và có thay đổi.
export function ProfileEditor({ profile }: { profile: ProfileView }) {
  const form = useProfileForm(profile);
  const save = useSaveProfile();
  const { isValid, isDirty, isSubmitting } = form.formState;
  const footer = (
    <Button
      label={MESSAGES.profile.save}
      disabled={!isValid || !isDirty || isSubmitting}
      onPress={() => form.handleSubmit(save)()}
    />
  );
  return (
    <Screen topBar={<ProfileTopBar />} footer={footer}>
      <PageTitle title={MESSAGES.profile.title} />
      <ProfileInfo profile={profile} />
      <ProfileFormFields form={form} role={profile.role} />
      <RoleSwitch profile={profile} />
    </Screen>
  );
}
