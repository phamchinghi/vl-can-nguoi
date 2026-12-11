import { useCallback, useState } from 'react';
import { useRouter } from 'expo-router';
import type { PostingSetup } from '@can-nguoi/shared';
import { ROUTES } from '@/constants/routes';
import type { FormDefaults } from '../lib/post-form-values';
import { useDraftResume } from './use-draft-resume';
import { usePostCatalog, type PostCatalog } from './use-post-catalog';
import { usePostDefaults } from './use-post-defaults';
import { useTemplateSelection, type TemplateSelection } from './use-template-selection';

export interface TemplateStep {
  catalog: PostCatalog;
  setup: PostingSetup | undefined;
  hasError: boolean;
  retry: () => void;
  selectedId: string | null;
  canContinue: boolean;
  isLimitVisible: boolean;
  isResumeVisible: boolean;
  select: (id: string) => void;
  next: () => void;
  close: () => void;
  manageJobs: () => void;
  continueDraft: () => void;
  discardDraft: () => void;
}

function useStepNavigation() {
  const router = useRouter();
  const close = useCallback(
    () => (router.canGoBack() ? router.back() : router.replace(ROUTES.home as never)),
    [router],
  );
  const manageJobs = useCallback(() => router.replace(ROUTES.myJobs as never), [router]);
  const toForm = useCallback(() => router.push(ROUTES.newJobForm as never), [router]);
  return { close, manageJobs, toForm };
}

// A6: hỏi tiếp tục tin soạn dở khi còn bản nháp và chưa bị chặn bởi hạn mức.
function useResumeFlow(defaults: FormDefaults | null, toForm: () => void) {
  const resume = useDraftResume();
  const [isAnswered, setIsAnswered] = useState(false);
  const continueDraft = useCallback(() => {
    resume.continueDraft();
    setIsAnswered(true);
    toForm();
  }, [resume, toForm]);
  const discardDraft = useCallback(() => {
    if (defaults) void resume.discardDraft(defaults);
    setIsAnswered(true);
  }, [defaults, resume]);
  const isPending = resume.saved !== null && !isAnswered && defaults !== null;
  return { isPending, continueDraft, discardDraft };
}

function useNextAndRetry(args: {
  defaults: FormDefaults | null;
  catalog: PostCatalog;
  setupRetry: () => void;
  selection: TemplateSelection;
  toForm: () => void;
}) {
  const { defaults, catalog, setupRetry, selection, toForm } = args;
  const { startFromTemplate } = selection;
  const { retry: retryCatalog } = catalog;
  const next = useCallback(() => {
    if (defaults) startFromTemplate(defaults, toForm);
  }, [defaults, startFromTemplate, toForm]);
  const retry = useCallback(() => {
    retryCatalog();
    setupRetry();
  }, [retryCatalog, setupRetry]);
  return { next, retry };
}

interface FlagInput {
  setup: PostingSetup | undefined;
  defaults: FormDefaults | null;
  selectedId: string | null;
  isResumePending: boolean;
}

function computeFlags({ setup, defaults, selectedId, isResumePending }: FlagInput) {
  const canPost = setup?.canPost ?? false;
  return {
    canContinue: canPost && defaults !== null && selectedId !== null,
    isLimitVisible: setup !== undefined && !canPost,
    isResumeVisible: canPost && isResumePending,
  };
}

function useStepData() {
  const nav = useStepNavigation();
  const catalog = usePostCatalog();
  const { defaults, setupState } = usePostDefaults();
  const selection = useTemplateSelection(catalog.templates);
  const resume = useResumeFlow(defaults, nav.toForm);
  const setupRetry = setupState.retry;
  const actions = useNextAndRetry({ defaults, catalog, setupRetry, selection, toForm: nav.toForm });
  return { nav, catalog, defaults, setupState, selection, resume, actions };
}

// Bước 1: chọn mẫu. Hạn mức (A2) và bản nháp cũ (A6) được kiểm ngay từ đây.
export function useTemplateStep(): TemplateStep {
  const { nav, catalog, defaults, setupState, selection, resume, actions } = useStepData();
  const { setup } = setupState;
  const { selectedId } = selection;
  const flags = computeFlags({ setup, defaults, selectedId, isResumePending: resume.isPending });
  return {
    catalog,
    setup,
    hasError: catalog.hasError || setupState.hasError,
    selectedId,
    select: selection.select,
    ...flags,
    ...actions,
    close: nav.close,
    manageJobs: nav.manageJobs,
    continueDraft: resume.continueDraft,
    discardDraft: resume.discardDraft,
  };
}
