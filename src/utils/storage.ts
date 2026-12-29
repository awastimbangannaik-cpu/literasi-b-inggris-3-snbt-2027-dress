import { ExamProgressState } from '../types/exam';

const STORAGE_KEY = 'ldbi_gacor_mister_jonas_3_progress_v1';

export const DEFAULT_EXAM_STATE: ExamProgressState = {
  answers: {},
  flagged: [],
  activeSlideIndex: 0,
  activeQuestionId: 1,
  elapsedSeconds: 0,
  submittedAt: null,
};

export function loadExamProgress(): ExamProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_EXAM_STATE };
    const parsed = JSON.parse(raw) as Partial<ExamProgressState>;
    return {
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      flagged: Array.isArray(parsed.flagged) ? parsed.flagged.filter((n) => typeof n === 'number') : [],
      activeSlideIndex:
        typeof parsed.activeSlideIndex === 'number' && parsed.activeSlideIndex >= 0 && parsed.activeSlideIndex <= 2
          ? parsed.activeSlideIndex
          : 0,
      activeQuestionId:
        typeof parsed.activeQuestionId === 'number' && parsed.activeQuestionId >= 1 && parsed.activeQuestionId <= 20
          ? parsed.activeQuestionId
          : 1,
      elapsedSeconds: typeof parsed.elapsedSeconds === 'number' && parsed.elapsedSeconds >= 0 ? parsed.elapsedSeconds : 0,
      submittedAt: typeof parsed.submittedAt === 'string' ? parsed.submittedAt : null,
    };
  } catch {
    return { ...DEFAULT_EXAM_STATE };
  }
}

export function saveExamProgress(state: ExamProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted iframe environments
  }
}

export function clearExamProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
