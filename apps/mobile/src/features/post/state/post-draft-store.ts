import { create } from 'zustand';
import type { CreateJobResponse } from '@can-nguoi/shared';
import { buildDefaultValues, type PostFormValues } from '../lib/post-form-values';

// Bản nháp tin đang soạn, dùng chung cho các bước. Bản lưu trên thiết bị nằm ở DraftStorage.
interface PostDraftState {
  values: PostFormValues;
  result: CreateJobResponse | null;
  setValues: (values: PostFormValues) => void;
  setResult: (result: CreateJobResponse | null) => void;
  reset: (values: PostFormValues) => void;
}

const EMPTY = buildDefaultValues({ phone: '', areaId: '', isConsentGiven: false });

export const usePostDraftStore = create<PostDraftState>((set) => ({
  values: EMPTY,
  result: null,
  setValues: (values) => set({ values }),
  setResult: (result) => set({ result }),
  reset: (values) => set({ values, result: null }),
}));
