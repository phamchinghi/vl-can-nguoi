import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, type UseFormReturn } from 'react-hook-form';
import { profileFormSchema, type ProfileFormValues } from '@can-nguoi/shared';
import { useSubmitProfile } from './use-submit-profile';

const DEFAULT_VALUES: ProfileFormValues = {
  displayName: '',
  areaId: '',
  isAgeConfirmed: false,
  isTermsAccepted: false,
};

export interface ProfileStep {
  form: UseFormReturn<ProfileFormValues>;
  errorText: string | null;
  canSubmit: boolean;
  onSubmit: () => void;
}

// A7: nút Hoàn tất chỉ bật khi tên, khu vực hợp lệ và đã tích đủ hai ô xác nhận.
export function useProfileStep(): ProfileStep {
  const { errorText, isBusy, submit } = useSubmitProfile();
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: DEFAULT_VALUES,
    mode: 'onChange',
  });
  return {
    form,
    errorText,
    canSubmit: form.formState.isValid && !isBusy,
    onSubmit: form.handleSubmit(submit),
  };
}
