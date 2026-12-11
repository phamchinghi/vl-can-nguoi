import { useCallback, useState } from 'react';
import type { JobTemplateOption } from '@can-nguoi/shared';
import { applyTemplate, buildDefaultValues, type FormDefaults } from '../lib/post-form-values';
import { usePostDraftStore } from '../state/post-draft-store';

export interface TemplateSelection {
  selectedId: string | null;
  select: (id: string) => void;
  startFromTemplate: (defaults: FormDefaults, onReady: () => void) => void;
}

function findTemplate(templates: JobTemplateOption[], id: string | null) {
  return templates.find((item) => item.id === id);
}

// Chọn mẫu rồi dựng bản nháp mới; "Tự soạn" bắt đầu từ giá trị mặc định trống.
export function useTemplateSelection(templates: JobTemplateOption[]): TemplateSelection {
  const reset = usePostDraftStore((state) => state.reset);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const startFromTemplate = useCallback(
    (defaults: FormDefaults, onReady: () => void) => {
      const template = findTemplate(templates, selectedId);
      const base = buildDefaultValues(defaults);
      reset(template ? applyTemplate(base, template) : base);
      onReady();
    },
    [templates, selectedId, reset],
  );
  return { selectedId, select: setSelectedId, startFromTemplate };
}
