import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from './app-text';

interface FieldLabelProps {
  label: string;
  isRequired?: boolean;
}

const REQUIRED_TEXT = ` ${MESSAGES.auth.requiredMark}`;

export function FieldLabel({ label, isRequired }: FieldLabelProps) {
  return (
    <AppText variant="label">
      {label}
      {isRequired ? (
        <AppText variant="label" tone="urgent">
          {REQUIRED_TEXT}
        </AppText>
      ) : null}
    </AppText>
  );
}
