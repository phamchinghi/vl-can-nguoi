import { useLocalSearchParams } from 'expo-router';
import { EditJobScreen } from '@/features/post';

export default function Screen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <EditJobScreen id={id} />;
}
