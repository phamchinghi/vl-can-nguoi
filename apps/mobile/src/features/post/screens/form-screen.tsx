import { useRouter } from 'expo-router';
import { MESSAGES } from '@can-nguoi/shared';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { TopNav } from '@/components/top-nav';
import { POST_STEP } from '@/constants/post';
import { FieldAnchorProvider } from '../components/field-anchor';
import {
  BasicSection,
  DetailSection,
  OptionsSection,
  PaySection,
} from '../components/form-sections';
import { PostStepHeader } from '../components/post-step-header';
import { usePostForm } from '../hooks/use-post-form';

// Bước 2: điền thông tin. Mọi trường đã có mặc định từ mẫu; người đăng chủ yếu nhập lương.
export function FormScreen() {
  const { form, scroll, onPreview } = usePostForm();
  const router = useRouter();
  const { control, setValue } = form;
  const footer = <Button label={MESSAGES.post.preview} onPress={onPreview} />;
  return (
    <Screen scrollRef={scroll.scrollRef} topBar={<TopNav onBack={router.back} />} footer={footer}>
      <FieldAnchorProvider register={scroll.register}>
        <PostStepHeader step={POST_STEP.form} />
        <BasicSection control={control} />
        <PaySection control={control} />
        <DetailSection control={control} />
        <OptionsSection control={control} setValue={setValue} />
      </FieldAnchorProvider>
    </Screen>
  );
}
