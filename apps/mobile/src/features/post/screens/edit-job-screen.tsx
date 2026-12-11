import { useRouter } from 'expo-router';
import { MESSAGES, type EmployerJobDetail } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { PageTitle } from '@/components/page-title';
import { Screen } from '@/components/screen';
import { TopNav } from '@/components/top-nav';
import { FieldAnchor, FieldAnchorProvider } from '../components/field-anchor';
import { ContactFields } from '../components/contact-consent-fields';
import { BasicSection, DetailSection, PaySection } from '../components/form-sections';
import { useEditForm, type EditForm } from '../hooks/use-edit-form';
import { useEmployerJobDetail } from '../hooks/use-employer-job-detail';

function EditFields({ form, errorText }: { form: EditForm; errorText: string | null }) {
  const { control } = form.form;
  return (
    <FieldAnchorProvider register={form.scroll.register}>
      <PageTitle title={MESSAGES.myJobs.editTitle} />
      <BasicSection control={control} />
      <PaySection control={control} />
      <DetailSection control={control} />
      <FieldAnchor name="phone">
        <ContactFields control={control} />
      </FieldAnchor>
      {errorText ? <AppText tone="urgent">{errorText}</AppText> : null}
    </FieldAnchorProvider>
  );
}

function EditJobForm({ detail }: { detail: EmployerJobDetail }) {
  const router = useRouter();
  const form = useEditForm(detail);
  const { save } = form;
  const label = save.isBusy ? MESSAGES.post.submitting : MESSAGES.myJobs.saveChanges;
  const footer = <Button label={label} onPress={form.onSave} disabled={save.isBusy} />;
  return (
    <Screen
      scrollRef={form.scroll.scrollRef}
      topBar={<TopNav onBack={router.back} />}
      footer={footer}
    >
      <EditFields form={form} errorText={save.errorText} />
    </Screen>
  );
}

// FN-06 Sửa: biểu mẫu như FN-05 với dữ liệu hiện có; lưu lại chạy lại kiểm tra và quét từ khóa.
export function EditJobScreen({ id }: { id: string }) {
  const router = useRouter();
  const { detail, isLoading, hasError, retry } = useEmployerJobDetail(id);
  if (detail) return <EditJobForm detail={detail} />;
  return (
    <Screen topBar={<TopNav onBack={router.back} />}>
      {isLoading ? <AppText tone="muted">{MESSAGES.common.loading}</AppText> : null}
      {hasError ? (
        <Button label={MESSAGES.common.retry} variant="secondary" onPress={retry} />
      ) : null}
    </Screen>
  );
}
